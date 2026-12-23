import { useEffect, useRef, useState } from 'react'
import { FiAward, FiMapPin, FiCode, FiCpu, FiServer } from 'react-icons/fi'
import { useLanguage } from '../../i18n/LanguageContext'
import './About.css'

/* =========================
   ABOUT
   A wide card (open to work, city, her paragraph) next to a
   narrower "Focus" card with her three areas.
   The focus icons light up and move one after the other (About.css),
   only while the card is on screen.
   Text lives in i18n/content.js (about).
========================= */

const focusIcons = [FiCode, FiCpu, FiServer]

function About() {
  const { t } = useLanguage()
  const a = t.about
  const focusRef = useRef(null)
  const [inView, setInView] = useState(false)

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => setInView(entry.isIntersecting),
      { threshold: 0.3 }
    )
    observer.observe(focusRef.current)
    return () => observer.disconnect()
  }, [])

  return (
    <section className="about-section" id="about">
      <div className="about-container">
        <div className="about-heading">
          <span className="section-label">{a.label}</span>
          <h2>{a.titleStart} <span>{a.titleHighlight}</span></h2>
        </div>

        <div className="about-cards">
          <article className="about-card about-main">
            <div className="about-meta">
              <span className="about-badge">
                <FiAward aria-hidden="true" />
                {a.badge}
              </span>
              <span className="about-location">
                <FiMapPin aria-hidden="true" />
                {a.location}
              </span>
            </div>

            <p className="about-lead">
              {a.text.map((part, i) =>
                typeof part === 'string' ? part : <strong key={i}>{part.highlight}</strong>
              )}
            </p>
          </article>

          <aside className={`about-card about-focus ${inView ? 'playing' : ''}`} ref={focusRef}>
            <span className="about-focus-title">{a.focusTitle}</span>
            <ul>
              {a.focus.map((item, i) => {
                const Icon = focusIcons[i]
                return (
                  <li key={i} style={{ '--turn': `${i}s` }}>
                    <span className="focus-icon" aria-hidden="true"><Icon /></span>
                    <span className="focus-text">
                      <span className="focus-name">{item.name}</span>
                      <span className="focus-note">{item.note}</span>
                    </span>
                  </li>
                )
              })}
            </ul>
          </aside>
        </div>
      </div>
    </section>
  )
}

export default About
