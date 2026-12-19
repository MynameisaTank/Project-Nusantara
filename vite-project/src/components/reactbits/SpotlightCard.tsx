// Diadaptasi dari React Bits "SpotlightCard" (reactbits.dev, MIT): sorotan cahaya mengikuti kursor.
import { useRef, type ReactNode } from "react";
import "./SpotlightCard.css";

interface Props {
  children: ReactNode;
  className?: string;
  spotlightColor?: string;
}

export default function SpotlightCard({ children, className = "", spotlightColor = "rgba(192, 145, 63, 0.22)" }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const gerak = (e: React.MouseEvent<HTMLDivElement>) => {
    const el = ref.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    el.style.setProperty("--mouse-x", `${e.clientX - r.left}px`);
    el.style.setProperty("--mouse-y", `${e.clientY - r.top}px`);
    el.style.setProperty("--spotlight-color", spotlightColor);
  };
  return (
    <div ref={ref} onMouseMove={gerak} className={`card-spotlight ${className}`.trim()}>
      {children}
    </div>
  );
}
