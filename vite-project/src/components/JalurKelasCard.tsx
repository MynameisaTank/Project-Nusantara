import { useState } from "react";
import type { SejarahEvent } from "../types";
import type { JalurKelas } from "../lib/kelas";
import { AnimatePresence, motion } from "motion/react";
import StepIndikator from "./reactbits/StepIndikator";
import CountUp from "./reactbits/CountUp";

interface Props {
  kelas: JalurKelas;
  eventById: Record<string, SejarahEvent>;
  selectedId: string | null;
  selesai: Record<string, true>;
  onPick: (id: string) => void;
  /** buka halaman hasil; tombolnya muncul setelah semua langkah selesai */
  onHasil?: () => void;
}

/** Kartu jalur kelas untuk siswa: daftar peristiwa pilihan guru, dibuka berurutan. */
export function JalurKelasCard({ kelas, eventById, selectedId, selesai, onPick, onHasil }: Props) {
  const [terbuka, setTerbuka] = useState(true);
  const langkah = kelas.ids.map((id) => eventById[id]).filter((e): e is SejarahEvent => !!e);
  if (langkah.length === 0) return null;

  const idx = Math.max(0, langkah.findIndex((e) => e.id === selectedId));
  const aktif = langkah.findIndex((e) => e.id === selectedId) >= 0;
  const jumlahSelesai = langkah.filter((e) => selesai[e.id]).length;
  const catatanAktif = aktif && selectedId ? kelas.catatan?.[selectedId] : undefined;
  const ke = (i: number) => {
    const e = langkah[i];
    if (e) onPick(e.id);
  };

  return (
    <aside className={"jalur-kelas" + (terbuka ? "" : " is-ciut")} aria-label="Jalur kelas">
      <header className="jalur-kelas__kepala">
        <button type="button" className="jalur-kelas__judul" aria-expanded={terbuka} onClick={() => setTerbuka((v) => !v)}>
          <span className="jalur-kelas__kicker">Jalur kelas · <CountUp to={jumlahSelesai} />/{langkah.length} selesai</span>
          <strong>{kelas.judul}</strong>
        </button>
        <span className="jalur-kelas__ciut" aria-hidden="true">{terbuka ? "▴" : "▾"}</span>
      </header>

      {terbuka && (
        <>
          <div className="jalur-kelas__bar" aria-hidden="true">
            <span style={{ width: `${(jumlahSelesai / langkah.length) * 100}%` }} />
          </div>
          <ol className="jalur-kelas__daftar">
            {langkah.map((e, i) => (
              <li key={e.id}>
                <button
                  type="button"
                  className={(e.id === selectedId ? "is-aktif " : "") + (selesai[e.id] ? "is-selesai" : "")}
                  onClick={() => onPick(e.id)}
                  aria-current={e.id === selectedId ? "step" : undefined}
                >
                  <StepIndikator nomor={i + 1} status={selesai[e.id] ? "selesai" : e.id === selectedId ? "aktif" : "belum"} />
                  <span className="jalur-kelas__teks">{e.judul}</span>
                  {kelas.catatan?.[e.id] && <span className="jalur-kelas__ikon-catatan" title="Ada catatan guru" aria-label="Ada catatan guru">✎</span>}
                </button>
              </li>
            ))}
          </ol>
          <AnimatePresence initial={false} mode="wait">
            {catatanAktif && (
              <motion.div
                key={selectedId}
                className="jalur-kelas__catatan"
                role="note"
                initial={{ opacity: 0, y: -6, filter: "blur(4px)" }}
                animate={{ opacity: 1, y: 0, filter: "blur(0px)" }}
                exit={{ opacity: 0, y: -4 }}
                transition={{ duration: 0.25, ease: "easeOut" }}
              >
                <strong>Catatan guru</strong>
                <p>{catatanAktif}</p>
              </motion.div>
            )}
          </AnimatePresence>
          {onHasil && jumlahSelesai === langkah.length && (
            <div className="jalur-kelas__selesai">
              <button type="button" className="jalur-kelas__hasil" onClick={onHasil}>Lihat hasil</button>
            </div>
          )}
          <div className="jalur-kelas__nav">
            <button type="button" onClick={() => ke(idx - 1)} disabled={!aktif || idx === 0}>← Sebelumnya</button>
            <span>{aktif ? `Langkah ${idx + 1} dari ${langkah.length}` : "Pilih langkah"}</span>
            <button type="button" onClick={() => ke(aktif ? idx + 1 : 0)} disabled={aktif && idx === langkah.length - 1}>
              {aktif ? "Berikutnya →" : "Mulai →"}
            </button>
          </div>
        </>
      )}
    </aside>
  );
}
