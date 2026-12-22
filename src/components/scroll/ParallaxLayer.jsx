import useParallax from "../../hooks/useParallax";

export default function ParallaxLayer({ children, distance = 24, root = null, as: Element = "div", className = "", ...props }) {
  const { ref, style } = useParallax({ distance, root });
  return <Element ref={ref} className={`parallax-layer${className ? ` ${className}` : ""}`} style={{ ...style, ...props.style }} {...Object.fromEntries(Object.entries(props).filter(([key]) => key !== "style"))}>{children}</Element>;
}
