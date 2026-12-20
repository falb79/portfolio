import { useRef, useState } from "react";
import "./Projects.css";

import ProjectCard from "./ProjectCard";
import { useLanguage } from "../../i18n/LanguageContext";

import fakeRevealImage from "../../assets/Fakereveal.png";
import UJRide from "../../assets/UJRide.png";
import Thabbet from "../../assets/Thabbet.png";
import Waves from "../../assets/Wavess.png";
import UJEvents from "../../assets/UJEvents.png";
import smailSite from "../../assets/smail-site.jpg";

// Text for every project (title, overview, "what I did") is in src/i18n/content.js,
// matched by id. Links: "view" = demo / prototype / poster / presentation, "code" = GitHub.
const projects = [
  {
    id: 7,
    categories: ["data"],
    technologies: ["Remote Sensing", "Explainable AI", "Satellite Imagery"],
    image: null,
    cover: "MinerX",
    award: true,
    links: {
      view: "https://minerx-geo-ai-55772-48606.lovable.app/",
    },
  },
  {
    id: 1,
    categories: ["dev", "data"],
    technologies: ["Python", "Flask", "Machine Learning"],
    image: fakeRevealImage,
    links: {
      view: "https://canva.link/l1vpjdvqvrp0a3h",
      code: "https://github.com/falb79/Fake-Reveal",
    },
  },
  {
    id: 11,
    categories: ["dev", "data"],
    technologies: ["JavaScript", "Node.js", "Gemini API"],
    image: null,
    cover: "تقييم",
    coverStyle: "taqeem",
    links: {
      code: "https://github.com/falb79/Maps-Review-Summarizer",
    },
  },
  {
    id: 8,
    categories: ["dev"],
    technologies: ["HTML", "CSS", "JavaScript"],
    image: smailSite,
    links: {
      view: "https://smail.org.sa/",
    },
  },
  {
    id: 10,
    categories: ["dev"],
    technologies: ["JavaScript", "Supabase", "HTML/CSS"],
    image: null,
    cover: "FIT",
    coverStyle: "fitness",
    links: {},
  },
  {
    id: 9,
    categories: ["dev"],
    technologies: ["Flutter", "Dart", "CustomPainter"],
    image: null,
    cover: "بك نحيا",
    coverStyle: "sunrise",
    links: {},
  },
  {
    id: 4,
    categories: ["dev"],
    technologies: ["JavaScript", "Node.js", "MySQL"],
    image: Waves,
    links: {
      view: "https://canva.link/l7pwhsxqwx01qrp",
      code: "https://github.com/falb79/WavesWebsite",
    },
  },
  {
    id: 6,
    categories: ["dev"],
    technologies: ["Java", "MySQL"],
    image: UJEvents,
    links: {
      view: "https://canva.link/agvqner31aub3ui",
      code: "https://github.com/LUJxAIN/oop2_project",
    },
  },
  {
    id: 2,
    categories: ["design"],
    technologies: ["Figma", "UI/UX", "Prototyping"],
    image: UJRide,
    links: {
      view: "https://canva.link/y4rtw98g64w2stl",
    },
  },
  {
    id: 5,
    categories: ["design"],
    technologies: ["Figma", "UI/UX", "Gamification"],
    image: Thabbet,
    links: {
      view: "https://www.figma.com/proto/tNg3GbeEKiUDItoQLSWDKq/%D8%AA%D8%B7%D8%A8%D9%8A%D9%82-%D8%AB%D8%A8%D8%AA?node-id=0-1&t=dBPLpN9RphWVya8c-1",
    },
  },
  {
    id: 3,
    categories: ["data"],
    technologies: ["Python", "NLP", "Data Analysis"],
    image: null,
    cover: "NLP",
    links: {},
  },
];

const categories = ["all", "dev", "data", "design"];

function Projects() {
  const [activeCategory, setActiveCategory] = useState("all");
  const [showAll, setShowAll] = useState(false);
  const sectionRef = useRef(null);
  const { t } = useLanguage();

  const filteredProjects =
    activeCategory === "all"
      ? projects
      : projects.filter((project) => project.categories.includes(activeCategory));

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

          <p>{t.projects.intro}</p>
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
                  ? projects.length
                  : projects.filter((p) => p.categories.includes(category)).length}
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
                if (showAll) {
                  sectionRef.current?.scrollIntoView({ behavior: "smooth", block: "start" });
                }
                setShowAll(!showAll);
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
