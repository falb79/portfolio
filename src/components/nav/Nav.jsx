
import { useState } from "react";
import "./nav.css";
import Logo from "../../assets/logo.svg";
import { useLanguage } from "../../i18n/LanguageContext";

function Nav() {
  const [menuOpen, setMenuOpen] = useState(false);
  const { t, toggleLanguage } = useLanguage();

  const closeMenu = () => setMenuOpen(false);

  return (
    <nav className="navbar">
      <div className="nav-container">

        <a href="#home" className="brand" onClick={closeMenu} aria-label={t.nav.name}>
          <img
            src={Logo}
            alt={t.nav.name}
            className="logo"
          />
        </a>

        <div className="nav-actions">
        <button
          type="button"
          className="lang-toggle"
          onClick={() => {
            toggleLanguage();
            closeMenu();
          }}
          aria-label={t.nav.switchLabel}
        >
          {t.nav.switchTo}
        </button>

        <button
          className={`menu-toggle ${menuOpen ? "open" : ""}`}
          type="button"
          aria-label={menuOpen ? t.nav.closeMenu : t.nav.openMenu}
          aria-expanded={menuOpen}
          aria-controls="nav-links"
          onClick={() => setMenuOpen(!menuOpen)}
        >
          <span></span>
          <span></span>
          <span></span>
        </button>
        </div>

        <div
          className={`nav-links ${menuOpen ? "active" : ""}`}
          id="nav-links"
        >
          <a href="#home" onClick={closeMenu}>{t.nav.home}</a>
          <a href="#about" onClick={closeMenu}>{t.nav.about}</a>
          <a href="#projects" onClick={closeMenu}>{t.nav.projects}</a>
          <a href="#skills" onClick={closeMenu}>{t.nav.skills}</a>
          <a href="#experience" onClick={closeMenu}>{t.nav.experience}</a>
          <a href="#volunteering" onClick={closeMenu}>{t.nav.volunteering}</a>
          <a href="#contact" onClick={closeMenu}>{t.nav.contact}</a>
        </div>

      </div>
    </nav>
  );
}

export default Nav;



