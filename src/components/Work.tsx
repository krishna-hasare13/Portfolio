import "./styles/Work.css";
import { useEffect, useRef, useState } from "react";
import WorkImage from "./WorkImage";
import { FaGithub, FaLink } from "react-icons/fa6";
import { MdKeyboardArrowRight } from "react-icons/md";

interface ProjectLink {
  label: string;
  url: string;
  icon: "github" | "live";
}

interface Project {
  name: string;
  category: string;
  tools: string;
  image: string;
  primaryLink: string;
  links: ProjectLink[];
}

const projects: Project[] = [
  {
    name: "VECTRA",
    category: "Warehouse Management System",
    tools:
      "React, TypeScript, Django REST Framework, PostgreSQL, Simple JWT, TanStack Query, Playwright — 5×5 warehouse grid, RBAC & atomic locking",
    image: "/images/vectra.webp",
    primaryLink: "https://vectra-ui-three.vercel.app",
    links: [
      {
        label: "Live App",
        url: "https://vectra-ui-three.vercel.app",
        icon: "live",
      },
      {
        label: "Frontend",
        url: "https://github.com/krishna-hasare13/vectra-ui",
        icon: "github",
      },
      {
        label: "Backend",
        url: "https://github.com/krishna-hasare13/vectra-api",
        icon: "github",
      },
    ],
  },
  {
    name: "Cresem AI",
    category: "AI Credit Intelligence & Risk Assessment",
    tools:
      "Agentic AI, Multi-Agent Systems, Financial Analytics, Explainable AI, Credit Risk Assessment — 70% manual review reduction",
    image: "/images/cresem.webp",
    primaryLink: "https://cresem.asenra.in",
    links: [
      {
        label: "Live Link",
        url: "https://cresem.asenra.in",
        icon: "live",
      },
    ],
  },
  {
    name: "AURA-ICU",
    category: "ICU Mortality Risk Prediction",
    tools:
      "Python, LightGBM, Streamlit, scikit-learn, Plotly, MIMIC-IV v3.1 — Targeted Lab Staleness (AUROC 0.8559 vs 0.8527 at 24h)",
    image: "/images/aura-icu.webp",
    primaryLink: "https://github.com/krishna-hasare13/ICU_Mortality_Prediction",
    links: [
      {
        label: "GitHub",
        url: "https://github.com/krishna-hasare13/ICU_Mortality_Prediction",
        icon: "github",
      },
      {
        label: "Live Demo",
        url: "https://aura-icu.streamlit.app",
        icon: "live",
      },
    ],
  },
];

const Work = () => {
  const workFlexRef = useRef<HTMLDivElement>(null);
  const [canScrollLeft, setCanScrollLeft] = useState(false);
  const [canScrollRight, setCanScrollRight] = useState(true);

  const updateScrollButtons = () => {
    const workFlex = workFlexRef.current;
    if (!workFlex) return;

    setCanScrollLeft(workFlex.scrollLeft > 1);
    setCanScrollRight(
      workFlex.scrollLeft + workFlex.clientWidth < workFlex.scrollWidth - 1
    );
  };

  useEffect(() => {
    updateScrollButtons();
    window.addEventListener("resize", updateScrollButtons);

    return () => window.removeEventListener("resize", updateScrollButtons);
  }, []);

  const scrollProjects = (direction: "left" | "right") => {
    const workFlex = workFlexRef.current;
    if (!workFlex) return;

    workFlex.scrollBy({
      left: direction === "right" ? workFlex.clientWidth : -workFlex.clientWidth,
      behavior: "smooth",
    });
  };

  return (
    <div className="work-section" id="work">
      <div className="work-container section-container">
        <h2>
          My <span>Work</span>
        </h2>
        <div
          className="work-flex"
          ref={workFlexRef}
          onScroll={updateScrollButtons}
        >
          {projects.map((project, index) => (
            <div className="work-box" key={project.name}>
              <div className="work-info">
                <div className="work-title">
                  <h3>0{index + 1}</h3>

                  <div>
                    <h4>{project.name}</h4>
                    <p>{project.category}</p>
                  </div>
                </div>
                <h4>Tools and features</h4>
                <p>{project.tools}</p>
              </div>
              <WorkImage
                image={project.image}
                alt={`${project.name} — ${project.category}`}
                link={project.primaryLink}
              />
              <div
                className="work-links"
                style={{ display: "flex", flexWrap: "wrap", gap: "18px" }}
              >
                {project.links.map((item) => (
                  <a
                    key={item.label}
                    href={item.url}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="work-link-btn"
                    data-cursor="disable"
                  >
                    {item.icon === "live" ? <FaLink /> : <FaGithub />}{" "}
                    {item.label}
                  </a>
                ))}
              </div>
            </div>
          ))}
          {canScrollLeft && (
            <button
              className="work-next-btn work-prev-btn"
              type="button"
              onClick={() => scrollProjects("left")}
              aria-label="Show previous project"
            >
              <MdKeyboardArrowRight />
            </button>
          )}
          {canScrollRight && (
            <button
              className="work-next-btn"
              type="button"
              onClick={() => scrollProjects("right")}
              aria-label="Show next project"
            >
              <MdKeyboardArrowRight />
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default Work;
