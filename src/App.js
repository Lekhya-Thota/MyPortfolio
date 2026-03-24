import { ThemeProvider } from './ThemeContext'; // Ensure this path is correct
import Navbar from "./components/Navbar";
import Hero from "./components/Hero";
import About from "./components/About";
import Experience from "./components/Experience";
import TechStack from "./components/TechStack";
import SkillsMeter from "./components/SkillsMeter";
import Projects from "./components/Projects";
import Achievements from "./components/Achievements";
import Contact from "./components/Contact";
import Footer from "./components/Footer";

export default function App() {
  return (
    <ThemeProvider> 
      {/* Everything inside here can now "see" the theme */}
      <div className="antialiased transition-colors duration-500">
        <Navbar />
        <main>
          <Hero />
          <About />
          <Experience />
          <TechStack />
          <SkillsMeter />
          <Projects />
          <Achievements />
          <Contact />
        </main>
        <Footer />
      </div>
    </ThemeProvider>
  );
}