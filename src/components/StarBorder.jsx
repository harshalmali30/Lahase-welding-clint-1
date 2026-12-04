import { forwardRef, useCallback, useEffect, useRef } from "react";

const BLEED = 48;
const TAU = Math.PI * 2;
const WHITE = [255, 255, 255];
const THEMES = {
  dark: {
    surface: "#0c0c0f",
    text: "#fafafa",
    track: "rgba(255, 255, 255, 0.1)",
    light: "#ffffff",
  },
  light: {
    surface: "#ffffff",
    text: "#18181b",
    track: "rgba(24, 24, 27, 0.12)",
    light: "#18181b",
  },
};

const clamp = (value, min, max) => Math.min(max, Math.max(min, value));
const wrap = (value, total) => ((value % total) + total) % total;
const mix = (a, b, amount) => a.map((value, index) => value + (b[index] - value) * amount);
const rgba = (rgb, alpha) =>
  `rgba(${Math.round(rgb[0])}, ${Math.round(rgb[1])}, ${Math.round(rgb[2])}, ${clamp(alpha, 0, 1)})`;

const ease = (value) =>
  value < 0.5 ? 4 * value * value * value : 1 - ((2 - 2 * value) ** 3) / 2;

const toRgb = (context, color, root) => {
  context.fillStyle = "#000";
  const resolvedColor = color.startsWith("var(")
    ? getComputedStyle(root).getPropertyValue(color.slice(4, -1).trim()).trim()
    : color;
  context.fillStyle = resolvedColor || color;
  const value = String(context.fillStyle);
  if (value.startsWith("#")) {
    const hex = parseInt(value.slice(1), 16);
    return [(hex >> 16) & 255, (hex >> 8) & 255, hex & 255];
  }
  const parts = value.match(/[\d.]+/g)?.map(Number);
  return parts?.length >= 3 ? parts.slice(0, 3) : WHITE;
};

const outline = (width, height, radius) => {
  const r = Math.max(0, Math.min(radius, width / 2, height / 2));
  const arc = (Math.PI * r) / 2;
  const across = Math.max(0, width - 2 * r);
  const down = Math.max(0, height - 2 * r);
  const segments = [
    { length: across, x: r, y: 0, dx: 1, dy: 0 },
    { length: arc, x: width - r, y: r, angle: -Math.PI / 2 },
    { length: down, x: width, y: r, dx: 0, dy: 1 },
    { length: arc, x: width - r, y: height - r, angle: 0 },
    { length: across, x: width - r, y: height, dx: -1, dy: 0 },
    { length: arc, x: r, y: height - r, angle: Math.PI / 2 },
    { length: down, x: 0, y: height - r, dx: 0, dy: -1 },
    { length: arc, x: r, y: r, angle: Math.PI },
  ];
  return {
    r,
    segments,
    total: Math.max(1, segments.reduce((sum, segment) => sum + segment.length, 0)),
  };
};

const pointAt = (shape, distance) => {
  let remaining = wrap(distance, shape.total);
  for (const segment of shape.segments) {
    if (segment.length > 0 && remaining <= segment.length) {
      if (segment.angle === undefined) {
        return {
          x: segment.x + segment.dx * remaining,
          y: segment.y + segment.dy * remaining,
        };
      }
      const angle = segment.angle + remaining / shape.r;
      return {
        x: segment.x + Math.cos(angle) * shape.r,
        y: segment.y + Math.sin(angle) * shape.r,
      };
    }
    remaining -= segment.length;
  }
  return { x: 0, y: 0 };
};

const nearestPoint = (shape, x, y) => {
  let best = 0;
  let bestDistance = Infinity;
  for (let distance = 0; distance < shape.total; distance += Math.max(shape.total / 128, 1)) {
    const point = pointAt(shape, distance);
    const delta = (point.x - x) ** 2 + (point.y - y) ** 2;
    if (delta < bestDistance) {
      best = distance;
      bestDistance = delta;
    }
  }
  return best;
};

const HOVERS = ["lap", "brighten", "reveal", "none"];

const StarBorder = forwardRef(function StarBorder({
  as: Component = "button",
  children,
  className = "",
  style,
  color,
  trailColor,
  duration = 4,
  thickness = 1,
  radius = 12,
  trailLength = 0.3,
  stars = 1,
  glow = 0.6,
  sparkle = false,
  direction = "clockwise",
  hover = "lap",
  clickPulse = true,
  theme = "dark",
  backgroundColor,
  textColor,
  borderColor,
  ...rest
}, forwardedRef) {
  const rootRef = useRef(null);
  const canvasRef = useRef(null);
  const wakeRef = useRef(null);
  const palette = THEMES[theme] ?? THEMES.dark;
  const settings = {
    color: color ?? palette.light,
    trailColor: trailColor ?? color ?? palette.light,
    duration: Math.max(0.3, duration),
    thickness: Math.max(0.5, thickness),
    radius: Math.max(0, radius),
    trailLength: clamp(trailLength, 0, 1),
    stars: clamp(Math.round(stars), 1, 6),
    glow: clamp(glow, 0, 1),
    sparkle,
    direction: direction === "counterclockwise" ? -1 : 1,
    hover: HOVERS.includes(hover) ? hover : "lap",
    clickPulse,
  };
  const settingsRef = useRef(settings);
  settingsRef.current = settings;
  const setRootRef = useCallback((node) => {
    rootRef.current = node;
    if (typeof forwardedRef === "function") forwardedRef(node);
    else if (forwardedRef) forwardedRef.current = node;
  }, [forwardedRef]);

  useEffect(() => {
    const root = rootRef.current;
    const canvas = canvasRef.current;
    const context = canvas?.getContext("2d");
    if (!root || !canvas || !context) return undefined;

    const reduce = window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false;
    const state = {
      width: 0,
      height: 0,
      dpr: 1,
      phase: 0,
      time: 0,
      lap: -1,
      reveal: 0,
      boost: 0,
      flash: 0,
      hovered: false,
      visible: true,
      colors: { key: "", head: WHITE, tail: WHITE },
    };
    const pulses = [];
    let raf = 0;
    let last = performance.now();
    let alive = true;
    let resizePending = false;

    const applyMeasure = () => {
      state.width = root.offsetWidth;
      state.height = root.offsetHeight;
      state.dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.max(1, Math.round((state.width + BLEED * 2) * state.dpr));
      canvas.height = Math.max(1, Math.round((state.height + BLEED * 2) * state.dpr));
    };

    const measure = () => {
      resizePending = true;
      wake();
    };

    const shapeFor = (current) =>
      outline(
        Math.max(1, state.width - current.thickness),
        Math.max(1, state.height - current.thickness),
        current.radius - current.thickness / 2,
      );

    const drawTrail = (shape, head, length, sign, intensity, current) => {
      if (length < 0.5 || intensity <= 0) return;
      const steps = clamp(Math.ceil(length / 2), 2, 90);
      let previous = pointAt(shape, head);
      for (let index = 1; index <= steps; index += 1) {
        const next = pointAt(shape, head - sign * length * (index / steps));
        const fade = (1 - (index - 0.5) / steps) ** 2 * intensity;
        const tone = mix(state.colors.tail, state.colors.head, 1 - index / steps);
        context.lineCap = index === 1 ? "round" : "butt";
        context.lineWidth = current.thickness;
        context.strokeStyle = rgba(tone, fade);
        context.shadowBlur = 10 * current.glow;
        context.shadowColor = rgba(state.colors.head, fade * current.glow);
        context.beginPath();
        context.moveTo(previous.x, previous.y);
        context.lineTo(next.x, next.y);
        context.stroke();
        previous = next;
      }
      context.shadowBlur = 0;
    };

    const drawHead = (x, y, intensity, current) => {
      if (intensity <= 0) return;
      const reach = 12 + 40 * current.glow;
      const bloom = context.createRadialGradient(x, y, 0, x, y, reach);
      const tone = state.colors.head;
      const alpha = 0.4 * current.glow * intensity;
      bloom.addColorStop(0, rgba(tone, alpha));
      bloom.addColorStop(0.2, rgba(tone, alpha * 0.4));
      bloom.addColorStop(1, rgba(tone, 0));
      context.fillStyle = bloom;
      context.fillRect(x - reach, y - reach, reach * 2, reach * 2);
      if (!current.sparkle) return;

      const size = 1 + current.thickness * 0.6;
      context.fillStyle = rgba(WHITE, intensity);
      context.beginPath();
      context.arc(x, y, size, 0, TAU);
      context.fill();
      context.lineWidth = 0.75;
      context.strokeStyle = rgba(WHITE, intensity * 0.8);
      context.beginPath();
      context.moveTo(x - size * 3, y);
      context.lineTo(x + size * 3, y);
      context.moveTo(x, y - size * 3);
      context.lineTo(x, y + size * 3);
      context.stroke();
    };

    const draw = (current, shape) => {
      context.setTransform(1, 0, 0, 1, 0, 0);
      context.clearRect(0, 0, canvas.width, canvas.height);
      if (state.width < 2 || state.height < 2) return;
      context.setTransform(
        state.dpr,
        0,
        0,
        state.dpr,
        (BLEED + current.thickness / 2) * state.dpr,
        (BLEED + current.thickness / 2) * state.dpr,
      );
      const intensity = state.reveal * (1 + 0.4 * state.boost + 0.6 * state.flash);
      const spacing = shape.total / current.stars;
      const trail = Math.min(shape.total * current.trailLength, shape.total * 0.6);

      for (let index = 0; index < current.stars; index += 1) {
        const head = state.phase + index * spacing;
        drawTrail(shape, head, trail, current.direction, intensity, current);
        const point = pointAt(shape, head);
        drawHead(point.x, point.y, intensity, current);
      }

      pulses.forEach((pulse) => {
        const progress = Math.min(1, pulse.age / 0.5);
        const travel = (shape.total / 2) * (1 - (1 - progress) ** 2);
        const fade = (1 - pulse.age / 0.65) ** 2;
        [1, -1].forEach((sign) => {
          const head = pulse.origin + sign * travel;
          drawTrail(shape, head, Math.min(travel, shape.total * 0.16), sign, fade, current);
          const point = pointAt(shape, head);
          drawHead(point.x, point.y, fade * 0.8, current);
        });
      });
    };

    const frame = (now) => {
      raf = 0;
      if (resizePending) {
        resizePending = false;
        applyMeasure();
      }
      if (!alive) return;

      const current = settingsRef.current;
      const dt = Math.min(0.05, Math.max(0.001, (now - last) / 1000));
      last = now;
      state.time += dt;
      const colorKey = `${current.color}|${current.trailColor}`;
      if (colorKey !== state.colors.key) {
        state.colors.key = colorKey;
        state.colors.head = toRgb(context, current.color, root);
        state.colors.tail = toRgb(context, current.trailColor, root);
      }

      const shape = shapeFor(current);
      const engaged = state.hovered || root.matches(":focus-visible");
      const cruise = reduce ? 0 : (current.direction * shape.total) / current.duration;
      const revealTarget = current.hover === "reveal" && !engaged ? 0 : 1;
      state.reveal += (revealTarget - state.reveal) * (1 - Math.exp(-dt / 0.2));
      const boostTarget = current.hover === "brighten" && engaged ? 1 : 0;
      state.boost += (boostTarget - state.boost) * (1 - Math.exp(-dt / 0.2));
      state.flash *= Math.exp(-dt / 0.22);

      let extra = 0;
      if (state.lap >= 0) {
        const before = ease(Math.min(1, state.lap / 0.9));
        state.lap += dt;
        extra = (ease(Math.min(1, state.lap / 0.9)) - before) * shape.total * current.direction;
        if (state.lap >= 0.9) state.lap = -1;
      }
      if (!reduce) state.phase = wrap(state.phase + cruise * dt + extra, shape.total);
      pulses.forEach((pulse) => {
        pulse.age += dt;
      });
      for (let index = pulses.length - 1; index >= 0; index -= 1) {
        if (pulses[index].age >= 0.65) pulses.splice(index, 1);
      }

      draw(current, shape);
      const settling =
        Math.abs(revealTarget - state.reveal) > 0.002 ||
        Math.abs(boostTarget - state.boost) > 0.002 ||
        state.flash > 0.01 ||
        pulses.length > 0;
      const moving = cruise !== 0 || state.lap >= 0;
      if (state.visible && (settling || (moving && state.reveal > 0.002))) {
        raf = requestAnimationFrame(frame);
      }
    };

    function wake() {
      if (raf || !alive || !state.visible) return;
      last = performance.now();
      raf = requestAnimationFrame(frame);
    }

    wakeRef.current = wake;
    const onEnter = () => {
      state.hovered = true;
      if (settingsRef.current.hover === "lap" && state.lap < 0 && !reduce) state.lap = 0;
      wake();
    };
    const onLeave = () => {
      state.hovered = false;
      wake();
    };
    const onPointerDown = (event) => {
      const current = settingsRef.current;
      if (!current.clickPulse || (event.button !== 0 && event.pointerType === "mouse")) return;
      const rect = root.getBoundingClientRect();
      const shape = shapeFor(current);
      pulses.push({
        origin: nearestPoint(
          shape,
          (event.clientX - rect.left) * (state.width / (rect.width || 1)),
          (event.clientY - rect.top) * (state.height / (rect.height || 1)),
        ),
        age: 0,
      });
      if (pulses.length > 4) pulses.shift();
      state.flash = 1;
      wake();
    };
    const onFocus = () => {
      if (root.matches(":focus-visible") && settingsRef.current.hover === "lap" && state.lap < 0 && !reduce) {
        state.lap = 0;
      }
      wake();
    };
    const onBlur = () => wake();

    const resizeObserver = new ResizeObserver(measure);
    resizeObserver.observe(root);
    const visibility = new IntersectionObserver((entries) => {
      state.visible = entries.some((entry) => entry.isIntersecting);
      if (state.visible) wake();
      else if (raf) {
        cancelAnimationFrame(raf);
        raf = 0;
      }
    });
    visibility.observe(root);
    root.addEventListener("pointerenter", onEnter);
    root.addEventListener("pointerleave", onLeave);
    root.addEventListener("pointerdown", onPointerDown);
    root.addEventListener("focus", onFocus);
    root.addEventListener("blur", onBlur);
    measure();

    return () => {
      alive = false;
      wakeRef.current = null;
      cancelAnimationFrame(raf);
      resizeObserver.disconnect();
      visibility.disconnect();
      root.removeEventListener("pointerenter", onEnter);
      root.removeEventListener("pointerleave", onLeave);
      root.removeEventListener("pointerdown", onPointerDown);
      root.removeEventListener("focus", onFocus);
      root.removeEventListener("blur", onBlur);
    };
  }, []);

  useEffect(() => {
    wakeRef.current?.();
  });

  return (
    <Component
      ref={setRootRef}
      className={`star-border${className ? ` ${className}` : ""}`}
      style={{
        "--star-border-radius": `${settings.radius}px`,
        "--star-border-thickness": `${settings.thickness}px`,
        "--star-border-surface": backgroundColor ?? palette.surface,
        "--star-border-text": textColor ?? palette.text,
        "--star-border-track": borderColor ?? palette.track,
        ...style,
      }}
      {...(Component === "button" && rest.type === undefined ? { type: "button" } : null)}
      {...rest}
    >
      <canvas ref={canvasRef} className="star-border__light" aria-hidden="true" />
      {children}
    </Component>
  );
});

export default StarBorder;
