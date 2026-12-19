/*
 * Mode guru: jalur kelas berisi era, judul, dan daftar peristiwa pilihan guru.
 * Disimpan seluruhnya di tautan (#kelas=...), jadi tidak perlu server atau akun.
 */
export interface JalurKelas {
  era: string;
  judul: string;
  ids: string[];
  /** catatan guru per peristiwa (id → teks), opsional */
  catatan?: Record<string, string>;
}

const KUNCI = "kelas";
const MAKS_PERISTIWA = 40;
const MAKS_JUDUL = 80;
export const MAKS_CATATAN = 240;

function keBase64Url(teks: string): string {
  const bita = new TextEncoder().encode(teks);
  let biner = "";
  for (const b of bita) biner += String.fromCharCode(b);
  return btoa(biner).replace(/\+/g, "-").replace(/\//g, "_").replace(/=+$/, "");
}

function dariBase64Url(kode: string): string {
  const b64 = kode.replace(/-/g, "+").replace(/_/g, "/");
  const biner = atob(b64 + "=".repeat((4 - (b64.length % 4)) % 4));
  return new TextDecoder().decode(Uint8Array.from(biner, (c) => c.charCodeAt(0)));
}

export function buatTautanKelas(kelas: JalurKelas): string {
  const ids = kelas.ids.slice(0, MAKS_PERISTIWA);
  // Catatan disimpan sejajar dengan urutan peristiwa; yang kosong jadi "" dan ekor kosong dibuang.
  const c = ids.map((id) => (kelas.catatan?.[id] ?? "").trim().slice(0, MAKS_CATATAN));
  while (c.length > 0 && !c[c.length - 1]) c.pop();
  const isi = keBase64Url(JSON.stringify({ v: 1, e: kelas.era, j: kelas.judul.slice(0, MAKS_JUDUL), p: ids, ...(c.length ? { c } : {}) }));
  const { origin, pathname } = window.location;
  return `${origin}${pathname}#${KUNCI}=${isi}`;
}

/** Membaca jalur kelas dari hash tautan; null kalau tidak ada atau rusak. */
export function bacaKelasDariHash(hash: string): JalurKelas | null {
  const cocok = hash.match(new RegExp(`[#&]${KUNCI}=([A-Za-z0-9_-]+)`));
  if (!cocok?.[1]) return null;
  try {
    const data: unknown = JSON.parse(dariBase64Url(cocok[1]));
    if (!data || typeof data !== "object") return null;
    const { e, j, p, c } = data as { e?: unknown; j?: unknown; p?: unknown; c?: unknown };
    if (typeof e !== "string" || !/^era-[\w-]+$/.test(e)) return null;
    if (!Array.isArray(p)) return null;
    const ids: string[] = [];
    const catatan: Record<string, string> = {};
    p.forEach((x, i) => {
      if (typeof x !== "string" || !/^[\w-]{1,40}$/.test(x) || ids.length >= MAKS_PERISTIWA) return;
      ids.push(x);
      const teks = Array.isArray(c) ? c[i] : undefined;
      if (typeof teks === "string" && teks.trim()) catatan[x] = teks.trim().slice(0, MAKS_CATATAN);
    });
    if (ids.length === 0) return null;
    const judul = typeof j === "string" && j.trim() ? j.trim().slice(0, MAKS_JUDUL) : "Jalur kelas";
    return Object.keys(catatan).length ? { era: e, judul, ids, catatan } : { era: e, judul, ids };
  } catch {
    return null;
  }
}

export function hapusKelasDariHash() {
  if (!window.location.hash.includes(`${KUNCI}=`)) return;
  history.replaceState(null, "", window.location.pathname + window.location.search);
}
