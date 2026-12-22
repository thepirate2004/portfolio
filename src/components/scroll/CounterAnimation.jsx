import { useEffect, useState } from "react";
import useInView from "../../hooks/useInView";

export default function CounterAnimation({ value, from = 0, duration = 900, decimals = 0, prefix = "", suffix = "", className = "" }) {
  const { ref, isInView } = useInView({ threshold: 0.55 });
  const [count, setCount] = useState(from);

  useEffect(() => {
    if (!isInView) return undefined;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setCount(value);
      return undefined;
    }
    let frame = 0;
    const start = performance.now();
    const tick = (now) => {
      const progress = Math.min(1, (now - start) / Math.max(1, duration));
      const eased = 1 - (1 - progress) ** 3;
      setCount(from + (value - from) * eased);
      if (progress < 1) frame = window.requestAnimationFrame(tick);
    };
    frame = window.requestAnimationFrame(tick);
    return () => window.cancelAnimationFrame(frame);
  }, [duration, from, isInView, value]);

  const finalValue = `${prefix}${Number(value).toFixed(decimals)}${suffix}`;
  const currentValue = `${prefix}${Number(count).toFixed(decimals)}${suffix}`;
  return <span ref={ref} className={`counter-animation${className ? ` ${className}` : ""}`} role="img" aria-label={finalValue}><span aria-hidden="true">{currentValue}</span></span>;
}
