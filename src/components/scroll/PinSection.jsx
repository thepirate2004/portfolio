export default function PinSection({ children, as: Element = "div", offset = "112px", className = "", ...props }) {
  return <Element className={`pin-section${className ? ` ${className}` : ""}`} style={{ "--pin-offset": offset, ...props.style }} {...Object.fromEntries(Object.entries(props).filter(([key]) => key !== "style"))}>{children}</Element>;
}
