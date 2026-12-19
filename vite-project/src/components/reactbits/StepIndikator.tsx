// Diadaptasi dari indikator langkah React Bits "Stepper" (reactbits.dev, MIT):
// lingkaran berganti warna saat aktif, dan tanda centang digambar beranimasi saat langkah selesai.
import { motion } from "motion/react";
import "./StepIndikator.css";

type Status = "belum" | "aktif" | "selesai";

export default function StepIndikator({ nomor, status }: { nomor: number; status: Status }) {
  return (
    <motion.span
      className="step-indikator"
      initial={false}
      animate={status}
      variants={{
        belum: { scale: 1, backgroundColor: "var(--si-belum)", color: "var(--si-teks)" },
        aktif: { scale: 1.08, backgroundColor: "var(--si-aktif)", color: "#ffffff" },
        selesai: { scale: 1, backgroundColor: "var(--si-selesai)", color: "#ffffff" },
      }}
      transition={{ duration: 0.3 }}
      aria-hidden="true"
    >
      {status === "selesai" ? (
        <svg viewBox="0 0 24 24" className="step-indikator__centang" fill="none" stroke="currentColor" strokeWidth={3}>
          <motion.path
            d="M5 13l4 4L19 7"
            strokeLinecap="round"
            strokeLinejoin="round"
            initial={{ pathLength: 0 }}
            animate={{ pathLength: 1 }}
            transition={{ delay: 0.1, type: "tween", ease: "easeOut", duration: 0.3 }}
          />
        </svg>
      ) : status === "aktif" ? (
        <span className="step-indikator__titik" />
      ) : (
        <span className="step-indikator__nomor">{nomor}</span>
      )}
    </motion.span>
  );
}
