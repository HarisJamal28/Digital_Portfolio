import { techStack } from "../data/techStack.js";

export default function Marquee() {
  const words = techStack.flatMap((g) => g.items);
  const row = words.map((w) => (
    <span key={w}>{w}<b aria-hidden="true">✦</b></span>
  ));
  return (
    <div className="marquee" aria-hidden="true">
      <div className="marquee__track">{row}{row}{row}{row}</div>
    </div>
  );
}
