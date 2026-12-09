import { useEffect, useRef, useState, type ReactNode } from "react";
import "./screen-frame.css";

const CANVAS_WIDTH = 1440;
const CANVAS_HEIGHT = 900;
const GUTTER = 32;

/**
 * Screens are authored at 1440×900. The frame scales the canvas down to whatever room
 * the preview has — both axes, so a short window shows the whole composition instead
 * of cropping the action bar.
 */
export function ScreenFrame({ children }: { children: ReactNode }) {
  const host = useRef<HTMLDivElement>(null);
  const [scale, setScale] = useState(1);

  useEffect(() => {
    const element = host.current;
    if (!element) return;
    const measure = () => {
      const availableWidth = element.clientWidth - GUTTER;
      const availableHeight = window.innerHeight - GUTTER;
      setScale(Math.min(1, Math.max(0.3, Math.min(availableWidth / CANVAS_WIDTH, availableHeight / CANVAS_HEIGHT))));
    };
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(element);
    window.addEventListener("resize", measure);
    return () => {
      observer.disconnect();
      window.removeEventListener("resize", measure);
    };
  }, []);

  return (
    <div className="sb-screen" ref={host} style={{ height: CANVAS_HEIGHT * scale + GUTTER }}>
      <div className="sb-screen__canvas" style={{ transform: `scale(${scale})` }}>
        {children}
      </div>
    </div>
  );
}
