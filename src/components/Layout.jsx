import { useEffect } from "react";
import { Link, useLocation } from "react-router-dom";
import ScrollProgress from "./scroll/ScrollProgress";

export default function Layout({ children }) {
  const location = useLocation();

  useEffect(() => {
    if (location.pathname !== "/") {
      window.scrollTo({ top: 0, behavior: "smooth" });
      return undefined;
    }
    const targetId = location.hash.replace(/^#/, "") || "home";
    const frame = window.requestAnimationFrame(() => {
      document.getElementById(targetId)?.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    return () => window.cancelAnimationFrame(frame);
  }, [location.pathname, location.hash]);

  useEffect(() => {
    if (location.pathname !== "/") return undefined;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (!reduceMotion && "IntersectionObserver" in window) document.documentElement.classList.add("motion-ready");
    else document.querySelectorAll(".reveal-on-scroll").forEach((section) => section.classList.add("is-visible"));
    const revealItems = Array.from(document.querySelectorAll(".reveal-on-scroll"));
    const isMobile = window.matchMedia("(max-width: 600px)").matches;
    const observer = "IntersectionObserver" in window ? new IntersectionObserver((entries) => {
      entries.filter((entry) => entry.isIntersecting).forEach((entry) => {
        entry.target.classList.add("is-visible");
        observer.unobserve(entry.target);
      });
    }, { rootMargin: isMobile ? "0px 0px -2% 0px" : "0px 0px -8% 0px", threshold: isMobile ? 0.03 : 0.15 }) : null;
    revealItems.forEach((item) => observer?.observe(item));
    return () => {
      observer?.disconnect();
      document.documentElement.classList.remove("motion-ready");
    };
  }, [location.pathname]);

  return <div className="app-shell">
    <ScrollProgress />
    <Link className="skip-link" to={{ pathname: "/", hash: "#home" }}>Skip to content</Link>
    <main id="main-content" className="page-wrap">{children}</main>
    <footer className="site-footer"><span>© 2027 Adithya J Nair</span><span>Designed with intent. Built with purpose.</span><a href="https://github.com/thepirate2004" target="_blank" rel="noreferrer">GitHub</a><Link to={{ pathname: "/", hash: "#home" }}>Back to top</Link></footer>
  </div>;
}
