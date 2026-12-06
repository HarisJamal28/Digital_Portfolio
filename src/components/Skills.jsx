import { site } from "../data/site.js";
import { techStack, softSkills } from "../data/techStack.js";

const Group = ({ title, items }) => (
  <div className="skillgroup">
    <h3>{title}</h3>
    <ul className="pills">{items.map((s) => <li key={s}>{s}</li>)}</ul>
  </div>
);

export default function Skills() {
  return (
    <section id="skills" className="wrap split">
      <div data-reveal>
        <h2 className="title">Skills</h2>
        {techStack.map((g) => <Group key={g.title} {...g} />)}
      </div>
      <div data-reveal>
        <h2 className="title">Beyond code</h2>
        <Group title="Interpersonal" items={softSkills} />
        <Group title="Languages (fluent)" items={site.spoken} />
        <Group title="Interests" items={site.interests} />
      </div>
    </section>
  );
}
