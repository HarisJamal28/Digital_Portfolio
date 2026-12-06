import { experience } from "../data/experience.js";

const MONTHS = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];
const fmt = (s) => { const [y, m] = s.split("-").map(Number); return `${MONTHS[m - 1]} ${y}`; };

export default function Experience() {
  return (
    <section id="experience" className="wrap">
      <h2 className="title title--line" data-reveal>Experience</h2>
      <ol className="timeline timeline--wide">
        {experience.map((j) => (
          <li key={j.id} data-reveal>
            <p className="timeline__dates">{fmt(j.start)} to {j.end ? fmt(j.end) : "now"} · {j.location}</p>
            <h3>{j.role}</h3>
            <p className="timeline__co">{j.company}</p>
            <ul className="timeline__pts">{j.points.map((pt) => <li key={pt}>{pt}</li>)}</ul>
          </li>
        ))}
      </ol>
    </section>
  );
}
