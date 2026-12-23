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
        <a
          href={links.code}
          className="project-btn project-btn-code"
          target="_blank"
          rel="noopener noreferrer"
        >
          <svg viewBox="0 0 16 16" width="17" height="17" aria-hidden="true">
            <path
              fill="currentColor"
              d="M8 0C3.58 0 0 3.58 0 8c0 3.54 2.29 6.53 5.47 7.59.4.07.55-.17.55-.38 0-.19-.01-.82-.01-1.49-2.01.37-2.53-.49-2.69-.94-.09-.23-.48-.94-.82-1.13-.28-.15-.68-.52-.01-.53.63-.01 1.08.58 1.23.82.72 1.21 1.87.87 2.33.66.07-.52.28-.87.51-1.07-1.78-.2-3.64-.89-3.64-3.95 0-.87.31-1.59.82-2.15-.08-.2-.36-1.02.08-2.12 0 0 .67-.21 2.2.82.64-.18 1.32-.27 2-.27.68 0 1.36.09 2 .27 1.53-1.04 2.2-.82 2.2-.82.44 1.1.16 1.92.08 2.12.51.56.82 1.27.82 2.15 0 3.07-1.87 3.75-3.65 3.95.29.25.54.73.54 1.48 0 1.07-.01 1.93-.01 2.2 0 .21.15.46.55.38A8.013 8.013 0 0016 8c0-4.42-3.58-8-8-8z"
            />
          </svg>
          {t.projects.code}
        </a>
      )}
    </div>
  );
}

// "Read more" panel. It is always in the page and slides open/closed smoothly
// (grid rows 0fr -> 1fr), so the card grows and shrinks instead of jumping.
export function ProjectDetails({ project, open, onTransitionEnd }) {
  const { t } = useLanguage();

  return (
    <div
      className={`project-details-wrap ${open ? "open" : ""}`}
      aria-hidden={!open}
      onTransitionEnd={(event) => {
        if (event.target === event.currentTarget) onTransitionEnd?.();
      }}
    >
      <div className="project-details-inner">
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
      </div>
    </div>
  );
}

function ProjectCard({ project }) {
  const [open, setOpen] = useState(false);
  // stays true until the closing slide ends, so the card next to it
  // does not jump while this one shrinks back
  const [expanded, setExpanded] = useState(false);
  const { t } = useLanguage();
  const hasDetails = Boolean(project.problem || (project.features && project.features.length));

  return (
    <article className={`project-card ${open || expanded ? "project-card-expanded" : ""}`}>
      <div className="project-image-wrapper">
        {project.image && project.frame ? (
          <div className={`shot-frame shot-frame-${project.frame}`}>
            {project.frame !== "phone" && (
              <div className="shot-bar" aria-hidden="true">
                <span></span><span></span><span></span>
              </div>
            )}
            <img
              src={project.image}
              alt={project.title}
              className="project-image"
              loading="lazy"
              decoding="async"
              style={project.imagePosition ? { objectPosition: project.imagePosition } : undefined}
            />
          </div>
        ) : project.image ? (
          <img src={project.image} alt={project.title} className="project-image" loading="lazy" decoding="async" />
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

        {(project.awardLabel || project.statusLabel) && (
            <div className={`project-badges ${project.badgeLow ? "project-badges-low" : ""}`}>
              {project.awardLabel && (
                <span className="award-badge">
                  <svg viewBox="0 0 24 24" width="14" height="14" aria-hidden="true">
                    <path fill="currentColor" d="M7 3h10v2h3v3a4 4 0 0 1-4 4h-.35A5 5 0 0 1 13 14.9V17h3v2H8v-2h3v-2.1A5 5 0 0 1 8.35 12H8a4 4 0 0 1-4-4V5h3V3Zm0 4H6v1a2 2 0 0 0 1 1.73V7Zm10 0v2.73A2 2 0 0 0 18 8V7h-1Z"/>
                  </svg>
                  {project.awardLabel}
                </span>
              )}
              {project.statusLabel && (
                <span className="status-badge">{project.statusLabel}</span>
              )}
            </div>
          )}
      </div>

      <div className="project-content">
        <h3>{project.title}</h3>

        <p className="project-description">{project.description}</p>

        <div className="technology-list">
          {project.technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>

        {hasDetails && (
          <ProjectDetails project={project} open={open} onTransitionEnd={() => setExpanded(open)} />
        )}

        <div className="project-footer">
          <ProjectLinks links={project.links} />

          {hasDetails && (
            <button
              type="button"
              aria-expanded={open}
              className="details-btn"
              onClick={() => {
                const noMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
                if (!open || noMotion) setExpanded(!open);
                setOpen(!open);
              }}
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
