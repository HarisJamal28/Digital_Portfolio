import { Github, Linkedin } from "lucide-react";
import { site } from "../data/site.js";

export default function Contact() {
  return (
    <section id="contact" className="contact">
      <i className="contact__ring c1" aria-hidden="true" />
      <i className="contact__ring c2" aria-hidden="true" />
      <div className="wrap contact__in" data-reveal>
        <h2 className="contact__title">Let's work together</h2>
        <p className="contact__lead">I'm always looking to collaborate on new projects. Reach out on LinkedIn, or see my code on GitHub.</p>
        <a className="btn btn--light" href={site.linkedin} target="_blank" rel="noreferrer">
          <Linkedin size={17} /> Message me on LinkedIn
        </a>
        <a className="btn btn--outline" href={site.github} target="_blank" rel="noreferrer">
          <Github size={17} /> See my GitHub
        </a>
      </div>
    </section>
  );
}
