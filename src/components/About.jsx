import { site } from "../data/site.js";

export default function About() {
  return (
    <section id="about" className="wrap split">
      <div data-reveal>
        <h2 className="title">About me</h2>
        <div className="prose">{site.about.map((p) => <p key={p}>{p}</p>)}</div>
      </div>
      <div data-reveal>
        <h2 className="title">Education</h2>
        <ul className="edu">
          {site.education.map((e) => (
            <li key={e.id}>
              <div><strong>{e.title}</strong><span className="edu__place">{e.place}</span></div>
              <em>{e.years}</em>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}
