/*
 * Satuan dan bentrok di Timor: Perang Manufahi (Desember 1911 – Agustus 1912) dan gerilya di Timor Portugis 1942–1943.
 * Satuan yang sudah ada (Sparrow Force, Kompi 2/2, Detasemen Ito, Resimen 228 di Dili, payung Yokosuka 3) ada di pasukanMerdeka.ts.
 * Rute adalah perkiraan arah gerak umum. Jumlah dibulatkan dan sangat berbeda antar-sumber, terutama untuk 1912.
 */
import type { Bentrok, Pasukan } from "../types";
import { bln, tgl } from "../lib/waktu";

const DILI = [-8.556, 125.578] as const;
const SAME = [-9.0, 125.65] as const;
const BETANO = [-9.17, 125.72] as const;
const MAUBISSE = [-8.84, 125.6] as const;
const AILEU = [-8.73, 125.57] as const;
/** Benteng-benteng pemberontak di pegunungan Manufahi (Riac dan Leolaco); letak tepatnya perkiraan. */
const BENTENG_MANUFAHI = [-8.95, 125.6] as const;

export const PASUKAN_TIMOR: Pasukan[] = [
  // ——— Perang Manufahi, 1911–1912 ———
  { id: "mf-boaventura", nama: "Pejuang Manufahi dan kerajaan sekutunya (Dom Boaventura)", satuan: "Manufahi", pihak: "manufahi", jenis: "laskar", eselon: "brigade", akhir: "hancur", bendera: "tanpa", titik: [
    [tgl(1911, 12, 20), ...SAME, 3000], [tgl(1911, 12, 24), ...SAME, 3000], [tgl(1912, 1, 10), -8.9, 125.62, 5000], [bln(1912, 3), -8.93, 125.6, 6000],
    [bln(1912, 6), ...BENTENG_MANUFAHI, 6000], [tgl(1912, 8, 1), ...BENTENG_MANUFAHI, 5000], [tgl(1912, 8, 20), ...BENTENG_MANUFAHI, 2000]] },
  { id: "pt-camara", nama: "Pasukan kolonial Portugis dan moradores dari Dili (Gubernur Filomeno da Câmara)", satuan: "Pasukan Dili", pihak: "portugis", jenis: "infanteri", eselon: "batalion", akhir: "bergabung", bendera: "portugal", titik: [
    [tgl(1911, 12, 26), ...DILI, 600], [tgl(1912, 1, 15), ...AILEU, 600], [bln(1912, 3), ...MAUBISSE, 800], [bln(1912, 6), -8.9, 125.6, 1000],
    [tgl(1912, 8, 10), -8.93, 125.6, 1000], [tgl(1912, 8, 25), ...SAME, 1000], [bln(1912, 10), ...DILI, 800]] },
  { id: "pt-mocambique", nama: "Kompi tentara Afrika dari Mozambik", satuan: "Kompi Mozambik", pihak: "portugis", jenis: "infanteri", eselon: "kompi", akhir: "bergabung", bendera: "portugal", titik: [
    [tgl(1912, 2, 1), -8.2, 125.6, 200], [tgl(1912, 2, 8), ...DILI, 200], [bln(1912, 3), ...AILEU, 200], [bln(1912, 6), ...MAUBISSE, 180],
    [tgl(1912, 8, 10), -8.92, 125.58, 170], [bln(1912, 10), ...DILI, 160]] },
  { id: "pt-patria", nama: "Kapal meriam Pátria dari Makau", satuan: "Pátria", pihak: "portugis", jenis: "kapal", akhir: "keluar", bendera: "portugal", titik: [
    [tgl(1912, 1, 25), -7.0, 126.5, 1], [tgl(1912, 2, 5), -8.45, 125.58, 1], [tgl(1912, 2, 12), -8.3, 127.3, 1], [tgl(1912, 2, 16), -9.0, 126.8, 1],
    [tgl(1912, 2, 20), -9.25, 125.75, 1], [bln(1912, 4), -9.25, 125.75, 1], [bln(1912, 5), -8.45, 125.58, 1], [bln(1912, 10), -8.45, 125.58, 1], [bln(1912, 11), -6.0, 124.0, 1]] },
  { id: "pt-arraiais", nama: "Arraiais: prajurit kerajaan-kerajaan Timor yang setia kepada Portugal", satuan: "Arraiais", pihak: "portugis", jenis: "laskar", eselon: "brigade", akhir: "bergabung", bendera: "tanpa", titik: [
    [tgl(1912, 1, 15), -8.75, 125.4, 2000], [bln(1912, 3), -8.85, 125.5, 4000], [bln(1912, 6), -8.92, 125.55, 6000], [tgl(1912, 8, 10), -8.96, 125.58, 8000],
    [tgl(1912, 8, 25), -8.98, 125.62, 8000], [bln(1912, 10), -8.75, 125.4, 5000]] },

  // ——— Timor Portugis, 1942–1943 ———
  { id: "nl-vanstraten", nama: "KNIL dari Kupang yang mundur ke Timor Portugis (Letkol Nico van Straten)", satuan: "KNIL Timor", pihak: "belanda", jenis: "infanteri", eselon: "kompi", akhir: "keluar", titik: [
    [tgl(1942, 2, 21), -10.17, 123.62, 250], [tgl(1942, 3, 5), -9.6, 124.4, 230], [tgl(1942, 3, 15), -9.1, 124.89, 220], [bln(1942, 4), -9.03, 125.32, 200],
    [bln(1942, 8), -8.97, 125.38, 190], [bln(1942, 9), -9.2, 125.35, 180], [tgl(1942, 12, 10), ...BETANO, 160], [tgl(1942, 12, 12), -10.5, 127.0, 160], [tgl(1942, 12, 16), -12.46, 130.84, 160]] },
  { id: "jp-ofensif42", nama: "Pasukan Jepang Kolonel Doi dalam serangan Agustus 1942", satuan: "Pasukan Doi", pihak: "jepang", jenis: "infanteri", eselon: "resimen", akhir: "bergabung", titik: [
    [tgl(1942, 8, 8), ...DILI, 3000], [tgl(1942, 8, 12), ...AILEU, 3000], [tgl(1942, 8, 16), ...MAUBISSE, 3000], [tgl(1942, 8, 21), ...SAME, 2900],
    [tgl(1942, 8, 28), -8.99, 125.51, 2900], [bln(1942, 10), -8.9, 125.75, 2800], [bln(1942, 12), -8.9, 126.0, 2800], [tgl(1943, 1, 15), -8.85, 126.2, 2800],
    [bln(1943, 3), -8.75, 126.3, 2800]] },
  { id: "jp-kolonehitam", nama: "Kolone Hitam (Colunas Negras): prajurit Timor bentukan Jepang", satuan: "Kolone Hitam", pihak: "jepang", jenis: "laskar", eselon: "batalion", akhir: "bergabung", bendera: "tanpa", titik: [
    [tgl(1942, 8, 8), -9.1, 124.89, 1000], [tgl(1942, 8, 13), -8.99, 125.22, 1000], [tgl(1942, 8, 18), -9.03, 125.32, 1000], [tgl(1942, 8, 25), -8.93, 125.4, 1000],
    [tgl(1942, 10, 1), ...AILEU, 900], [bln(1942, 11), -8.8, 125.9, 900], [bln(1943, 1), -8.85, 126.15, 900], [bln(1943, 3), -8.8, 126.1, 800]] },
  { id: "au-voyager", nama: "Kapal perusak HMAS Voyager", satuan: "HMAS Voyager", pihak: "australia", jenis: "kapal", akhir: "hancur", titik: [
    [tgl(1942, 9, 22), -11.0, 127.5, 1], [tgl(1942, 9, 23), -9.22, 125.73, 1], [tgl(1942, 9, 25), -9.2, 125.72, 1]] },
  { id: "au-kompi24", nama: "Kompi Independen 2/4 Australia, gerilya di Timor", satuan: "Kompi 2/4", pihak: "australia", jenis: "komando", eselon: "kompi", akhir: "keluar", titik: [
    [tgl(1942, 9, 23), ...BETANO, 300], [tgl(1942, 10, 5), -9.0, 125.8, 300], [bln(1942, 11), -8.92, 126.0, 290], [tgl(1942, 12, 20), -8.95, 126.15, 280],
    [tgl(1943, 1, 9), -9.0, 126.2, 270], [tgl(1943, 1, 11), -10.4, 127.3, 270], [tgl(1943, 1, 14), -12.46, 130.84, 270]] },
];

export const BENTROK_TIMOR: Bentrok[] = [
  // Manufahi
  { id: "b-same1911", waktu: tgl(1911, 12, 24), lat: -9.0, lng: 125.65, nama: "Pejuang Manufahi menyerang pos Portugis di Same", lama: 10 / 372, ket: "24 Desember 1911" },
  { id: "b-patria", waktu: tgl(1912, 2, 20), lat: -9.22, lng: 125.75, nama: "Kapal Pátria menembaki pantai selatan Manufahi", lama: 31 / 372, ket: "Februari 1912" },
  { id: "b-leolaco", waktu: tgl(1912, 8, 10), lat: -8.95, lng: 125.6, nama: "Benteng Riac dan Leolaco jatuh setelah dikepung", lama: 20 / 372, ket: "Agustus 1912" },
  // Timor Portugis 1942–1943
  { id: "b-ofensif42", waktu: tgl(1942, 8, 12), lat: -8.84, lng: 125.6, nama: "Serangan besar Jepang ke pegunungan Timor", lama: 14 / 372 },
  { id: "b-voyager", waktu: tgl(1942, 9, 23), lat: -9.2, lng: 125.72, nama: "HMAS Voyager kandas di Betano saat menurunkan Kompi 2/4" },
  { id: "b-aileu42", waktu: tgl(1942, 10, 1), lat: -8.73, lng: 125.57, nama: "Kolone Hitam menyerang pos Portugis di Aileu" },
  { id: "b-evak22", waktu: tgl(1942, 12, 12), lat: -9.17, lng: 125.72, nama: "Kompi 2/2 dan pasukan Belanda dievakuasi dari pantai selatan" },
  { id: "b-evak24", waktu: tgl(1943, 1, 10), lat: -9.0, lng: 126.2, nama: "HMAS Arunta mengevakuasi Kompi 2/4 dan ratusan pengungsi" },
];
