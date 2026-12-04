import { ArrowUpRight } from "lucide-react";
import { useLanguage } from "../LanguageContext.jsx";
import StarBorder from "./StarBorder.jsx";

export default function ProjectCard({ project, onSelect }) {
  const { t } = useLanguage();
  const content = (
    <>
      <div className="project-card__image">
        <img src={project.image} alt={t(project.imageAlt)} loading="lazy" />
        <span className="project-card__category">{t(project.category)}</span>
      </div>
      <div className="project-card__meta">
        <div>
          <h3>{t(project.title)}</h3>
          <p>{t(project.location)}</p>
        </div>
        <ArrowUpRight size={20} aria-hidden="true" />
      </div>
    </>
  );

  return (
    <article className="project-card">
      {onSelect ? (
        <StarBorder
          color="#f07824"
          trailColor="#f07824"
          backgroundColor="transparent"
          borderColor="rgb(240 120 36 / 28%)"
          duration={4}
          radius={2}
          type="button"
          className="project-card__button"
          aria-label={`${t("View")} ${t(project.title)}`}
          onClick={onSelect}
        >
          {content}
        </StarBorder>
      ) : content}
    </article>
  );
}
