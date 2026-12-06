import { site } from "../data/site.js";

export default function Footer() {
  return (
    <footer className="footer">
      <p>© {new Date().getFullYear()} {site.name}</p>
      <a href="#top">Back to top</a>
    </footer>
  );
}
