import useInView from "../../hooks/useInView";

export default function ScrollReveal({ children, as: Element = "div", direction = "up", delay = 0, duration = 650, threshold = 0.15, offset = "0px 0px -8% 0px", root = null, className = "", once = true, ...props }) {
  const { ref, isInView } = useInView({ threshold, root, rootMargin: offset, once });
  return <Element
    ref={ref}
    className={`scroll-reveal${isInView ? " is-visible" : ""}${className ? ` ${className}` : ""}`}
    data-direction={direction}
    style={{ "--reveal-delay": `${delay}ms`, "--reveal-duration": `${duration}ms`, ...props.style }}
    {...Object.fromEntries(Object.entries(props).filter(([key]) => key !== "style"))}
  >{children}</Element>;
}
