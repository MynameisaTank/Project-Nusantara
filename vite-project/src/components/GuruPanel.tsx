import { useMemo, useState } from "react";
import type { SejarahEvent } from "../types";
import { buatTautanKelas, type JalurKelas } from "../lib/kelas";
import { Icon } from "./Icon";
import SpotlightCard from "./reactbits/SpotlightCard";
import AnimatedList from "./reactbits/AnimatedList";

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

  const byId = useMemo(() => new Map(events.map((e) => [e.id, e])), [events]);
  const urut = useMemo(() => [...events].sort((a, b) => a.mulai - b.mulai), [events]);
  const kata = cari.trim().toLowerCase();
  const daftar = kata ? urut.filter((e) => `${e.judul} ${e.tahun} ${e.lokasi.nama}`.toLowerCase().includes(kata)) : urut;
  const terpilih = ids.map((id) => byId.get(id)).filter((e): e is SejarahEvent => !!e);

  const kelas: JalurKelas = { era: eraId, judul: judul.trim() || "Jalur kelas", ids: terpilih.map((e) => e.id) };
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
      setStatus("Tautan disalin. Bagikan ke siswa lewat grup kelas atau papan tulis.");
    } catch {
      setStatus("Tidak bisa menyalin otomatis. Pilih tautan di kotak lalu salin manual.");
    }
  };
  const bagikan = async () => {
    try {
      await navigator.share({ title: kelas.judul, text: `${kelas.judul} · Project: Nusantara`, url: tautan });
    } catch { /* dibatalkan */ }
  };

  return (
    <section className={"guru-panel" + (layar ? " guru-panel--layar" : "")} aria-label="Susun jalur kelas">
      <header className="guru-panel__kepala">
        <div>
          <p className="guru-panel__kicker">{layar ? "Era terpilih" : "Mode guru"} · {eraNama}</p>
          <h2>Susun jalur kelas</h2>
        </div>
        {!layar && <button type="button" className="x" aria-label="Tutup mode guru" onClick={onClose}><Icon name="tutup" size={14} /></button>}
      </header>

      <label className="guru-panel__label">
        Judul jalur
        <input type="text" value={judul} maxLength={80} onChange={(e) => setJudul(e.target.value)} />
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
                  <span className="guru-panel__tahun">{e.tahun}</span>
                  <span>{e.judul}{e.penting ? " ★" : ""}</span>
                </label>
              );
            }}
          />
        </SpotlightCard>

        <SpotlightCard className="guru-panel__urut">
          <div className="guru-panel__urut-kepala">
            <strong>Urutan ({terpilih.length}/{MAKS})</strong>
            {terpilih.length > 1 && <button type="button" className="guru-link" onClick={urutkanTahun}>Urutkan menurut tahun</button>}
          </div>
          {terpilih.length === 0 ? (
            <p className="guru-panel__kosong">Centang peristiwa di kiri. Siswa akan membukanya berurutan.</p>
          ) : (
            <ol>
              {terpilih.map((e, i) => (
                <li key={e.id}>
                  <span className="guru-panel__judul">{e.judul}</span>
                  <span className="guru-panel__aksi">
                    <button type="button" aria-label={`Naikkan ${e.judul}`} onClick={() => geser(i, -1)} disabled={i === 0}>↑</button>
                    <button type="button" aria-label={`Turunkan ${e.judul}`} onClick={() => geser(i, 1)} disabled={i === terpilih.length - 1}>↓</button>
                    <button type="button" aria-label={`Hapus ${e.judul}`} onClick={() => alih(e.id)}>×</button>
                  </span>
                </li>
              ))}
            </ol>
          )}
        </SpotlightCard>
      </div>

      <footer className="guru-panel__kaki">
        <input className="guru-panel__tautan" type="text" readOnly value={tautan} placeholder="Tautan muncul setelah memilih peristiwa" onFocus={(e) => e.currentTarget.select()} aria-label="Tautan jalur kelas" />
        <div className="guru-panel__tombol">
          <button type="button" className="guru-btn guru-btn--utama glare-hover" onClick={salin} disabled={!tautan}>Salin tautan</button>
          {typeof navigator.share === "function" && <button type="button" className="guru-btn glare-hover" onClick={bagikan} disabled={!tautan}>Bagikan</button>}
          <button type="button" className="guru-btn glare-hover" onClick={() => onCoba(kelas)} disabled={!tautan}>Coba sebagai siswa</button>
        </div>
        {status && <p className="guru-panel__status" role="status">{status}</p>}
      </footer>
    </section>
  );
}
