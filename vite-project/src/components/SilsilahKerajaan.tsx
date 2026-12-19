import { useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { motion } from "motion/react";
import { LABEL_HUBUNGAN, tingkatSimpul, type JenisHubungan, type Silsilah } from "../data/silsilahKerajaan";
import { Icon } from "./Icon";
import { gerakDikurangi } from "./reactbits/gerak";
import "../styles/silsilah.css";

interface Props {
  silsilah: Silsilah;
  kunciAktif: string;
  /** id/grup kerajaan yang ada di peta era ini → id kerajaan yang dibuka */
  tersedia: Map<string, string>;
  onPilih: (kerajaanId: string) => void;
  onClose: () => void;
}

interface Garis { d: string; jenis: JenisHubungan; kunci: string }

const GAYA_GARIS: Record<JenisHubungan, string | undefined> = { penerus: undefined, pecahan: "2 5", taklukan: "7 5" };

/** Pohon silsilah kerajaan. Simpul yang ada di peta era ini bisa diklik untuk membuka panelnya. */
export function SilsilahKerajaan({ silsilah, kunciAktif, tersedia, onPilih, onClose }: Props) {
  const tingkat = useMemo(() => tingkatSimpul(silsilah), [silsilah]);
  const baris = useMemo(() => {
    const hasil: (typeof silsilah.simpul)[] = [];
    for (const n of silsilah.simpul) (hasil[tingkat.get(n.kunci) ?? 0] ??= []).push(n);
    return hasil.filter(Boolean);
  }, [silsilah, tingkat]);

  const pohon = useRef<HTMLDivElement>(null);
  const kotak = useRef(new Map<string, HTMLElement>());
  const [garis, setGaris] = useState<Garis[]>([]);
  const [ukuran, setUkuran] = useState({ w: 0, h: 0 });
  const tenang = gerakDikurangi();

  useLayoutEffect(() => {
    const el = pohon.current;
    if (!el) return;
    // offset* tidak terpengaruh transform, jadi garis tetap tepat selama simpul beranimasi masuk.
    // .silsilah__pohon berposisi relative sehingga menjadi offsetParent tiap simpul.
    const ukur = () => {
      const baru: Garis[] = [];
      for (const n of silsilah.simpul) {
        const anak = kotak.current.get(n.kunci);
        if (!anak) continue;
        for (const d of n.dari ?? []) {
          const induk = kotak.current.get(d.kunci);
          if (!induk) continue;
          const x1 = induk.offsetLeft + induk.offsetWidth / 2;
          const y1 = induk.offsetTop + induk.offsetHeight;
          const x2 = anak.offsetLeft + anak.offsetWidth / 2;
          const y2 = anak.offsetTop;
          const tengah = (y1 + y2) / 2;
          baru.push({ d: `M${x1},${y1} C${x1},${tengah} ${x2},${tengah} ${x2},${y2}`, jenis: d.jenis, kunci: `${d.kunci}-${n.kunci}` });
        }
      }
      setGaris(baru);
      setUkuran({ w: el.scrollWidth, h: el.scrollHeight });
    };
    ukur();
    const amati = new ResizeObserver(ukur);
    amati.observe(el);
    return () => amati.disconnect();
  }, [silsilah]);

  // Simpul aktif digulir ke tengah supaya langsung terlihat di pohon yang panjang.
  useEffect(() => {
    kotak.current.get(kunciAktif)?.scrollIntoView({ block: "center", behavior: "auto" });
  }, [kunciAktif]);

  const tutup = useRef<HTMLButtonElement>(null);
  useEffect(() => { tutup.current?.focus(); }, []);

  const jenisDipakai = [...new Set(silsilah.simpul.flatMap((n) => (n.dari ?? []).map((d) => d.jenis)))];

  return createPortal(
    <div className="silsilah-latar" onClick={onClose}>
      <motion.div
        className="silsilah"
        role="dialog"
        aria-modal="true"
        aria-label={`Silsilah ${silsilah.nama}`}
        onClick={(e) => e.stopPropagation()}
        onKeyDown={(e) => { if (e.key === "Escape") { e.stopPropagation(); onClose(); } }}
        initial={tenang ? false : { opacity: 0, y: 16, scale: 0.98 }}
        animate={{ opacity: 1, y: 0, scale: 1 }}
        transition={{ duration: 0.25, ease: "easeOut" }}
      >
        <header className="silsilah__kepala">
          <h2>{silsilah.nama}</h2>
          <button ref={tutup} type="button" className="close" aria-label="Tutup silsilah" onClick={onClose}>
            <Icon name="tutup" size={16} />
          </button>
        </header>

        <div className="silsilah__gulir">
          <div className="silsilah__pohon" ref={pohon}>
            <svg className="silsilah__garis" width={ukuran.w} height={ukuran.h} aria-hidden="true">
              {garis.map((g, i) => (
                <motion.path
                  key={g.kunci}
                  d={g.d}
                  className={`silsilah__garis--${g.jenis}`}
                  strokeDasharray={GAYA_GARIS[g.jenis]}
                  // pathLength memakai stroke-dasharray, jadi garis putus-putus cukup memudar masuk.
                  initial={tenang ? false : GAYA_GARIS[g.jenis] ? { opacity: 0 } : { pathLength: 0 }}
                  animate={GAYA_GARIS[g.jenis] ? { opacity: 1 } : { pathLength: 1 }}
                  transition={{ duration: 0.45, delay: 0.1 + i * 0.04, ease: "easeOut" }}
                />
              ))}
            </svg>
            {baris.map((isi, t) => (
              <div className="silsilah__baris" key={t}>
                {isi.map((n, i) => {
                  const idPeta = n.ids.map((id) => tersedia.get(id)).find(Boolean);
                  const aktif = n.kunci === kunciAktif;
                  const kelas = "silsilah__simpul" + (aktif ? " is-aktif" : "") + (idPeta ? " is-ada" : "");
                  const isiSimpul = (
                    <>
                      <strong>{n.nama}</strong>
                      <span>{n.rentang}</span>
                    </>
                  );
                  const gerak = {
                    initial: tenang ? false : ({ opacity: 0, y: 10, filter: "blur(4px)" } as const),
                    animate: { opacity: 1, y: 0, filter: "blur(0px)" },
                    transition: { duration: 0.3, delay: t * 0.06 + i * 0.03 },
                  };
                  const simpanRef = (el: HTMLElement | null) => { if (el) kotak.current.set(n.kunci, el); else kotak.current.delete(n.kunci); };
                  return idPeta && !aktif ? (
                    <motion.button key={n.kunci} ref={simpanRef} type="button" className={kelas} onClick={() => onPilih(idPeta)} title="Buka di peta" {...gerak}>
                      {isiSimpul}
                    </motion.button>
                  ) : (
                    <motion.div key={n.kunci} ref={simpanRef} className={kelas} aria-current={aktif ? "true" : undefined} {...gerak}>
                      {isiSimpul}
                    </motion.div>
                  );
                })}
              </div>
            ))}
          </div>
        </div>

        <footer className="silsilah__legenda" aria-label="Keterangan garis">
          {jenisDipakai.map((j) => (
            <span key={j}>
              <svg width="26" height="8" aria-hidden="true"><path d="M1,4 H25" className={`silsilah__garis--${j}`} strokeDasharray={GAYA_GARIS[j]} /></svg>
              {LABEL_HUBUNGAN[j]}
            </span>
          ))}
          <span><i className="silsilah__titik" aria-hidden="true" /> ada di peta era ini</span>
        </footer>
      </motion.div>
    </div>,
    document.body,
  );
}
