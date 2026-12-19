import { useState } from "react";
import type { SejarahEvent } from "../types";
import type { JalurKelas } from "../lib/kelas";
import StepIndikator from "./reactbits/StepIndikator";

interface Props {
  kelas: JalurKelas;
  eventById: Record<string, SejarahEvent>;
  selectedId: string | null;
  selesai: Record<string, true>;
  onPick: (id: string) => void;
}

/** Kartu jalur kelas untuk siswa: daftar peristiwa pilihan guru, dibuka berurutan. */
export function JalurKelasCard({ kelas, eventById, selectedId, selesai, onPick }: Props) {
  const [terbuka, setTerbuka] = useState(true);
  const langkah = kelas.ids.map((id) => eventById[id]).filter((e): e is SejarahEvent => !!e);
  if (langkah.length === 0) return null;

  const idx = Math.max(0, langkah.findIndex((e) => e.id === selectedId));
  const aktif = langkah.findIndex((e) => e.id === selectedId) >= 0;
  const jumlahSelesai = langkah.filter((e) => selesai[e.id]).length;
  const ke = (i: number) => {
    const e = langkah[i];
    if (e) onPick(e.id);
  };

  return (
    <aside className={"jalur-kelas" + (terbuka ? "" : " is-ciut")} aria-label="Jalur kelas">
      <header className="jalur-kelas__kepala">
        <button type="button" className="jalur-kelas__judul" aria-expanded={terbuka} onClick={() => setTerbuka((v) => !v)}>
          <span className="jalur-kelas__kicker">Jalur kelas · {jumlahSelesai}/{langkah.length} selesai</span>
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
                </button>
              </li>
            ))}
          </ol>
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
