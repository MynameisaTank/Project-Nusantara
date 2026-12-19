import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion } from "motion/react";
import type { SejarahEvent } from "../types";
import { Icon } from "./Icon";
import CountUp from "./reactbits/CountUp";
import ClickSpark from "./reactbits/ClickSpark";
import { gerakDikurangi } from "./reactbits/gerak";
import "../styles/hasil.css";

interface Props {
  judul: string;
  langkah: SejarahEvent[];
  done: Record<string, true | boolean>;
  wrong: Record<string, number[]>;
  choices: Record<string, string>;
  /** kapan mulai belajar (ms), untuk lama waktu */
  mulai: number;
  onClose: () => void;
}

const KUNCI_NAMA = "nusantara.nama-siswa";

function lamaWaktu(ms: number): string {
  const menit = Math.max(1, Math.round(ms / 60000));
  if (menit < 60) return `${menit} mnt`;
  const jam = Math.floor(menit / 60);
  return `${jam} j ${menit % 60} mnt`;
}

/** Halaman hasil: skor kuis, keputusan yang sejalan dengan sejarah, waktu, dan rincian per peristiwa. */
export function HasilBelajar({ judul, langkah, done, wrong, choices, mulai, onClose }: Props) {
  const [nama, setNama] = useState(() => localStorage.getItem(KUNCI_NAMA) ?? "");
  const [status, setStatus] = useState("");
  const [waktu] = useState(() => Date.now() - mulai);
  const tutup = useRef<HTMLButtonElement>(null);
  const tenang = gerakDikurangi();

  useEffect(() => { tutup.current?.focus(); }, []);

  const rinci = langkah.map((ev) => {
    const kuis = !!done[ev.id];
    const salah = wrong[ev.id]?.length ?? 0;
    const pilihan = ev.keputusan.pilihan.find((p) => p.id === choices[ev.id]);
    return { ev, kuis, salah, pertama: kuis && salah === 0, dipilih: !!pilihan, sejalan: !!pilihan?.historis };
  });
  const total = langkah.length;
  const benarPertama = rinci.filter((r) => r.pertama).length;
  const sejalan = rinci.filter((r) => r.sejalan).length;
  const persen = total ? Math.round((benarPertama / total) * 100) : 0;

  const teksHasil = () => {
    const kepala = [
      `Hasil: ${judul}`,
      ...(nama.trim() ? [`Nama: ${nama.trim()}`] : []),
      `Kuis benar sekali coba: ${benarPertama}/${total}`,
      `Keputusan sejalan sejarah: ${sejalan}/${total}`,
      `Waktu: ${lamaWaktu(waktu)}`,
    ];
    const baris = rinci.map((r, i) =>
      `${i + 1}. ${r.ev.judul} | kuis ${r.kuis ? (r.pertama ? "benar" : `benar setelah ${r.salah + 1} coba`) : "belum"} | keputusan ${r.dipilih ? (r.sejalan ? "sejalan" : "berbeda") : "belum"}`,
    );
    return `${kepala.join("\n")}\n\n${baris.join("\n")}`;
  };

  const salin = async () => {
    try {
      await navigator.clipboard.writeText(teksHasil());
      setStatus("Disalin.");
    } catch {
      setStatus("Gagal menyalin.");
    }
  };

  const muncul = (i: number) =>
    tenang ? {} : { initial: { opacity: 0, y: 8 }, animate: { opacity: 1, y: 0 }, transition: { duration: 0.28, delay: 0.15 + i * 0.05 } };

  return createPortal(
    <div className="hasilb-latar" onClick={onClose}>
      <motion.section
        className="hasilb"
        role="dialog"
        aria-modal="true"
        aria-label={`Hasil ${judul}`}
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => { if (e.key === "Escape") { e.stopPropagation(); onClose(); } }}
        initial={tenang ? false : { opacity: 0, y: 18, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.28, ease: "easeOut" }}
      >
        <header className="hasilb__kepala">
          <div>
            <p className="hasilb__kicker">Hasil</p>
            <h2>{judul}</h2>
          </div>
          <button ref={tutup} type="button" className="close" aria-label="Tutup hasil" onClick={onClose}>
            <Icon name="tutup" size={16} />
          </button>
        </header>

        <div className="hasilb__skor">
          <div className="hasilb__cincin" style={{ "--p": persen } as React.CSSProperties} aria-hidden="true">
            <span><CountUp to={persen} duration={0.9} />%</span>
          </div>
          <dl className="hasilb__angka">
            <div><dt>Kuis benar sekali coba</dt><dd><CountUp to={benarPertama} />/{total}</dd></div>
            <div><dt>Sejalan dengan sejarah</dt><dd><CountUp to={sejalan} />/{total}</dd></div>
            <div><dt>Waktu</dt><dd>{lamaWaktu(waktu)}</dd></div>
          </dl>
        </div>

        <ol className="hasilb__rinci">
          {rinci.map((r, i) => (
            <motion.li key={r.ev.id} {...muncul(i)}>
              <span className="hasilb__judul">{r.ev.judul}</span>
              <span
                className={"hasilb__tanda " + (r.pertama ? "is-baik" : r.kuis ? "is-sedang" : "is-belum")}
                title={r.kuis ? (r.pertama ? "Kuis benar sekali coba" : `Kuis benar setelah ${r.salah + 1} coba`) : "Kuis belum"}
              >
                {r.kuis ? (r.pertama ? "✓" : `${r.salah + 1}×`) : "–"}
              </span>
              <span
                className={"hasilb__tanda " + (r.sejalan ? "is-baik" : r.dipilih ? "is-beda" : "is-belum")}
                title={r.dipilih ? (r.sejalan ? "Keputusan sejalan dengan sejarah" : "Keputusan berbeda dari sejarah") : "Keputusan belum"}
              >
                {r.dipilih ? (r.sejalan ? "★" : "≠") : "–"}
              </span>
            </motion.li>
          ))}
        </ol>

        <footer className="hasilb__kaki">
          <input type="text" value={nama} maxLength={60} placeholder="Nama" aria-label="Nama siswa"
            onChange={(e) => { setNama(e.target.value); localStorage.setItem(KUNCI_NAMA, e.target.value); }} />
          <ClickSpark className="hasilb__tombol" saring="button" sparkColor="#a8692f">
            <button type="button" className="guru-btn guru-btn--utama glare-hover" onClick={salin}>Salin hasil</button>
          </ClickSpark>
          {status && <span className="hasilb__status" role="status">{status}</span>}
        </footer>
        <p className="hasilb__legenda" aria-hidden="true"><span>✓ kuis</span><span>★ sejalan</span><span>≠ berbeda</span></p>
      </motion.section>
    </div>,
    document.body,
  );
}
