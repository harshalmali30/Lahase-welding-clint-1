import { Link } from "react-router-dom";
import StarBorder from "./StarBorder.jsx";

export default function Button({
  children,
  to,
  href,
  variant = "primary",
  className = "",
  ...props
}) {
  const classes = `button button--${variant} ${className}`.trim();
  const animation = {
    color: "#f07824",
    trailColor: "#f07824",
    backgroundColor: "transparent",
    borderColor: "rgb(240 120 36 / 28%)",
    duration: 4,
    radius: 2,
  };

  if (to) {
    return <StarBorder {...animation} as={Link} className={classes} to={to} {...props}>{children}</StarBorder>;
  }

  if (href) {
    return <StarBorder {...animation} as="a" className={classes} href={href} {...props}>{children}</StarBorder>;
  }

  return <StarBorder {...animation} className={classes} {...props}>{children}</StarBorder>;
}
