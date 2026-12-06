import { useState } from "react";
import { Menu, Moon, Sun, X } from "lucide-react";
import { site } from "../data/site.js";

const links = [["about", "About"], ["experience", "Experience"], ["projects", "Projects"], ["skills", "Skills"], ["contact", "Contact"]];

export default function Navbar({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);
  return (
    <header className={`nav ${open ? "is-open" : ""}`}>
      <a className="nav__brand" href="#top">{site.name}</a>
      <nav className="nav__links" aria-label="Primary">
        {links.map(([id, label]) => (
          <a key={id} href={`#${id}`} onClick={() => setOpen(false)}>{label}</a>
        ))}
      </nav>
      <span className="nav__status"><i /> Open to collaborate</span>
      <div className="nav__tools">
        <button type="button" className="nav__icon" onClick={onToggleTheme}
          aria-label={theme === "dark" ? "Switch to light theme" : "Switch to dark theme"}>
          {theme === "dark" ? <Sun size={17} /> : <Moon size={17} />}
        </button>
        <button type="button" className="nav__icon nav__menu" onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open}>
          {open ? <X size={18} /> : <Menu size={18} />}
        </button>
      </div>
    </header>
  );
}
