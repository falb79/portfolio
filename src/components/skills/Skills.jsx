import "./Skills.css";
import { useLanguage } from "../../i18n/LanguageContext";
import { SiPython, SiFlask, SiJavascript, SiNodedotjs, SiReact, SiMysql, SiGit, SiHtml5, SiFlutter, SiSupabase, SiFigma } from "react-icons/si";
import { FaJava, FaWindows } from "react-icons/fa";
import { MdSupportAgent, MdVpnLock, MdConfirmationNumber } from "react-icons/md";

/* Small brand-style marks for Microsoft tools that have no icon in react-icons */
const M365 = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <rect x="1" y="1" width="6.5" height="6.5" fill="#f25022" />
    <rect x="8.5" y="1" width="6.5" height="6.5" fill="#7fba00" />
    <rect x="1" y="8.5" width="6.5" height="6.5" fill="#00a4ef" />
    <rect x="8.5" y="8.5" width="6.5" height="6.5" fill="#ffb900" />
  </svg>
);
const SharePoint = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <circle cx="9.5" cy="5.5" r="4.5" fill="#036c70" />
    <circle cx="12" cy="10.5" r="3.5" fill="#1a9ba1" />
    <rect x="1" y="4" width="9" height="9" rx="1.5" fill="#03787c" />
    <text x="5.5" y="11.3" textAnchor="middle" fontSize="7.5" fontWeight="700" fill="#fff" fontFamily="Arial, sans-serif">S</text>
  </svg>
);
const PowerBI = () => (
  <svg viewBox="0 0 16 16" aria-hidden="true">
    <rect x="2" y="7" width="3.4" height="8" rx="1" fill="#f2c811" />
    <rect x="6.3" y="4" width="3.4" height="11" rx="1" fill="#e8b10b" />
    <rect x="10.6" y="1" width="3.4" height="14" rx="1" fill="#c99500" />
  </svg>
);

const groups = [
  {
    key: "it",
    items: [
      { name: "IT Support", icon: <MdSupportAgent color="#6a3fa0" /> },
      { name: "Windows & Domain", icon: <FaWindows color="#0078d4" /> },
      { name: "Microsoft 365", icon: <M365 /> },
      { name: "VPN & MFA", icon: <MdVpnLock color="#2e7d5b" /> },
      { name: "SharePoint", icon: <SharePoint /> },
      { name: "Power BI", icon: <PowerBI /> },
      { name: "IT Ticketing", icon: <MdConfirmationNumber color="#6a3fa0" /> },
    ],
  },
  {
    key: "dev",
    items: [
      { name: "HTML & CSS", icon: <SiHtml5 color="#e34f26" /> },
      { name: "JavaScript", icon: <SiJavascript color="#e9c600" /> },
      { name: "React", icon: <SiReact color="#149eca" /> },
      { name: "Node.js", icon: <SiNodedotjs color="#5fa04e" /> },
      { name: "Python", icon: <SiPython color="#3776ab" /> },
      { name: "Flask", icon: <SiFlask color="#1f1f24" /> },
      { name: "Java", icon: <FaJava color="#e76f00" /> },
      { name: "MySQL", icon: <SiMysql color="#4479a1" /> },
      { name: "Flutter", icon: <SiFlutter color="#02569b" /> },
      { name: "Supabase", icon: <SiSupabase color="#3ecf8e" /> },
      { name: "Figma", icon: <SiFigma color="#f24e1e" /> },
      { name: "Git", icon: <SiGit color="#f05032" /> },
    ],
  },
];

function Skills() {
  const { t } = useLanguage();
  return (
    <section className="skills-section" id="skills">
      <div className="skills-container">
        <div className="skills-heading">
          <span className="section-label">{t.skills.label}</span>
          <h2>
            {t.skills.titleStart} <span>{t.skills.titleHighlight}</span>
          </h2>
          {/* intro line removed on purpose; text kept in content.js (skills.intro) */}
        </div>
        <div className="skills-panel">
          {groups.map((g) => (
            <div className="skills-group" key={g.key}>
              <h3>{t.skills.groups[g.key]}</h3>
              <ul className="skills-pills">
                {g.items.map((s) => (
                  <li key={s.name} dir="ltr">
                    <span className="skill-icon">{s.icon}</span>
                    {s.name}
                  </li>
                ))}
              </ul>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
export default Skills;
