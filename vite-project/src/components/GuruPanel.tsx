import { useMemo, useState } from "react";
import { AnimatePresence, motion } from "motion/react";
import type { SejarahEvent } from "../types";
import { buatTautanKelas, MAKS_CATATAN, type JalurKelas } from "../lib/kelas";
import { Icon } from "./Icon";
import SpotlightCard from "./reactbits/SpotlightCard";
import AnimatedList from "./reactbits/AnimatedList";
import ClickSpark from "./reactbits/ClickSpark";

interface Props {
  eraId: string;
  eraNama: string;
  events: SejarahEvent[];
  /** jalur yang sedang dipakai, kalau ada, supaya bisa disunting ulang */
  awal?: JalurKelas | null;
  onClose: () => void;
  /** guru mencoba jalurnya sendiri seperti siswa */
  onCoba: (kelas: JalurKelas) => void;
  /** dipakai di layar mode guru (menu utama), bukan melayang di atas peta */
  layar?: boolean;
}

const MAKS = 40;

export function GuruPanel({ eraId, eraNama, events, awal, onClose, onCoba, layar = false }: Props) {
  const [judul, setJudul] = useState(awal?.era === eraId ? awal.judul : `Jalur kelas: ${eraNama}`);
  const [ids, setIds] = useState<string[]>(awal?.era === eraId ? awal.ids : []);
  const [cari, setCari] = useState("");
  const [status, setStatus] = useState("");
  const [catatan, setCatatan] = useState<Record<string, string>>(awal?.era === eraId ? awal.catatan ?? {} : {});
  const [sunting, setSunting] = useState<string | null>(null);

  const byId = useMemo(() => new Map(events.map((e) => [e.id, e])), [events]);
  const urut = useMemo(() => [...events].sort((a, b) => a.mulai - b.mulai), [events]);
  const kata = cari.trim().toLowerCase();
  const daftar = kata ? urut.filter((e) => `${e.judul} ${e.tahun} ${e.lokasi.nama}`.toLowerCase().includes(kata)) : urut;
  const terpilih = ids.map((id) => byId.get(id)).filter((e): e is SejarahEvent => !!e);

  const catatanTerpakai = Object.fromEntries(terpilih.map((e) => [e.id, (catatan[e.id] ?? "").trim()]).filter(([, t]) => t));
  const kelas: JalurKelas = {
    era: eraId,
    judul: judul.trim() || "Jalur kelas",
    ids: terpilih.map((e) => e.id),
    ...(Object.keys(catatanTerpakai).length ? { catatan: catatanTerpakai } : {}),
  };
  const tautan = terpilih.length > 0 ? buatTautanKelas(kelas) : "";

  const alih = (id: string) => {
    setStatus("");
    setIds((l) => (l.includes(id) ? l.filter((x) => x !== id) : l.length >= MAKS ? l : [...l, id]));
  };
  const geser = (i: number, arah: -1 | 1) => {
    setIds((l) => {
      const j = i + arah;
      if (j < 0 || j >= l.length) return l;
      const baru = [...l];
      [baru[i], baru[j]] = [baru[j]!, baru[i]!];
      return baru;
    });
  };
  const urutkanTahun = () => setIds((l) => [...l].sort((a, b) => (byId.get(a)?.mulai ?? 0) - (byId.get(b)?.mulai ?? 0)));

  const salin = async () => {
    try {
      await navigator.clipboard.writeText(tautan);
      setStatus("Tautan disalin.");
    } catch {
      setStatus("Gagal menyalin. Salin manual dari kotak tautan.");
    }
  };
  const bagikan = async () => {
    try {
      await navigator.share({ title: kelas.judul, text: `${kelas.judul} · Project: Nusantara`, url: tautan });
    } catch { /* dibatalkan */ }
  };

  return (
    <section className={"guru-panel" + (layar ? " guru-panel--layar" : "")} aria-label="Susun jalur kelas">
      {!layar && (
        <header className="guru-panel__kepala">
          <div>
            <p className="guru-panel__kicker">Mode guru · {eraNama}</p>
            <h2>Susun jalur kelas</h2>
          </div>
          <button type="button" className="x" aria-label="Tutup mode guru" onClick={onClose}><Icon name="tutup" size={14} /></button>
        </header>
      )}

      <label className="guru-panel__label">
        <span className={layar ? "sr-only" : undefined}>Judul jalur</span>
        <input type="text" value={judul} maxLength={80} placeholder="Judul jalur" onChange={(e) => setJudul(e.target.value)} />
      </label>

      <div className="guru-panel__kolom">
        <SpotlightCard className="guru-panel__pilih">
          <input type="search" placeholder="Cari peristiwa…" value={cari} onChange={(e) => setCari(e.target.value)} aria-label="Cari peristiwa" />
          <AnimatedList
            items={daftar}
            getKey={(e) => e.id}
            render={(e) => {
              const ada = ids.includes(e.id);
              return (
                <label className={ada ? "is-pilih" : undefined}>
                  <input type="checkbox" checked={ada} onChange={() => alih(e.id)} disabled={!ada && ids.length >= MAKS} />
                  <span className="guru-panel__tahun" title={e.tahun}>{e.tahun}</span>
                  <span>{e.judul}{e.penting ? " ★" : ""}</span>
                </label>
              );
            }}
          />
        </SpotlightCard>

        <SpotlightCard className="guru-panel__urut">
          <div className="guru-panel__urut-kepala">
            <strong>Urutan · {terpilih.length}/{MAKS}</strong>
            {terpilih.length > 1 && <button type="button" className="guru-link" onClick={urutkanTahun}>Urutkan tahun</button>}
          </div>
          {terpilih.length === 0 ? (
            <p className="guru-panel__kosong">Belum ada peristiwa.</p>
          ) : (
            <ol>
              {terpilih.map((e, i) => (
                <li key={e.id} className={sunting === e.id ? "is-sunting" : undefined}>
                  <span className="guru-panel__judul">{e.judul}</span>
                  <span className="guru-panel__aksi">
                    <button
                      type="button"
                      className={"guru-panel__catat" + (catatan[e.id]?.trim() ? " is-ada" : "")}
                      aria-label={`Catatan guru untuk ${e.judul}`}
                      aria-expanded={sunting === e.id}
                      title="Catatan guru"
                      onClick={() => setSunting((v) => (v === e.id ? null : e.id))}
                    >✎</button>
                    <button type="button" aria-label={`Naikkan ${e.judul}`} onClick={() => geser(i, -1)} disabled={i === 0}>↑</button>
                    <button type="button" aria-label={`Turunkan ${e.judul}`} onClick={() => geser(i, 1)} disabled={i === terpilih.length - 1}>↓</button>
                    <button type="button" aria-label={`Hapus ${e.judul}`} onClick={() => alih(e.id)}>×</button>
                  </span>
                  <AnimatePresence initial={false}>
                    {sunting === e.id && (
                      <motion.div
                        className="guru-panel__catatan"
                        initial={{ height: 0, opacity: 0 }}
                        animate={{ height: "auto", opacity: 1 }}
                        exit={{ height: 0, opacity: 0 }}
                        transition={{ duration: 0.22, ease: "easeOut" }}
                      >
                        <textarea
                          autoFocus
                          rows={2}
                          maxLength={MAKS_CATATAN}
                          placeholder="Catatan atau pertanyaan untuk siswa"
                          value={catatan[e.id] ?? ""}
                          onChange={(ev) => { const t = ev.target.value; setCatatan((c) => ({ ...c, [e.id]: t })); }}
                          aria-label={`Catatan guru untuk ${e.judul}`}
                        />
                        <span className="guru-panel__sisa">{(catatan[e.id] ?? "").length}/{MAKS_CATATAN}</span>
                      </motion.div>
                    )}
                  </AnimatePresence>
                </li>
              ))}
            </ol>
          )}
        </SpotlightCard>
      </div>

      <footer className="guru-panel__kaki">
        {tautan && <input className="guru-panel__tautan" type="text" readOnly value={tautan} onFocus={(e) => e.currentTarget.select()} aria-label="Tautan jalur kelas" />}
        <ClickSpark className="guru-panel__tombol" saring="button:not(:disabled)" sparkColor="#a8692f">
          <button type="button" className="guru-btn guru-btn--utama glare-hover" onClick={salin} disabled={!tautan}>Salin tautan</button>
          {typeof navigator.share === "function" && <button type="button" className="guru-btn glare-hover" onClick={bagikan} disabled={!tautan}>Bagikan</button>}
          <button type="button" className="guru-btn glare-hover" onClick={() => onCoba(kelas)} disabled={!tautan}>Coba sebagai siswa</button>
        </ClickSpark>
        {status && <p className="guru-panel__status" role="status">{status}</p>}
      </footer>
    </section>
  );
}
