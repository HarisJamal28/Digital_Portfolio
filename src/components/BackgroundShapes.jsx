// Fixed layer of floating shapes. Outer span = pointer parallax, inner = looping animation.
const shapes = [
  { k: "blob", x: "-8%", y: "6%", s: 38, d: 30, t: 26 },
  { k: "blob b2", x: "72%", y: "46%", s: 34, d: 24, t: 32 },
  { k: "ring", x: "8%", y: "30%", s: 9, d: 60, t: 18 },
  { k: "ring", x: "86%", y: "12%", s: 14, d: 40, t: 22 },
  { k: "ring r2", x: "60%", y: "78%", s: 7, d: 70, t: 16 },
  { k: "dot", x: "22%", y: "70%", s: 2.4, d: 90, t: 9 },
  { k: "dot", x: "92%", y: "62%", s: 3.2, d: 80, t: 11 },
  { k: "dot", x: "48%", y: "18%", s: 1.6, d: 100, t: 8 },
  { k: "square", x: "4%", y: "82%", s: 6, d: 55, t: 24 },
  { k: "square sq2", x: "78%", y: "28%", s: 4.5, d: 65, t: 20 },
  { k: "plus", x: "34%", y: "88%", s: 3, d: 85, t: 14 },
  { k: "plus", x: "66%", y: "8%", s: 2.6, d: 75, t: 17 },
];

export default function BackgroundShapes() {
  return (
    <div className="shapes" aria-hidden="true">
      <div className="shapes__grid" />
      {shapes.map((s, i) => (
        <span
          key={i}
          className="shape"
          style={{ left: s.x, top: s.y, width: `${s.s}rem`, height: `${s.s}rem`, "--d": s.d }}
        >
          <i className={`shape__in ${s.k}`} style={{ animationDuration: `${s.t}s`, animationDelay: `${-i * 2}s` }} />
        </span>
      ))}
    </div>
  );
}
