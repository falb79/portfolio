import { useRef, useState } from "react";
import { flushSync } from "react-dom";
import "./Projects.css";

import ProjectCard from "./ProjectCard";
import { useLanguage } from "../../i18n/LanguageContext";

import fakeRevealImage from "../../assets/Fakereveal.webp";
import UJRide from "../../assets/UJRide.webp";
import Thabbet from "../../assets/Thabbet.webp";
import Waves from "../../assets/waves.webp";
import UJEvents from "../../assets/ujevents-app.jpg";
import minerxSite from "../../assets/minerx-site.jpg";
import clubSite from "../../assets/club-site.jpg";
import taqeemShot from "../../assets/taqeem-shot.jpg";
import bikNahya from "../../assets/biknahya.jpg";
import smailSite from "../../assets/smail-site.jpg";

// Text for every project (title, overview, "what I did") is in src/i18n/content.js,
// matched by id.
// frame: "browser" | "window" | "phone" shows the screenshot inside a simple frame.
// Links: "view" = demo / prototype / poster / presentation, "code" = GitHub.
const projects = [
  {
    id: 1,
    categories: ["ai", "web"],
    technologies: ["Python", "PyTorch", "Deep Learning"],
    image: fakeRevealImage,
    frame: "browser",
    links: {
      view: "https://canva.link/l1vpjdvqvrp0a3h",
      code: "https://github.com/falb79/Fake-Reveal/tree/Phase2",
    },
  },
  {
    id: 8,
    categories: ["web"],
    technologies: ["HTML", "CSS", "JavaScript"],
    image: smailSite,
    frame: "browser",
    imagePosition: "left top",
    links: {
      view: "https://smail.org.sa/",
      code: "https://github.com/Saudi-Medical-AI-Lab/smail",
    },
  },
  {
    id: 9,
    categories: ["apps"],
    technologies: ["Flutter", "Dart", "CustomPainter"],
    image: bikNahya,
    cover: "بك نحيا",
    coverStyle: "sunrise",
    links: {
      code: "https://github.com/falb79/bik_nahya",
    },
  },
  {
    id: 7,
    categories: ["ai"],
    technologies: ["Remote Sensing", "Explainable AI", "Satellite Imagery"],
    image: minerxSite,
    frame: "browser",
    cover: "MinerX",
    award: true,
    links: {
    },
  },
  {
    id: 11,
    categories: ["ai"],
    technologies: ["JavaScript", "Node.js", "Gemini API"],
    image: taqeemShot,
    frame: "browser",
    cover: "تقييم",
    coverStyle: "taqeem",
    links: {
      code: "https://github.com/falb79/Maps-Review-Summarizer",
    },
  },
  {
    id: 10,
    categories: ["web"],
    technologies: ["JavaScript", "Supabase", "HTML/CSS"],
    // Screenshot with the club's name, logo and photos removed
    image: clubSite,
    frame: "browser",
    cover: "FIT",
    coverStyle: "fitness",
    links: {},
  },
  {
    id: 2,
    categories: ["apps"],
    technologies: ["Figma", "UI/UX", "Prototyping"],
    image: UJRide,
    badgeLow: true, // keeps the badge off the UJRide logo on small English screens
    links: {
      view: "https://www.figma.com/proto/HaIG5GFONPft4U7rJs7HQz/UJRide?scaling=scale-down&content-scaling=fixed&page-id=0%3A1&node-id=216-822&starting-point-node-id=216%3A822&show-proto-sidebar=0",
    },
  },
  {
    id: 5,
    categories: ["apps"],
    technologies: ["Figma", "UI/UX", "Gamification"],
    image: Thabbet,
    links: {
      view: "https://www.figma.com/proto/tNg3GbeEKiUDItoQLSWDKq/%D8%AA%D8%B7%D8%A8%D9%8A%D9%82-%D8%AB%D8%A8%D8%AA?node-id=0-1&t=dBPLpN9RphWVya8c-1",
    },
  },
  {
    id: 4,
    categories: ["web"],
    technologies: ["JavaScript", "Node.js", "MySQL"],
    image: Waves,
    frame: "browser",
    links: {
      view: "https://canva.link/l7pwhsxqwx01qrp",
      code: "https://github.com/falb79/WavesWebsite",
    },
  },
  {
    id: 6,
    categories: ["apps"],
    technologies: ["Java", "Java Swing", "MySQL"],
    image: UJEvents,
    frame: "window",
    imagePosition: "center",
    links: {
      view: "https://canva.link/agvqner31aub3ui",
    },
  },
  {
    id: 3,
    categories: ["ai"],
    technologies: ["Python", "NLP", "Data Analysis"],
    // Hidden for now. Change to false (or delete this line) to show it again.
    hidden: true,
    image: null,
    cover: "NLP",
    links: {},
  },
];

const visibleProjects = projects.filter((project) => !project.hidden);

const categories = ["all", "web", "apps", "ai"];

function Projects() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [showAll, setShowAll] = useState(false);
  const sectionRef = useRef(null);
  const { t } = useLanguage();

  const filteredProjects =
    activeCategory === "all"
      ? visibleProjects
      : visibleProjects.filter((project) => project.categories.includes(activeCategory));

  return (
    <section className="projects-section" id="projects" ref={sectionRef}>
      <div className="projects-container">

        <div className="projects-heading">
          <div>
            <span className="section-label">{t.projects.label}</span>

            <h2>
              {t.projects.titleStart} <span>{t.projects.titleHighlight}</span>
            </h2>
          </div>
          {/* intro line removed on purpose; text kept in content.js (projects.intro) */}
        </div>

        <div className="project-filters">
          {categories.map((category) => (
            <button
              key={category}
              type="button"
              className={activeCategory === category ? "filter-btn active" : "filter-btn"}
              onClick={() => {
                setActiveCategory(category);
                setShowAll(false);
              }}
            >
              <bdi>{t.projects.categories[category]}</bdi>
              <span className="filter-count">
                {category === "all"
                  ? visibleProjects.length
                  : visibleProjects.filter((p) => p.categories.includes(category)).length}
              </span>
            </button>
          ))}
        </div>

        <div className={`projects-grid ${showAll ? "" : "projects-grid-collapsed"}`}>
          {filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={{ ...project, ...t.projects.items[project.id] }}
            />
          ))}
        </div>

        {/* Collapsed: 4 cards on desktop, 2 on mobile (see Projects.css) */}
        {filteredProjects.length > 2 && (
          <div
            className={`projects-more ${filteredProjects.length <= 4 ? "projects-more-mobile-only" : ""}`}
          >
            <button
              type="button"
              className="projects-more-btn"
              aria-expanded={showAll}
              onClick={() => {
                if (!showAll) {
                  setShowAll(true);
                  return;
                }
                // Close the extra cards first, then go back to the section.
                // Phones lose a smooth scroll when the page gets shorter under
                // it, so they jump straight there.
                flushSync(() => setShowAll(false));
                const phone = window.matchMedia("(max-width: 900px)").matches;
                sectionRef.current?.scrollIntoView({
                  behavior: phone ? "instant" : "smooth",
                  block: "start",
                });
              }}
            >
              {showAll ? t.projects.showLess : t.projects.showMore}
            </button>
          </div>
        )}

      </div>
    </section>
  );
}

export default Projects;
