import { useEffect, useRef, useState, type CSSProperties, type PointerEvent } from "react";
import { AnimatePresence, motion, useReducedMotion } from "motion/react";
import {
  IconChevronDown,
  IconPlayerPauseFilled,
  IconPlayerPlayFilled,
  IconPlayerSkipBackFilled,
  IconPlayerSkipForwardFilled,
  IconVolume,
  IconVolumeOff,
} from "@tabler/icons-react";
import { GALERI_MENU_KECIL } from "../data/asetGrafis";
import { useGrafisHemat } from "../lib/grafis";
import { bacaWaktu, lompatKe, putarLagu, setMusik, setVolume, usePengaturanSuara, useStatusMusik } from "../lib/suara";
import { NoiseBackground } from "./ui/noise-background";
import type { Screen } from "../hooks/useScreenTransition";
import "../styles/pemutar-musik.css";

const BINGKAI = "w-fit rounded-full p-[3px] bg-[#1b3b34] dark:bg-[#1b3b34] shadow-none";
const CAHAYA = ["#4ade80", "#2dd4bf", "#60a5fa"];
const CAHAYA_COKLAT = ["#d9a441", "#b5673f", "#efc26a"];
const SAMPUL = Object.values(GALERI_MENU_KECIL);

const menit = (detik: number) => `${Math.floor(detik / 60)}:${String(Math.floor(detik % 60)).padStart(2, "0")}`;

function Ekualiser({ jalan }: { jalan: boolean }) {
  return (
    <span className={"pemutar__eq" + (jalan ? " is-jalan" : "")} aria-hidden="true">
      <i /><i /><i /><i />
    </span>
  );
}

/** Bilah posisi lagu; dipisah supaya detaknya tidak menggambar ulang seluruh panel. */
function BilahWaktu({ bermain }: { bermain: boolean }) {
  const [{ waktu, durasi }, setPosisi] = useState(bacaWaktu);
  useEffect(() => {
    setPosisi(bacaWaktu());
    if (!bermain) return;
    const timer = window.setInterval(() => setPosisi(bacaWaktu()), 500);
    return () => window.clearInterval(timer);
  }, [bermain]);
  return (
    <div className="pemutar__waktu">
      <span>{menit(waktu)}</span>
      <input
        type="range"
        aria-label="Posisi lagu"
        aria-valuetext={`${menit(waktu)} dari ${menit(durasi)}`}
        min={0}
        max={durasi || 1}
        step={1}
        value={durasi ? waktu : 0}
        disabled={!durasi}
        style={{ "--isi": `${durasi ? (waktu / durasi) * 100 : 0}%` } as CSSProperties}
        onChange={(event) => {
          lompatKe(Number(event.target.value));
          setPosisi(bacaWaktu());
        }}
      />
      <span>{durasi ? menit(durasi) : "–:––"}</span>
    </div>
  );
}

export function PemutarMusik({ layar }: { layar: Screen }) {
  const { bermain, indeks, daftar } = useStatusMusik();
  const { volume } = usePengaturanSuara();
  const [terbuka, setTerbuka] = useState(false);
  const wadahRef = useRef<HTMLDivElement>(null);
  const pembukaRef = useRef<HTMLButtonElement>(null);
  const kurangiGerak = useReducedMotion();
  const diam = useGrafisHemat() || !!kurangiGerak;

  useEffect(() => setTerbuka(false), [layar]);

  useEffect(() => {
    if (!terbuka) return;
    const diLuar = (event: globalThis.PointerEvent) => {
      if (!wadahRef.current?.contains(event.target as Node)) setTerbuka(false);
    };
    const esc = (event: KeyboardEvent) => {
      if (event.key !== "Escape") return;
      // Escape hanya menutup pemutar, bukan juga panel peristiwa di belakangnya
      event.stopPropagation();
      setTerbuka(false);
      pembukaRef.current?.focus();
    };
    document.addEventListener("pointerdown", diLuar, true);
    window.addEventListener("keydown", esc, true);
    return () => {
      document.removeEventListener("pointerdown", diLuar, true);
      window.removeEventListener("keydown", esc, true);
    };
  }, [terbuka]);

  const lagu = daftar[indeks];
  if (!lagu) return null;

  // lagu peta mulai dari sampul lain supaya tidak sama dengan lagu menu
  const sampul = SAMPUL[(indeks + (layar === "game" ? 3 : 0)) % SAMPUL.length];
  const gantiNyala = () => setMusik(!bermain);
  // cahaya kartu mengikuti kursor
  const ikutiKursor = (event: PointerEvent<HTMLElement>) => {
    if (diam) return;
    const kotak = event.currentTarget.getBoundingClientRect();
    event.currentTarget.style.setProperty("--x", `${event.clientX - kotak.left}px`);
    event.currentTarget.style.setProperty("--y", `${event.clientY - kotak.top}px`);
  };

  return (
    <div ref={wadahRef} className="pemutar" data-pemutar data-layar={layar}>
      <NoiseBackground containerClassName={BINGKAI} gradientColors={layar === "menu" || layar === "game" ? CAHAYA_COKLAT : CAHAYA} glow={bermain ? 2.4 : 0.8} animating={bermain}>
        <div className="pemutar__pil">
          <button type="button" className="pemutar__suara" aria-label={bermain ? "Matikan musik" : "Nyalakan musik"} title={bermain ? "Matikan musik" : "Nyalakan musik"} onClick={gantiNyala}>
            {bermain ? <IconVolume size={19} /> : <IconVolumeOff size={19} />}
          </button>
          <button ref={pembukaRef} type="button" className="pemutar__buka" aria-expanded={terbuka} aria-label={`Pemutar musik: ${lagu.judul}`} onClick={() => setTerbuka((buka) => !buka)}>
            <Ekualiser jalan={bermain} />
            <span className="pemutar__judul-pil">{bermain ? lagu.judul : "Musik"}</span>
            <IconChevronDown size={15} className="pemutar__panah" />
          </button>
        </div>
      </NoiseBackground>

      <AnimatePresence>
        {terbuka && (
          <motion.section
            className="pemutar__panel"
            role="dialog"
            aria-label="Pemutar musik"
            initial={diam ? false : { opacity: 0, y: -10, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={diam ? { opacity: 0, transition: { duration: 0 } } : { opacity: 0, y: -8, scale: 0.97, transition: { duration: 0.14 } }}
            transition={{ type: "spring", stiffness: 420, damping: 32 }}
            onPointerMove={ikutiKursor}
          >
            <div className="pemutar__sampul">
              <img key={sampul} src={sampul} alt="" decoding="async" />
              <div className="pemutar__info">
                <strong aria-live="polite">{lagu.judul}</strong>
                {lagu.penulis && <span>{lagu.penulis}</span>}
                {lagu.halaman && <a href={lagu.halaman} target="_blank" rel="noreferrer">{lagu.lisensi} · Sumber</a>}
              </div>
            </div>

            <BilahWaktu key={lagu.url} bermain={bermain} />

            <div className="pemutar__kontrol">
              <button type="button" aria-label="Lagu sebelumnya" onClick={() => putarLagu(indeks - 1)}><IconPlayerSkipBackFilled size={18} /></button>
              <button type="button" className="pemutar__putar" aria-label={bermain ? "Jeda" : "Putar"} onClick={gantiNyala}>
                {bermain ? <IconPlayerPauseFilled size={22} /> : <IconPlayerPlayFilled size={22} />}
              </button>
              <button type="button" aria-label="Lagu berikutnya" onClick={() => putarLagu(indeks + 1)}><IconPlayerSkipForwardFilled size={18} /></button>
            </div>

            <label className="pemutar__volume">
              <IconVolume size={17} aria-hidden="true" />
              <input type="range" aria-label="Volume musik" min={0} max={100} step={1} value={Math.round(volume * 100)} style={{ "--isi": `${volume * 100}%` } as CSSProperties} onChange={(event) => setVolume(Number(event.target.value) / 100)} />
              <span>{Math.round(volume * 100)}%</span>
            </label>

            <ol className="pemutar__daftar">
              {daftar.map((item, i) => (
                <li key={item.url}>
                  <button type="button" aria-current={i === indeks || undefined} onClick={() => putarLagu(i)}>
                    <span className="pemutar__nomor">{i === indeks ? <Ekualiser jalan={bermain} /> : i + 1}</span>
                    <span>{item.judul}</span>
                  </button>
                </li>
              ))}
            </ol>
          </motion.section>
        )}
      </AnimatePresence>
    </div>
  );
}
