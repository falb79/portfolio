import { useRef, useState } from "react";
import { FiChevronDown } from "react-icons/fi";
import "./Experience.css";

import aquatLogo from "../../assets/Aquat-logo.png";
import { useLanguage } from "../../i18n/LanguageContext";

/* "**text**" inside a point = the key phrase, shown in bold */
const withHighlights = (text) =>
  text.split("**").map((part, i) =>
    i % 2 === 1 ? <strong key={i}>{part}</strong> : part
  );

function Experience() {
  const { t } = useLanguage();
  const e = t.experience;
  const [open, setOpen] = useState(false);
  const cardRef = useRef(null);

  // The first point is always visible; the rest opens with the arrow
  const [firstPoint, ...otherPoints] = e.points;

  const toggle = () => {
    // Closing from the bottom of a long card: go back to its top first,
    // so the visitor is not left further down the page
    if (open && cardRef.current.getBoundingClientRect().top < 0) {
      const phone = window.matchMedia("(max-width: 900px)").matches;
      cardRef.current.scrollIntoView({ behavior: phone ? "instant" : "smooth", block: "start" });
    }
    setOpen(!open);
  };

  return (
    <section className="experience-section" id="experience">
      <div className="experience-container">

        {/* Section Heading */}
        <div className="experience-heading">
          <span className="section-label">{e.label}</span>

          <h2>
            {e.titleStart} <span>{e.titleHighlight}</span>
          </h2>
          {/* intro line removed on purpose; text kept in content.js (experience.intro) */}
        </div>


        {/* Experience Card */}
        <div className="experience-card" ref={cardRef}>

          <div className="experience-main">

            <div className="experience-top">
              <div className="company-logo">
                <img
                  src={aquatLogo}
                  alt="Aquat Food Industries"
                  loading="lazy"
                  decoding="async"
                />
              </div>

              <div className="experience-date">
                {e.period}
              </div>
            </div>

            <h3>{e.role}</h3>

            <h4>{e.company}</h4>

            <ul className="experience-points">
              <li>{withHighlights(firstPoint)}</li>
            </ul>

            <div
              className={`experience-more ${open ? "open" : ""}`}
              id="experience-more"
              aria-hidden={!open}
            >
              <div className="experience-more-inner">
                <ul className="experience-points">
                  {otherPoints.map((point) => (
                    <li key={point}>{withHighlights(point)}</li>
                  ))}
                </ul>

                <div className="experience-skills">
                  <span className="experience-label">
                    {e.skillsLabel}
                  </span>

                  <div className="experience-tags">
                    {e.tags.map((tag) => (
                      <span key={tag}>{tag}</span>
                    ))}
                  </div>
                </div>
              </div>
            </div>

            <button
              type="button"
              className="experience-toggle"
              aria-expanded={open}
              aria-controls="experience-more"
              onClick={toggle}
            >
              {open ? e.showLess : e.showMore}
              <FiChevronDown aria-hidden="true" />
            </button>

          </div>

        </div>

      </div>
    </section>
  );
}

export default Experience;
