import { Github, Linkedin, Sparkle } from "lucide-react";
import { site } from "../data/site.js";

export default function Hero() {
  return (
    <section id="top" className="hero">
      <div className="hero__giant" aria-hidden="true">
        {"PORTFOLIO".split("").map((c, i) => (
          <span key={i} style={{ animationDelay: `${0.1 + i * 0.07}s` }}>{c}</span>
        ))}
      </div>
      <div className="hero__photo">
        <img src={site.photo} alt={`Portrait of ${site.name}`} width="900" height="997" />
      </div>
      <div className="hero__intro">
        <p className="hero__hello">Hello, I'm</p>
        <h1 className="hero__name">{site.name}</h1>
        <p className="hero__role">{site.role}</p>
        <p className="hero__tag">{site.tagline}</p>
        <div className="hero__btns">
          <a className="btn" href={site.linkedin} target="_blank" rel="noreferrer">
            <Linkedin size={17} /> LinkedIn
          </a>
          <a className="btn btn--ghost" href={site.github} target="_blank" rel="noreferrer">
            <Github size={17} /> GitHub
          </a>
        </div>
      </div>
      <div className="hero__side">
        <Sparkle className="hero__spark" size={26} aria-hidden="true" />
        <p>Turning ideas into working software.</p>
      </div>
    </section>
  );
}
