/*
 * Diadaptasi dari React Bits "CountUp" (reactbits.dev, DavidHDev/react-bits, MIT).
 * Angka berhitung halus dari nilai sebelumnya ke nilai baru. Versi ringkas: mode hitung saja.
 */
import { animate } from "motion/react";
import { useEffect, useRef } from "react";
import { gerakDikurangi } from "./gerak";

interface Props {
  to: number;
  /** nilai awal saat pertama tampil */
  from?: number;
  /** lama hitungan, detik */
  duration?: number;
  className?: string;
}

export default function CountUp({ to, from = 0, duration = 0.6, className }: Props) {
  const ref = useRef<HTMLSpanElement>(null);
  const sebelum = useRef(from);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const awal = sebelum.current;
    sebelum.current = to;
    if (gerakDikurangi() || awal === to) {
      el.textContent = String(to);
      return;
    }
    const kontrol = animate(awal, to, {
      duration,
      ease: "easeOut",
      onUpdate: (v) => { el.textContent = String(Math.round(v)); },
    });
    return () => kontrol.stop();
  }, [to, duration]);

  // Nilai akhir langsung di DOM supaya pembaca layar dan salin-tempel selalu benar.
  return <span ref={ref} className={className} style={{ fontVariantNumeric: "tabular-nums" }}>{to}</span>;
}
