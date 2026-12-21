import './home.css'
import { FaLinkedin, FaGithub } from 'react-icons/fa'
import { useLanguage } from '../../i18n/LanguageContext'
import LogoMorph from './LogoMorph'

function Home() {
  const { t } = useLanguage()

  return (
    <section className="hero" id="home">
      <div className="hero-split">

        <div className="hero-text">
          <p className="hero-intro">{t.hero.intro}</p>

          <h1>
            {t.hero.firstName} <span>{t.hero.lastName}</span>
          </h1>

          <p className="hero-description">
            {t.hero.description}
          </p>

          <div className="hero-buttons">
            <a href="#contact" className="hero-btn primary-btn">
              {t.hero.contactButton}
            </a>
            <span className="hero-icons">
              <a href="https://www.linkedin.com/in/fatima-lajam-229352218" className="hero-icon" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
              <a href="https://github.com/falb79" className="hero-icon" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub /></a>
            </span>
          </div>
        </div>

        <LogoMorph />

      </div>
    </section>
  )
}

export default Home
