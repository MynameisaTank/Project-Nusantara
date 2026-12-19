/*
 * Mode guru: jalur kelas berisi era, judul, dan daftar peristiwa pilihan guru.
 * Disimpan seluruhnya di tautan (#kelas=...), jadi tidak perlu server atau akun.
 */
export interface JalurKelas {
  era: string;
  judul: string;
  ids: string[];
}

const KUNCI = "kelas";
const MAKS_PERISTIWA = 40;
const MAKS_JUDUL = 80;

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
  const isi = keBase64Url(JSON.stringify({ v: 1, e: kelas.era, j: kelas.judul.slice(0, MAKS_JUDUL), p: kelas.ids.slice(0, MAKS_PERISTIWA) }));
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
    const { e, j, p } = data as { e?: unknown; j?: unknown; p?: unknown };
    if (typeof e !== "string" || !/^era-[\w-]+$/.test(e)) return null;
    if (!Array.isArray(p)) return null;
    const ids = p.filter((x): x is string => typeof x === "string" && /^[\w-]{1,40}$/.test(x)).slice(0, MAKS_PERISTIWA);
    if (ids.length === 0) return null;
    const judul = typeof j === "string" && j.trim() ? j.trim().slice(0, MAKS_JUDUL) : "Jalur kelas";
    return { era: e, judul, ids };
  } catch {
    return null;
  }
}

export function hapusKelasDariHash() {
  if (!window.location.hash.includes(`${KUNCI}=`)) return;
  history.replaceState(null, "", window.location.pathname + window.location.search);
}
