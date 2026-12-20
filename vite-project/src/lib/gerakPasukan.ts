/*
 * Lapisan gerak untuk era bulanan: wilayah yang direbut meluas dari titik pendaratan,
 * penanda pasukan (simbol satuan ala peta militer: kotak berisi tanda jenis, tanda eselon dan bendera
 * di atasnya, nama satuan paling atas, jumlah di kanan) bergerak mengikuti waktu visual yang dianimasikan,
 * dan penanda pertempuran muncul (dengan kabarnya) saat waktu visual tiba di tanggalnya.
 */
import L from "leaflet";
import type { BenderaSatuan, Bentrok, EselonSatuan, JenisSatuan, Pasukan, PihakPasukan, Sapuan } from "../types";
import { warnaCerah } from "./warnaCerah";
import { keadaanPasukan } from "./posisiPasukan";
import { WARNA_PIHAK, isiPucat } from "../data/pihak";

type XY = [number, number];

const SISI_LINGKARAN = 36;
const LINGKARAN: XY[] = Array.from({ length: SISI_LINGKARAN }, (_, i) => {
  const s = (i / SISI_LINGKARAN) * Math.PI * 2;
  return [Math.cos(s), Math.sin(s)];
});

function potongGaris(p: XY, q: XY, a: XY, b: XY): XY {
  const d = (p[0] - q[0]) * (a[1] - b[1]) - (p[1] - q[1]) * (a[0] - b[0]);
  if (Math.abs(d) < 1e-12) return q;
  const t = ((p[0] - a[0]) * (a[1] - b[1]) - (p[1] - a[1]) * (a[0] - b[0])) / d;
  return [p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])];
}

/** Sutherland–Hodgman: potong cincin dengan poligon cembung berlawanan arah jarum jam. */
function potongCembung(cincin: XY[], klip: XY[]): XY[] {
  let hasil = cincin;
  for (let i = 0; i < klip.length && hasil.length > 0; i++) {
    const a = klip[i]!;
    const b = klip[(i + 1) % klip.length]!;
    const dalam = (p: XY) => (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) >= 0;
    const masuk = hasil;
    hasil = [];
    for (let j = 0; j < masuk.length; j++) {
      const kini = masuk[j]!;
      const dulu = masuk[(j + masuk.length - 1) % masuk.length]!;
      const dk = dalam(kini);
      const dd = dalam(dulu);
      if (dk) {
        if (!dd) hasil.push(potongGaris(dulu, kini, a, b));
        hasil.push(kini);
      } else if (dd) {
        hasil.push(potongGaris(dulu, kini, a, b));
      }
    }
  }
  return hasil;
}

interface SapuanSiap {
  s: Sapuan;
  k: number;
  cincin: XY[][];
  ax: number;
  ay: number;
  rMaks: number;
  poly: L.Polygon | null;
}

function siapkanSapuan(s: Sapuan): SapuanSiap {
  const k = Math.cos((s.asal[0] * Math.PI) / 180);
  const cincin = s.bentuk.map((c) => c.map(([lat, lng]): XY => [lng * k, lat]));
  const ax = s.asal[1] * k;
  const ay = s.asal[0];
  let rMaks = 0;
  for (const c of cincin) for (const [x, y] of c) rMaks = Math.max(rMaks, Math.hypot(x - ax, y - ay));
  return { s, k, cincin, ax, ay, rMaks, poly: null };
}

// ——— Bendera kecil (SVG 30×20) ———
const UNION = `<rect width="30" height="20" fill="#012169"/><path d="M0 0L30 20M30 0L0 20" stroke="#fff" stroke-width="4"/><path d="M0 0L30 20M30 0L0 20" stroke="#c8102e" stroke-width="1.5"/><path d="M15 0V20M0 10H30" stroke="#fff" stroke-width="6"/><path d="M15 0V20M0 10H30" stroke="#c8102e" stroke-width="3.4"/>`;
const KANTON_UNION = `<svg width="15" height="10" viewBox="0 0 30 20">${UNION}</svg>`;

/** Matahari terbit: 16 sinar merah dari cakram di (cx, 10). */
function matahariTerbit(cx: number): string {
  const sinar: string[] = [];
  for (let i = 0; i < 16; i++) {
    const a0 = ((i * 22.5 - 5.6) * Math.PI) / 180;
    const a1 = ((i * 22.5 + 5.6) * Math.PI) / 180;
    const r = 40;
    sinar.push(`M${cx} 10L${(cx + r * Math.cos(a0)).toFixed(1)} ${(10 + r * Math.sin(a0)).toFixed(1)}L${(cx + r * Math.cos(a1)).toFixed(1)} ${(10 + r * Math.sin(a1)).toFixed(1)}Z`);
  }
  return `<rect width="30" height="20" fill="#fff"/><path d="${sinar.join("")}" fill="#c8102e"/><circle cx="${cx}" cy="10" r="5" fill="#c8102e"/>`;
}

const garis13 = (merah: string) => [0, 2, 4, 6, 8, 10, 12].map((i) => `<rect y="${((i * 20) / 13).toFixed(2)}" width="30" height="${(20 / 13).toFixed(2)}" fill="${merah}"/>`).join("");
function bintangAS(baris: number, kolom: number): string {
  const t: string[] = [];
  for (let r = 0; r < baris; r++) for (let c = 0; c < kolom; c++) t.push(`<circle cx="${(1 + c * (11 / kolom)).toFixed(2)}" cy="${(1 + r * (9.6 / baris)).toFixed(2)}" r=".42" fill="#fff"/>`);
  return t.join("");
}
const BINTANG_TUJUH = (x: number, y: number, r: number, warna = "#fff") => {
  const p: string[] = [];
  for (let i = 0; i < 14; i++) {
    const a = (i * Math.PI) / 7 - Math.PI / 2;
    const rr = i % 2 ? r * 0.45 : r;
    p.push(`${(x + rr * Math.cos(a)).toFixed(2)} ${(y + rr * Math.sin(a)).toFixed(2)}`);
  }
  return `<path d="M${p.join("L")}Z" fill="${warna}"/>`;
};

const BINTANG_LIMA = (x: number, y: number, r: number, warna = "#fff") => {
  const p: string[] = [];
  for (let i = 0; i < 10; i++) {
    const a = (i * Math.PI) / 5 - Math.PI / 2;
    const rr = i % 2 ? r * 0.4 : r;
    p.push(`${(x + rr * Math.cos(a)).toFixed(2)} ${(y + rr * Math.sin(a)).toFixed(2)}`);
  }
  return `<path d="M${p.join("L")}Z" fill="${warna}"/>`;
};

const BENDERA_SATUAN: Record<BenderaSatuan, string> = {
  // Bendera perang Angkatan Darat Kekaisaran (sinar di tengah) dan panji Angkatan Laut (cakram ke arah tiang)
  "jepang-ad": matahariTerbit(15),
  "jepang-al": matahariTerbit(13),
  belanda: `<rect width="30" height="20" fill="#21468b"/><rect width="30" height="13.4" fill="#fff"/><rect width="30" height="6.7" fill="#ae1c28"/>`,
  indonesia: `<rect width="30" height="20" fill="#fff"/><rect width="30" height="10" fill="#e70011"/>`,
  inggris: UNION,
  // Panji merah India Britania dengan lencana Bintang India
  india: `<rect width="30" height="20" fill="#c8102e"/>${KANTON_UNION}<circle cx="22" cy="13.5" r="4.2" fill="#f4f1e6"/><circle cx="22" cy="13.5" r="2.9" fill="#2a4b8d"/>${BINTANG_TUJUH(22, 13.5, 1.7, "#f4f1e6")}`,
  "amerika-48": `<rect width="30" height="20" fill="#fff"/>${garis13("#b22234")}<rect width="12" height="10.8" fill="#3c3b6e"/>${bintangAS(6, 8)}`,
  "amerika-50": `<rect width="30" height="20" fill="#fff"/>${garis13("#b22234")}<rect width="12" height="10.8" fill="#3c3b6e"/>${bintangAS(9, 6)}`,
  australia: `<rect width="30" height="20" fill="#012169"/>${KANTON_UNION}${BINTANG_TUJUH(7.5, 15.2, 2.6)}${BINTANG_TUJUH(22.5, 4, 1.1)}${BINTANG_TUJUH(19.5, 9.5, 1.1)}${BINTANG_TUJUH(26, 8.5, 1.1)}${BINTANG_TUJUH(22.5, 16.2, 1.2)}`,
  "selandia-baru": `<rect width="30" height="20" fill="#012169"/>${KANTON_UNION}${[[22.5, 4.5], [19.5, 10], [25.8, 9], [22.5, 16]].map(([x, y]) => `<circle cx="${x}" cy="${y}" r="1.35" fill="#fff"/><circle cx="${x}" cy="${y}" r=".9" fill="#c8102e"/>`).join("")}`,
  malaysia: `<rect width="30" height="20" fill="#fff"/>${Array.from({ length: 7 }, (_, i) => `<rect y="${((i * 2 * 20) / 14).toFixed(2)}" width="30" height="${(20 / 14).toFixed(2)}" fill="#cc0001"/>`).join("")}<rect width="15" height="11.4" fill="#010066"/><circle cx="6" cy="5.7" r="3.6" fill="#fc0"/><circle cx="7.1" cy="5.7" r="3" fill="#010066"/><circle cx="10.6" cy="5.7" r="2" fill="#fc0"/>`,
  pbb: `<rect width="30" height="20" fill="#4b92db"/><circle cx="15" cy="10" r="5.4" fill="none" stroke="#fff" stroke-width="1"/><path d="M15 5.2v9.6M10.4 10h9.2" stroke="#fff" stroke-width=".7"/><circle cx="15" cy="10" r="2.6" fill="none" stroke="#fff" stroke-width=".7"/>`,
  // RMS: pita merah di sisi tiang, biru-putih-hijau mendatar; NII: bulan sabit dan bintang putih di atas merah (gambar disederhanakan)
  rms: `<rect width="30" height="20" fill="#2a8a3e"/><rect width="30" height="13.3" fill="#fff"/><rect width="30" height="6.7" fill="#1f4fa3"/><rect width="7" height="20" fill="#c8102e"/>`,
  nii: `<rect width="30" height="20" fill="#c8102e"/><circle cx="13" cy="10" r="5" fill="#fff"/><circle cx="14.6" cy="10" r="4" fill="#c8102e"/>${BINTANG_TUJUH(20.5, 10, 2.4)}`,
  // Fretilin 1975: merah, segitiga kuning dan hitam di sisi tiang, bintang putih
  fretilin: `<rect width="30" height="20" fill="#dc241f"/><path d="M0 0L16 10L0 20Z" fill="#ffc726"/><path d="M0 0L10.5 10L0 20Z" fill="#000"/>${BINTANG_LIMA(3.8, 10, 2.6)}`,
  // Filipina: biru di atas, merah di bawah, segitiga putih dengan matahari dan tiga bintang
  filipina: `<rect width="30" height="20" fill="#0038a8"/><rect y="10" width="30" height="10" fill="#ce1126"/><path d="M0 0L17.3 10L0 20Z" fill="#fff"/><circle cx="5.8" cy="10" r="2.4" fill="#fcd116"/>${BINTANG_LIMA(1.8, 3, 1, "#fcd116")}${BINTANG_LIMA(1.8, 17, 1, "#fcd116")}${BINTANG_LIMA(14.3, 10, 1, "#fcd116")}`,
  // Bendera dagang Kekaisaran Jerman: hitam-putih-merah
  jerman: `<rect width="30" height="20" fill="#c8102e"/><rect width="30" height="13.3" fill="#fff"/><rect width="30" height="6.7" fill="#111"/>`,
  tanpa: "",
  portugal: `<rect width="30" height="20" fill="#da291c"/><rect width="12" height="20" fill="#046a38"/><circle cx="12" cy="10" r="3.6" fill="#ffe000"/><circle cx="12" cy="10" r="2.2" fill="#da291c"/>`,
};
const BENDERA_PIHAK: Partial<Record<PihakPasukan, BenderaSatuan>> = {
  jepang: "jepang-ad", belanda: "belanda", indonesia: "indonesia", inggris: "inggris", amerika: "amerika-48", australia: "australia", malaysia: "malaysia", pbb: "pbb", pemberontak: "tanpa",
  revfil: "filipina", filipina: "filipina", moro: "tanpa", huk: "tanpa", jerman: "jerman", manufahi: "tanpa",
};

// ——— Simbol satuan (kotak 28×18, gaya APP-6/NATO yang disederhanakan) ———
const SILANG = `<path class="tanda" d="M1 1L27 17M27 1L1 17"/>`;
const ISI_SIMBOL: Record<JenisSatuan, string> = {
  infanteri: SILANG,
  "lintas-udara": `${SILANG}<path class="tanda" d="M8.5 15q2.75-4 5.5 0q2.75-4 5.5 0"/>`,
  marinir: `${SILANG}<path class="tanda" d="M6 13.2q2-1.8 4 0t4 0t4 0t4 0"/>`,
  artileri: `<circle class="isi" cx="14" cy="9" r="3.4"/>`,
  komando: `<text class="isi" x="14" y="12.6" text-anchor="middle">SF</text>`,
  laskar: SILANG,
  zeni: `<path class="tanda" d="M7.5 12.5v-7h13v7M14 5.5v7"/>`,
  "lapis-baja": `<rect class="tanda" x="5.5" y="4.5" width="17" height="9" rx="4.5"/>`,
  kavaleri: `<path class="tanda" d="M1 17L27 1"/>`,
  // laut (APP-6): bingkai lingkaran untuk kapal permukaan, bingkai U untuk kapal selam, kode jenis kapal di dalamnya
  kapal: `<path class="isi" d="M7.5 9.6h13l-2 2.6h-9z"/><path class="tanda" d="M14 5.4v4.2M11.6 7h4.8"/>`,
  "kapal-induk": `<text class="isi" x="14" y="12" text-anchor="middle">CV</text>`,
  "kapal-selam": `<text class="isi" x="14" y="11" text-anchor="middle">SS</text>`,
  "kapal-angkut": `<text class="isi" x="14" y="12" text-anchor="middle">LS</text>`,
  // udara (APP-6): bingkai kubah terbuka di bawah, huruf peran pesawat di dalamnya
  "pesawat-pemburu": `<text class="isi" x="14" y="14" text-anchor="middle">F</text>`,
  "pesawat-pembom": `<text class="isi" x="14" y="14" text-anchor="middle">B</text>`,
  "pesawat-angkut": `<text class="isi" x="14" y="14" text-anchor="middle">C</text>`,
  "pesawat-intai": `<text class="isi" x="14" y="14" text-anchor="middle">R</text>`,
};
const ESELON: Record<EselonSatuan, string> = { tentara: "XXXX", korps: "XXX", divisi: "XX", brigade: "X", resimen: "III", batalion: "II", kompi: "I", peleton: "•••" };

const bingkaiSatuan = (jenis: JenisSatuan) =>
  jenis.startsWith("pesawat")
    ? `<path class="bingkai" d="M3.5 17v-6.5a10.5 9.5 0 0 1 21 0V17"/>`
    : jenis === "kapal-selam"
    ? `<path class="bingkai" d="M5 2v6a9 8.5 0 0 0 18 0V2"/>`
    : jenis.startsWith("kapal")
      ? `<circle class="bingkai" cx="14" cy="9" r="8"/>`
      : `<rect class="bingkai${jenis === "laskar" ? " bingkai--putus" : ""}" x="1" y="1" width="26" height="16"/>`;
const simbolSatuan = (jenis: JenisSatuan = "infanteri") =>
  `<svg class="pasukan__simbol" viewBox="0 0 28 18" aria-hidden="true">${bingkaiSatuan(jenis)}${ISI_SIMBOL[jenis]}</svg>`;

// ——— Token era lama: lingkaran berwarna pihak dengan gambar sederhana jenis pasukannya (bukan simbol militer) ———
const TOMBAK = `<path d="M7.5 18.5L16.5 5.5"/><path class="isi" d="M15.2 4.6l3.4-1.6-.7 3.7z"/><circle cx="9.2" cy="13.8" r="3.3"/>`;
const PERAHU = `<path d="M4.5 14.5h15l-2.6 3.8H7.1z"/><path d="M12 4.5v10"/><path class="isi" d="M12.6 5.4l5.2 7.6h-5.2z"/>`;
const GAMBAR_TOKEN: Partial<Record<JenisSatuan, string>> = {
  infanteri: TOMBAK,
  laskar: TOMBAK,
  kavaleri: `<path d="M8 18.5l1.2-5.2c-1.6-.8-2.4-2.4-1.7-4.2L10.6 5l1.3 1.6 1.6-.8.2 2.1 3.7 3.6-1.5 1.6-2.7-1.2-.9 6.6"/>`,
  artileri: `<circle cx="8.5" cy="15.5" r="3"/><path d="M9.5 13.8L19 8.5" stroke-width="3.2"/>`,
  kapal: PERAHU,
  "kapal-angkut": PERAHU,
};
const tokenSatuan = (jenis: JenisSatuan = "infanteri") =>
  `<svg class="pasukan__token" viewBox="0 0 24 24" aria-hidden="true"><circle class="bingkai" cx="12" cy="12" r="11"/><g class="gambar">${GAMBAR_TOKEN[jenis] ?? TOMBAK}</g></svg>`;

const formatAngka = new Intl.NumberFormat("id-ID");

interface PasukanSiap {
  p: Pasukan;
  m: L.Marker | null;
  angka: HTMLElement | null;
  tampilAngka: number;
  /** label nama satuan sedang disembunyikan karena bertabrakan */
  sembunyi: boolean;
  /** sedang ditandai menyerah/hancur */
  usai: boolean;
  /** jejak terbang pesawat dari titik lepas landas terakhir */
  jejak: L.Polyline | null;
}

/** Warna jejak terbang (peta digambar di kanvas, jadi warnanya diatur langsung, bukan lewat CSS). */
const WARNA_JEJAK = WARNA_PIHAK;

/**
 * Titik lepas landas ruas yang sedang atau baru saja ditempuh pesawat (ruas yang berakhir tepat pada t ikut dihitung,
 * supaya saat waktu berhenti di hari serangan jejak dari pangkalan ke sasaran tetap terlihat); null kalau diam di pangkalan.
 */
function ruasTerbang(p: Pasukan, t: number): [number, number] | null {
  const ttk = p.titik;
  for (let i = 0; i < ttk.length - 1; i++) {
    const a = ttk[i]!, b = ttk[i + 1]!;
    if (t > a[0] + 1e-9 && t <= b[0] + 1e-9) return a[1] === b[1] && a[2] === b[2] ? null : [a[1], a[2]];
  }
  return null;
}

/** Lama penanda satuan yang menyerah atau hancur tetap tampil (tahun); era tahunan: hampir setahun. */
const LAMA_AKHIR_HARI = 5 / 372;
const LAMA_TAHUNAN = 0.999;
const KATA_AKHIR = { menyerah: "menyerah", hancur: "hancur", ditangkap: "ditangkap" } as const;
/** Kapal: jumlahnya jumlah kapal, dan kapal yang hancur disebut tenggelam. */
export const satuanLaut = (p: Pasukan) => p.jenis?.startsWith("kapal") ?? false;
/** Pesawat: jumlahnya jumlah pesawat; pesawat tunggal yang hancur disebut ditembak jatuh. */
export const satuanUdara = (p: Pasukan) => p.jenis?.startsWith("pesawat") ?? false;
const jumlahMaks = (p: Pasukan) => Math.max(0, ...p.titik.map((x) => x[3] ?? 0));
const kataAkhir = (p: Pasukan & { akhir: "menyerah" | "hancur" | "ditangkap" }) =>
  p.akhir === "hancur" && satuanLaut(p) ? "tenggelam"
  : p.akhir === "hancur" && satuanUdara(p) && jumlahMaks(p) <= 1 ? "ditembak jatuh"
  : KATA_AKHIR[p.akhir];
const teksAngka = (p: Pasukan, n: number) => formatAngka.format(n) + (satuanLaut(p) ? " kpl" : satuanUdara(p) ? " pswt" : "");
const akhirDitandai = (p: Pasukan): p is Pasukan & { akhir: "menyerah" | "hancur" | "ditangkap" } => p.akhir === "menyerah" || p.akhir === "hancur" || p.akhir === "ditangkap";

type Kotak = [number, number, number, number]; // x1, y1, x2, y2 (piksel kontainer)
const tabrak = (a: Kotak, b: Kotak) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];

export interface LapisanGerak {
  gambar: (t: number) => void;
  tampil: (on: boolean) => void;
  hapus: () => void;
}

const SAMA = (teks: string) => teks.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const LAMA_BENTROK_HARI = 3 / 372;
/** Lompatan waktu terbesar yang masih dianggap "berjalan" (kabar pertempuran ikut muncul). */
const LOMPAT_MAKS_BULANAN = 0.3;
const LOMPAT_MAKS_TAHUNAN = 1.01;

const IKON_BENTROK = `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="m8 5 3 1 13 17-2 3L6 9l2-4Zm16 0-3 1L8 23l2 3L26 9l-2-4Z" fill="currentColor" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/></svg>`;

interface BentrokSiap {
  b: Bentrok;
  m: L.Marker | null;
  sembunyi: boolean;
}

export function buatLapisanGerak(
  map: L.Map,
  sapuan: Sapuan[],
  pasukan: Pasukan[],
  bentrok: Bentrok[] = [],
  onBentrok?: (waktu: number, nama: string) => void,
  /** klik penanda satuan atau pertempuran; tanpa ini penanda tidak bisa diklik */
  onPilih?: (jenis: "satuan" | "bentrok", id: string) => void,
  /**
   * Era tahunan (sebelum 1900): penanda berupa token berwarna tanpa simbol militer, pertempuran tampil
   * sepanjang tahunnya, dan langkah setahun masih dianggap berjalan sehingga kabarnya muncul.
   */
  tahunan = false
): LapisanGerak {
  const LAMA_AKHIR = tahunan ? LAMA_TAHUNAN : LAMA_AKHIR_HARI;
  const LAMA_BENTROK = tahunan ? LAMA_TAHUNAN : LAMA_BENTROK_HARI;
  const LOMPAT_MAKS = tahunan ? LOMPAT_MAKS_TAHUNAN : LOMPAT_MAKS_BULANAN;
  const grup = L.layerGroup();
  const daftarSapuan = sapuan.map(siapkanSapuan);
  const daftarPasukan: PasukanSiap[] = pasukan.map((p) => ({ p, m: null, angka: null, tampilAngka: -1, sembunyi: false, usai: false, jejak: null }));
  // satuan yang menyerah/hancur ikut dikabarkan seperti pertempuran
  const kabarAkhir = pasukan.filter(akhirDitandai).flatMap((p) => {
    const ujung = p.titik[p.titik.length - 1];
    return ujung ? [{ waktu: ujung[0], nama: `${p.satuan ?? p.nama} ${kataAkhir(p)}` }] : [];
  });
  const daftarBentrok: BentrokSiap[] = [...bentrok].sort((a, b) => a.waktu - b.waktu).map((b) => ({ b, m: null, sembunyi: false }));
  let terlihat = false;
  let tTerakhir = Number.NaN;

  const gambarBentrok = (t: number) => {
    for (const d of daftarBentrok) {
      const { b } = d;
      const aktif = t >= b.waktu - 1e-6 && t <= b.waktu + (b.lama ?? LAMA_BENTROK) + 1e-6;
      if (!aktif) {
        if (d.m) { grup.removeLayer(d.m); d.m = null; d.sembunyi = false; }
        continue;
      }
      if (!d.m) {
        d.m = L.marker([b.lat, b.lng], {
          icon: L.divIcon({
            className: "bentrok-shell",
            html: `<span class="bentrok${onPilih ? " bentrok--klik" : ""}"><span class="bentrok__ikon">${IKON_BENTROK}</span><span class="bentrok__nama">${SAMA(b.nama)}</span></span>`,
            iconSize: L.point(0, 0),
            iconAnchor: L.point(0, 0),
          }),
          interactive: !!onPilih,
          keyboard: false,
          zIndexOffset: 400,
        });
        if (onPilih) d.m.on("click", () => onPilih("bentrok", b.id));
        grup.addLayer(d.m);
      }
    }
  };

  /** Kabar pertempuran yang terlewati saat waktu berjalan maju sedikit demi sedikit. */
  const kabarkan = (dari: number, ke: number) => {
    if (!onBentrok || Number.isNaN(dari) || ke <= dari || ke - dari > LOMPAT_MAKS) return;
    const lewat = [...daftarBentrok.map((d) => d.b), ...kabarAkhir].filter((b) => b.waktu > dari + 1e-6 && b.waktu <= ke + 1e-6);
    for (const b of lewat.sort((x, y) => x.waktu - y.waktu)) onBentrok(b.waktu, b.nama);
  };

  const gambarSapuan = (t: number) => {
    for (const d of daftarSapuan) {
      const { s } = d;
      const aktif = t > s.mulai + 1e-6 && t < s.akhir - 1e-6;
      if (!aktif) {
        if (d.poly) { grup.removeLayer(d.poly); d.poly = null; }
        continue;
      }
      const f = (t - s.mulai) / (s.akhir - s.mulai);
      const r0 = s.rAwal ?? 0;
      const r = r0 + (d.rMaks - r0) * Math.pow(f, 0.75);
      const klip = LINGKARAN.map(([cx, cy]): XY => [d.ax + cx * r, d.ay + cy * r]);
      const hasil: [number, number][][] = [];
      for (const c of d.cincin) {
        const potong = potongCembung(c, klip);
        if (potong.length >= 3) hasil.push(potong.map(([x, y]): [number, number] => [y, x / d.k]));
      }
      if (hasil.length === 0) {
        if (d.poly) { grup.removeLayer(d.poly); d.poly = null; }
        continue;
      }
      if (!d.poly) {
        const w = warnaCerah(s.warna);
        d.poly = L.polygon(hasil, { color: w, weight: 2, opacity: 0.95, fillColor: w, fillOpacity: 0.5, interactive: false, className: "sapuan-wilayah" });
        grup.addLayer(d.poly);
      } else {
        d.poly.setLatLngs(hasil);
      }
    }
  };

  const gambarPasukan = (t: number) => {
    for (const d of daftarPasukan) {
      let k = keadaanPasukan(d.p, t);
      let usai = false;
      if (!k && akhirDitandai(d.p)) {
        const ujung = d.p.titik[d.p.titik.length - 1];
        if (ujung && t > ujung[0] && t <= ujung[0] + LAMA_AKHIR) { k = { lat: ujung[1], lng: ujung[2] }; usai = true; }
      }
      const udara = satuanUdara(d.p);
      const dari = udara && k && !usai ? ruasTerbang(d.p, t) : null;
      if (dari && k) {
        const garis: L.LatLngExpression[] = [dari, [k.lat, k.lng]];
        if (d.jejak) d.jejak.setLatLngs(garis);
        else { d.jejak = L.polyline(garis, { color: WARNA_JEJAK[d.p.pihak], opacity: 0.85, weight: 2, dashArray: "3 6", lineCap: "round", interactive: false }); grup.addLayer(d.jejak); }
      } else if (d.jejak) { grup.removeLayer(d.jejak); d.jejak = null; }
      if (!k) {
        if (d.m) { grup.removeLayer(d.m); d.m = null; d.angka = null; d.tampilAngka = -1; d.sembunyi = false; d.usai = false; }
        continue;
      }
      if (!d.m) {
        // era tahunan: bendera hanya bila memang ditetapkan, tanpa tanda eselon dan simbol militer
        const kodeBendera = tahunan ? d.p.bendera : d.p.bendera ?? BENDERA_PIHAK[d.p.pihak];
        const bendera = kodeBendera ? BENDERA_SATUAN[kodeBendera] : "";
        const warna = WARNA_PIHAK[d.p.pihak];
        d.m = L.marker([k.lat, k.lng], {
          icon: L.divIcon({
            className: "pasukan-shell",
            html: tahunan
              ? `<span class="pasukan pasukan--klasik${onPilih ? " pasukan--klik" : ""}" style="--garis:${warna};--isi:${isiPucat(warna)}" title="${SAMA(d.p.nama)}">` +
                `<span class="pasukan__atas">${d.p.satuan ? `<i class="pasukan__nama">${SAMA(d.p.satuan)}</i>` : ""}` +
                `${bendera ? `<svg class="pasukan__bendera" viewBox="0 0 30 20" aria-hidden="true">${bendera}</svg>` : ""}</span>` +
                `${tokenSatuan(d.p.jenis)}<b></b>${akhirDitandai(d.p) ? `<s class="pasukan__akhir">${kataAkhir(d.p)}</s>` : ""}</span>`
              :
              `<span class="pasukan pasukan--${d.p.pihak}${udara ? " pasukan--udara" : ""}${onPilih ? " pasukan--klik" : ""}" title="${SAMA(d.p.nama)}">` +
              `<span class="pasukan__atas">${d.p.satuan ? `<i class="pasukan__nama">${SAMA(d.p.satuan)}</i>` : ""}` +
              `${bendera ? `<svg class="pasukan__bendera" viewBox="0 0 30 20" aria-hidden="true">${bendera}</svg>` : ""}` +
              `${d.p.eselon ? `<em class="pasukan__eselon">${ESELON[d.p.eselon]}</em>` : ""}</span>` +
              `${simbolSatuan(d.p.jenis)}<b></b>${akhirDitandai(d.p) ? `<s class="pasukan__akhir">${kataAkhir(d.p)}</s>` : ""}</span>`,
            iconSize: L.point(0, 0),
            iconAnchor: L.point(0, 0),
          }),
          interactive: !!onPilih,
          keyboard: false,
          zIndexOffset: udara ? 700 : 500,
        });
        if (onPilih) { const id = d.p.id; d.m.on("click", () => onPilih("satuan", id)); }
        grup.addLayer(d.m);
        d.angka = d.m.getElement()?.querySelector("b") ?? null;
      } else {
        d.m.setLatLng([k.lat, k.lng]);
      }
      if (!d.angka) d.angka = d.m.getElement()?.querySelector("b") ?? null;
      if (usai !== d.usai) {
        d.usai = usai;
        d.m.getElement()?.querySelector(".pasukan")?.classList.toggle("pasukan--usai", usai);
      }
      const jumlah = k.jumlah === undefined ? -1 : Math.round(k.jumlah);
      if (d.angka && jumlah !== d.tampilAngka) {
        d.tampilAngka = jumlah;
        d.angka.textContent = jumlah < 0 ? "" : teksAngka(d.p, jumlah);
        d.angka.hidden = jumlah < 0;
      }
    }
  };

  /**
   * Label nama (pertempuran dan satuan) disembunyikan bila menabrak label lain atau penanda pasukan.
   * Prioritas: pertempuran terbaru, lalu satuan terbesar. Perkiraan ukuran dari jumlah huruf supaya
   * tidak perlu membaca tata letak DOM di setiap bingkai.
   */
  const rapikan = () => {
    const terpasang: Kotak[] = [];
    const titik = (m: L.Marker) => map.latLngToContainerPoint(m.getLatLng());
    const pasukanAktif = daftarPasukan.filter((d) => d.m);
    // simbol 28×18 berpusat di titik, jumlah di kanannya, bendera + eselon di atasnya
    for (const d of pasukanAktif) {
      const q = titik(d.m!);
      const angka = d.tampilAngka >= 0 ? 8 + teksAngka(d.p, d.tampilAngka).length * 6.6 : 0;
      terpasang.push([q.x - 15, q.y - 10, q.x + 15 + angka, q.y + 10]);
      terpasang.push([q.x - 11, q.y - 33, q.x + 11, q.y - 10]);
    }
    const bentrokAktif = daftarBentrok.filter((d) => d.m);
    for (const d of bentrokAktif) {
      const q = titik(d.m!);
      terpasang.push([q.x - 13, q.y - 13, q.x + 13, q.y + 13]);
    }
    const atur = (el: HTMLElement | null | undefined, sembunyi: boolean) => {
      if (el) el.style.visibility = sembunyi ? "hidden" : "";
    };
    for (const d of [...bentrokAktif].sort((a, b) => b.b.waktu - a.b.waktu)) {
      const q = titik(d.m!);
      const w = d.b.nama.length * 5.9 + 14;
      const kotak: Kotak = [q.x - w / 2, q.y + 14, q.x + w / 2, q.y + 31];
      const sembunyi = terpasang.some((k) => tabrak(k, kotak));
      if (!sembunyi) terpasang.push(kotak);
      if (sembunyi !== d.sembunyi) {
        d.sembunyi = sembunyi;
        atur(d.m!.getElement()?.querySelector<HTMLElement>(".bentrok__nama"), sembunyi);
      }
    }
    for (const d of [...pasukanAktif].filter((d) => d.p.satuan).sort((a, b) => b.tampilAngka - a.tampilAngka)) {
      const q = titik(d.m!);
      const w = d.p.satuan!.length * 5.6 + 12;
      const kotak: Kotak = [q.x - w / 2, q.y - 49, q.x + w / 2, q.y - 34];
      const sembunyi = terpasang.some((k) => tabrak(k, kotak));
      if (!sembunyi) terpasang.push(kotak);
      if (sembunyi !== d.sembunyi) {
        d.sembunyi = sembunyi;
        atur(d.m!.getElement()?.querySelector<HTMLElement>(".pasukan__nama"), sembunyi);
      }
    }
  };
  const saatZoom = () => { if (terlihat) rapikan(); };
  map.on("zoomend", saatZoom);

  return {
    gambar(t) {
      const dulu = tTerakhir;
      tTerakhir = t;
      if (!terlihat) return;
      kabarkan(dulu, t);
      gambarSapuan(t);
      gambarBentrok(t);
      gambarPasukan(t);
      rapikan();
    },
    tampil(on) {
      if (on === terlihat) return;
      terlihat = on;
      if (on) {
        grup.addTo(map);
        if (!Number.isNaN(tTerakhir)) { gambarSapuan(tTerakhir); gambarBentrok(tTerakhir); gambarPasukan(tTerakhir); rapikan(); }
      } else {
        // elemen penanda dibuat ulang Leaflet saat ditambah lagi, jadi lepaskan semua rujukan
        grup.remove();
        grup.clearLayers();
        for (const d of daftarSapuan) d.poly = null;
        for (const d of daftarPasukan) { d.m = null; d.angka = null; d.tampilAngka = -1; d.sembunyi = false; d.usai = false; d.jejak = null; }
        for (const d of daftarBentrok) { d.m = null; d.sembunyi = false; }
      }
    },
    hapus() {
      map.off("zoomend", saatZoom);
      grup.remove();
      grup.clearLayers();
    },
  };
}
