import type { Kerajaan } from "./kerajaan";
import { GEO_MELAYU } from "./geoMelayu";

/*
 * Kesultanan Melayu di Semenanjung untuk era 1 (1200–1617) dan era 2 (1600–1800).
 * Bentuknya dari batas negeri modern (geoBoundaries), jadi hanya perkiraan kasar wilayah inti.
 */
const g = (k: string): [number, number][][] => GEO_MELAYU[k] ?? [];

type Dasar = Omit<Kerajaan, "kekuatan">;

const KEDAH: Dasar = { id: "kedah", nama: "Kedah", warna: "#4f7f3a", wilayah: g("kedah"), labelPoint: [6.1, 100.6] };
const PATANI: Dasar = { id: "patani", nama: "Patani", warna: "#a8642f", wilayah: g("patani"), labelPoint: [6.5, 101.4] };
const KELANTAN: Dasar = { id: "kelantan", nama: "Kelantan", warna: "#7c4f8f", wilayah: g("kelantan"), labelPoint: [5.4, 102.0] };
const TERENGGANU: Dasar = { id: "terengganu", nama: "Terengganu", warna: "#3a7f8f", wilayah: g("terengganu"), labelPoint: [4.9, 103.0] };
const PAHANG: Dasar = { id: "pahang", nama: "Pahang", warna: "#8f7a35", wilayah: g("pahang"), labelPoint: [3.7, 102.6] };
const PERAK: Dasar = { id: "perak", nama: "Perak", warna: "#b0893a", wilayah: g("perak"), labelPoint: [4.7, 101.0] };

export const MELAYU_ERA1: Kerajaan[] = [
  // Islam di Kedah tercatat dalam Hikayat Merong Mahawangsa; tahun pastinya diperdebatkan.
  { ...KEDAH, kekuatan: [[1200, 0.25], [1474, 0.3], [1617, 0.3]] },
  // Patani tumbuh dari bekas Langkasuka; puncaknya di bawah para ratu sejak 1584.
  { ...PATANI, kekuatan: [[1350, 0.15], [1500, 0.3], [1584, 0.45], [1617, 0.5]] },
  { ...KELANTAN, kekuatan: [[1400, 0.15], [1617, 0.2]] },
  // Batu Bersurat 1303 menandai Islam di Terengganu; kerajaannya sendiri belum jelas tercatat.
  { ...TERENGGANU, kekuatan: [[1303, 0.1], [1617, 0.12]] },
  // Kesultanan sejak sekitar 1470 di bawah keturunan Melaka.
  { ...PAHANG, kekuatan: [[1470, 0.2], [1600, 0.2], [1617, 0.1]] },
  // Didirikan putra Mahmud Syah dari Melaka sekitar 1528.
  { ...PERAK, kekuatan: [[1528, 0.15], [1600, 0.2], [1617, 0.2]] },
];

export const MELAYU_ERA2: Kerajaan[] = [
  // Diserang Aceh 1619; Pulau Pinang diserahkan kepada Francis Light 1786.
  { ...KEDAH, kekuatan: [[1600, 0.3], [1619, 0.15], [1700, 0.25], [1786, 0.2], [1800, 0.2]] },
  // Ditaklukkan Siam pada 1786.
  { ...PATANI, kekuatan: [[1600, 0.5], [1688, 0.35], [1785, 0.25], [1786, 0.1], [1787, 0]] },
  // Disatukan Long Yunus sekitar 1764.
  { ...KELANTAN, kekuatan: [[1600, 0.2], [1764, 0.25], [1800, 0.25]] },
  // Kesultanan baru di bawah Zainal Abidin I sekitar 1708.
  { ...TERENGGANU, kekuatan: [[1600, 0.12], [1708, 0.25], [1800, 0.25]] },
  // Direbut Aceh 1617, lalu menyatu dengan Johor sejak 1623.
  { ...PAHANG, kekuatan: [[1600, 0.2], [1617, 0.08], [1623, 0]] },
  { ...PERAK, kekuatan: [[1600, 0.2], [1620, 0.12], [1700, 0.2], [1800, 0.25]] },
  {
    id: "selangor",
    nama: "Selangor",
    warna: "#5c7fb0",
    wilayah: g("selangor"),
    labelPoint: [3.3, 101.4],
    // Pemukiman Bugis sejak awal abad ke-18; kesultanan di bawah Raja Lumu (Salehuddin) sekitar 1766.
    kekuatan: [[1745, 0.1], [1766, 0.25], [1800, 0.25]],
  },
  {
    id: "negeri-sembilan",
    nama: "Negeri Sembilan",
    warna: "#9a5a6a",
    wilayah: g("negeri-sembilan"),
    labelPoint: [2.8, 102.15],
    // Raja Melewar dari Pagaruyung menjadi Yang Dipertuan Besar pertama sekitar 1773.
    kekuatan: [[1773, 0.15], [1800, 0.2]],
  },
  {
    id: "penang-inggris",
    nama: "Pulau Pinang (Inggris)",
    warna: "#c0392b",
    jenis: "kolonial",
    wilayah: g("penang"),
    labelPoint: [5.4, 100.3],
    kekuatan: [[1786, 0.6], [1800, 0.7]],
  },
];
