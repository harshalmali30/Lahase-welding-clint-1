import { useEffect, useMemo, useState } from "react";
import { X } from "lucide-react";
import SectionHeading from "../components/SectionHeading.jsx";
import StarBorder from "../components/StarBorder.jsx";
import FadeContent from "../components/ui/fade-content.jsx";
import { Floating3DParticles } from "../components/ui/floating-3d-particles.jsx";
import InfiniteMenu from "../components/ui/infinite-menu.jsx";
import Text3DFlip from "../components/ui/text-3d-flip.jsx";
import RubberSegment from "../components/ui/rubber-segment.jsx";
import { useLanguage } from "../LanguageContext.jsx";
import { useTheme } from "../ThemeContext.jsx";
import { galleryProjects } from "../data/gallery-projects.js";

export default function Gallery() {
  const { language, t } = useLanguage();
  const { theme } = useTheme();
  const [activeCategory, setActiveCategory] = useState("All");
  const [selectedProject, setSelectedProject] = useState(null);
  const categories = ["All", ...new Set(galleryProjects.map((project) => project.category))];
  const visibleProjects = useMemo(
    () => activeCategory === "All"
      ? galleryProjects
      : galleryProjects.filter((project) => project.category === activeCategory),
    [activeCategory],
  );

  useEffect(() => {
    if (!selectedProject) return undefined;

    const closeOnEscape = (event) => {
      if (event.key === "Escape") setSelectedProject(null);
    };

    document.body.style.overflow = "hidden";
    window.addEventListener("keydown", closeOnEscape);
    return () => {
      document.body.style.overflow = "";
      window.removeEventListener("keydown", closeOnEscape);
    };
  }, [selectedProject]);

  return (
    <>
      <section className="page-hero">
        <Floating3DParticles
          className="page-hero__particles"
          quantity={140}
          color="#F07824"
          size={2}
          opacity={0.28}
          drift={0.18}
          depth={0.55}
        />
        <FadeContent className="container page-hero__content" effect="mist" trigger="mount" duration={1.2}>
          <span className="eyebrow eyebrow--light">{t("Selected work")}</span>
          <h1>{t("Craft you can")}<br />{t("see and feel.")}</h1>
          <p>{t("A small look at the kind of considered, hardworking metalwork we love to make.")}</p>
        </FadeContent>
      </section>
      <section className="section-pad">
        <div className="container">
          <FadeContent effect="mist" duration={1.1}>
            <SectionHeading
              eyebrow={t("Project gallery")}
              title={(
                <Text3DFlip as="span" className="gallery-heading-flip" locale={language}>
                  {t("A few recent ideas, made real.")}
                </Text3DFlip>
              )}
              description={t("Browse our fabricated workstations, shelving, cabinets, gates, and structural steel projects.")}
            />
          </FadeContent>
          <FadeContent className="gallery-filter-reveal" effect="fade" duration={0.8}>
            <RubberSegment
              className="gallery-filters"
              items={categories.map((category) => ({
                value: category,
                label: t(category),
              }))}
              value={activeCategory}
              onChange={(value) => setActiveCategory(value)}
              aria-label={t("Filter projects")}
              trackColor="var(--theme-line)"
              thumbColor="var(--theme-text)"
              textColor="var(--theme-muted)"
              activeTextColor="var(--theme-bg)"
              size="md"
              radius={6}
              inset={3}
              equalSlots={false}
            />
          </FadeContent>
          <FadeContent className="gallery-infinite-menu" effect="fade" duration={1.1}>
            <InfiniteMenu
              items={visibleProjects}
              count={Math.max(72, Math.min(160, visibleProjects.length * 5))}
              tileSize={0.66}
              zoom={1.6}
              autoplay={4}
              grayscale
              dim={0.35}
              intro
              showInfo
              theme={theme}
              accentColor="#f07824"
              backgroundColor="var(--theme-surface)"
              onItemClick={(project) => setSelectedProject(project)}
            />
          </FadeContent>
        </div>
      </section>
      {selectedProject && (
        <div
          className="gallery-lightbox"
          role="dialog"
          aria-modal="true"
          aria-label={t(selectedProject.title)}
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) setSelectedProject(null);
          }}
        >
          <StarBorder
            color="#f07824"
            trailColor="#f07824"
            backgroundColor="transparent"
            borderColor="rgb(240 120 36 / 28%)"
            duration={4}
            radius={24}
            type="button"
            className="gallery-lightbox__close"
            aria-label={t("Close project preview")}
            onClick={() => setSelectedProject(null)}
          >
            <X size={22} />
          </StarBorder>
          <figure className="gallery-lightbox__figure">
            <img src={selectedProject.image} alt={t(selectedProject.imageAlt)} />
            <figcaption>
              <span>{t(selectedProject.category)}</span>
              <h2>{t(selectedProject.title)}</h2>
              <p>{t(selectedProject.description)}</p>
            </figcaption>
          </figure>
        </div>
      )}
    </>
  );
}
