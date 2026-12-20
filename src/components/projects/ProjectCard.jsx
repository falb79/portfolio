import { useState } from "react";
import "./ProjectCard.css";
import { useLanguage } from "../../i18n/LanguageContext";

export function ProjectLinks({ links }) {
  const { t } = useLanguage();
  if (!links.view && !links.code) return null;

  return (
    <div className="project-links">
      {links.view && (
        <a href={links.view} className="project-btn project-btn-main" target="_blank" rel="noopener noreferrer">
          {t.projects.viewProject}
        </a>
      )}
      {links.code && (
        <a href={links.code} className="project-btn project-btn-code" target="_blank" rel="noopener noreferrer">
          {t.projects.code}
        </a>
      )}
    </div>
  );
}

export function ProjectDetails({ project, open }) {
  const { t } = useLanguage();
  if (!open) return null;

  return (
    <div className="project-details">
      {project.problem && (
        <div>
          <h4>{t.projects.problemLabel}</h4>
          <p>{project.problem}</p>
        </div>
      )}
      {project.features && project.features.length > 0 && (
        <div>
          <h4>{t.projects.featuresLabel}</h4>
          <ul>
            {project.features.map((feature) => (
              <li key={feature}>{feature}</li>
            ))}
          </ul>
        </div>
      )}
    </div>
  );
}

function ProjectCard({ project }) {
  const [open, setOpen] = useState(false);
  const { t } = useLanguage();
  const hasDetails = Boolean(project.problem || (project.features && project.features.length));

  return (
    <article className={`project-card ${open ? "project-card-expanded" : ""}`}>
      <div className="project-image-wrapper">
        {project.image ? (
          <img src={project.image} alt={project.title} className="project-image" />
        ) : (
          <div
            className={`project-cover ${project.award ? "project-cover-dark" : ""} ${
              project.coverStyle ? `project-cover-${project.coverStyle}` : ""
            }`}
            aria-hidden="true"
          >
            <span>{project.cover}</span>
          </div>
        )}

        {project.statusLabel && (
          <span className="status-badge">{project.statusLabel}</span>
        )}

        {project.awardLabel && (
          <span className="award-badge">
            <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
              <path fill="currentColor" d="M7 3h10v2h3v3a4 4 0 0 1-4 4h-.35A5 5 0 0 1 13 14.9V17h3v2H8v-2h3v-2.1A5 5 0 0 1 8.35 12H8a4 4 0 0 1-4-4V5h3V3Zm0 4H6v1a2 2 0 0 0 1 1.73V7Zm10 0v2.73A2 2 0 0 0 18 8V7h-1Z"/>
            </svg>
            {project.awardLabel}
          </span>
        )}
      </div>

      <div className="project-content">
        <div className="project-categories">
          {project.categories.map((category) => (
            <span key={category}>{t.projects.categories[category]}</span>
          ))}
        </div>

        <h3>{project.title}</h3>

        <p className="project-description">{project.description}</p>

        <div className="technology-list">
          {project.technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>

        <ProjectDetails project={project} open={open} />

        <div className="project-footer">
          <ProjectLinks links={project.links} />

          {hasDetails && (
            <button
              type="button"
              aria-expanded={open}
              className="details-btn"
              onClick={() => setOpen(!open)}
            >
              {open ? t.projects.readLess : t.projects.readMore}
            </button>
          )}
        </div>
      </div>
    </article>
  );
}

export default ProjectCard;
