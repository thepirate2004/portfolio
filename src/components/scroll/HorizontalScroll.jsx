import { useRef } from "react";

export default function HorizontalScroll({ children, label = "Horizontally scrollable content", className = "" }) {
  const ref = useRef(null);
  const onKeyDown = (event) => {
    if (event.key !== "ArrowLeft" && event.key !== "ArrowRight") return;
    event.preventDefault();
    ref.current?.scrollBy({ left: event.key === "ArrowRight" ? 280 : -280, behavior: "smooth" });
  };
  return <div ref={ref} className={`horizontal-scroll${className ? ` ${className}` : ""}`} role="region" aria-label={label} tabIndex={0} onKeyDown={onKeyDown}>{children}</div>;
}
