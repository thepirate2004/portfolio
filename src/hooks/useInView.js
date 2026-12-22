import { useEffect, useRef, useState } from "react";

export default function useInView({ threshold = 0.15, root = null, rootMargin = "0px 0px -8% 0px", once = true } = {}) {
  const ref = useRef(null);
  const [isInView, setIsInView] = useState(false);

  useEffect(() => {
    const element = ref.current;
    if (!element) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches || !("IntersectionObserver" in window)) {
      setIsInView(true);
      return undefined;
    }
    const observer = new IntersectionObserver(([entry]) => {
      if (!entry) return;
      setIsInView(entry.isIntersecting);
      if (entry.isIntersecting && once) observer.unobserve(element);
    }, { threshold, root, rootMargin });
    observer.observe(element);
    return () => observer.disconnect();
  }, [once, root, rootMargin, threshold]);

  return { ref, isInView };
}
