/*
 * Diadaptasi dari React Bits "ClickSpark" (reactbits.dev, DavidHDev/react-bits, MIT).
 * Percikan garis memancar dari titik klik, digambar di kanvas di atas anak-anaknya.
 * Versi ringkas: bentuk garis saja, kanvas mengikuti ukuran pembungkus, mati saat gerak dikurangi.
 */
import { useEffect, useRef, type ReactNode } from "react";
import { gerakDikurangi } from "./gerak";

interface Props {
  children: ReactNode;
  className?: string;
  sparkColor?: string;
  sparkSize?: number;
  sparkRadius?: number;
  sparkCount?: number;
  duration?: number;
  /** hanya memercik kalau klik mengenai elemen yang cocok dengan selektor ini */
  saring?: string;
}

interface Spark { x: number; y: number; sudut: number; mulai: number }

export default function ClickSpark({
  children,
  className,
  sparkColor = "#c8913f",
  sparkSize = 10,
  sparkRadius = 18,
  sparkCount = 8,
  duration = 420,
  saring,
}: Props) {
  const bungkus = useRef<HTMLDivElement>(null);
  const kanvas = useRef<HTMLCanvasElement>(null);
  const percikan = useRef<Spark[]>([]);
  const raf = useRef(0);

  useEffect(() => {
    const el = bungkus.current;
    const cv = kanvas.current;
    if (!el || !cv) return;
    const ukur = () => {
      const r = el.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      cv.width = Math.round(r.width * dpr);
      cv.height = Math.round(r.height * dpr);
      cv.getContext("2d")?.setTransform(dpr, 0, 0, dpr, 0, 0);
    };
    ukur();
    const amati = new ResizeObserver(ukur);
    amati.observe(el);
    return () => { amati.disconnect(); cancelAnimationFrame(raf.current); };
  }, []);

  const gambar = (t: number) => {
    const cv = kanvas.current;
    const ctx = cv?.getContext("2d");
    if (!cv || !ctx) return;
    ctx.clearRect(0, 0, cv.width, cv.height);
    percikan.current = percikan.current.filter((s) => {
      const p = (t - s.mulai) / duration;
      if (p >= 1) return false;
      const e = p * (2 - p); // ease-out
      const jarak = e * sparkRadius;
      const panjang = sparkSize * (1 - e);
      ctx.strokeStyle = sparkColor;
      ctx.lineWidth = 2;
      ctx.lineCap = "round";
      ctx.beginPath();
      ctx.moveTo(s.x + jarak * Math.cos(s.sudut), s.y + jarak * Math.sin(s.sudut));
      ctx.lineTo(s.x + (jarak + panjang) * Math.cos(s.sudut), s.y + (jarak + panjang) * Math.sin(s.sudut));
      ctx.stroke();
      return true;
    });
    if (percikan.current.length > 0) raf.current = requestAnimationFrame(gambar);
  };

  const klik = (e: React.MouseEvent<HTMLDivElement>) => {
    if (gerakDikurangi()) return;
    if (saring && !(e.target as Element).closest?.(saring)) return;
    const r = bungkus.current?.getBoundingClientRect();
    if (!r) return;
    const x = e.clientX - r.left;
    const y = e.clientY - r.top;
    const kini = performance.now();
    for (let i = 0; i < sparkCount; i++) percikan.current.push({ x, y, sudut: (2 * Math.PI * i) / sparkCount, mulai: kini });
    cancelAnimationFrame(raf.current);
    raf.current = requestAnimationFrame(gambar);
  };

  return (
    <div ref={bungkus} className={className} style={{ position: "relative" }} onClick={klik}>
      {children}
      <canvas
        ref={kanvas}
        aria-hidden="true"
        style={{ position: "absolute", inset: 0, width: "100%", height: "100%", pointerEvents: "none", zIndex: 5 }}
      />
    </div>
  );
}
