import { useState } from "react";
import { ArrowUpRight, Github } from "lucide-react";
import { projects } from "../data/projects.js";

// Screenshot of the live site: your own image if provided, otherwise an automatic one.
const shotUrl = (p) =>
  p.image || (p.live ? `https://image.thum.io/get/width/900/crop/620/noanimate/${p.live}` : "");

function Thumb({ project, index }) {
  const src = shotUrl(project);
  const [failed, setFailed] = useState(false);
  const href = project.live || project.url;
  return (
    <a className="project__thumb" href={href} target="_blank" rel="noreferrer" aria-label={`Open ${project.title}`}>
      {src && !failed ? (
        <img className="project__shot" src={src} alt={`Screenshot of ${project.title}`} loading="lazy" onError={() => setFailed(true)} />
      ) : (
        <>
          <span>{String(index + 1).padStart(2, "0")}</span>
          <i className="project__orb" />
        </>
      )}
    </a>
  );
}

export default function Projects() {
  return (
    <section id="projects" className="wrap">
      <h2 className="title title--line" data-reveal>Selected projects</h2>
      <div className="projects">
        {projects.map((p, i) => (
          <article key={p.id} className="project" data-reveal style={{ transitionDelay: `${i * 0.12}s` }}>
            <Thumb project={p} index={i} />
            <div className="project__body">
              <h3>{p.title}</h3>
              <p>{p.description}</p>
              <ul className="tags">{p.tags.map((t) => <li key={t}>{t}</li>)}</ul>
              <div className="project__links">
                {p.live && (
                  <a href={p.live} target="_blank" rel="noreferrer">Live site <ArrowUpRight size={16} aria-hidden="true" /></a>
                )}
                <a href={p.url} target="_blank" rel="noreferrer"><Github size={16} aria-hidden="true" /> Code</a>
              </div>
            </div>
          </article>
        ))}
      </div>
    </section>
  );
}
