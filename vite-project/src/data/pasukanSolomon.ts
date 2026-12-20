/*
 * Kepulauan Solomon 1942–1943: kampanye Guadalkanal, pertempuran laut di sekitarnya, dan kampanye Georgia Baru.
 * Juga kabar singkat dari Pasifik Tengah (Pearl Harbor sampai Nagasaki) yang terjadi di luar bingkai peta.
 * Rute adalah perkiraan arah gerak umum; jumlah dibulatkan. Satuan Jepang yang sudah ada (Divisi 2, Divisi 38,
 * Detasemen Kawaguchi, Shoji, dan Ito) diteruskan rutenya ke Guadalkanal di pasukanMerdeka.ts.
 */
import type { Bentrok, Pasukan } from "../types";
import { tgl } from "../lib/waktu";
import type { Pertempuran, ProfilSatuan } from "./profilSatuan";

export const LUNGA = [-9.42, 160.05] as const;
export const HENDERSON = [-9.43, 160.055] as const;
export const TULAGI = [-9.1, 160.15] as const;
export const TAIVU = [-9.43, 160.37] as const;
export const KOKUMBONA = [-9.38, 159.88] as const;
export const TASSAFARONGA = [-9.33, 159.83] as const;
export const ESPERANCE = [-9.26, 159.71] as const;
export const MATANIKAU = [-9.42, 159.95] as const;
export const AUSTEN = [-9.47, 159.99] as const;
export const BUKIT_EDSON = [-9.465, 160.06] as const;
export const TENARU = [-9.41, 160.09] as const;
export const KOLI = [-9.39, 160.21] as const;
export const AOLA = [-9.53, 160.48] as const;
export const SHORTLAND = [-7.05, 155.85] as const;
export const RABAUL = [-4.2, 152.17] as const;
export const TRUK = [7.42, 151.78] as const;
const RUSSELL = [-9.07, 159.15] as const;
const RENDOVA = [-8.4, 157.31] as const;
const MUNDA = [-8.33, 157.26] as const;
const VILA = [-8.08, 157.15] as const;
const BARAKOMA = [-7.9, 156.7] as const;
const MONO = [-7.38, 155.57] as const;
const SANTO = [-15.5, 167.2] as const;
/** titik naik kapal pengungsian Jepang di Bougainville selatan */
const BUIN = [-6.9, 155.75] as const;

export const PASUKAN_SOLOMON: Pasukan[] = [
  // ——— Amerika dan Sekutu, 1942–1943 ———
  { id: "us-tf62", nama: "Gugus Amfibi Sekutu (Laksamana Muda Turner): kapal angkut Divisi Marinir 1", satuan: "Gugus Amfibi 62", pihak: "amerika", jenis: "kapal-angkut", akhir: "keluar", titik: [
    [tgl(1942, 8, 3), -15.0, 163.5, 23], [tgl(1942, 8, 6), -10.4, 159.2, 23], [tgl(1942, 8, 7), -9.33, 160.0, 23], [tgl(1942, 8, 9), -9.33, 160.0, 23],
    [tgl(1942, 8, 10), -11.5, 162.5, 23], [tgl(1942, 8, 13), ...SANTO, 23]] },
  { id: "us-crutchley", nama: "Gugus penyaring Sekutu (Laksamana Muda Crutchley): Canberra, Astoria, Quincy, dan Vincennes", satuan: "Penyaring Savo", pihak: "amerika", jenis: "kapal", akhir: "hancur", titik: [
    [tgl(1942, 8, 7), -9.25, 159.95, 8], [tgl(1942, 8, 8.9), -9.2, 159.85, 8], [tgl(1942, 8, 9.1), -9.15, 159.85, 4]] },
  { id: "us-tf61", nama: "Gugus Tugas 61 (Laksamana Madya Fletcher): kapal induk Saratoga, Enterprise, dan Wasp", satuan: "Gugus Tugas 61", pihak: "amerika", jenis: "kapal-induk", akhir: "keluar", titik: [
    [tgl(1942, 8, 6), -10.6, 159.0, 3], [tgl(1942, 8, 9), -11.6, 160.6, 3], [tgl(1942, 8, 22), -9.6, 163.0, 3], [tgl(1942, 8, 24), -8.4, 163.0, 3],
    [tgl(1942, 8, 26), -11.0, 164.0, 2], [tgl(1942, 9, 14), -12.0, 163.8, 2], [tgl(1942, 9, 15), -12.4, 164.1, 1], [tgl(1942, 9, 19), ...SANTO, 1]] },
  { id: "us-mar1-gc", nama: "Divisi Marinir 1 AS (Vandegrift) di Guadalkanal", satuan: "Divisi Marinir 1", pihak: "amerika", jenis: "marinir", eselon: "divisi", akhir: "keluar", titik: [
    [tgl(1942, 8, 6), -10.2, 159.7, 19000], [tgl(1942, 8, 7), -9.43, 160.12, 19000], [tgl(1942, 8, 8), ...HENDERSON, 19000], [tgl(1942, 9, 14), ...HENDERSON, 18500],
    [tgl(1942, 10, 26), ...HENDERSON, 17500], [tgl(1942, 12, 9), ...LUNGA, 16000], [tgl(1942, 12, 20), -11.2, 161.5, 15500], [tgl(1942, 12, 28), -17.5, 165.5, 15500]] },
  { id: "us-raider1", nama: "Batalion Raider 1 Marinir AS (Letnan Kolonel Edson)", satuan: "Raider 1", pihak: "amerika", jenis: "komando", eselon: "batalion", akhir: "keluar", titik: [
    [tgl(1942, 8, 7), ...TULAGI, 850], [tgl(1942, 8, 31), ...LUNGA, 800], [tgl(1942, 9, 8), -9.42, 160.3, 800], [tgl(1942, 9, 10), ...LUNGA, 780],
    [tgl(1942, 9, 12), ...BUKIT_EDSON, 750], [tgl(1942, 9, 14), ...BUKIT_EDSON, 600], [tgl(1942, 10, 9), ...MATANIKAU, 550], [tgl(1942, 10, 16), -11.0, 161.0, 500]] },
  { id: "us-raider2", nama: "Batalion Raider 2 Marinir AS (Letnan Kolonel Carlson): Patroli Panjang", satuan: "Raider 2", pihak: "amerika", jenis: "komando", eselon: "batalion", akhir: "keluar", titik: [
    [tgl(1942, 11, 4), ...AOLA, 700], [tgl(1942, 11, 11), -9.45, 160.27, 690], [tgl(1942, 11, 25), -9.5, 160.12, 670], [tgl(1942, 12, 3), -9.49, 160.0, 650],
    [tgl(1942, 12, 4), ...LUNGA, 650], [tgl(1942, 12, 15), -11.0, 161.0, 640]] },
  { id: "us-americal", nama: "Divisi Americal AS (Patch)", satuan: "Divisi Americal", pihak: "amerika", jenis: "infanteri", eselon: "divisi", akhir: "keluar", titik: [
    [tgl(1942, 10, 13), ...LUNGA, 3000], [tgl(1942, 11, 12), ...LUNGA, 9000], [tgl(1942, 12, 9), ...HENDERSON, 15000], [tgl(1943, 1, 10), ...MATANIKAU, 15000],
    [tgl(1943, 1, 23), ...KOKUMBONA, 14500], [tgl(1943, 2, 9), ...ESPERANCE, 14000], [tgl(1943, 3, 1), ...LUNGA, 14000], [tgl(1943, 3, 25), -15.0, 166.0, 14000]] },
  { id: "us-div25", nama: "Divisi Infanteri 25 AS (Collins): Guadalkanal, lalu Georgia Baru", satuan: "Divisi 25 AS", pihak: "amerika", jenis: "infanteri", eselon: "divisi", akhir: "keluar", titik: [
    [tgl(1942, 12, 17), ...LUNGA, 13000], [tgl(1943, 1, 10), ...AUSTEN, 13000], [tgl(1943, 1, 23), ...KOKUMBONA, 12500], [tgl(1943, 2, 5), -9.3, 159.76, 12500],
    [tgl(1943, 2, 15), ...LUNGA, 12500], [tgl(1943, 7, 20), ...LUNGA, 12500], [tgl(1943, 7, 25), -8.36, 157.32, 12500], [tgl(1943, 8, 5), ...MUNDA, 12000],
    [tgl(1943, 8, 15), ...BARAKOMA, 12000], [tgl(1943, 9, 25), -8.1, 157.2, 11800], [tgl(1943, 11, 5), ...LUNGA, 11800], [tgl(1943, 11, 25), -17.5, 166.0, 11800]] },
  { id: "us-div43", nama: "Divisi Infanteri 43 AS (Hester, lalu Griswold): Russell dan Georgia Baru", satuan: "Divisi 43 AS", pihak: "amerika", jenis: "infanteri", eselon: "divisi", akhir: "keluar", titik: [
    [tgl(1943, 2, 21), ...RUSSELL, 9000], [tgl(1943, 6, 20), ...RUSSELL, 12000], [tgl(1943, 6, 30), ...RENDOVA, 12000], [tgl(1943, 7, 3), -8.37, 157.35, 12000],
    [tgl(1943, 7, 20), -8.35, 157.3, 11000], [tgl(1943, 8, 5), ...MUNDA, 10500], [tgl(1943, 9, 20), -8.1, 157.2, 10300], [tgl(1943, 12, 15), ...MUNDA, 10300],
    [tgl(1944, 2, 15), -11.0, 162.0, 10300]] },
  { id: "nz-div3", nama: "Divisi 3 Selandia Baru (Barrowclough): Vella Lavella, Treasury, dan Kepulauan Hijau", satuan: "Divisi 3 Selandia Baru", pihak: "inggris", jenis: "infanteri", eselon: "divisi", bendera: "selandia-baru", akhir: "keluar", titik: [
    [tgl(1943, 9, 18), ...BARAKOMA, 3700], [tgl(1943, 10, 6), -7.62, 156.6, 3700], [tgl(1943, 10, 27), ...MONO, 7500], [tgl(1944, 2, 15), -4.5, 154.15, 7500],
    [tgl(1944, 7, 15), -4.5, 154.15, 7000], [tgl(1944, 8, 10), -12.0, 163.0, 7000]] },
  { id: "us-para2", nama: "Batalion Payung 2 Marinir AS (Letnan Kolonel Krulak) di Choiseul", satuan: "Payung 2 Marinir", pihak: "amerika", jenis: "lintas-udara", eselon: "batalion", akhir: "keluar", titik: [
    [tgl(1943, 10, 27), ...BARAKOMA, 650], [tgl(1943, 10, 28), -7.1, 157.0, 650], [tgl(1943, 11, 1), -6.9, 156.8, 630], [tgl(1943, 11, 3), -7.1, 157.0, 620], [tgl(1943, 11, 4), ...BARAKOMA, 620]] },
  { id: "us-cactus", nama: "Cactus Air Force: pesawat Marinir, Angkatan Laut, dan Angkatan Darat AS di Lapangan Henderson", satuan: "Cactus Air Force", pihak: "amerika", jenis: "pesawat-pemburu", akhir: "bergabung", titik: [
    [tgl(1942, 8, 20), ...HENDERSON, 31], [tgl(1942, 10, 14), ...HENDERSON, 40], [tgl(1943, 2, 15), ...HENDERSON, 150]] },
  { id: "us-callaghan", nama: "Gugus kapal penjelajah Laksamana Muda Callaghan dan Scott", satuan: "Gugus Callaghan", pihak: "amerika", jenis: "kapal", akhir: "keluar", titik: [
    [tgl(1942, 11, 12), -9.35, 160.0, 13], [tgl(1942, 11, 13.05), -9.25, 159.95, 13], [tgl(1942, 11, 13.5), -9.6, 160.6, 6], [tgl(1942, 11, 15), -13.0, 163.0, 5]] },
  { id: "us-lee", nama: "Gugus kapal tempur Laksamana Muda Lee: Washington dan South Dakota", satuan: "Gugus Lee", pihak: "amerika", jenis: "kapal", akhir: "keluar", titik: [
    [tgl(1942, 11, 14), -10.6, 159.5, 6], [tgl(1942, 11, 14.95), -9.2, 159.75, 6], [tgl(1942, 11, 15.2), -9.3, 159.6, 4], [tgl(1942, 11, 17), -14.0, 163.0, 4]] },
  { id: "us-santacruz", nama: "Gugus Tugas 61 (Laksamana Muda Kinkaid): kapal induk Enterprise dan Hornet", satuan: "Enterprise dan Hornet", pihak: "amerika", jenis: "kapal-induk", akhir: "keluar", titik: [
    [tgl(1942, 10, 24), -13.5, 166.5, 2], [tgl(1942, 10, 26), -8.8, 166.6, 2], [tgl(1942, 10, 27), -11.5, 166.8, 1], [tgl(1942, 10, 30), ...SANTO, 1]] },
  { id: "uk-pengamat", nama: "Pengamat pantai dan polisi Protektorat Solomon (Martin Clemens, Jacob Vouza)", satuan: "Pengamat pantai", pihak: "inggris", jenis: "komando", eselon: "peleton", bendera: "inggris", akhir: "bergabung", titik: [
    [tgl(1942, 5, 4), ...AOLA, 60], [tgl(1942, 6, 15), -9.6, 160.3, 60], [tgl(1942, 8, 15), ...LUNGA, 60], [tgl(1942, 10, 1), -9.5, 160.2, 60], [tgl(1943, 2, 9), ...LUNGA, 60]] },

  // ——— Jepang, 1942–1943 ———
  { id: "jp-tulagi42", nama: "Pasukan Pendarat Khusus AL Kure 3 dan unit pesawat amfibi Jepang di Tulagi", satuan: "Garnisun Tulagi", pihak: "jepang", jenis: "marinir", eselon: "batalion", bendera: "jepang-al", akhir: "hancur", titik: [
    [tgl(1942, 5, 3), ...TULAGI, 900], [tgl(1942, 8, 7), ...TULAGI, 880], [tgl(1942, 8, 8), ...TULAGI, 100]] },
  { id: "jp-lunga42", nama: "Satuan pembangun lapangan terbang Jepang di Lunga (Satuan Konstruksi 11 dan 13)", satuan: "Pembangun Lunga", pihak: "jepang", jenis: "zeni", eselon: "batalion", bendera: "jepang-al", akhir: "bergabung", titik: [
    [tgl(1942, 7, 6), ...LUNGA, 2600], [tgl(1942, 8, 7), ...LUNGA, 2600], [tgl(1942, 8, 8), ...MATANIKAU, 2500], [tgl(1942, 9, 1), ...KOKUMBONA, 2400]] },
  { id: "jp-mikawa", nama: "Armada ke-8 Jepang (Laksamana Madya Mikawa): tujuh kapal penjelajah dan sebuah kapal perusak", satuan: "Armada Mikawa", pihak: "jepang", jenis: "kapal", bendera: "jepang-al", akhir: "keluar", titik: [
    [tgl(1942, 8, 7), ...RABAUL, 8], [tgl(1942, 8, 8.3), -6.5, 156.5, 8], [tgl(1942, 8, 8.95), -9.15, 159.75, 8], [tgl(1942, 8, 9.2), -8.5, 159.0, 8], [tgl(1942, 8, 10.5), -3.9, 152.3, 7]] },
  { id: "jp-ichiki", nama: "Detasemen Ichiki, eselon pertama (Kolonel Kiyonao Ichiki)", satuan: "Det. Ichiki", pihak: "jepang", jenis: "infanteri", eselon: "batalion", akhir: "hancur", titik: [
    [tgl(1942, 8, 16), ...TRUK, 917], [tgl(1942, 8, 18.9), ...TAIVU, 917], [tgl(1942, 8, 20), -9.42, 160.2, 900], [tgl(1942, 8, 21), ...TENARU, 130]] },
  { id: "jp-tokyoexpress", nama: "Ekspres Tokyo: kapal perusak Laksamana Muda Tanaka mengangkut pasukan malam hari", satuan: "Ekspres Tokyo", pihak: "jepang", jenis: "kapal", bendera: "jepang-al", akhir: "keluar", titik: [
    [tgl(1942, 8, 28), ...SHORTLAND, 8], [tgl(1942, 8, 31), ...TAIVU, 8], [tgl(1942, 9, 2), ...SHORTLAND, 8], [tgl(1942, 9, 7.9), ...TASSAFARONGA, 8], [tgl(1942, 9, 10), ...SHORTLAND, 8],
    [tgl(1942, 10, 2), ...SHORTLAND, 8], [tgl(1942, 10, 4.9), ...TASSAFARONGA, 8], [tgl(1942, 10, 7), ...SHORTLAND, 8], [tgl(1942, 11, 1), ...SHORTLAND, 8],
    [tgl(1942, 11, 4.9), ...TASSAFARONGA, 8], [tgl(1942, 11, 7), ...SHORTLAND, 8], [tgl(1942, 11, 29), ...SHORTLAND, 8], [tgl(1942, 11, 30.95), ...TASSAFARONGA, 8],
    [tgl(1942, 12, 2), ...SHORTLAND, 7], [tgl(1943, 1, 31), ...SHORTLAND, 20], [tgl(1943, 2, 1.9), ...ESPERANCE, 20], [tgl(1943, 2, 2.5), ...SHORTLAND, 19],
    [tgl(1943, 2, 4.9), ...ESPERANCE, 19], [tgl(1943, 2, 5.5), ...SHORTLAND, 19], [tgl(1943, 2, 7.9), ...ESPERANCE, 18], [tgl(1943, 2, 8.5), ...SHORTLAND, 18]] },
  { id: "jp-kidobutai-gc", nama: "Kido Butai (Laksamana Madya Nagumo): kapal induk Shokaku dan Zuikaku", satuan: "Kido Butai", pihak: "jepang", jenis: "kapal-induk", bendera: "jepang-al", akhir: "keluar", titik: [
    [tgl(1942, 8, 16), ...TRUK, 2], [tgl(1942, 8, 24), -5.6, 162.3, 2], [tgl(1942, 8, 26), -3.0, 160.0, 2], [tgl(1942, 9, 5), ...TRUK, 2],
    [tgl(1942, 10, 11), ...TRUK, 3], [tgl(1942, 10, 26), -7.8, 166.0, 3], [tgl(1942, 10, 30), 2.0, 158.0, 3], [tgl(1942, 11, 2), ...TRUK, 3]] },
  { id: "jp-ryujo", nama: "Kapal induk ringan Ryujo", satuan: "Ryujo", pihak: "jepang", jenis: "kapal-induk", bendera: "jepang-al", akhir: "hancur", titik: [
    [tgl(1942, 8, 21), ...TRUK, 1], [tgl(1942, 8, 24), -6.1, 160.7, 1]] },
  { id: "jp-kongo", nama: "Kapal tempur Kongo dan Haruna (Laksamana Madya Kurita)", satuan: "Kongo dan Haruna", pihak: "jepang", jenis: "kapal", bendera: "jepang-al", akhir: "keluar", titik: [
    [tgl(1942, 10, 13), -7.0, 159.3, 2], [tgl(1942, 10, 13.95), -9.35, 160.0, 2], [tgl(1942, 10, 14.3), -8.5, 159.7, 2], [tgl(1942, 10, 16), -5.0, 158.0, 2]] },
  { id: "jp-abe", nama: "Pasukan Laksamana Madya Abe: kapal tempur Hiei dan Kirishima", satuan: "Pasukan Abe", pihak: "jepang", jenis: "kapal", bendera: "jepang-al", akhir: "keluar", titik: [
    [tgl(1942, 11, 12), -7.5, 159.5, 16], [tgl(1942, 11, 13.05), -9.25, 159.9, 16], [tgl(1942, 11, 13.6), -9.1, 159.75, 12], [tgl(1942, 11, 14), -7.0, 159.0, 11]] },
  { id: "jp-kirishima", nama: "Kapal tempur Kirishima dan kapal penjelajah (Laksamana Madya Kondo)", satuan: "Pasukan Kondo", pihak: "jepang", jenis: "kapal", bendera: "jepang-al", akhir: "keluar", titik: [
    [tgl(1942, 11, 14), -7.5, 159.3, 14], [tgl(1942, 11, 14.95), -9.2, 159.75, 14], [tgl(1942, 11, 15.2), -9.1, 159.6, 12], [tgl(1942, 11, 17), -5.5, 158.5, 12]] },
  { id: "jp-tanaka-konvoi", nama: "Konvoi Tanaka: sebelas kapal angkut membawa Divisi 38", satuan: "Konvoi Divisi 38", pihak: "jepang", jenis: "kapal-angkut", bendera: "jepang-al", akhir: "hancur", titik: [
    [tgl(1942, 11, 13), ...SHORTLAND, 11], [tgl(1942, 11, 14), -8.2, 158.6, 11], [tgl(1942, 11, 14.6), -8.7, 159.3, 4], [tgl(1942, 11, 15), ...TASSAFARONGA, 4]] },
  { id: "jp-munda", nama: "Detasemen Tenggara Jepang (Mayor Jenderal Sasaki) di Georgia Baru", satuan: "Det. Sasaki", pihak: "jepang", jenis: "infanteri", eselon: "brigade", akhir: "keluar", titik: [
    [tgl(1942, 11, 15), ...MUNDA, 4000], [tgl(1943, 6, 30), ...MUNDA, 10500], [tgl(1943, 7, 20), -8.34, 157.28, 9500], [tgl(1943, 8, 5), ...MUNDA, 8000],
    [tgl(1943, 8, 10), ...VILA, 9500], [tgl(1943, 9, 28), ...VILA, 9500], [tgl(1943, 10, 3), -7.6, 156.9, 9400], [tgl(1943, 10, 5), ...BUIN, 9400]] },
];

export const BENTROK_SOLOMON: Bentrok[] = [
  // Guadalkanal di darat
  { id: "b-tulagi42", waktu: tgl(1942, 5, 3), lat: TULAGI[0], lng: TULAGI[1], nama: "Jepang menduduki Tulagi" },
  { id: "b-gc-darat", waktu: tgl(1942, 8, 7), lat: -9.43, lng: 160.12, nama: "Marinir AS mendarat di Guadalkanal dan Tulagi", lama: 2 / 372, ket: "Lapangan terbang yang hampir selesai direbut tanpa perlawanan berarti." },
  { id: "b-tenaru", waktu: tgl(1942, 8, 21), lat: TENARU[0], lng: TENARU[1], nama: "Pertempuran Tenaru: Detasemen Ichiki dihancurkan" },
  { id: "b-bukitedson", waktu: tgl(1942, 9, 12), lat: BUKIT_EDSON[0], lng: BUKIT_EDSON[1], nama: "Pertempuran Bukit Edson: serangan Kawaguchi gagal", lama: 2 / 372 },
  { id: "b-henderson", waktu: tgl(1942, 10, 24), lat: -9.48, lng: 160.04, nama: "Pertempuran Lapangan Henderson: serangan Divisi 2 gagal", lama: 3 / 372 },
  { id: "b-koli", waktu: tgl(1942, 11, 3), lat: KOLI[0], lng: KOLI[1], nama: "Pertempuran Tanjung Koli", lama: 9 / 372 },
  { id: "b-austen", waktu: tgl(1942, 12, 18), lat: AUSTEN[0], lng: AUSTEN[1], nama: "Bukit Austen dan kantong Gifu", lama: 35 / 372 },
  { id: "b-ke", waktu: tgl(1943, 2, 1), lat: ESPERANCE[0], lng: ESPERANCE[1], nama: "Operasi Ke: Jepang mengungsikan Guadalkanal", lama: 7 / 372 },
  // Pertempuran laut di sekitar Guadalkanal
  { id: "b-savo", waktu: tgl(1942, 8, 9), lat: -9.15, lng: 159.83, nama: "Pertempuran Pulau Savo: empat kapal penjelajah Sekutu tenggelam" },
  { id: "b-solomontimur", waktu: tgl(1942, 8, 24), lat: -6.1, lng: 161.5, nama: "Pertempuran Solomon Timur: pesawat AS menyerang armada Jepang" },
  { id: "b-wasp", waktu: tgl(1942, 9, 15), lat: -12.4, lng: 164.1, nama: "Kapal induk USS Wasp ditorpedo kapal selam I-19" },
  { id: "b-esperance", waktu: tgl(1942, 10, 11.95), lat: -9.1, lng: 159.65, nama: "Pertempuran Tanjung Esperance" },
  { id: "b-bombardir", waktu: tgl(1942, 10, 13.95), lat: -9.38, lng: 160.03, nama: "Kongo dan Haruna membombardir Lapangan Henderson" },
  { id: "b-santacruz", waktu: tgl(1942, 10, 26), lat: -8.6, lng: 166.5, nama: "Pertempuran Kepulauan Santa Cruz: kapal induk Hornet tenggelam" },
  { id: "b-gc-laut1", waktu: tgl(1942, 11, 13.05), lat: -9.25, lng: 159.9, nama: "Pertempuran Laut Guadalkanal I: Callaghan dan Scott gugur, Hiei tenggelam" },
  { id: "b-konvoi38", waktu: tgl(1942, 11, 14.5), lat: -8.5, lng: 159.1, nama: "Pesawat dari Henderson menenggelamkan tujuh kapal angkut Divisi 38" },
  { id: "b-gc-laut2", waktu: tgl(1942, 11, 14.95), lat: -9.2, lng: 159.72, nama: "Pertempuran Laut Guadalkanal II: Washington menenggelamkan Kirishima" },
  { id: "b-tassafaronga", waktu: tgl(1942, 11, 30.95), lat: -9.28, lng: 159.85, nama: "Pertempuran Tassafaronga: torpedo Tanaka menghantam kapal penjelajah AS" },
  { id: "b-rennell", waktu: tgl(1943, 1, 30), lat: -11.3, lng: 160.6, nama: "Pertempuran Pulau Rennell: USS Chicago tenggelam" },
  // Georgia Baru dan sekitarnya
  { id: "b-rendova", waktu: tgl(1943, 6, 30), lat: RENDOVA[0], lng: RENDOVA[1], nama: "Pasukan AS mendarat di Rendova" },
  { id: "b-kulagulf", waktu: tgl(1943, 7, 6), lat: -8.0, lng: 157.2, nama: "Pertempuran Teluk Kula: USS Helena tenggelam" },
  { id: "b-kolombangara", waktu: tgl(1943, 7, 13), lat: -7.8, lng: 157.3, nama: "Pertempuran Kolombangara" },
  { id: "b-pt109", waktu: tgl(1943, 8, 2), lat: -8.03, lng: 156.97, nama: "PT-109 ditabrak kapal perusak Amagiri; Letnan John F. Kennedy menyelamatkan awaknya" },
  { id: "b-munda", waktu: tgl(1943, 7, 25), lat: MUNDA[0], lng: MUNDA[1], nama: "Pertempuran lapangan terbang Munda", lama: 11 / 372 },
  { id: "b-vellagulf", waktu: tgl(1943, 8, 6.95), lat: -7.85, lng: 156.95, nama: "Pertempuran Teluk Vella: tiga kapal perusak Jepang tenggelam" },
  { id: "b-vellalavella", waktu: tgl(1943, 8, 15), lat: BARAKOMA[0], lng: BARAKOMA[1], nama: "Pendaratan di Vella Lavella: Sekutu melompati Kolombangara" },
  { id: "b-vella-laut", waktu: tgl(1943, 10, 6.95), lat: -7.55, lng: 156.55, nama: "Pertempuran laut Vella Lavella" },
  { id: "b-treasury", waktu: tgl(1943, 10, 27), lat: MONO[0], lng: MONO[1], nama: "Brigade 8 Selandia Baru mendarat di Kepulauan Treasury" },
  { id: "b-choiseul", waktu: tgl(1943, 10, 28), lat: -7.1, lng: 157.0, nama: "Serbuan Choiseul: pengalih perhatian sebelum Bougainville", lama: 6 / 372 },
  // Pasifik Tengah, di luar bingkai peta: hanya kabar
  { id: "b-pearl", waktu: tgl(1941, 12, 7.9), lat: 21.35, lng: -157.95, nama: "Jepang menyerang Pearl Harbor; Amerika Serikat masuk perang" },
  { id: "b-midway", waktu: tgl(1942, 6, 4), lat: 28.2, lng: -177.4, nama: "Pertempuran Midway: empat kapal induk Jepang tenggelam" },
  { id: "b-iwojima", waktu: tgl(1945, 2, 19), lat: 24.78, lng: 141.32, nama: "Marinir AS mendarat di Iwo Jima" },
  { id: "b-okinawa", waktu: tgl(1945, 4, 1), lat: 26.3, lng: 127.8, nama: "Pasukan AS mendarat di Okinawa" },
  { id: "b-hiroshima", waktu: tgl(1945, 8, 6), lat: 34.39, lng: 132.45, nama: "Bom atom dijatuhkan di Hiroshima" },
  { id: "b-nagasaki", waktu: tgl(1945, 8, 9), lat: 32.75, lng: 129.87, nama: "Bom atom dijatuhkan di Nagasaki" },
];

export const PROFIL_SOLOMON: Record<string, ProfilSatuan> = {
  "us-tf62": { komandan: "Laksamana Muda Richmond K. Turner", atasan: "Laksamana Madya Robert L. Ghormley",
    tentang: "Gugus kapal angkut dan kapal pengawal yang membawa Divisi Marinir 1 ke Guadalkanal dan Tulagi. Takut serangan udara dan kapal Jepang, Turner menarik kapal-kapalnya pada 9 Agustus sebelum semua perbekalan diturunkan.",
    komposisi: ["Kapal angkut pasukan dan kargo", "Kapal perusak pengawal"] },
  "us-crutchley": { komandan: "Laksamana Muda Victor Crutchley (Angkatan Laut Inggris)",
    tentang: "Kapal penjelajah Australia dan Amerika yang menjaga perairan di sekitar Pulau Savo. Pada malam 8–9 Agustus 1942 mereka disergap armada Mikawa dan kehilangan empat kapal penjelajah dalam kurang dari satu jam.",
    komposisi: ["HMAS Canberra", "USS Astoria, Quincy, dan Vincennes", "USS Chicago dan kapal-kapal perusak"],
    catatan: "Kekalahan ini sering disebut kekalahan terburuk Angkatan Laut AS dalam pertempuran laut yang setara." },
  "us-tf61": { komandan: "Laksamana Madya Frank Jack Fletcher",
    tentang: "Tiga kapal induk yang melindungi pendaratan di Guadalkanal. Mereka menarik diri pada malam 8 Agustus, bertempur dalam Pertempuran Solomon Timur pada 24 Agustus, lalu kehilangan Wasp yang ditorpedo kapal selam pada 15 September.",
    komposisi: ["USS Saratoga", "USS Enterprise", "USS Wasp", "Kapal tempur North Carolina dan kapal pengawal"] },
  "us-mar1-gc": { komandan: "Mayor Jenderal Alexander Vandegrift",
    tentang: "Divisi marinir yang mendarat di Guadalkanal pada 7 Agustus 1942 dan mempertahankan Lapangan Henderson selama empat bulan dengan perbekalan seadanya. Divisi ini diganti pasukan Angkatan Darat pada Desember 1942 dan dikirim ke Australia untuk memulihkan diri dari malaria.",
    komposisi: ["Resimen Marinir 1, 5, dan 7", "Resimen artileri Marinir 11", "Batalion Raider 1 dan Batalion Payung 1"],
    catatan: "Vandegrift mendapat Medal of Honor untuk kepemimpinannya di Guadalkanal." },
  "us-raider1": { komandan: "Letnan Kolonel Merritt A. Edson",
    tentang: "Batalion pasukan khusus marinir yang merebut Tulagi, menyerbu pangkalan Jepang di Tasimboko, lalu bertahan di punggung bukit selatan Lapangan Henderson pada 12–14 September 1942. Bukit itu kemudian dinamai Bukit Edson.",
    komposisi: ["Empat kompi senapan raider", "Kompi senjata"] },
  "us-raider2": { komandan: "Letnan Kolonel Evans Carlson",
    tentang: "Batalion raider yang mendarat di Aola lalu berpatroli sebulan di belakang garis Jepang, dari 4 November sampai 4 Desember 1942, dengan pemandu dan pengangkut dari penduduk Guadalkanal.",
    komposisi: ["Kompi raider", "Pemandu dan pengangkut orang Solomon"] },
  "us-americal": { komandan: "Mayor Jenderal Alexander Patch",
    tentang: "Divisi Angkatan Darat yang dibentuk di Kaledonia Baru dari resimen-resimen yang terpisah. Resimen 164 tiba pertama pada 13 Oktober 1942 dan ikut menahan serangan Divisi 2 Jepang. Patch kemudian memimpin Korps XIV yang menuntaskan kampanye.",
    komposisi: ["Resimen Infanteri 132, 164, dan 182", "Artileri divisi"] },
  "us-div25": { komandan: "Mayor Jenderal J. Lawton Collins",
    tentang: "Divisi yang tiba di Guadalkanal pada akhir Desember 1942, merebut Bukit Austen dan Kokumbona, lalu dikirim ke Georgia Baru pada Juli 1943 untuk membantu merebut Munda dan Vella Lavella.",
    komposisi: ["Resimen Infanteri 27, 35, dan 161", "Artileri divisi"] },
  "us-div43": { komandan: "Mayor Jenderal John H. Hester",
    tentang: "Divisi Garda Nasional dari New England yang menduduki Kepulauan Russell lalu mendarat di Rendova dan Georgia Baru. Gerak majunya ke Munda tersendat di hutan lebat, banyak prajuritnya mengalami gangguan jiwa akibat pertempuran, dan korps harus menambah dua divisi.",
    komposisi: ["Resimen Infanteri 103, 169, dan 172", "Artileri divisi"] },
  "nz-div3": { komandan: "Mayor Jenderal Harold Barrowclough",
    tentang: "Divisi Selandia Baru yang membersihkan Vella Lavella, merebut Kepulauan Treasury, dan menduduki Kepulauan Hijau. Divisi ini dibubarkan pada akhir 1944 karena Selandia Baru kekurangan tenaga.",
    komposisi: ["Brigade 8 dan 14 Selandia Baru", "Artileri dan zeni"] },
  "us-para2": { komandan: "Letnan Kolonel Victor Krulak",
    tentang: "Batalion payung marinir yang mendarat dari laut di Choiseul untuk membuat Jepang mengira Sekutu akan menyerang di sana, beberapa hari sebelum pendaratan di Bougainville.",
    komposisi: ["Tiga kompi payung marinir"] },
  "us-cactus": {
    tentang: "Pesawat-pesawat Marinir, Angkatan Laut, dan Angkatan Darat AS yang beroperasi dari Lapangan Henderson. Mereka menyerang kapal-kapal Jepang yang datang siang hari, sehingga Jepang terpaksa mengirim pasukan dengan kapal perusak di malam hari.",
    komposisi: ["Pemburu F4F Wildcat", "Pengebom tukik SBD Dauntless", "Pesawat P-39 dan P-400 Angkatan Darat"],
    catatan: "Nama Cactus adalah sandi Sekutu untuk Guadalkanal." },
  "us-callaghan": { komandan: "Laksamana Muda Daniel J. Callaghan",
    tentang: "Kapal penjelajah dan kapal perusak yang menghadang kapal tempur Hiei dan Kirishima pada malam 12–13 November 1942. Pertempurannya kacau dan dalam jarak dekat; kedua laksamana Amerika gugur, tetapi bombardemen Lapangan Henderson digagalkan.",
    komposisi: ["Kapal penjelajah San Francisco, Portland, Helena, Atlanta, dan Juneau", "Delapan kapal perusak"] },
  "us-lee": { komandan: "Laksamana Muda Willis A. Lee",
    tentang: "Dua kapal tempur cepat yang dipandu radar. Pada malam 14–15 November 1942, Washington menenggelamkan Kirishima dalam salah satu dari sedikit pertempuran antarkapal tempur dalam Perang Pasifik.",
    komposisi: ["USS Washington", "USS South Dakota", "Empat kapal perusak"] },
  "us-santacruz": { komandan: "Laksamana Muda Thomas C. Kinkaid",
    tentang: "Gugus kapal induk yang bertempur melawan Kido Butai di utara Kepulauan Santa Cruz pada 26 Oktober 1942. Hornet tenggelam dan Enterprise rusak, tetapi Jepang kehilangan banyak awak pesawat berpengalaman.",
    komposisi: ["USS Enterprise", "USS Hornet", "Kapal tempur South Dakota dan kapal pengawal"] },
  "uk-pengamat": { komandan: "Martin Clemens, pejabat distrik Protektorat Solomon",
    tentang: "Jaringan pengamat pantai yang dibentuk Angkatan Laut Australia, bersama polisi dan pengintai orang Solomon. Dari bukit-bukit Guadalkanal mereka melaporkan gerak pesawat dan kapal Jepang lewat radio. Sersan Mayor Jacob Vouza, polisi protektorat, disiksa Jepang tetapi tidak membuka rahasia dan berhasil memperingatkan marinir sebelum serangan Ichiki.",
    komposisi: ["Pejabat protektorat dan pengamat pantai", "Polisi dan pengintai orang Solomon"] },
  "jp-tulagi42": { komandan: "Kapten Shigetoshi Miyazaki (unit pesawat amfibi)",
    tentang: "Pasukan Jepang yang menduduki Tulagi pada 3 Mei 1942 sebagai bagian dari Operasi MO, untuk membangun pangkalan pesawat amfibi. Saat marinir mendarat pada 7 Agustus mereka bertempur hampir sampai orang terakhir.",
    komposisi: ["Pasukan Pendarat Khusus AL Kure 3", "Unit pesawat amfibi Yokohama"] },
  "jp-lunga42": {
    tentang: "Ribuan pekerja bangunan Angkatan Laut Jepang, banyak di antaranya buruh Korea, yang membangun lapangan terbang di Lunga sejak awal Juli 1942. Mereka melarikan diri ke barat saat marinir mendarat.",
    komposisi: ["Satuan Konstruksi 11 dan 13", "Sedikit pasukan penjaga"] },
  "jp-mikawa": { komandan: "Laksamana Madya Gunichi Mikawa",
    tentang: "Armada kapal penjelajah dari Rabaul yang menyerbu perairan Savo pada malam 8–9 Agustus 1942. Mikawa menenggelamkan empat kapal penjelajah Sekutu, tetapi berbalik pulang tanpa menyerang kapal-kapal angkut yang masih menurunkan perbekalan.",
    komposisi: ["Kapal penjelajah Chokai, Aoba, Kako, Kinugasa, Furutaka, Tenryu, dan Yubari", "Kapal perusak Yunagi"] },
  "jp-ichiki": { komandan: "Kolonel Kiyonao Ichiki",
    tentang: "Eselon pertama Resimen 28 yang didaratkan kapal perusak di Taivu. Karena meremehkan jumlah marinir, Ichiki menyerang tanpa menunggu sisa resimennya dan pasukannya hancur di muara Alligator Creek (disebut Sekutu sungai Tenaru) pada 21 Agustus 1942.",
    komposisi: ["Sekitar 900 prajurit infanteri"] },
  "jp-tokyoexpress": { komandan: "Laksamana Muda Raizo Tanaka",
    tentang: "Kapal-kapal perusak cepat yang datang dari Shortland pada malam hari, menurunkan pasukan dan perbekalan, lalu pergi sebelum fajar ketika pesawat dari Henderson bisa menyerang. Sekutu menyebutnya Ekspres Tokyo, Jepang menyebutnya pengangkutan tikus. Pada Februari 1943 kapal-kapal yang sama mengungsikan sisa Tentara ke-17.",
    komposisi: ["Kapal perusak Divisi Perusak 2 dan lainnya", "Drum perbekalan yang dilempar ke laut"] },
  "jp-kidobutai-gc": { komandan: "Laksamana Madya Chuichi Nagumo",
    tentang: "Dua kapal induk besar yang tersisa setelah Midway. Mereka bertempur dalam Pertempuran Solomon Timur dan Pertempuran Kepulauan Santa Cruz, lalu kembali ke Jepang untuk mengganti awak pesawat yang hilang.",
    komposisi: ["Shokaku", "Zuikaku", "Kapal induk ringan Zuiho (Oktober)", "Kapal tempur dan penjelajah pengawal"] },
  "jp-ryujo": { tentang: "Kapal induk ringan yang dikirim sebagai pengalih perhatian dalam Pertempuran Solomon Timur dan tenggelam diserang pesawat dari Saratoga pada 24 Agustus 1942.", komposisi: ["Kapal induk ringan Ryujo dan kapal pengawal"] },
  "jp-kongo": { komandan: "Laksamana Madya Takeo Kurita",
    tentang: "Dua kapal tempur yang menembakkan hampir seribu peluru meriam 14 inci ke Lapangan Henderson pada malam 13–14 Oktober 1942. Separuh pesawat Amerika di sana hancur, dan malam itu dikenang marinir sebagai The Bombardment.",
    komposisi: ["Kapal tempur Kongo", "Kapal tempur Haruna", "Kapal perusak pengawal"] },
  "jp-abe": { komandan: "Laksamana Madya Hiroaki Abe",
    tentang: "Pasukan kapal tempur yang dikirim untuk membombardir Lapangan Henderson sebelum konvoi Divisi 38 tiba. Disergap gugus Callaghan, Hiei rusak berat dan tenggelam keesokan harinya setelah diserang pesawat.",
    komposisi: ["Kapal tempur Hiei dan Kirishima", "Kapal penjelajah ringan Nagara", "Kapal-kapal perusak"] },
  "jp-kirishima": { komandan: "Laksamana Madya Nobutake Kondo",
    tentang: "Upaya kedua untuk membombardir Lapangan Henderson pada malam 14–15 November 1942. Kirishima dihantam meriam berpandu radar dari USS Washington dan tenggelam.",
    komposisi: ["Kapal tempur Kirishima", "Kapal penjelajah Atago dan Takao", "Kapal-kapal perusak"] },
  "jp-tanaka-konvoi": { komandan: "Laksamana Muda Raizo Tanaka",
    tentang: "Sebelas kapal angkut yang membawa Divisi 38 dan perbekalannya. Pesawat dari Henderson menenggelamkan tujuh kapal pada 14 November; empat sisanya sengaja dikandaskan di Tassafaronga dan dihancurkan esok paginya. Hanya sekitar 2.000 prajurit dan sedikit perbekalan yang sampai.",
    komposisi: ["Sebelas kapal angkut", "Sebelas kapal perusak pengawal"] },
  "jp-munda": { komandan: "Mayor Jenderal Noboru Sasaki",
    tentang: "Pasukan Angkatan Darat dan Angkatan Laut Jepang yang mempertahankan lapangan terbang Munda dari bunker kayu kelapa yang tersembunyi. Setelah Munda jatuh mereka mundur ke Kolombangara, lalu diungsikan ke Bougainville dengan tongkang dan kapal perusak pada akhir September dan awal Oktober 1943.",
    komposisi: ["Resimen Infanteri 13 dan 229", "Pasukan Pendarat Khusus AL Kure 6 dan Yokosuka 7", "Artileri dan pertahanan udara"] },
};

export const PERTEMPURAN_SOLOMON: Pertempuran[] = [
  { id: "p-guadalcanal", nama: "Kampanye Guadalkanal", event: "sol-01",
    bentrok: ["b-tulagi42", "b-gc-darat", "b-tenaru", "b-bukitedson", "b-henderson", "b-koli", "b-austen", "b-ke"],
    tentang: "Enam bulan perebutan lapangan terbang di Lunga. Amerika mempertahankan Lapangan Henderson, sementara Jepang mengirim pasukan sedikit demi sedikit dengan kapal perusak di malam hari dan menyerang berulang kali dari hutan.",
    hasil: "Kemenangan Sekutu. Jepang diam-diam mengungsikan sekitar 10.600 prajurit pada awal Februari 1943, dan untuk pertama kalinya Jepang kehilangan inisiatif di Pasifik selatan.",
    sisi: [
      { nama: "Jepang", pihak: "jepang", satuan: ["jp-tulagi42", "jp-lunga42", "jp-ichiki", "jp-kawaguchi", "jp-div2", "jp-shoji", "jp-ito", "jp-div38"], korban: { tewas: [19000, 25000], tertawan: [1000, 1000] } },
      { nama: "Amerika Serikat dan sekutunya", pihak: "amerika", satuan: ["us-mar1-gc", "us-raider1", "us-raider2", "us-americal", "us-div25", "us-cactus", "uk-pengamat"], korban: { tewas: [1600, 1800] } },
    ],
    catatan: "Lebih dari separuh korban Jepang di darat meninggal karena kelaparan, malaria, dan disentri, bukan karena pertempuran. Angka korban berbeda antar-sumber." },
  { id: "p-laut-guadalcanal", nama: "Pertempuran laut di sekitar Guadalkanal", event: "sol-02",
    bentrok: ["b-savo", "b-solomontimur", "b-wasp", "b-esperance", "b-bombardir", "b-santacruz", "b-gc-laut1", "b-konvoi38", "b-gc-laut2", "b-tassafaronga", "b-rennell"],
    tentang: "Tujuh pertempuran laut besar dan puluhan bentrokan kecil untuk menguasai perairan antara Guadalkanal, Savo, dan Tulagi. Siang hari dikuasai pesawat Amerika dari Henderson, malam hari dikuasai kapal-kapal Jepang.",
    hasil: "Kedua pihak kehilangan jumlah kapal yang hampir sama, tetapi Amerika bisa menggantinya jauh lebih cepat. Kekalahan konvoi Divisi 38 pada November 1942 mengakhiri harapan Jepang merebut kembali pulau itu.",
    sisi: [
      { nama: "Jepang", pihak: "jepang", satuan: ["jp-mikawa", "jp-tokyoexpress", "jp-kidobutai-gc", "jp-ryujo", "jp-kongo", "jp-abe", "jp-kirishima", "jp-tanaka-konvoi"], korban: { tewas: [3000, 4500] } },
      { nama: "Amerika Serikat dan Australia", pihak: "amerika", satuan: ["us-tf62", "us-crutchley", "us-tf61", "us-santacruz", "us-callaghan", "us-lee"], korban: { tewas: [4900, 5100] } },
    ],
    catatan: "Perairan di utara Guadalkanal dijuluki Ironbottom Sound atau Selat Besi karena puluhan bangkai kapal yang tenggelam di sana. Angka korban pelaut adalah perkiraan." },
  { id: "p-georgia-baru", nama: "Kampanye Georgia Baru", event: "sol-04",
    bentrok: ["b-rendova", "b-kulagulf", "b-kolombangara", "b-munda", "b-pt109", "b-vellagulf", "b-vellalavella", "b-vella-laut", "b-treasury", "b-choiseul"],
    tentang: "Gerak maju Sekutu ke Solomon tengah untuk merebut lapangan terbang Munda, lalu melompati Kolombangara dengan mendarat di Vella Lavella, sebagai bagian dari Operasi Cartwheel menuju Rabaul.",
    hasil: "Kemenangan Sekutu. Munda direbut pada 5 Agustus 1943 dan Jepang mengungsikan Kolombangara serta Vella Lavella pada awal Oktober, membuka jalan ke Bougainville.",
    sisi: [
      { nama: "Jepang", pihak: "jepang", satuan: ["jp-munda"], korban: { tewas: [2000, 3000] } },
      { nama: "Amerika Serikat dan Selandia Baru", pihak: "amerika", satuan: ["us-div43", "us-div37", "us-div25", "nz-div3", "us-para2"], korban: { tewas: [1100, 1300] } },
    ],
    catatan: "Angka korban Jepang tidak pasti karena banyak yang tewas di laut saat diangkut atau diungsikan." },
];
