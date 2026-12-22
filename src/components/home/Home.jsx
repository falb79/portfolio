import './home.css'
import { FaLinkedin, FaGithub } from 'react-icons/fa'
import { FiArrowRight } from 'react-icons/fi'
import smailLogo from '../../assets/proof/smail.webp'
import gdgLogo from '../../assets/proof/gdg.webp'
import fakhrLogo from '../../assets/proof/fakhr.webp'
import riotLogo from '../../assets/proof/riot.webp'
import shatibiLogo from '../../assets/proof/shatibi.webp'
import { useLanguage } from '../../i18n/LanguageContext'
import LogoMorph from './LogoMorph'

const volunteerLogos = [smailLogo, gdgLogo, fakhrLogo, riotLogo, shatibiLogo]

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
            <a href="#projects" className="hero-btn primary-btn">
              {t.hero.workButton}
              <span className="btn-arrow"><FiArrowRight /></span>
            </a>
            <span className="hero-icons">
              <a href="https://github.com/falb79" className="hero-icon" target="_blank" rel="noopener noreferrer" aria-label="GitHub"><FaGithub /></a>
              <a href="https://www.linkedin.com/in/fatima-lajam-229352218" className="hero-icon" target="_blank" rel="noopener noreferrer" aria-label="LinkedIn"><FaLinkedin /></a>
            </span>
          </div>

          <a href="#volunteering" className="hero-proof">
            <span className="proof-logos">
              {volunteerLogos.map((logo) => (
                <img key={logo} src={logo} alt="" />
              ))}
            </span>
            <span className="proof-text">
              <strong>{t.hero.volunteerHours}</strong>
              <span>{t.hero.volunteerOrgs}</span>
            </span>
          </a>
        </div>

        <LogoMorph />

      </div>
    </section>
  )
}

export default Home
