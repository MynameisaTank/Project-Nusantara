/*
 * Diadaptasi dari React Bits "BlurText" (reactbits.dev, DavidHDev/react-bits, MIT).
 * Kata muncul satu per satu dari buram ke tajam. Versi ringkas: hanya efek dasar arah atas,
 * dan langsung tampil tanpa animasi saat grafis ringan atau gerak dikurangi.
 */
import { motion } from "motion/react";
import { Fragment, useMemo } from "react";
import { gerakDikurangi } from "./gerak";

interface Props {
  text: string;
  className?: string;
  /** jeda antar kata, dalam detik */
  jeda?: number;
  /** besar buram awal, px */
  buram?: number;
}

export default function BlurText({ text, className, jeda = 0.045, buram = 8 }: Props) {
  const kata = useMemo(() => text.split(/\s+/).filter(Boolean), [text]);
  if (gerakDikurangi()) return <span className={className}>{text}</span>;
  return (
    <span className={className}>
      <span className="sr-only">{text}</span>
      <span aria-hidden="true">
        {kata.map((k, i) => (
          <Fragment key={i + k}>
            {i > 0 && " "}
            <motion.span
              style={{ display: "inline-block", willChange: "transform, filter, opacity" }}
              initial={{ filter: `blur(${buram}px)`, opacity: 0, y: -12 }}
              animate={{ filter: [`blur(${buram / 2}px)`, "blur(0px)"], opacity: [0.6, 1], y: [3, 0] }}
              transition={{ duration: 0.5, delay: i * jeda, ease: "easeOut" }}
            >
              {k}
            </motion.span>
          </Fragment>
        ))}
      </span>
    </span>
  );
}
