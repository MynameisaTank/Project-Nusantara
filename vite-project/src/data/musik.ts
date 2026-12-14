/**
 * Musik latar, dibaca otomatis dari folder saat build:
 *   src/musik/{menu,peta}/        ikut ke repo; judul dan lisensinya ada di src/musik/kredit.json
 *   src/audio-lokal/{menu,peta}/  hanya di komputer ini (ada di .gitignore)
 * "menu" untuk menu utama, pilih era, mode kuis, dan materi ujian; "peta" saat peta tampil.
 * Berkas .ogg, .mp3, atau .m4a diputar urut nama berkas, lalu diulang.
 */
import kredit from "../musik/kredit.json";

export type Suasana = "menu" | "peta";

export interface Lagu {
  url: string;
  judul: string;
  penulis?: string;
  lisensi?: string;
  halaman?: string;
}

function keLagu(jalur: string, url: string): Lagu {
  const k = kredit.find((item) => jalur.endsWith(`/musik/${item.berkas}`));
  if (k) {
    const penulis = k.penulis.startsWith("Unknown author") ? "Pencipta tidak diketahui" : k.penulis.replace(/\n/g, ", ");
    return { url, judul: k.judul, penulis, lisensi: k.lisensi, halaman: k.halaman };
  }
  // tanpa kredit: judul diambil dari nama berkas
  const nama = jalur.split("/").pop()!.replace(/\.[^.]+$/, "").replace(/^\d+[-_ ]*/, "").replace(/[-_]+/g, " ");
  return { url, judul: nama.charAt(0).toUpperCase() + nama.slice(1) };
}

const urut = (berkas: Record<string, string>): Lagu[] =>
  Object.keys(berkas).sort().map((k) => keLagu(k, berkas[k]!));

const MENU = import.meta.glob<string>(["../musik/menu/*.{ogg,mp3,m4a}", "../audio-lokal/menu/*.{ogg,mp3,m4a}"], { eager: true, query: "?url", import: "default" });
const PETA = import.meta.glob<string>(["../musik/peta/*.{ogg,mp3,m4a}", "../audio-lokal/peta/*.{ogg,mp3,m4a}"], { eager: true, query: "?url", import: "default" });

export const MUSIK: Record<Suasana, Lagu[]> = {
  menu: urut(MENU),
  peta: urut(PETA),
};
