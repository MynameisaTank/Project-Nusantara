import { useEffect, useMemo, useState, type CSSProperties, type ReactNode } from "react";
import type { Bentrok, Pasukan, PihakPasukan } from "../types";
import { PROFIL_SATUAN, type AngkaKorban, type KorbanSisi, type Pertempuran } from "../data/profilSatuan";
import { PERTEMPURAN_MERDEKA } from "../data/pertempuranMerdeka";
import { PERTEMPURAN_KINI } from "../data/profilKini";
import { PERTEMPURAN_LAMA } from "../data/profilLama";
import { NAMA_PIHAK, WARNA_PIHAK } from "../data/pihak";

const SEMUA_PERTEMPURAN = [...PERTEMPURAN_MERDEKA, ...PERTEMPURAN_KINI, ...PERTEMPURAN_LAMA];
import { TOKOH_MILITER } from "../data/tokohMiliter";
import { INDUK_SATUAN, KOMANDO_MERDEKA } from "../data/komandoMerdeka";
import { FOTO_TOKOH } from "../data/fotoTokoh";
import { inisialNama } from "../data/penguasaDetail";
import { keadaanPasukan } from "../lib/posisiPasukan";
import { labelWaktu } from "../lib/waktu";
import { gambarResponsif, cadanganGambar } from "../lib/gambar";
import { FotoUtuh } from "./FotoUtuh";
import { Icon } from "./Icon";
import { CometCard } from "./ui/comet-card";
import "../styles/kingdom-panel.css";
import "../styles/panel-card.css";
import "../styles/militer.css";

export type PilihanMiliter = { jenis: "satuan" | "bentrok" | "pertempuran"; id: string };

interface Props {
  pilihan: PilihanMiliter;
  year: number;
  pasukan: Pasukan[];
  bentrok: Bentrok[];
  onClose: () => void;
  onPilih: (p: PilihanMiliter) => void;
  /** zoom peta ke pertempuran; waktu diisi bila peta perlu melompat ke tanggal pertempuran */
  onZoom: (batas: [[number, number], [number, number]], waktu?: number) => void;
  /** era bulanan (label tanggal); era tahunan memakai label tahun dan nama jenis pasukan tradisional */
  bulanan: boolean;
  /** buka cerita event yang terkait dengan pertempuran */
  onBukaEvent?: (id: string) => void;
}

const NAMA_ESELON: Record<string, string> = {
  tentara: "Tentara", korps: "Korps", divisi: "Divisi", brigade: "Brigade", resimen: "Resimen", batalion: "Batalion", kompi: "Kompi", peleton: "Peleton",
};
const NAMA_JENIS: Record<string, string> = {
  infanteri: "Infanteri", "lintas-udara": "Lintas udara", marinir: "Marinir", artileri: "Artileri", komando: "Komando", laskar: "Laskar",
  zeni: "Zeni", "lapis-baja": "Lapis baja", kavaleri: "Kavaleri", kapal: "Kapal perang", "kapal-induk": "Kapal induk",
  "kapal-selam": "Kapal selam", "kapal-angkut": "Kapal angkut dan pendarat",
  "pesawat-pemburu": "Pesawat pemburu", "pesawat-pembom": "Pesawat pembom", "pesawat-angkut": "Pesawat angkut", "pesawat-intai": "Pesawat intai",
};
/** Nama jenis pasukan di era tahunan (tanpa istilah satuan militer modern). */
const NAMA_JENIS_LAMA: Record<string, string> = {
  infanteri: "Pasukan darat", laskar: "Pasukan rakyat", kavaleri: "Pasukan berkuda", artileri: "Pasukan meriam", kapal: "Armada", "kapal-angkut": "Armada pengangkut",
};
const NAMA_AKHIR: Record<string, string> = {
  keluar: "Meninggalkan wilayah peta", menyerah: "Menyerah", hancur: "Hancur", ditangkap: "Pemimpinnya ditangkap", bergabung: "Melebur ke satuan lain", gerilya: "Mundur ke pegunungan untuk bergerilya",
};

const angka = new Intl.NumberFormat("id-ID");
/** Era tahunan: tahun-tahun (bulat) saat satuan tampil di peta; satuan yang ditandai menyerah/hancur masih tampil setahun lagi. */
function rentangTahun(awal: number, akhir: number, ujung?: string): string {
  const a = Math.ceil(awal - 1e-6);
  const z = Math.max(a, Math.floor(akhir + (ujung === "menyerah" || ujung === "hancur" || ujung === "ditangkap" ? 0.999 : 0) + 1e-6));
  return a === z ? String(a) : `${a} – ${z}`;
}
const teksKorban = (n?: AngkaKorban) => (n === undefined ? "–" : typeof n === "number" ? angka.format(n) : `${angka.format(n[0])}–${angka.format(n[1])}`);
function totalKorban(k: KorbanSisi): AngkaKorban | undefined {
  const isi = [k.tewas, k.hilang, k.tertawan].filter((n): n is AngkaKorban => n !== undefined);
  if (isi.length === 0) return undefined;
  const lo = isi.reduce<number>((s, n) => s + (typeof n === "number" ? n : n[0]), 0);
  const hi = isi.reduce<number>((s, n) => s + (typeof n === "number" ? n : n[1]), 0);
  return lo === hi ? lo : [lo, hi];
}

const pertempuranBentrok = new Map<string, Pertempuran>();
for (const g of SEMUA_PERTEMPURAN) for (const b of g.bentrok) pertempuranBentrok.set(b, g);

/** Kotak batas pertempuran dengan jarak minimum supaya zoom tidak terlalu dekat. */
function batasPertempuran(bs: Bentrok[]): [[number, number], [number, number]] | null {
  if (bs.length === 0) return null;
  let s = 90, w = 180, n = -90, e = -180;
  for (const b of bs) { s = Math.min(s, b.lat); n = Math.max(n, b.lat); w = Math.min(w, b.lng); e = Math.max(e, b.lng); }
  const pad = 0.12;
  const tl = Math.max(0, 0.35 - (n - s)) / 2, tb = Math.max(0, 0.35 - (e - w)) / 2;
  return [[s - pad - tl, w - pad - tb], [n + pad + tl, e + pad + tb]];
}

export function ProfilMiliter({ pilihan, year, pasukan, bentrok, onClose, onPilih, onZoom, bulanan, onBukaEvent }: Props) {
  const [tokoh, setTokoh] = useState<string | null>(null);
  useEffect(() => setTokoh(null), [pilihan.jenis, pilihan.id]);

  const pasukanById = useMemo(() => new Map(pasukan.map((p) => [p.id, p])), [pasukan]);
  const bentrokById = useMemo(() => new Map(bentrok.map((b) => [b.id, b])), [bentrok]);

  const satuan = pilihan.jenis === "satuan" ? pasukanById.get(pilihan.id) : undefined;
  const pertempuran =
    pilihan.jenis === "bentrok" ? pertempuranBentrok.get(pilihan.id)
    : pilihan.jenis === "pertempuran" ? SEMUA_PERTEMPURAN.find((g) => g.id === pilihan.id)
    : undefined;
  const bentrokTunggal = pilihan.jenis === "bentrok" && !pertempuran ? bentrokById.get(pilihan.id) : undefined;

  const bentrokGrup = useMemo(
    () => (pertempuran ? pertempuran.bentrok.map((id) => bentrokById.get(id)).filter((b): b is Bentrok => !!b).sort((a, b) => a.waktu - b.waktu) : bentrokTunggal ? [bentrokTunggal] : []),
    [pertempuran, bentrokTunggal, bentrokById]
  );

  const zoomKe = (bs: Bentrok[], lompat: boolean) => {
    const batas = batasPertempuran(bs);
    if (batas) onZoom(batas, lompat ? bs[0]?.waktu : undefined);
  };
  // battle zoom: buka pertempuran = peta langsung mendekat ke medan tempurnya
  useEffect(() => {
    if (pilihan.jenis !== "satuan") zoomKe(bentrokGrup, pilihan.jenis === "pertempuran");
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pilihan.jenis, pilihan.id]);

  let pihak: PihakPasukan = "indonesia";
  let chip = "Pertempuran";
  let judul = bentrokTunggal?.nama ?? "";
  let meta = "";
  if (satuan) {
    pihak = satuan.pihak;
    chip = `Profil satuan · ${NAMA_PIHAK[satuan.pihak]}`;
    judul = satuan.satuan ?? satuan.nama;
    meta = satuan.nama;
  } else if (pertempuran) {
    pihak = pertempuran.sisi[0].pihak;
    judul = pertempuran.nama;
  }
  if (bentrokGrup.length) {
    const a = bentrokGrup[0]!.waktu, z = bentrokGrup[bentrokGrup.length - 1]!.waktu;
    if (!satuan) meta = labelWaktu(a, bulanan, true) + (z - a > (bulanan ? 1 / 372 : 0.5) ? ` – ${labelWaktu(z, bulanan, true)}` : "");
  }

  return (
    <CometCard className="panel-card">
      <aside className="panel kingdom-panel militer-panel" aria-label={`Detail ${judul}`}>
        <div className="panel-head">
          <button type="button" className="close" aria-label="Tutup" onClick={onClose}>
            <Icon name="tutup" size={16} />
          </button>
          <span className="chip" style={{ "--c": WARNA_PIHAK[pihak] } as CSSProperties}>{chip}</span>
          <h2>{judul}</h2>
          {meta && <p className="meta">{meta}</p>}
        </div>
        <div className="panel-body">
          {tokoh ? (
            <TokohView id={tokoh} onKembali={() => setTokoh(null)} kembaliKe={judul} />
          ) : satuan ? (
            <SatuanView p={satuan} year={year} bulanan={bulanan} pasukanById={pasukanById} onTokoh={setTokoh} onPilih={onPilih} />
          ) : pertempuran || bentrokTunggal ? (
            <PertempuranView g={pertempuran} bentrok={bentrokGrup} bulanan={bulanan} pasukanById={pasukanById} onPilih={onPilih} onZoom={() => zoomKe(bentrokGrup, false)} onBukaEvent={onBukaEvent} />
          ) : (
            <p className="kingdom-ringkas">Data belum tersedia.</p>
          )}
        </div>
      </aside>
    </CometCard>
  );
}

function KartuTokoh({ kunci, peran, onTokoh }: { kunci: string; peran: string; onTokoh: (id: string) => void }) {
  const t = TOKOH_MILITER[kunci];
  const nama = t?.nama ?? kunci;
  const foto = t ? FOTO_TOKOH[kunci] : undefined;
  const isi = (
    <>
      {foto ? (
        <img className="militer-tokoh__foto" src={gambarResponsif(foto.src, 56)} alt="" loading="lazy" decoding="async" onError={cadanganGambar(foto.src)} />
      ) : (
        <span className="militer-tokoh__foto militer-tokoh__inisial" aria-hidden="true">{inisialNama(nama)}</span>
      )}
      <span className="militer-tokoh__teks">
        <small>{peran}</small>
        <strong>{nama}</strong>
        {t && <em>{t.pangkat}</em>}
      </span>
    </>
  );
  return t ? (
    <button type="button" className="militer-tokoh" onClick={() => onTokoh(kunci)}>{isi}</button>
  ) : (
    <div className="militer-tokoh militer-tokoh--polos">{isi}</div>
  );
}

function SatuanView({ p, year, bulanan, pasukanById, onTokoh, onPilih }: {
  p: Pasukan; year: number; bulanan: boolean; pasukanById: Map<string, Pasukan>; onTokoh: (id: string) => void; onPilih: (x: PilihanMiliter) => void;
}) {
  const prof = PROFIL_SATUAN[p.id];
  const k = keadaanPasukan(p, year);
  const awal = p.titik[0]?.[0], akhir = p.titik[p.titik.length - 1]?.[0];
  const laut = p.jenis?.startsWith("kapal");
  const udara = p.jenis?.startsWith("pesawat");
  const daftar = SEMUA_PERTEMPURAN.filter((g) => g.sisi.some((s) => s.satuan.includes(p.id)));
  const jenis = !bulanan
    ? NAMA_JENIS_LAMA[p.jenis ?? "infanteri"] ?? NAMA_JENIS[p.jenis ?? "infanteri"]
    : [p.eselon ? NAMA_ESELON[p.eselon] : laut ? "Gugus kapal" : udara ? (Math.max(0, ...p.titik.map((x) => x[3] ?? 0)) > 1 ? "Kelompok pesawat" : "") : "", NAMA_JENIS[p.jenis ?? "infanteri"]].filter(Boolean).join(" · ");
  return (
    <>
      <section>
        <p className="kingdom-stat"><span>Jenis</span><strong>{jenis}</strong></p>
        {k?.jumlah !== undefined && (
          <p className="kingdom-stat"><span>Kekuatan sekarang</span><strong>± {angka.format(Math.round(k.jumlah))}{laut ? " kapal" : udara ? " pesawat" : " orang"}</strong></p>
        )}
        {awal !== undefined && akhir !== undefined && (
          <p className="kingdom-stat"><span>Di peta</span><strong>{bulanan ? `${labelWaktu(awal, true)} – ${labelWaktu(akhir, true)}` : rentangTahun(awal, akhir, p.akhir)}</strong></p>
        )}
        {p.akhir && <p className="kingdom-stat"><span>Akhir</span><strong>{laut && p.akhir === "hancur" ? "Tenggelam" : udara && p.akhir === "hancur" && Math.max(0, ...p.titik.map((x) => x[3] ?? 0)) <= 1 ? "Ditembak jatuh" : NAMA_AKHIR[p.akhir]}</strong></p>}
      </section>

      {(prof?.komandan || prof?.atasan || prof?.tokohLain?.length) && (
        <section className="step">
          <h3>Komando</h3>
          <div className="militer-tokoh-daftar">
            {prof.komandan && <KartuTokoh kunci={prof.komandan} peran="Komandan" onTokoh={onTokoh} />}
            {prof.atasan && <KartuTokoh kunci={prof.atasan} peran="Panglima di atasnya" onTokoh={onTokoh} />}
            {prof.tokohLain?.map((t) => <KartuTokoh key={t} kunci={t} peran="Tokoh lain" onTokoh={onTokoh} />)}
          </div>
        </section>
      )}

      <RantaiKomando id={p.id} pasukanById={pasukanById} onTokoh={onTokoh} onPilih={onPilih} />

      {prof && (
        <>
          <section className="step">
            <h3>Tentang</h3>
            <p className="kingdom-ringkas">{prof.tentang}</p>
          </section>
          <section className="step">
            <h3>Komposisi</h3>
            <ul className="kingdom-sorotan">
              {prof.komposisi.map((x) => <li key={x}>{x}</li>)}
            </ul>
          </section>
        </>
      )}

      {daftar.length > 0 && (
        <section className="step">
          <h3>Pertempuran</h3>
          <ul className="militer-daftar">
            {daftar.map((g) => (
              <li key={g.id}>
                <button type="button" className="kingdom-ruler-btn" onClick={() => onPilih({ jenis: "pertempuran", id: g.id })}>{g.nama}</button>
              </li>
            ))}
          </ul>
        </section>
      )}

      {prof?.catatan && <p className="kingdom-note">{prof.catatan}</p>}
      <p className="kingdom-note">Jumlah pasukan dan susunan satuan adalah perkiraan.</p>
    </>
  );
}

/** induk → anak-anaknya, urut menurut kemunculan di data */
const ANAK_KOMANDO = new Map<string, string[]>();
for (const [anak, induk] of Object.entries(INDUK_SATUAN)) ANAK_KOMANDO.set(induk, [...(ANAK_KOMANDO.get(induk) ?? []), anak]);
for (const [id, k] of Object.entries(KOMANDO_MERDEKA)) if (k.induk) ANAK_KOMANDO.set(k.induk, [...(ANAK_KOMANDO.get(k.induk) ?? []), id]);
const indukDari = (id: string) => INDUK_SATUAN[id] ?? KOMANDO_MERDEKA[id]?.induk;

/** Pohon komando: jalur dari puncak ke satuan ini dibuka penuh, cabang lain cukup satu tingkat. */
function RantaiKomando({ id, pasukanById, onTokoh, onPilih }: {
  id: string; pasukanById: Map<string, Pasukan>; onTokoh: (id: string) => void; onPilih: (x: PilihanMiliter) => void;
}) {
  const jalur = new Set<string>([id]);
  let puncak = id;
  for (let i = 0, up = indukDari(id); up && i < 12; i++, up = indukDari(up)) { jalur.add(up); puncak = up; }
  if (puncak === id && !ANAK_KOMANDO.has(id)) return null;
  const catatan = [...jalur].map((k) => KOMANDO_MERDEKA[k]?.catatan).filter(Boolean);

  const simpul = (k: string): ReactNode => {
    const kom = KOMANDO_MERDEKA[k];
    const sat = pasukanById.get(k);
    if (!kom && !sat) return null;
    const komandan = kom?.komandan ?? PROFIL_SATUAN[k]?.komandan;
    const anak = (ANAK_KOMANDO.get(k) ?? []).filter((a) => KOMANDO_MERDEKA[a] || pasukanById.has(a));
    const buka = jalur.has(k);
    const nama = sat ? sat.satuan ?? sat.nama : kom!.nama;
    return (
      <li key={k} className={k === id ? "militer-pohon__ini" : undefined}>
        <div className="militer-pohon__simpul">
          {sat && k !== id ? (
            <button type="button" className="kingdom-ruler-btn" onClick={() => onPilih({ jenis: "satuan", id: k })}>{nama}</button>
          ) : (
            <strong aria-current={k === id ? "true" : undefined}>{nama}</strong>
          )}
          {sat?.eselon && <small className="militer-pohon__eselon">{NAMA_ESELON[sat.eselon]}</small>}
          {komandan && (
            TOKOH_MILITER[komandan] ? (
              <button type="button" className="militer-pohon__tokoh" onClick={() => onTokoh(komandan)}>{TOKOH_MILITER[komandan]!.nama}</button>
            ) : (
              <span className="militer-pohon__tokoh">{komandan}</span>
            )
          )}
          {!buka && anak.length > 0 && <small className="militer-pohon__lagi">+{anak.length} satuan</small>}
        </div>
        {buka && anak.length > 0 && <ul>{anak.map(simpul)}</ul>}
      </li>
    );
  };

  return (
    <section className="step">
      <h3>Rantai komando</h3>
      <ul className="militer-pohon">{simpul(puncak)}</ul>
      {catatan.map((c) => <p key={c} className="kingdom-note">{c}</p>)}
    </section>
  );
}

function PertempuranView({ g, bentrok, bulanan, pasukanById, onPilih, onZoom, onBukaEvent }: {
  g?: Pertempuran; bentrok: Bentrok[]; bulanan: boolean; pasukanById: Map<string, Pasukan>; onPilih: (x: PilihanMiliter) => void; onZoom: () => void;
  onBukaEvent?: (id: string) => void;
}) {
  const baris: [string, keyof KorbanSisi | "total"][] = [["Gugur/tewas (KIA)", "tewas"], ["Hilang (MIA)", "hilang"], ["Tertawan", "tertawan"], ["Total", "total"]];
  return (
    <>
      <button type="button" className="militer-zoom" onClick={onZoom}>Dekatkan peta ke pertempuran</button>
      {g?.event && onBukaEvent && (
        <button type="button" className="militer-zoom militer-cerita" onClick={() => onBukaEvent(g.event!)}>Baca ceritanya</button>
      )}
      {g && (
        <>
          <section className="step militer-step-awal">
            <h3>Tentang</h3>
            <p className="kingdom-ringkas">{g.tentang}</p>
          </section>
          <section className="step">
            <h3>Hasil</h3>
            <p className="kingdom-ringkas">{g.hasil}</p>
          </section>
          <section className="step">
            <h3>Korban</h3>
            <table className="militer-korban">
              <thead>
                <tr>
                  <th scope="col"><span className="sr-only">Jenis korban</span></th>
                  {g.sisi.map((s) => <th key={s.nama} scope="col" style={{ "--c": WARNA_PIHAK[s.pihak] } as CSSProperties}>{s.nama}</th>)}
                </tr>
              </thead>
              <tbody>
                {baris.map(([label, kunci]) => (
                  <tr key={kunci} className={kunci === "total" ? "militer-korban__total" : undefined}>
                    <th scope="row">{label}</th>
                    {g.sisi.map((s) => {
                      const n = kunci === "total" ? totalKorban(s.korban) : s.korban[kunci];
                      return <td key={s.nama}>{n === undefined ? <span className="militer-korban__kosong" title="Tidak tercatat">–</span> : teksKorban(n)}</td>;
                    })}
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="kingdom-note">Angka korban adalah perkiraan dan berbeda-beda menurut sumber. Tanda – berarti tidak tercatat.</p>
          </section>
          <section className="step">
            <h3>Pasukan yang terlibat</h3>
            <div className="militer-sisi">
              {g.sisi.map((s) => (
                <div key={s.nama} style={{ "--c": WARNA_PIHAK[s.pihak] } as CSSProperties}>
                  <h4>{s.nama}</h4>
                  <ul className="militer-daftar">
                    {s.satuan.map((id) => {
                      const p = pasukanById.get(id);
                      return p ? (
                        <li key={id}>
                          <button type="button" className="kingdom-ruler-btn" onClick={() => onPilih({ jenis: "satuan", id })}>{p.satuan ?? p.nama}</button>
                        </li>
                      ) : null;
                    })}
                    {s.satuan.length === 0 && <li className="militer-korban__kosong">Tidak ditampilkan di peta</li>}
                  </ul>
                </div>
              ))}
            </div>
          </section>
        </>
      )}
      {bentrok.length > 0 && (
        <section className="step">
          <h3>Rangkaian peristiwa</h3>
          <ol className="militer-rangkaian">
            {bentrok.map((b) => (
              <li key={b.id}><time>{b.ket ?? labelWaktu(b.waktu, bulanan)}</time>{b.nama}</li>
            ))}
          </ol>
        </section>
      )}
      {g?.catatan && <p className="kingdom-note">{g.catatan}</p>}
    </>
  );
}

function TokohView({ id, onKembali, kembaliKe }: { id: string; onKembali: () => void; kembaliKe: string }) {
  const t = TOKOH_MILITER[id];
  const foto = FOTO_TOKOH[id];
  if (!t) return null;
  return (
    <>
      <button type="button" className="kingdom-back" onClick={onKembali}>← Kembali ke {kembaliKe}</button>
      <section>
        {foto ? (
          <figure className="kingdom-foto">
            <FotoUtuh src={foto.src} alt={t.nama} lebar={340} />
            <figcaption>
              {foto.keterangan}
              <span className="kingdom-foto-sumber">
                {foto.lisensi} · {foto.penulis} · <a href={foto.halaman} target="_blank" rel="noreferrer">Wikimedia Commons</a>
              </span>
            </figcaption>
          </figure>
        ) : (
          <div className="kingdom-foto-kosong" aria-hidden="true">
            <span>{inisialNama(t.nama)}</span>
            <small>Foto belum tersedia</small>
          </div>
        )}
        <p className="kingdom-ruler-nama">{t.nama}</p>
        <p className="kingdom-ruler-gelar">{t.pangkat}</p>
        {t.hidup && <p className="kingdom-ruler-masa">{t.hidup}</p>}
      </section>
      <section className="step">
        <h3>Tentang</h3>
        <p className="kingdom-ringkas">{t.tentang}</p>
      </section>
    </>
  );
}
