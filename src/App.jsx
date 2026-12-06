import BackgroundShapes from "./components/BackgroundShapes.jsx";
import Navbar from "./components/Navbar.jsx";
import Hero from "./components/Hero.jsx";
import Marquee from "./components/Marquee.jsx";
import About from "./components/About.jsx";
import Experience from "./components/Experience.jsx";
import Projects from "./components/Projects.jsx";
import Skills from "./components/Skills.jsx";
import Contact from "./components/Contact.jsx";
// import Footer from "./components/Footer.jsx";
import useEffects from "./hooks/useEffects.js";
import useTheme from "./hooks/useTheme.js";

export default function App() {
  useEffects();
  const { theme, toggle } = useTheme();
  return (
    <>
      <BackgroundShapes />
      <Navbar theme={theme} onToggleTheme={toggle} />
      <main>
        <Hero />
        <Marquee />
        <About />
        <Experience />
        <Projects />
        <Skills />
        <Contact />
      </main>
      {/* <Footer /> */}
    </>
  );
}
