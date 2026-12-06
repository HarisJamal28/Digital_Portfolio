import { useEffect } from "react";

// Marks the page as JS-ready, reveals [data-reveal] elements on scroll,
// and feeds pointer position to the background shapes as --mx / --my.
export default function useEffects() {
  useEffect(() => {
    const root = document.documentElement;
    root.classList.add("js");

    const io = new IntersectionObserver(
      (entries) =>
        entries.forEach((e) => {
          if (e.isIntersecting) {
            e.target.classList.add("in");
            io.unobserve(e.target);
          }
        }),
      { threshold: 0.15 }
    );
    document.querySelectorAll("[data-reveal]").forEach((el) => io.observe(el));

    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const onMove = (e) => {
      root.style.setProperty("--mx", (e.clientX / window.innerWidth - 0.5).toFixed(3));
      root.style.setProperty("--my", (e.clientY / window.innerHeight - 0.5).toFixed(3));
    };
    if (!reduce) window.addEventListener("pointermove", onMove);
    return () => {
      io.disconnect();
      window.removeEventListener("pointermove", onMove);
    };
  }, []);
}
