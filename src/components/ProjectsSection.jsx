import { useState, useEffect, useCallback } from "react";
import { MapPin, Building2, Hash, X, ChevronLeft, ChevronRight, ArrowUpRight } from "lucide-react";
import { PROJECTS } from "../data/projects";
import "./ProjectsSection.css";

const STATUS_LABEL = { ongoing: "Ongoing", completed: "Completed" };

function Lightbox({ items, index, onClose, onChange }) {
  const item = items[index];
  const prev = useCallback(
    () => onChange((index - 1 + items.length) % items.length),
    [index, items.length, onChange]
  );
  const next = useCallback(
    () => onChange((index + 1) % items.length),
    [index, items.length, onChange]
  );

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") prev();
      if (e.key === "ArrowRight") next();
    };
    document.addEventListener("keydown", onKey);
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prevOverflow;
    };
  }, [onClose, prev, next]);

  return (
    <div
      className="ssp-lightbox"
      role="dialog"
      aria-modal="true"
      aria-label={item.caption}
      onClick={onClose}
    >
      <button className="ssp-lb-btn ssp-lb-close" onClick={onClose} aria-label="Close">
        <X size={22} />
      </button>
      <button
        className="ssp-lb-btn ssp-lb-prev"
        onClick={(e) => { e.stopPropagation(); prev(); }}
        aria-label="Previous image"
      >
        <ChevronLeft size={26} />
      </button>
      <figure className="ssp-lb-figure" onClick={(e) => e.stopPropagation()}>
        <img src={item.src} alt={item.caption} />
        <figcaption>
          {item.caption}
          <span>{index + 1} / {items.length}</span>
        </figcaption>
      </figure>
      <button
        className="ssp-lb-btn ssp-lb-next"
        onClick={(e) => { e.stopPropagation(); next(); }}
        aria-label="Next image"
      >
        <ChevronRight size={26} />
      </button>
    </div>
  );
}

function ProjectCard({ project }) {
  const [lbIndex, setLbIndex] = useState(null);
  const closeLb = useCallback(() => setLbIndex(null), []);

  return (
    <article className="ssp-card">
      <div className="ssp-card-top">
        <button
          className="ssp-hero"
          onClick={() => setLbIndex(0)}
          aria-label={`View images of ${project.name}`}
        >
          <img src={project.image} alt={project.name} />
          <span className={`ssp-badge ssp-badge-${project.status}`}>
            <span className="ssp-dot" />
            {STATUS_LABEL[project.status]}
            {project.stage ? ` · ${project.stage}` : ""}
          </span>
        </button>

        <div className="ssp-info">
          <p className="ssp-eyebrow">{project.category}</p>
          <h3 className="ssp-title">{project.name}</h3>
          <ul className="ssp-meta">
            <li><MapPin size={14} /> {project.location}</li>
            <li><Building2 size={14} /> {project.client}</li>
            <li><Hash size={14} /> Project {project.projectNo}</li>
          </ul>
          <p className="ssp-summary">{project.summary}</p>
          <div className="ssp-scope">
            {project.scope.map((s) => (
              <span key={s} className="ssp-chip">{s}</span>
            ))}
          </div>
        </div>
      </div>

      <div className="ssp-stats">
        {project.stats.map((s) => (
          <div key={s.label} className="ssp-stat">
            <div className="ssp-stat-value">
              {s.value}<small>{s.unit}</small>
            </div>
            <div className="ssp-stat-label">{s.label}</div>
          </div>
        ))}
      </div>

      <div className="ssp-detail">
        <div>
          <h4 className="ssp-sub">Treatment process</h4>
          <ol className="ssp-steps">
            {project.process.map((p, i) => (
              <li key={p.title}>
                <span className="ssp-step-num">{String(i + 1).padStart(2, "0")}</span>
                <div>
                  <h5>{p.title}</h5>
                  <p>{p.desc}</p>
                </div>
              </li>
            ))}
          </ol>
        </div>
        <div>
          <h4 className="ssp-sub">Design highlights</h4>
          <ul className="ssp-highlights">
            {project.highlights.map((h) => (
              <li key={h}>{h}</li>
            ))}
          </ul>
        </div>
      </div>

      <div className="ssp-gallery">
        <h4 className="ssp-sub">Project gallery</h4>
        <div className="ssp-thumbs">
          {project.gallery.map((g, i) => (
            <button
              key={g.src}
              className="ssp-thumb"
              onClick={() => setLbIndex(i)}
              aria-label={`Open: ${g.caption}`}
            >
              <img src={g.src} alt={g.caption} loading="lazy" />
              <span>{g.caption}</span>
            </button>
          ))}
        </div>
      </div>

      {lbIndex !== null && (
        <Lightbox
          items={project.gallery}
          index={lbIndex}
          onClose={closeLb}
          onChange={setLbIndex}
        />
      )}
    </article>
  );
}

export default function ProjectsSection() {
  const ongoing = PROJECTS.filter((p) => p.status === "ongoing");
  const completed = PROJECTS.filter((p) => p.status === "completed");

  return (
    <section id="projects" className="ssp-section">
      <div className="ssp-wrap">
        <div className="ssp-head">
          <p className="ssp-eyebrow ssp-eyebrow-center">Our work</p>
          <h2 className="ssp-heading">Projects</h2>
          <p className="ssp-lead">
            A look at the work SmartStruct is delivering right now.
          </p>
        </div>

        {ongoing.length > 0 && (
          <div className="ssp-group">
            <h3 className="ssp-group-title">
              <span className="ssp-dot" /> Ongoing projects
            </h3>
            {ongoing.map((p) => <ProjectCard key={p.id} project={p} />)}
          </div>
        )}

        {completed.length > 0 && (
          <div className="ssp-group">
            <h3 className="ssp-group-title">Completed projects</h3>
            {completed.map((p) => <ProjectCard key={p.id} project={p} />)}
          </div>
        )}

        <div className="ssp-cta">
          <a href="#contact" className="ssp-cta-link">
            Have a project in mind? Talk to us <ArrowUpRight size={15} />
          </a>
        </div>
      </div>
    </section>
  );
}
