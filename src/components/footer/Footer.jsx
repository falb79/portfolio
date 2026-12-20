import "./footer.css";
import logo from "../../assets/logo.svg";
import { useLanguage } from "../../i18n/LanguageContext";

function Footer() {
  const { t } = useLanguage();

  return (
    <footer className="footer">
      <div className="footer-container">

        <div className="footer-brand">
          <img
            src={logo}
            alt="Fatima Lajam"
            className="footer-logo"
          />

          <div>
            <h3>{t.footer.name}</h3>
            <p>{t.footer.tagline}</p>
          </div>
        </div>

        <div className="footer-links">
          <a
            href="https://www.linkedin.com/in/fatima-lajam-229352218"
            target="_blank"
            rel="noreferrer"
          >
            LinkedIn
          </a>

          <a
            href="https://github.com/falb79"
            target="_blank"
            rel="noreferrer"
          >
            GitHub
          </a>

          <a href="mailto:fatimalajaam@gmail.com">
            {t.footer.email}
          </a>
        </div>

      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()}</span>
        <span>{t.footer.built}</span>
      </div>
    </footer>
  );
}

export default Footer;