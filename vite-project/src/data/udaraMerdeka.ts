/*
 * Angkatan udara di era kemerdekaan. Jumlah = jumlah pesawat (perkiraan).
 * Serangan udara digambar sebagai terbang dari pangkalan pada hari sebelumnya, berada di atas
 * sasaran pada hari serangan, lalu kembali keesokan harinya, supaya terlihat di kalender harian.
 */
import type { Bentrok, Pasukan } from "../types";
import { bln, tgl } from "../lib/waktu";

const SAIGON = [10.82, 106.66] as const;
const ANDIR = [-6.9, 107.58] as const;
const SAMARINDA2 = [-0.6, 116.9] as const;
const SINGOSARI = [-7.9, 112.66] as const;
const KENDARI = [-4.08, 122.42] as const;
const KAHANG = [2.03, 103.37] as const;
const SENTANI = [-2.57, 140.5] as const;
const NADZAB = [-6.57, 146.73] as const;
const KEMAYORAN = [-6.15, 106.85] as const;
const KALIBANTENG = [-6.97, 110.38] as const;
const MAGUWO = [-7.79, 110.43] as const;
const HALIM = [-6.27, 106.89] as const;
const PEKANBARU = [0.46, 101.45] as const;
const MANDAI = [-5.06, 119.55] as const;
const PATTIMURA = [-3.71, 128.09] as const;
const MAPANGET = [1.55, 124.93] as const;
const ISWAHJUDI = [-7.62, 111.43] as const;
const MOROTAI = [2.04, 128.32] as const;
const MOKMER = [-1.19, 136.11] as const;
const TENGAH = [1.39, 103.71] as const;
const BUTTERWORTH = [5.47, 100.39] as const;

export const PASUKAN_UDARA: Pasukan[] = [
  // ——— 1941–1942 ———
  { id: "jp-genzan", nama: "Korps Udara AL Genzan, Kanoya, dan Mihoro (Armada Udara 22)", satuan: "Armada Udara 22", pihak: "jepang", jenis: "pesawat-pembom", bendera: "jepang-al", akhir: "keluar", titik: [
    [tgl(1941, 12, 9), ...SAIGON, 85], [tgl(1941, 12, 10), 3.6, 104.45, 85], [tgl(1941, 12, 11), ...SAIGON, 82]] },
  { id: "ml-knil", nama: "Militaire Luchtvaart KNIL: pembom Glenn Martin dan pemburu Brewster", satuan: "ML-KNIL", pihak: "belanda", jenis: "pesawat-pembom", akhir: "menyerah", titik: [
    [tgl(1941, 12, 8), ...ANDIR, 150], [tgl(1942, 1, 17), ...ANDIR, 120], [tgl(1942, 1, 19), ...SAMARINDA2, 110], [tgl(1942, 1, 23), ...SAMARINDA2, 110],
    [tgl(1942, 1, 24), -1.27, 116.83, 100], [tgl(1942, 1, 25), ...SAMARINDA2, 95], [tgl(1942, 2, 5), ...ANDIR, 80], [tgl(1942, 3, 2), ...ANDIR, 40],
    [tgl(1942, 3, 3), -6.53, 107.66, 35], [tgl(1942, 3, 4), ...ANDIR, 30], [tgl(1942, 3, 9), ...ANDIR, 20]] },
  { id: "us-19bg", nama: "Grup Pembom 19 AS (B-17 Flying Fortress) di Singosari, Malang", satuan: "B-17 Singosari", pihak: "amerika", jenis: "pesawat-pembom", bendera: "amerika-48", akhir: "keluar", titik: [
    [tgl(1942, 1, 1), ...SINGOSARI, 14], [tgl(1942, 1, 23), ...SINGOSARI, 12], [tgl(1942, 1, 24), -1.27, 116.83, 11], [tgl(1942, 1, 25), ...SINGOSARI, 11],
    [tgl(1942, 2, 18), ...SINGOSARI, 10], [tgl(1942, 2, 19), -8.7, 115.26, 9], [tgl(1942, 2, 20), ...SINGOSARI, 9], [tgl(1942, 3, 1), ...SINGOSARI, 6],
    [tgl(1942, 3, 3), -17.95, 122.23, 6]] },
  { id: "jp-air-kendari", nama: "Korps Udara AL Takao dan Kanoya di Kendari", satuan: "Pembom Kendari", pihak: "jepang", jenis: "pesawat-pembom", bendera: "jepang-al", akhir: "keluar", titik: [
    [tgl(1942, 2, 1), ...KENDARI, 60], [tgl(1942, 2, 3), ...KENDARI, 60], [tgl(1942, 2, 4), -7.4, 115.6, 60], [tgl(1942, 2, 5), ...KENDARI, 58], [tgl(1942, 2, 28), ...KENDARI, 55]] },
  { id: "jp-air-palembang", nama: "Pesawat angkut dan pemburu AD Jepang dalam penerjunan Palembang", satuan: "Penerbangan Palembang", pihak: "jepang", jenis: "pesawat-angkut", bendera: "jepang-ad", akhir: "keluar", titik: [
    [tgl(1942, 2, 13), ...KAHANG, 70], [tgl(1942, 2, 14), -2.9, 104.7, 70], [tgl(1942, 2, 15), ...KAHANG, 66]] },

  // ——— Nugini 1944 ———
  { id: "jp-air6", nama: "Divisi Udara 6 AD Jepang di lapangan-lapangan terbang Hollandia", satuan: "Divisi Udara 6", pihak: "jepang", jenis: "pesawat-pemburu", bendera: "jepang-ad", akhir: "hancur", titik: [
    [bln(1944, 3), ...SENTANI, 350], [tgl(1944, 4, 1), ...SENTANI, 120], [tgl(1944, 4, 3), ...SENTANI, 20]] },
  { id: "us-5af", nama: "Angkatan Udara Kelima AS: B-24, B-25, A-20, dan P-38", satuan: "Angkatan Udara Kelima", pihak: "amerika", jenis: "pesawat-pembom", bendera: "amerika-48", akhir: "keluar", titik: [
    [tgl(1944, 3, 25), ...NADZAB, 300], [tgl(1944, 4, 2), ...NADZAB, 300], [tgl(1944, 4, 3), ...SENTANI, 300], [tgl(1944, 4, 4), ...NADZAB, 298],
    [tgl(1944, 5, 10), ...NADZAB, 300], [tgl(1944, 5, 15), ...SENTANI, 300], [tgl(1944, 5, 26), ...SENTANI, 300], [tgl(1944, 5, 27), -1.18, 136.08, 300],
    [tgl(1944, 5, 28), ...SENTANI, 300], [tgl(1944, 10, 10), ...SENTANI, 300]] },

  // ——— Revolusi 1945–1949 ———
  { id: "raf-jawa", nama: "RAF di Jawa: Mosquito Skuadron 47 dan Thunderbolt Skuadron 60", satuan: "RAF Jawa", pihak: "inggris", jenis: "pesawat-pembom", akhir: "keluar", titik: [
    [tgl(1945, 10, 25), ...KEMAYORAN, 24], [tgl(1945, 11, 9), ...KEMAYORAN, 24], [tgl(1945, 11, 10), -7.25, 112.74, 24], [tgl(1945, 11, 11), ...KEMAYORAN, 24],
    [tgl(1945, 11, 25), ...KEMAYORAN, 24], [tgl(1945, 11, 26), -7.29, 110.355, 4], [tgl(1945, 11, 27), ...KEMAYORAN, 24],
    [tgl(1945, 12, 11), ...KEMAYORAN, 24], [tgl(1945, 12, 12), -7.26, 110.4, 8], [tgl(1945, 12, 13), ...KEMAYORAN, 24], [bln(1946, 11), ...KEMAYORAN, 20]] },
  { id: "auri-29juli", nama: "AURI: dua Cureng dan satu Guntei, serangan udara pertama AURI", satuan: "AURI (Cureng, Guntei)", pihak: "indonesia", jenis: "pesawat-pembom", akhir: "bergabung", titik: [
    [tgl(1947, 7, 28), ...MAGUWO, 3], [tgl(1947, 7, 29), -6.99, 110.42, 3], [tgl(1947, 7, 30), ...MAGUWO, 3]] },
  { id: "vt-cla", nama: "Dakota VT-CLA yang membawa obat-obatan Palang Merah dari Singapura", satuan: "Dakota VT-CLA", pihak: "indonesia", jenis: "pesawat-angkut", akhir: "hancur", titik: [
    [tgl(1947, 7, 28), 1.36, 103.99, 1], [tgl(1947, 7, 29), -7.87, 110.38, 1]] },
  { id: "ml-knil-47", nama: "ML-KNIL: Kittyhawk dan Mustang Skuadron 120 dan 121 di Kalibanteng", satuan: "ML-KNIL", pihak: "belanda", jenis: "pesawat-pemburu", akhir: "keluar", titik: [
    [tgl(1947, 7, 20), ...KALIBANTENG, 30], [tgl(1947, 7, 28), ...KALIBANTENG, 30], [tgl(1947, 7, 29), -7.87, 110.38, 2], [tgl(1947, 7, 30), ...KALIBANTENG, 30],
    [tgl(1948, 12, 18), ...KALIBANTENG, 30], [tgl(1948, 12, 19), ...MAGUWO, 30], [tgl(1948, 12, 20), ...KALIBANTENG, 30],
    [tgl(1949, 2, 28), ...KALIBANTENG, 30], [tgl(1949, 3, 1), -7.8, 110.366, 6], [tgl(1949, 3, 2), ...KALIBANTENG, 30], [tgl(1949, 12, 27), ...KALIBANTENG, 30]] },
  { id: "nl-dakota-kraai", nama: "Dakota ML-KNIL yang menerjunkan KST di Maguwo (Operatie Kraai)", satuan: "Dakota Kraai", pihak: "belanda", jenis: "pesawat-angkut", akhir: "keluar", titik: [
    [tgl(1948, 12, 18), ...ANDIR, 16], [tgl(1948, 12, 19), ...MAGUWO, 16], [tgl(1948, 12, 20), ...ANDIR, 16]] },

  // ——— PRRI dan Permesta 1958 ———
  { id: "auri-barat", nama: "AURI di Sumatra: Mustang dan B-25 Mitchell", satuan: "AURI Sumatra", pihak: "indonesia", jenis: "pesawat-pembom", akhir: "bergabung", titik: [
    [tgl(1958, 2, 20), ...HALIM, 20], [tgl(1958, 3, 11), ...HALIM, 20], [tgl(1958, 3, 12), ...PEKANBARU, 20], [tgl(1958, 4, 15), ...PEKANBARU, 20],
    [tgl(1958, 4, 16), -0.87, 100.35, 20], [tgl(1958, 4, 17), ...PEKANBARU, 20], [bln(1958, 6), ...PEKANBARU, 20]] },
  { id: "auri-tegas", nama: "Dakota AURI yang menerjunkan pasukan di Simpang Tiga (Operasi Tegas)", satuan: "Dakota AURI", pihak: "indonesia", jenis: "pesawat-angkut", akhir: "bergabung", titik: [
    [tgl(1958, 3, 11), ...HALIM], [tgl(1958, 3, 12), ...PEKANBARU], [tgl(1958, 3, 13), ...HALIM]] },
  { id: "auri-timur", nama: "AURI di Indonesia Timur: Mustang dan B-25 Mitchell", satuan: "AURI Indonesia Timur", pihak: "indonesia", jenis: "pesawat-pemburu", akhir: "bergabung", titik: [
    [tgl(1958, 2, 15), ...MANDAI, 8], [tgl(1958, 2, 21), ...MANDAI, 8], [tgl(1958, 2, 22), 1.49, 124.84, 8], [tgl(1958, 2, 23), ...MANDAI, 8],
    [tgl(1958, 5, 10), ...PATTIMURA, 6], [tgl(1958, 5, 17), ...PATTIMURA, 6], [tgl(1958, 5, 18), -3.65, 128.2, 1], [tgl(1958, 5, 19), ...PATTIMURA, 6],
    [tgl(1958, 6, 25), ...PATTIMURA, 8], [tgl(1958, 6, 26), 1.49, 124.84, 8], [tgl(1958, 6, 27), ...MAPANGET, 8], [bln(1958, 8), ...MAPANGET, 8]] },
  { id: "aurev", nama: "AUREV: Angkatan Udara Revolusioner Permesta (B-26 Invader dan P-51 Mustang)", satuan: "AUREV", pihak: "pemberontak", jenis: "pesawat-pembom", bendera: "tanpa", akhir: "hancur", titik: [
    [tgl(1958, 4, 10), ...MAPANGET, 8], [tgl(1958, 4, 26), ...MAPANGET, 8], [tgl(1958, 4, 27), -3.7, 128.18, 4], [tgl(1958, 4, 28), ...MAPANGET, 8],
    [tgl(1958, 5, 14), ...MAPANGET, 7], [tgl(1958, 5, 15), -1.27, 116.83, 2], [tgl(1958, 5, 16), ...MAPANGET, 6], [tgl(1958, 5, 20), ...MAPANGET, 0]] },
  { id: "pope-b26", nama: "B-26 Invader AUREV yang diterbangkan Allen Pope", satuan: "B-26 Allen Pope", pihak: "pemberontak", jenis: "pesawat-pembom", bendera: "tanpa", akhir: "hancur", titik: [
    [tgl(1958, 5, 17), ...MAPANGET, 1], [tgl(1958, 5, 18), -3.65, 128.2, 1]] },

  // ——— Trikora 1962 ———
  { id: "auri-naga", nama: "Tiga C-130 Hercules AURI dalam Operasi Naga", satuan: "Hercules AURI", pihak: "indonesia", jenis: "pesawat-angkut", akhir: "bergabung", titik: [
    [tgl(1962, 6, 23), ...PATTIMURA, 3], [tgl(1962, 6, 24), -8.2, 140.6, 3], [tgl(1962, 6, 25), ...PATTIMURA, 3]] },
  { id: "auri-tu16", nama: "Pembom Tu-16 AURI (Skuadron 41 dan 42)", satuan: "Tu-16 AURI", pihak: "indonesia", jenis: "pesawat-pembom", akhir: "bergabung", titik: [
    [bln(1962, 1), ...ISWAHJUDI, 20], [tgl(1962, 7, 31), ...ISWAHJUDI, 20], [tgl(1962, 8, 1), ...MOROTAI, 20], [tgl(1962, 8, 18), ...MOROTAI, 20], [bln(1962, 9), ...ISWAHJUDI, 20]] },
  { id: "nl-hunter", nama: "Hawker Hunter Skuadron 322 Angkatan Udara Belanda di Biak", satuan: "Hunter Biak", pihak: "belanda", jenis: "pesawat-pemburu", akhir: "keluar", titik: [
    [bln(1962, 1), ...MOKMER, 12], [tgl(1962, 11, 15), ...MOKMER, 12]] },
  { id: "nl-neptune", nama: "Pesawat patroli Neptune Dinas Penerbangan AL Belanda (MLD)", satuan: "Neptune MLD", pihak: "belanda", jenis: "pesawat-intai", akhir: "keluar", titik: [
    [bln(1962, 1), ...MOKMER, 3], [tgl(1962, 1, 14), ...MOKMER, 3], [tgl(1962, 1, 15), -4.6, 135.1, 1], [tgl(1962, 1, 16), ...MOKMER, 3], [tgl(1962, 11, 15), ...MOKMER, 3]] },

  // ——— Dwikora 1963–1966 ———
  { id: "auri-labis", nama: "C-130 Hercules AURI yang menerjunkan pasukan di Labis", satuan: "Hercules Labis", pihak: "indonesia", jenis: "pesawat-angkut", akhir: "bergabung", titik: [
    [tgl(1964, 9, 1), ...HALIM, 3], [tgl(1964, 9, 2), 2.38, 103.02, 2], [tgl(1964, 9, 3), ...HALIM, 2]] },
  { id: "raf-tengah", nama: "RAF di Tengah, Singapura: pemburu Javelin dan Hunter", satuan: "RAF Tengah", pihak: "inggris", jenis: "pesawat-pemburu", akhir: "keluar", titik: [
    [tgl(1963, 9, 20), ...TENGAH, 24], [tgl(1964, 9, 1), ...TENGAH, 24], [tgl(1964, 9, 2), 2.38, 103.02, 4], [tgl(1964, 9, 3), ...TENGAH, 24], [tgl(1966, 8, 15), ...TENGAH, 24]] },
  { id: "raf-vbomber", nama: "Pengebom V RAF (Victor dan Vulcan) di Butterworth dan Tengah", satuan: "Pengebom V", pihak: "inggris", jenis: "pesawat-pembom", akhir: "keluar", titik: [
    [bln(1964, 9), ...BUTTERWORTH, 8], [tgl(1966, 8, 15), ...BUTTERWORTH, 8]] },
];

export const BENTROK_UDARA: Bentrok[] = [
  { id: "b-hollandia-udara", waktu: tgl(1944, 4, 3), lat: -2.6, lng: 140.6, nama: "Pesawat AS menghancurkan ratusan pesawat Jepang di lapangan terbang Hollandia" },
  { id: "b-29juli47", waktu: tgl(1947, 7, 29), lat: -6.99, lng: 110.42, nama: "Serangan udara pertama AURI ke Semarang, Salatiga, dan Ambarawa" },
  { id: "b-vtcla", waktu: tgl(1947, 7, 29.4), lat: -7.87, lng: 110.38, nama: "Dakota VT-CLA ditembak jatuh; Adisutjipto dan Abdulrahman Saleh gugur" },
];
