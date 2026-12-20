import "./Experience.css";

import aquatLogo from "../../assets/Aquat-logo.png";
import { useLanguage } from "../../i18n/LanguageContext";

function Experience() {
  const { t } = useLanguage();
  const e = t.experience;

  return (
    <section className="experience-section" id="experience">
      <div className="experience-container">

        {/* Section Heading */}
        <div className="experience-heading">
          <span className="section-label">{e.label}</span>

          <h2>
            {e.titleStart} <span>{e.titleHighlight}</span>
          </h2>

          <p>
            {e.intro}
          </p>
        </div>


        {/* Experience Card */}
        <div className="experience-card">

          <div className="experience-main">

            <div className="experience-top">
              <div className="company-logo">
                <img
                  src={aquatLogo}
                  alt="Aquat Food Industries"
                />
              </div>

              <div className="experience-date">
                {e.period}
              </div>
            </div>

            <h3>{e.role}</h3>

            <h4>{e.company}</h4>

            <ul className="experience-points">
              {e.points.map((point) => (
                <li key={point}>{point}</li>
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

      </div>
    </section>
  );
}

export default Experience;
