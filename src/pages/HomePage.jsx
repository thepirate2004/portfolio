import { Link } from "react-router-dom";
import AboutPage from "./AboutPage";
import ExperiencePage from "./ExperiencePage";
import ProjectsPage from "./ProjectsPage";
import SkillsPage from "./SkillsPage";
import ScrollReveal from "../components/scroll/ScrollReveal";
import LearningSection from "../components/LearningSection";

export default function HomePage() {
  return <div className="home-page">
    <section id="home" className="hero-section">
      <div className="hero-copy-block">
        <p className="eyebrow"><span className="status-dot"/> DEVELOPER · FOUNDER · PRODUCT BUILDER</p>
        <h1 className="glitch-heading"><span className="glitch-line glitch-light" data-text="Ideas into software.">Ideas into software.</span><br/><span className="glitch-line" data-text="Vision into reality.">Vision into reality.</span></h1>
        <p className="hero-description">I'm Adithya J Nair — a developer and founder driven by the process of turning ideas into meaningful digital products. From engineering applications to shaping product experiences, I bring technology, creativity, and practical thinking together to build things that matter.</p>
        <div className="hero-actions"><Link className="button button-primary" to={{ pathname: "/", hash: "#projects" }}>Explore my work <span>↗</span></Link><Link className="button button-secondary" to="/contact">Let's connect <span>↗</span></Link></div>
        <div className="hero-meta"><span>BASED IN KERALA, INDIA</span><span>BUILDING PRODUCTS · EXPLORING WHAT'S NEXT</span></div>
      </div>
      <div className="hero-visual"><div className="avatar-frame"><img src="./favicon.png" alt="Minimal illustrated avatar representing Adithya J Nair"/></div><div className="visual-caption"><span>01 / PERSONAL PORTFOLIO</span><span>INDEPENDENTLY BUILT</span></div><div className="orbit orbit-one"/><div className="orbit orbit-two"/></div>
      <div className="hero-index">PORTFOLIO — 2026 / 2027</div>
    </section>
    <ScrollReveal as="section" className="intro-strip" direction="up"><span className="section-label">01 / THE APPROACH</span><p>I care about the details behind a product — <em>the problem, the people, the system and the experience.</em></p><Link to={{ pathname: "/", hash: "#about" }} className="text-link">More about me <span>↗</span></Link></ScrollReveal>
    <AboutPage />
    <ExperiencePage />
    <ProjectsPage />
    <LearningSection />
    <SkillsPage />
    <ScrollReveal as="section" className="closing-cta" direction="up"><span className="section-label">05 / HAVE SOMETHING IN MIND?</span><h2><span className="glitch-line glitch-light" data-text="Let's build something">Let's build something</span><br/><span className="glitch-line" data-text="worth using.">worth using.</span></h2><Link className="button button-primary" to="/contact">Start a conversation <span>↗</span></Link></ScrollReveal>
  </div>;
}
