import { useEffect, useRef } from "react";

export default function useParallax({ distance = 24, root = null } = {}) {
  const ref = useRef(null);

  useEffect(() => {
    const element = ref.current;
    if (!element || window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) return undefined;
    const hasScrollTimeline = CSS.supports("animation-timeline: view(block)");
    let frame = 0;
    const update = () => {
      frame = 0;
      const viewport = root ? root.clientHeight : window.innerHeight;
      const rect = element.getBoundingClientRect();
      const progress = Math.max(0, Math.min(1, (viewport - rect.top) / (viewport + rect.height)));
      element.style.setProperty("--parallax-fallback", `${(0.5 - progress) * distance}px`);
    };
    const onScroll = () => {
      if (!frame) frame = window.requestAnimationFrame(update);
    };
    const observer = new IntersectionObserver(([entry]) => {
      element.dataset.inView = String(Boolean(entry?.isIntersecting));
      if (entry?.isIntersecting && !hasScrollTimeline) update();
    }, { root, rootMargin: "20% 0px", threshold: 0 });
    observer.observe(element);
    if (!hasScrollTimeline) {
      const scrollTarget = root || window;
      scrollTarget.addEventListener("scroll", onScroll, { passive: true });
      window.addEventListener("resize", onScroll, { passive: true });
    }
    return () => {
      observer.disconnect();
      if (!hasScrollTimeline) {
        const scrollTarget = root || window;
        scrollTarget.removeEventListener("scroll", onScroll);
        window.removeEventListener("resize", onScroll);
      }
      if (frame) window.cancelAnimationFrame(frame);
    };
  }, [distance, root]);

  return { ref, style: { "--parallax-distance": `${distance}px` } };
}
