import useScrollProgress from "../../hooks/useScrollProgress";

export default function ScrollProgress() {
  const progress = useScrollProgress();
  return <div className="scroll-progress" aria-hidden="true">
    <span className="scroll-progress-fill" style={{ transform: `scaleX(${progress})` }}/>
  </div>;
}
