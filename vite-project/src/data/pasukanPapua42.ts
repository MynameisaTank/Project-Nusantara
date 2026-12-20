/*
 * Pendudukan Jepang atas Maluku Utara dan pesisir Papua, April 1942 ("Ekspedisi N").
 * Sumber utama: Japanese Monograph No. 79A (laporan resmi pascaperang tentang operasi laut di wilayah selatan, Jan–Mei 1942).
 * Rute laut adalah perkiraan arah umum; tanggal pendaratan di Hollandia berbeda antar-sumber (13, 19, atau 20 April).
 */
import type { Bentrok, Pasukan } from "../types";
import { bln, tgl } from "../lib/waktu";
import type { ProfilSatuan } from "./profilSatuan";

const AMBON = [-3.7, 128.17] as const;
const FAKFAK = [-2.92, 132.27] as const;
const BABO = [-2.55, 133.43] as const;
const SORONG = [-0.88, 131.25] as const;
const MANOKWARI = [-0.86, 134.07] as const;
const NABIRE = [-3.36, 135.5] as const;
const SERUI = [-1.88, 136.24] as const;
const SARMI = [-1.86, 138.74] as const;
const HOLLANDIA = [-2.53, 140.7] as const;
const TERNATE = [0.79, 127.38] as const;
const JAILOLO = [1.08, 127.47] as const;
const KAIMANA = [-3.66, 133.77] as const;
const TUAL = [-5.63, 132.75] as const;
const DOBO = [-5.76, 134.22] as const;
const SAUMLAKI = [-7.98, 131.3] as const;
const BABAR = [-7.9, 129.75] as const;

export const PASUKAN_PAPUA42: Pasukan[] = [
  { id: "jp-ekspedisi-n", nama: "Armada Ekspedisi N Angkatan Laut Jepang ke pesisir Papua", satuan: "Ekspedisi N", pihak: "jepang", jenis: "kapal-angkut", bendera: "jepang-al", akhir: "keluar", titik: [
    [tgl(1942, 3, 29), ...AMBON], [tgl(1942, 3, 30), -3.55, 129.6], [tgl(1942, 3, 31), -3.15, 131.2], [tgl(1942, 4, 1), ...FAKFAK],
    [tgl(1942, 4, 1.6), -2.62, 132.8], [tgl(1942, 4, 2), ...BABO], [tgl(1942, 4, 2.6), -2.4, 132.0], [tgl(1942, 4, 3.4), -1.25, 130.95], [tgl(1942, 4, 4), ...SORONG],
    [tgl(1942, 4, 8), ...SORONG], [tgl(1942, 4, 9), -0.35, 131.4], [tgl(1942, 4, 10.5), -0.3, 132.6], [tgl(1942, 4, 11.5), -0.5, 133.6], [tgl(1942, 4, 12), ...MANOKWARI],
    [tgl(1942, 4, 13.5), -1.4, 134.4], [tgl(1942, 4, 14.5), -2.2, 135.0], [tgl(1942, 4, 15), ...NABIRE], [tgl(1942, 4, 16), -2.6, 135.9], [tgl(1942, 4, 17), ...SERUI],
    [tgl(1942, 4, 17.6), -1.75, 137.3], [tgl(1942, 4, 18), ...SARMI], [tgl(1942, 4, 18.6), -1.95, 139.6], [tgl(1942, 4, 19), ...HOLLANDIA],
    [tgl(1942, 4, 19.6), -1.6, 138.6], [tgl(1942, 4, 20.3), -0.75, 136.4], [tgl(1942, 4, 21), ...MANOKWARI],
    [tgl(1942, 4, 22), ...MANOKWARI], [tgl(1942, 4, 23.5), -0.35, 132.5], [tgl(1942, 4, 25), -1.6, 130.0], [tgl(1942, 4, 27), ...AMBON]] },
  { id: "jp-n-ternate", nama: "Detasemen 2 Ekspedisi N ke Ternate dan Halmahera", satuan: "Det. 2 (Ternate)", pihak: "jepang", jenis: "marinir", eselon: "kompi", bendera: "jepang-al", akhir: "bergabung", titik: [
    [tgl(1942, 4, 3), ...AMBON], [tgl(1942, 4, 4), -2.6, 127.9], [tgl(1942, 4, 5.5), -0.8, 127.6], [tgl(1942, 4, 7), ...TERNATE],
    [tgl(1942, 4, 8), ...JAILOLO], [tgl(1942, 4, 10), ...TERNATE], [bln(1942, 12), ...TERNATE]] },
  { id: "jp-n-fakfak", nama: "Garnisun Angkatan Laut Jepang di Fakfak", satuan: "Garnisun Fakfak", pihak: "jepang", jenis: "marinir", eselon: "kompi", bendera: "jepang-al", akhir: "bergabung", titik: [
    [tgl(1942, 4, 1), ...FAKFAK], [tgl(1942, 4, 12), ...FAKFAK], [tgl(1942, 4, 14), -3.4, 133.2], [tgl(1942, 4, 15), ...KAIMANA], [tgl(1942, 4, 25), ...FAKFAK], [bln(1942, 12), ...FAKFAK]] },
  { id: "jp-n-babo", nama: "Garnisun Angkatan Laut Jepang di Babo", satuan: "Garnisun Babo", pihak: "jepang", jenis: "marinir", eselon: "peleton", bendera: "jepang-al", akhir: "bergabung", titik: [
    [tgl(1942, 4, 2), ...BABO], [bln(1942, 12), ...BABO]] },
  { id: "jp-n-sorong", nama: "Garnisun Angkatan Laut Jepang di Sorong", satuan: "Garnisun Sorong", pihak: "jepang", jenis: "marinir", eselon: "kompi", bendera: "jepang-al", akhir: "bergabung", titik: [
    [tgl(1942, 4, 4), ...SORONG], [bln(1942, 12), ...SORONG]] },
  { id: "jp-n-manokwari", nama: "Pasukan pendarat Angkatan Laut Jepang di Manokwari", satuan: "Garnisun Manokwari", pihak: "jepang", jenis: "marinir", eselon: "kompi", bendera: "jepang-al", akhir: "bergabung", titik: [
    [tgl(1942, 4, 12), ...MANOKWARI], [bln(1942, 12), ...MANOKWARI]] },
  { id: "jp-n-nabire", nama: "Garnisun Angkatan Laut Jepang di Nabire", satuan: "Garnisun Nabire", pihak: "jepang", jenis: "marinir", eselon: "peleton", bendera: "jepang-al", akhir: "bergabung", titik: [
    [tgl(1942, 4, 15), ...NABIRE], [bln(1942, 12), ...NABIRE]] },
  { id: "jp-n-sarmi", nama: "Garnisun Angkatan Laut Jepang di Sarmi", satuan: "Garnisun Sarmi", pihak: "jepang", jenis: "marinir", eselon: "peleton", bendera: "jepang-al", akhir: "bergabung", titik: [
    [tgl(1942, 4, 18), ...SARMI], [bln(1942, 12), ...SARMI]] },
  { id: "jp-n-hollandia", nama: "Garnisun Angkatan Laut Jepang di Hollandia", satuan: "Garnisun Hollandia", pihak: "jepang", jenis: "marinir", eselon: "kompi", bendera: "jepang-al", akhir: "bergabung", titik: [
    [tgl(1942, 4, 19), ...HOLLANDIA], [bln(1942, 12), ...HOLLANDIA]] },
  // ——— Kei, Aru, Tanimbar, akhir Juli 1942 ———
  { id: "jp-t-keiaru", nama: "Pasukan pendarat Pangkalan Khusus 24 ke Kei dan Aru", satuan: "Pendarat Kei-Aru", pihak: "jepang", jenis: "marinir", eselon: "kompi", bendera: "jepang-al", akhir: "bergabung", titik: [
    [tgl(1942, 7, 26), ...AMBON], [tgl(1942, 7, 28), -4.6, 131.0], [tgl(1942, 7, 30), ...TUAL], [tgl(1942, 7, 31), ...DOBO], [bln(1942, 12), ...DOBO]] },
  { id: "jp-t-tanimbar", nama: "Kapal perusak dan kapal angkut Jepang ke Tanimbar dan Babar", satuan: "Pendarat Tanimbar", pihak: "jepang", jenis: "kapal-angkut", bendera: "jepang-al", akhir: "keluar", titik: [
    [tgl(1942, 7, 26), ...AMBON], [tgl(1942, 7, 28), -5.9, 130.0], [tgl(1942, 7, 30), ...SAUMLAKI], [tgl(1942, 7, 31.5), ...BABAR], [tgl(1942, 8, 4), ...AMBON]] },
];

export const BENTROK_PAPUA42: Bentrok[] = [
  { id: "b-fakfak42", waktu: tgl(1942, 4, 1), lat: FAKFAK[0], lng: FAKFAK[1], nama: "Pendaratan Jepang di Fakfak", ket: "Garnisun kecil KNIL menyerah tanpa perlawanan." },
  { id: "b-ternate42", waktu: tgl(1942, 4, 7), lat: TERNATE[0], lng: TERNATE[1], nama: "Pendaratan Jepang di Ternate", ket: "Pos Belanda ditembaki dari laut, lalu menyerah. Esoknya Jailolo diduduki tanpa perlawanan." },
  { id: "b-manokwari42", waktu: tgl(1942, 4, 12), lat: MANOKWARI[0], lng: MANOKWARI[1], nama: "Pendaratan Jepang di Manokwari", ket: "Kota pusat pemerintahan Belanda di Papua diduduki dengan cepat." },
  { id: "b-kei42", waktu: tgl(1942, 7, 30), lat: TUAL[0], lng: TUAL[1], nama: "Pendaratan Jepang di Kepulauan Kei", ket: "Detasemen kecil KNIL melawan sebentar; Aru diduduki tanpa perlawanan sehari kemudian." },
  { id: "b-saumlaki42", waktu: tgl(1942, 7, 30), lat: SAUMLAKI[0], lng: SAUMLAKI[1], nama: "Pendaratan Jepang di Saumlaki", ket: "Kapal yang membawa pasukan Australia ke Saumlaki ditembaki dan mundur, tak tahu kota sudah jatuh." },
  { id: "b-hollandia42", waktu: tgl(1942, 4, 19), lat: HOLLANDIA[0], lng: HOLLANDIA[1], nama: "Pendaratan Jepang di Hollandia" },
];

export const PROFIL_PAPUA42: Record<string, ProfilSatuan> = {
  "jp-ekspedisi-n": {
    tentang: "Gugus kapal Angkatan Laut Jepang yang berangkat dari Ambon pada malam 29/30 Maret 1942. Dalam tiga minggu gugus ini menyusuri pesisir Papua, menurunkan pasukan pendarat di kota-kota pos Belanda, lalu berkumpul di Manokwari pada 21 April dan kembali ke Ambon.",
    komposisi: ["Kapal angkut dan kapal pengawal", "Pasukan pendarat Angkatan Laut (Kapten Shibuya)"],
    catatan: "Laporan Jepang tidak mencatat korban di pihaknya. Rute laut di peta adalah perkiraan, dan tanggal Hollandia berbeda antar-sumber (13, 19, atau 20 April 1942)." },
  "jp-n-ternate": {
    tentang: "Detasemen yang memisahkan diri untuk menduduki Ternate pada 7 April 1942 setelah menembaki pos Belanda dari laut. Sehari kemudian Jailolo di Halmahera diduduki tanpa perlawanan. Sultan Ternate tetap dibiarkan bertakhta di bawah pengawasan Jepang.",
    komposisi: ["Pasukan pendarat Angkatan Laut"],
    catatan: "Tanggal pendaratan di Ternate hanya tercatat dalam sedikit sumber. Pulau-pulau lain di Maluku Utara diduduki kemudian pada tanggal yang tidak pasti." },
  "jp-n-fakfak": {
    tentang: "Pasukan yang ditinggalkan di Fakfak, kota pertama di Papua yang diduduki. Garnisun kecil KNIL di sana menyerah tanpa pertempuran.",
    komposisi: ["Pasukan pendarat Angkatan Laut"],
    catatan: "Gerak ke Kaimana adalah perkiraan; sumber hanya menyebut pesisir selatan diduduki pada pertengahan April." },
  "jp-t-keiaru": {
    tentang: "Peleton dan kompi pasukan pendarat Angkatan Laut yang berangkat dari Ambon untuk menduduki Kepulauan Kei dan Aru. Pulau-pulau ini dekat dengan Australia utara, sehingga Jepang ingin mendahului Sekutu yang mulai mengirim detasemen kecil ke sana.",
    komposisi: ["Pasukan pendarat Angkatan Laut"],
    catatan: "Tanggal pendaratan di Aru berbeda antar-sumber (27 atau 30–31 Juli 1942)." },
  "jp-t-tanimbar": {
    tentang: "Dua kapal perusak dan sebuah kapal angkut kecil yang mendaratkan pasukan di Saumlaki, Tanimbar, pada 30 Juli 1942, lalu di Babar. Rombongan Australia yang datang ke dermaga Saumlaki tanpa tahu kota sudah jatuh terpaksa mundur.",
    komposisi: ["Kapal perusak", "Kapal angkut", "Pasukan pendarat Angkatan Laut"],
    catatan: "Komposisi kapal hanya dicatat sebagian; rute laut adalah perkiraan." },
  "jp-n-babo": { tentang: "Pos yang menjaga lapangan terbang dan instalasi minyak Belanda di Babo, Teluk Bintuni.", komposisi: ["Pasukan pendarat Angkatan Laut"] },
  "jp-n-sorong": { tentang: "Garnisun di Sorong, pusat ladang minyak Belanda di Kepala Burung, diduduki 4 April 1942.", komposisi: ["Pasukan pendarat Angkatan Laut"] },
  "jp-n-manokwari": { tentang: "Pasukan pendarat yang menduduki Manokwari pada 12 April 1942. Manokwari kemudian menjadi markas Jepang di Papua bagian barat.", komposisi: ["Pasukan pendarat Angkatan Laut"] },
  "jp-n-nabire": { tentang: "Pos kecil di pantai selatan Teluk Cenderawasih.", komposisi: ["Pasukan pendarat Angkatan Laut"] },
  "jp-n-sarmi": { tentang: "Pos kecil di pesisir utara antara Teluk Cenderawasih dan Hollandia.", komposisi: ["Pasukan pendarat Angkatan Laut"] },
  "jp-n-hollandia": { tentang: "Garnisun di Hollandia (kini Jayapura) di Teluk Humboldt, ujung timur jangkauan Ekspedisi N. Dua tahun kemudian Jepang menjadikannya pangkalan besar sebelum direbut Amerika pada April 1944.", komposisi: ["Pasukan pendarat Angkatan Laut"] },
};
