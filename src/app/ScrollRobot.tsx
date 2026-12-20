import { useEffect, useRef, type CSSProperties } from "react";
import "./scrollRobot3d.css";

type Props = { progress: number; variant: "hero" | "guide"; section?: string };
const pieces = ["leg l", "leg r", "body", "head", "arm l", "arm r"];
const faces = ["front", "back", "right", "left", "top", "bottom"];

export default function ScrollRobot({ progress, variant, section }: Props) {
  const bounce = useRef<HTMLDivElement>(null);
  const lastSection = useRef(section);
  const el = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const changed = lastSection.current && section && section !== lastSection.current;
    lastSection.current = section;
    const node = bounce.current;
    if (!changed || !node || matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    node.getAnimations().forEach((animation) => animation.cancel());
    node.animate([
      { transform: "translateY(0) scale(1.1,.86)" },
      { transform: "translateY(-43px) rotateZ(-10deg) scale(.94,1.08)", offset: .39 },
      { transform: "translateY(0) scale(1.12,.85)", offset: .79 },
      { transform: "translateY(0) scale(1)" },
    ], { duration: 610, easing: "ease-out" });
    if (el.current) el.current.dataset.lastJump = section;
  }, [section]);

  const t = Math.min(100, Math.max(0, progress));
  const y = t * 25;
  const swing = Math.sin(y / 19);
  const spread = (1 + Math.sin(y / 65)) / 2;
  const style = {
    "--rail": `${15 + t * .68}vh`,
    "--heading": `${-24 + 18 * Math.sin(y / 140)}deg`,
    "--bob": `${-Math.abs(swing) * 6}px`,
    "--arm-a": `${swing * 23}deg`, "--arm-b": `${-swing * 23}deg`,
    "--spread-l": `${9 + spread * 27}deg`, "--spread-r": `${-9 - spread * 27}deg`,
  } as CSSProperties;

  return (
    <div ref={el} className={`preview-robot-viewport${variant === "guide" ? " guide" : ""}`} data-scroll-progress={t.toFixed(1)} style={style} aria-hidden="true">
      <div ref={bounce} className="robot-3d-bounce">
        <div className="robot-3d-scene">
          {pieces.map((piece) => <div key={piece} className={`robot-3d-part ${piece}`}>{faces.map((face) => <i className={face} key={face} />)}</div>)}
        </div>
      </div>
    </div>
  );
}
