/*
 * Pasukan bergerak di era "Jalan Menuju Kemerdekaan". Tiap titik: [waktu, lat, lng, jumlah?].
 * Serbuan Jepang 1941–1942 dan serangan balik Sekutu 1944–1945 dirinci per divisi/detasemen
 * dengan tanggal (kalender harian); di luar itu posisi diperhalus per bulan.
 * Rentang 1900–1966: sampai Trikora, penyerahan Irian Barat, dan akhir Konfrontasi.
 * Satuan tetap tampil sampai `akhir`: keluar dari peta, menyerah, hancur, atau bergabung.
 * Pertempuran Surabaya 1945 dirinci per batalion/badan perjuangan.
 * Rute adalah perkiraan arah gerak umum, bukan jalur pasti.
 * Jumlah dibulatkan dari angka yang lazim dipakai sejarawan dan berbeda antar-sumber;
 * satuan tanpa angka yang cukup pasti hanya ditandai benderanya.
 */
import type { Bentrok, Pasukan } from "../types";
import { bln, tgl } from "../lib/waktu";
import { BENTROK_UDARA, PASUKAN_UDARA } from "./udaraMerdeka";
import { BENTROK_PASIFIK, PASUKAN_PASIFIK } from "./pasukanPasifik";
import { BENTROK_TIMOR, PASUKAN_TIMOR } from "./pasukanTimor";
import { BENTROK_PAPUA42, PASUKAN_PAPUA42 } from "./pasukanPapua42";
import { AUSTEN, BENTROK_SOLOMON, BUKIT_EDSON, ESPERANCE, KOKUMBONA, KOLI, MATANIKAU, PASUKAN_SOLOMON, RABAUL, SHORTLAND, TAIVU, TASSAFARONGA, TRUK } from "./pasukanSolomon";

export const PASUKAN_MERDEKA: Pasukan[] = [
  // ——— Perang kolonial awal abad ke-20 ———
  { id: "nl-gayo", nama: "Kolone marsose Van Daalen", satuan: "Marsose Van Daalen", pihak: "belanda", jenis: "infanteri", eselon: "kompi", akhir: "bergabung", titik: [
    [bln(1904, 2), 5.55, 95.32, 220], [bln(1904, 4), 4.6, 96.8, 210], [bln(1904, 6), 3.6, 97.6, 200], [bln(1904, 7), 3.3, 97.7, 200],
    [bln(1904, 8), 4.6, 96.8, 190], [bln(1904, 9), 5.55, 95.32, 190]] },
  { id: "nl-bone", nama: "Ekspedisi Belanda ke Bone", satuan: "Ekspedisi Bone", pihak: "belanda", jenis: "infanteri", eselon: "batalion", akhir: "bergabung", titik: [
    [bln(1905, 7), -4.5, 120.6], [bln(1905, 8), -4.54, 120.33], [bln(1905, 11), -4.54, 120.33]] },
  { id: "nl-badung", nama: "Ekspedisi militer Belanda ke Badung", satuan: "Ekspedisi Badung", pihak: "belanda", jenis: "infanteri", eselon: "batalion", akhir: "bergabung", titik: [
    [bln(1906, 8), -8.95, 115.4], [bln(1906, 9), -8.68, 115.26], [bln(1906, 10), -8.65, 115.22]] },
  { id: "nl-klungkung", nama: "Pasukan Belanda ke Klungkung", satuan: "Ekspedisi Klungkung", pihak: "belanda", jenis: "infanteri", eselon: "batalion", akhir: "bergabung", titik: [
    [bln(1908, 4), -8.75, 115.5], [bln(1908, 5), -8.54, 115.4], [bln(1908, 6), -8.54, 115.4]] },

  // ——— Malaya dan Singapura, Desember 1941 – Februari 1942 ———
  { id: "jp-div5", nama: "Divisi 5 Jepang (Matsui), Tentara ke-25", satuan: "Divisi 5", pihak: "jepang", jenis: "infanteri", eselon: "divisi", akhir: "menyerah", titik: [
    [tgl(1941, 12, 6), 7.6, 100.9, 16000], [tgl(1941, 12, 8), 7.2, 100.6, 16000], [tgl(1941, 12, 12), 6.27, 100.42, 15800], [tgl(1941, 12, 19), 5.4, 100.45, 15600],
    [tgl(1941, 12, 30), 4.3, 101.15, 15200], [tgl(1942, 1, 7), 3.83, 101.4, 15000], [tgl(1942, 1, 11), 3.14, 101.69, 14900], [tgl(1942, 1, 22), 2.5, 102.85, 14700],
    [tgl(1942, 1, 31), 1.5, 103.72, 14500], [tgl(1942, 2, 8), 1.43, 103.7, 14200], [tgl(1942, 2, 15), 1.36, 103.8, 13800], [tgl(1942, 2, 18), 1.36, 103.8, 13800],
    [bln(1942, 6), 1.36, 103.8, 13800], [bln(1942, 12), 1.36, 103.8, 13500], [tgl(1943, 1, 15), -2.0, 112.0, 13500], [tgl(1943, 1, 28), -3.3, 128.9, 13500],
    [tgl(1945, 9, 22), -3.3, 128.9, 11000]] },
  { id: "jp-div18", nama: "Divisi 18 Jepang (Mutaguchi), termasuk Detasemen Takumi", satuan: "Divisi 18", pihak: "jepang", jenis: "infanteri", eselon: "divisi", akhir: "keluar", titik: [
    [tgl(1941, 12, 6), 6.6, 102.9, 5300], [tgl(1941, 12, 8), 6.13, 102.24, 5300], [tgl(1941, 12, 20), 5.4, 102.5, 5200], [tgl(1941, 12, 31), 3.8, 103.33, 5100],
    [tgl(1942, 1, 26), 2.45, 103.83, 13000], [tgl(1942, 2, 1), 1.55, 103.8, 12800], [tgl(1942, 2, 8), 1.42, 103.65, 12600], [tgl(1942, 2, 15), 1.33, 103.86, 12000],
    [tgl(1942, 2, 18), 1.33, 103.86, 12000], [tgl(1942, 3, 25), 1.33, 103.86, 12000], [tgl(1942, 4, 3), 4.5, 99.5, 12000], [tgl(1942, 4, 8), 8.5, 96.8, 12000]] },
  { id: "jp-konoe", nama: "Divisi Pengawal Kekaisaran (Konoe)", satuan: "Divisi Konoe", pihak: "jepang", jenis: "infanteri", eselon: "divisi", akhir: "menyerah", titik: [
    [tgl(1942, 1, 5), 4.0, 101.3, 12500], [tgl(1942, 1, 11), 3.14, 101.6, 12500], [tgl(1942, 1, 16), 2.05, 102.57, 12300], [tgl(1942, 1, 25), 1.85, 102.93, 12000],
    [tgl(1942, 2, 9), 1.44, 103.77, 11800], [tgl(1942, 2, 15), 1.38, 103.85, 11500], [tgl(1942, 3, 1), 1.4, 103.85, 11500], [tgl(1942, 3, 10), 3.3, 100.4, 11500],
    [tgl(1942, 3, 12), 3.22, 99.55, 11500], [tgl(1942, 3, 13), 3.59, 98.67, 11400], [tgl(1942, 3, 14), 2.96, 99.06, 11300], [tgl(1942, 3, 15), 2.02, 98.97, 11300],
    [tgl(1942, 3, 16), 1.38, 99.27, 11200], [tgl(1942, 3, 17), -0.3, 100.37, 11200], [tgl(1942, 3, 18), -0.95, 100.36, 11200], [tgl(1942, 3, 31), -0.95, 100.36, 11200],
    [tgl(1942, 4, 20), -0.3, 100.37, 11200], [bln(1942, 6), 3.59, 98.67, 11000], [tgl(1945, 10, 10), 3.59, 98.67, 10500]] },
  { id: "jp-konoe-aceh", nama: "Kolone Divisi Konoe ke Aceh", satuan: "Konoe (Aceh)", pihak: "jepang", jenis: "infanteri", eselon: "resimen", akhir: "bergabung", titik: [
    [tgl(1942, 3, 10), 6.2, 95.7], [tgl(1942, 3, 12), 5.55, 95.32], [tgl(1942, 3, 14), 5.2, 96.7], [tgl(1942, 3, 17), 4.63, 96.84],
    [tgl(1942, 3, 22), 3.99, 97.34], [tgl(1942, 3, 28), 3.49, 97.8], [tgl(1942, 4, 8), 3.59, 98.67]] },
  { id: "uk-div11", nama: "Divisi 11 India (Murray-Lyon), Inggris", satuan: "Divisi 11 India", pihak: "inggris", jenis: "infanteri", eselon: "divisi", akhir: "menyerah", bendera: "india", titik: [
    [tgl(1941, 12, 7), 6.3, 100.4, 15000], [tgl(1941, 12, 12), 6.2, 100.42, 13000], [tgl(1941, 12, 19), 5.3, 100.5, 11000], [tgl(1942, 1, 1), 4.3, 101.15, 9000],
    [tgl(1942, 1, 7), 3.8, 101.42, 6000], [tgl(1942, 1, 20), 2.3, 102.9, 5500], [tgl(1942, 1, 31), 1.4, 103.8, 5000], [tgl(1942, 2, 15), 1.33, 103.85, 5000]] },
  { id: "uk-div9", nama: "Divisi 9 India, Inggris", satuan: "Divisi 9 India", pihak: "inggris", jenis: "infanteri", eselon: "divisi", akhir: "menyerah", bendera: "india", titik: [
    [tgl(1941, 12, 7), 6.0, 102.2, 12000], [tgl(1941, 12, 20), 5.53, 102.2, 11000], [tgl(1942, 1, 3), 3.8, 103.2, 10000], [tgl(1942, 1, 20), 2.6, 102.65, 8000],
    [tgl(1942, 1, 31), 1.42, 103.85, 6000], [tgl(1942, 2, 15), 1.35, 103.87, 6000]] },
  { id: "au-div8", nama: "Divisi 8 Australia (Bennett)", satuan: "Divisi 8 Australia", pihak: "australia", jenis: "infanteri", eselon: "divisi", akhir: "menyerah", titik: [
    [tgl(1941, 12, 7), 2.4, 103.5, 15000], [tgl(1942, 1, 14), 2.58, 102.61, 15000], [tgl(1942, 1, 20), 2.05, 102.57, 13500], [tgl(1942, 1, 31), 1.42, 103.72, 12500],
    [tgl(1942, 2, 8), 1.42, 103.68, 12000], [tgl(1942, 2, 15), 1.33, 103.8, 12000]] },
  { id: "uk-div18", nama: "Divisi 18 Inggris (Beckwith-Smith)", satuan: "Divisi 18 Inggris", pihak: "inggris", jenis: "infanteri", eselon: "divisi", akhir: "menyerah", titik: [
    [tgl(1942, 1, 26), 0.8, 104.6, 17000], [tgl(1942, 1, 29), 1.27, 103.85, 17000], [tgl(1942, 2, 9), 1.4, 103.88, 16500], [tgl(1942, 2, 15), 1.31, 103.85, 16500]] },

  // ——— Kalimantan ———
  { id: "jp-kawaguchi", nama: "Detasemen Kawaguchi (Brigade 35)", satuan: "Det. Kawaguchi", pihak: "jepang", jenis: "infanteri", eselon: "brigade", akhir: "keluar", titik: [
    [tgl(1941, 12, 14), 6.6, 113.2, 4500], [tgl(1941, 12, 16), 4.4, 114.0, 4500], [tgl(1941, 12, 22), 2.6, 111.3, 4400], [tgl(1941, 12, 24), 1.55, 110.35, 4300],
    [tgl(1942, 1, 27), 0.91, 108.98, 4100], [tgl(1942, 1, 29), 0.03, 109.33, 4000], [tgl(1942, 2, 20), 0.03, 109.33, 4000], [tgl(1942, 3, 15), 1.55, 110.35, 4000],
    [tgl(1942, 3, 28), 4.4, 114.0, 4000], [tgl(1942, 4, 9), 9.8, 123.6, 4000], [tgl(1942, 4, 10), 10.3, 123.9, 4000],
    [tgl(1942, 4, 16), 10.7, 122.56, 3900], [tgl(1942, 4, 29), 7.36, 124.25, 3900], [tgl(1942, 5, 10), 8.0, 124.6, 3800], [tgl(1942, 6, 1), 7.2, 125.5, 3800],
    [tgl(1942, 6, 20), 7.3, 134.5, 3800],
    // ke Guadalkanal (diturunkan Ekspres Tokyo di Taivu dan Kamimbo)
    [tgl(1942, 8, 15), 7.3, 134.5, 3800], [tgl(1942, 8, 22), ...TRUK, 3800], [tgl(1942, 8, 28), ...SHORTLAND, 3800], [tgl(1942, 8, 31), ...TAIVU, 3800],
    [tgl(1942, 9, 12), ...BUKIT_EDSON, 3500], [tgl(1942, 9, 14), ...BUKIT_EDSON, 2800], [tgl(1942, 9, 25), ...KOKUMBONA, 2500], [tgl(1942, 10, 24), -9.49, 160.07, 2300],
    [tgl(1942, 10, 26), -9.47, 160.03, 1800], [tgl(1943, 1, 15), -9.36, 159.84, 1000], [tgl(1943, 2, 7), ...ESPERANCE, 800], [tgl(1943, 2, 9), -6.9, 155.75, 800]] },
  { id: "nl-kalbar", nama: "KNIL Kalimantan Barat", satuan: "KNIL Kalbar", pihak: "belanda", jenis: "infanteri", eselon: "batalion", akhir: "menyerah", titik: [
    [tgl(1941, 12, 20), 1.05, 109.6], [tgl(1941, 12, 31), 0.5, 110.5], [tgl(1942, 2, 15), -1.0, 111.5], [tgl(1942, 3, 8), -2.4, 111.6]] },
  { id: "jp-sakaguchi", nama: "Detasemen Sakaguchi (Kelompok Infanteri 56)", satuan: "Det. Sakaguchi", pihak: "jepang", jenis: "infanteri", eselon: "brigade", akhir: "keluar", titik: [
    [tgl(1941, 12, 18), 8.5, 127.0, 5500], [tgl(1941, 12, 20), 7.07, 125.61, 5500], [tgl(1941, 12, 25), 6.4, 124.0, 5500],
    [tgl(1942, 1, 7), 6.5, 125.0, 5500], [tgl(1942, 1, 10), 3.8, 118.6, 5500], [tgl(1942, 1, 11), 3.3, 117.6, 5500], [tgl(1942, 1, 18), 3.0, 118.9, 5400],
    [tgl(1942, 1, 21), 0.0, 118.6, 5400], [tgl(1942, 1, 23), -1.1, 117.2, 5300], [tgl(1942, 1, 24), -1.27, 116.83, 5300], [tgl(1942, 2, 18), -1.27, 116.83, 5000],
    [tgl(1942, 2, 24), -4.0, 115.0, 5000], [tgl(1942, 2, 28), -6.2, 111.7, 5000], [tgl(1942, 3, 1), -6.66, 111.45, 5000], [tgl(1942, 3, 2), -6.97, 111.42, 5000],
    [tgl(1942, 3, 5), -7.57, 110.82, 4900], [tgl(1942, 3, 6), -7.8, 110.37, 4900], [tgl(1942, 3, 7), -7.71, 110.01, 4850], [tgl(1942, 3, 7.5), -7.67, 109.65, 4850],
    [tgl(1942, 3, 8), -7.72, 109.0, 4800], [tgl(1942, 3, 14), -7.72, 109.0, 4800], [tgl(1942, 3, 25), -6.95, 110.42, 4800], [tgl(1942, 4, 1), -6.1, 106.88, 4800],
    [tgl(1942, 4, 6), -5.9, 105.8, 4800], [tgl(1942, 4, 14), 2.5, 95.5, 4800]] },
  { id: "jp-kanai", nama: "Batalion Kanai (Detasemen Sakaguchi)", satuan: "Btl. Kanai", pihak: "jepang", jenis: "infanteri", eselon: "batalion", akhir: "bergabung", titik: [
    [tgl(1942, 1, 27), -1.27, 116.83, 1000], [tgl(1942, 2, 4), -2.3, 115.9, 1000], [tgl(1942, 2, 10), -3.32, 114.59, 950], [tgl(1942, 2, 20), -3.32, 114.59, 950],
    [tgl(1942, 3, 15), -3.32, 114.59, 950], [tgl(1942, 3, 22), -6.95, 110.42, 950]] },
  { id: "nl-tarakan", nama: "Garnisun KNIL Tarakan", satuan: "KNIL Tarakan", pihak: "belanda", jenis: "infanteri", eselon: "batalion", akhir: "menyerah", titik: [
    [tgl(1942, 1, 8), 3.3, 117.6, 1300], [tgl(1942, 1, 11), 3.3, 117.6, 1300], [tgl(1942, 1, 12), 3.32, 117.58, 1300]] },
  { id: "nl-balikpapan", nama: "Garnisun KNIL Balikpapan", satuan: "KNIL Balikpapan", pihak: "belanda", jenis: "infanteri", eselon: "batalion", akhir: "menyerah", titik: [
    [tgl(1942, 1, 20), -1.25, 116.85, 1100], [tgl(1942, 1, 24), -1.25, 116.85, 1100], [tgl(1942, 1, 26), -1.0, 116.6, 400], [tgl(1942, 1, 30), -0.7, 116.4, 400],
    [tgl(1942, 3, 8), -0.6, 116.5, 250]] },

  // ——— Sulawesi, Maluku, Bali, Timor ———
  { id: "jp-sasebo", nama: "Pasukan Khusus Angkatan Laut Sasebo", satuan: "SNLF Sasebo", pihak: "jepang", jenis: "marinir", eselon: "resimen", akhir: "menyerah", bendera: "jepang-al", titik: [
    [tgl(1942, 1, 9), 3.5, 125.6, 2500], [tgl(1942, 1, 11), 1.36, 125.07, 2500], [tgl(1942, 1, 16), 1.49, 124.84, 2450], [tgl(1942, 1, 21), -1.0, 123.9, 2400],
    [tgl(1942, 1, 24), -3.97, 122.51, 2400], [tgl(1942, 2, 6), -5.8, 121.0, 2350], [tgl(1942, 2, 9), -5.14, 119.42, 2300], [tgl(1942, 2, 25), -5.14, 119.42, 2300],
    [tgl(1945, 9, 22), -5.14, 119.42, 1500]] },
  { id: "jp-yokosuka1", nama: "Pasukan payung AL Yokosuka 1 di Langoan", satuan: "Payung Yokosuka 1", pihak: "jepang", jenis: "lintas-udara", eselon: "batalion", akhir: "keluar", bendera: "jepang-al", titik: [
    [tgl(1942, 1, 10.5), 2.2, 125.6, 334], [tgl(1942, 1, 11), 1.18, 124.83, 334], [tgl(1942, 1, 13), 1.3, 124.9, 300], [tgl(1942, 1, 16), 1.3, 124.9, 300],
    [tgl(1942, 1, 25), 1.3, 124.9, 300], [tgl(1942, 2, 5), 1.49, 124.84, 300], [tgl(1942, 2, 12), 6.5, 127.5, 300]] },
  { id: "nl-manado", nama: "KNIL di Minahasa", satuan: "KNIL Minahasa", pihak: "belanda", jenis: "infanteri", eselon: "batalion", akhir: "menyerah", titik: [
    [tgl(1942, 1, 8), 1.3, 124.9, 1500], [tgl(1942, 1, 11), 1.3, 124.9, 1500], [tgl(1942, 1, 13), 1.2, 124.8, 300], [tgl(1942, 1, 16), 1.1, 124.7, 300]] },
  { id: "jp-ito", nama: "Detasemen Ito (Resimen 228, Divisi 38)", satuan: "Det. Ito", pihak: "jepang", jenis: "infanteri", eselon: "resimen", akhir: "keluar", titik: [
    [tgl(1942, 1, 27), -1.0, 127.9, 5300], [tgl(1942, 1, 30), -3.6, 128.1, 5300], [tgl(1942, 2, 3), -3.7, 128.17, 5100], [tgl(1942, 2, 17), -7.5, 126.0, 5000],
    [tgl(1942, 2, 20), -10.25, 123.72, 5000], [tgl(1942, 2, 23), -10.05, 123.85, 4900], [tgl(1942, 3, 1), -10.17, 123.6, 4900], [tgl(1942, 3, 15), -10.17, 123.6, 4900],
    [bln(1942, 9), -10.17, 123.6, 4800], [tgl(1942, 10, 3), -3.7, 128.17, 4800], [tgl(1942, 10, 18), ...RABAUL, 4800],
    // Resimen 228 di Guadalkanal: Matanikau dan Bukit Austen
    [tgl(1942, 11, 1), ...SHORTLAND, 4700], [tgl(1942, 11, 7), ...TASSAFARONGA, 4500], [tgl(1942, 11, 25), ...MATANIKAU, 3800], [tgl(1942, 12, 25), ...AUSTEN, 2500],
    [tgl(1943, 1, 20), -9.4, 159.88, 1500], [tgl(1943, 2, 7), ...ESPERANCE, 1100], [tgl(1943, 2, 9), -6.9, 155.75, 1100]] },
  { id: "jp-dili", nama: "Batalion Resimen 228 ke Dili", satuan: "Resimen 228 (Dili)", pihak: "jepang", jenis: "infanteri", eselon: "batalion", akhir: "bergabung", titik: [
    [tgl(1942, 2, 17), -7.6, 125.9], [tgl(1942, 2, 20), -8.55, 125.58], [tgl(1942, 3, 1), -8.6, 125.55], [tgl(1942, 3, 31), -8.6, 125.55],
    [bln(1942, 9), -8.55, 125.58], [tgl(1942, 9, 28), -10.17, 123.6]] },
  { id: "au-gull", nama: "Gull Force (Batalion 2/21 Australia) di Laha", satuan: "Gull Force", pihak: "australia", jenis: "infanteri", eselon: "batalion", akhir: "menyerah", titik: [
    [tgl(1942, 1, 25), -3.71, 128.09, 1100], [tgl(1942, 1, 30), -3.71, 128.09, 1100], [tgl(1942, 2, 3), -3.72, 128.1, 1100]] },
  { id: "nl-ambon", nama: "KNIL di Ambon", satuan: "KNIL Ambon", pihak: "belanda", jenis: "infanteri", eselon: "batalion", akhir: "menyerah", titik: [
    [tgl(1942, 1, 25), -3.69, 128.2, 2800], [tgl(1942, 1, 30), -3.69, 128.2, 2800], [tgl(1942, 2, 2), -3.69, 128.18, 2800]] },
  { id: "jp-kanemura", nama: "Detasemen Kanemura (Divisi 48) ke Bali", satuan: "Det. Kanemura", pihak: "jepang", jenis: "infanteri", eselon: "batalion", akhir: "bergabung", titik: [
    [tgl(1942, 2, 17), -7.6, 115.8], [tgl(1942, 2, 19), -8.68, 115.26], [tgl(1942, 2, 20), -8.65, 115.22], [tgl(1942, 3, 1), -8.65, 115.22],
    [tgl(1942, 3, 10), -8.65, 115.22], [tgl(1942, 3, 16), -7.25, 112.75]] },
  { id: "jp-yokosuka3", nama: "Pasukan payung AL Yokosuka 3 di Usapa Besar", satuan: "Payung Yokosuka 3", pihak: "jepang", jenis: "lintas-udara", eselon: "batalion", akhir: "keluar", bendera: "jepang-al", titik: [
    [tgl(1942, 2, 19.5), -9.0, 124.3, 630], [tgl(1942, 2, 20), -10.05, 123.85, 630], [tgl(1942, 2, 23), -10.08, 123.8, 300], [tgl(1942, 2, 28), -10.08, 123.8, 300],
    [tgl(1942, 3, 10), -10.17, 123.6, 300], [tgl(1942, 3, 20), -5.0, 128.0, 300], [tgl(1942, 3, 28), 3.0, 131.0, 300]] },
  { id: "au-sparrow", nama: "Batalion 2/40 Australia (Sparrow Force)", satuan: "Btl. 2/40 (Sparrow)", pihak: "australia", jenis: "infanteri", eselon: "batalion", akhir: "menyerah", titik: [
    [tgl(1942, 2, 15), -10.17, 123.6, 1400], [tgl(1942, 2, 20), -10.17, 123.62, 1400], [tgl(1942, 2, 21), -10.08, 123.78, 1300], [tgl(1942, 2, 23), -10.06, 123.84, 1300]] },
  { id: "au-kompi22", nama: "Kompi Independen 2/2 Australia, gerilya di Timor", satuan: "Kompi 2/2", pihak: "australia", jenis: "komando", eselon: "kompi", akhir: "keluar", titik: [
    [tgl(1942, 2, 15), -8.56, 125.57, 270], [tgl(1942, 2, 25), -8.8, 125.6, 270], [bln(1942, 6), -8.9, 125.95, 270], [bln(1942, 10), -8.85, 126.2, 300],
    [tgl(1942, 12, 15), -8.95, 126.5, 250], [tgl(1942, 12, 18), -10.5, 127.5, 250], [tgl(1942, 12, 22), -13.0, 130.3, 250]] },

  // ——— Sumatra Selatan ———
  { id: "jp-payung", nama: "Kelompok Serbu Payung 1 di Palembang", satuan: "Payung Palembang", pihak: "jepang", jenis: "lintas-udara", eselon: "batalion", akhir: "keluar", titik: [
    [tgl(1942, 2, 13), 0.8, 104.2, 360], [tgl(1942, 2, 14), -2.9, 104.7, 360], [tgl(1942, 2, 15), -3.0, 104.82, 320], [tgl(1942, 2, 17), -2.99, 104.76, 300],
    [tgl(1942, 2, 28), -2.99, 104.76, 300], [tgl(1942, 3, 10), -2.99, 104.76, 300], [tgl(1942, 3, 20), 1.3, 103.85, 300], [tgl(1942, 3, 30), 8.0, 106.0, 300]] },
  { id: "jp-div38", nama: "Divisi 38 Jepang (Sano) ke Bangka dan Palembang", satuan: "Divisi 38", pihak: "jepang", jenis: "infanteri", eselon: "divisi", akhir: "keluar", titik: [
    [tgl(1942, 2, 12), -0.8, 105.6], [tgl(1942, 2, 15), -2.3, 104.95], [tgl(1942, 2, 16), -2.99, 104.76], [tgl(1942, 3, 4), -1.6, 103.6],
    [tgl(1942, 3, 15), -1.6, 103.6], [tgl(1942, 4, 10), -2.99, 104.76], [tgl(1942, 10, 1), -2.99, 104.76], [tgl(1942, 10, 8), -5.5, 112.0],
    [tgl(1942, 10, 20), ...RABAUL], [tgl(1942, 11, 8), ...SHORTLAND],
    // sisa konvoi Tanaka yang sampai di Tassafaronga, 15 November 1942
    [tgl(1942, 11, 15), ...TASSAFARONGA, 2000], [tgl(1943, 1, 20), ...KOKUMBONA, 1500], [tgl(1943, 2, 7), ...ESPERANCE, 1200], [tgl(1943, 2, 9), -6.9, 155.75, 1200]] },
  { id: "jp-div38-lampung", nama: "Kolone Divisi 38 ke Lampung", satuan: "Divisi 38 (Lampung)", pihak: "jepang", jenis: "infanteri", eselon: "resimen", akhir: "bergabung", titik: [
    [tgl(1942, 2, 20), -2.99, 104.76], [tgl(1942, 2, 26), -4.13, 104.17], [tgl(1942, 3, 3), -4.83, 104.9], [tgl(1942, 3, 10), -5.43, 105.26],
    [tgl(1942, 3, 20), -5.43, 105.26], [tgl(1942, 4, 5), -2.99, 104.76]] },
  { id: "jp-div38-bengkulu", nama: "Kolone Divisi 38 ke Bengkulu", satuan: "Divisi 38 (Bengkulu)", pihak: "jepang", jenis: "infanteri", eselon: "batalion", akhir: "bergabung", titik: [
    [tgl(1942, 3, 1), -2.99, 104.76], [tgl(1942, 3, 6), -3.8, 103.53], [tgl(1942, 3, 12), -3.47, 102.52], [tgl(1942, 3, 16), -3.8, 102.27],
    [tgl(1942, 3, 25), -3.8, 102.27], [tgl(1942, 4, 9), -2.99, 104.76]] },
  { id: "nl-palembang", nama: "KNIL dan RAF di Palembang", satuan: "KNIL Palembang", pihak: "belanda", jenis: "infanteri", eselon: "batalion", akhir: "bergabung", titik: [
    [tgl(1942, 2, 10), -2.95, 104.7], [tgl(1942, 2, 14), -2.95, 104.7], [tgl(1942, 2, 16), -3.5, 104.4], [tgl(1942, 2, 18), -5.45, 105.27],
    [tgl(1942, 2, 20), -5.95, 106.0], [tgl(1942, 2, 25), -6.6, 106.8]] },
  { id: "nl-sumut", nama: "KNIL Sumatra Utara (Overakker)", satuan: "KNIL Sumatra", pihak: "belanda", jenis: "infanteri", eselon: "resimen", akhir: "menyerah", titik: [
    [tgl(1942, 3, 8), 3.59, 98.67], [tgl(1942, 3, 13), 3.4, 98.5], [tgl(1942, 3, 20), 3.8, 97.9], [tgl(1942, 3, 28), 3.5, 97.8]] },

  // ——— Jawa, 28 Februari – 9 Maret 1942 ———
  { id: "jp-div2", nama: "Divisi 2 Jepang (Maruyama), Tentara ke-16", satuan: "Divisi 2", pihak: "jepang", jenis: "infanteri", eselon: "divisi", akhir: "keluar", titik: [
    [tgl(1942, 2, 26), -4.6, 105.9, 25000], [tgl(1942, 2, 28), -5.8, 106.05, 25000], [tgl(1942, 3, 1), -6.0, 106.12, 25000], [tgl(1942, 3, 2), -6.12, 106.15, 25000],
    [tgl(1942, 3, 3), -6.36, 106.25, 24900], [tgl(1942, 3, 4), -6.48, 106.45, 24700], [tgl(1942, 3, 5), -6.6, 106.63, 24500], [tgl(1942, 3, 6), -6.6, 106.8, 24400],
    [tgl(1942, 3, 7), -6.82, 107.14, 24300], [tgl(1942, 3, 8), -6.84, 107.45, 24300], [tgl(1942, 3, 10), -6.91, 107.55, 24300], [tgl(1942, 3, 16), -6.91, 107.55, 24300],
    [tgl(1942, 4, 15), -6.2, 106.85, 24000], [tgl(1942, 9, 1), -6.1, 106.88, 24000], [tgl(1942, 9, 10), -5.0, 118.0, 24000], [tgl(1942, 9, 22), ...RABAUL, 24000],
    // ke Guadalkanal: serangan ke Lapangan Henderson 24–26 Oktober 1942, lalu diungsikan Februari 1943
    [tgl(1942, 10, 1), ...SHORTLAND, 12000], [tgl(1942, 10, 10), ...KOKUMBONA, 10000], [tgl(1942, 10, 20), -9.5, 160.0, 9500], [tgl(1942, 10, 25), -9.48, 160.04, 9000],
    [tgl(1942, 10, 27), ...AUSTEN, 7000], [tgl(1942, 11, 10), ...KOKUMBONA, 6000], [tgl(1943, 1, 20), -9.35, 159.82, 3500], [tgl(1943, 2, 7), ...ESPERANCE, 2500],
    [tgl(1943, 2, 9), -6.9, 155.75, 2500]] },
  { id: "jp-div2-batavia", nama: "Kolone Divisi 2 ke Batavia", satuan: "Divisi 2 (Batavia)", pihak: "jepang", jenis: "infanteri", eselon: "resimen", akhir: "bergabung", titik: [
    [tgl(1942, 3, 1), -6.02, 106.18], [tgl(1942, 3, 2), -6.12, 106.17], [tgl(1942, 3, 3), -6.2, 106.45], [tgl(1942, 3, 4), -6.18, 106.63],
    [tgl(1942, 3, 5), -6.17, 106.83], [tgl(1942, 3, 12), -6.17, 106.83], [tgl(1942, 4, 15), -6.2, 106.85]] },
  { id: "jp-shoji", nama: "Detasemen Shoji (Resimen 230, Divisi 38)", satuan: "Det. Shoji", pihak: "jepang", jenis: "infanteri", eselon: "resimen", akhir: "keluar", titik: [
    [tgl(1942, 2, 27), -5.3, 108.0, 3000], [tgl(1942, 3, 1), -6.31, 108.04, 3000], [tgl(1942, 3, 1.5), -6.57, 107.76, 3000], [tgl(1942, 3, 2), -6.53, 107.66, 3000],
    [tgl(1942, 3, 3), -6.56, 107.72, 2950], [tgl(1942, 3, 5), -6.65, 107.68, 2900], [tgl(1942, 3, 7), -6.81, 107.62, 2850], [tgl(1942, 3, 9), -6.9, 107.61, 2850],
    [tgl(1942, 3, 16), -6.9, 107.61, 2850], [tgl(1942, 9, 25), -6.9, 107.61, 2800], [tgl(1942, 10, 1), -6.1, 106.88, 2800], [tgl(1942, 10, 6), -5.0, 120.0, 2800],
    // ke Guadalkanal: sayap kanan serangan Oktober, Tanjung Koli, dikejar Raider 2, lalu Bukit Austen
    [tgl(1942, 10, 12), ...SHORTLAND, 2800], [tgl(1942, 10, 15), ...TASSAFARONGA, 2700], [tgl(1942, 10, 25), -9.48, 160.08, 2500], [tgl(1942, 11, 3), ...KOLI, 2000],
    [tgl(1942, 11, 20), -9.5, 160.15, 1300], [tgl(1942, 12, 10), ...AUSTEN, 700], [tgl(1943, 1, 25), ...KOKUMBONA, 500], [tgl(1943, 2, 7), ...ESPERANCE, 400],
    [tgl(1943, 2, 9), -6.9, 155.75, 400]] },
  { id: "jp-div48", nama: "Divisi 48 Jepang (Tsuchihashi)", satuan: "Divisi 48", pihak: "jepang", jenis: "infanteri", eselon: "divisi", akhir: "menyerah", titik: [
    [tgl(1941, 12, 21), 16.6, 120.1, 20000], [tgl(1941, 12, 22), 16.1, 120.33, 20000], [tgl(1941, 12, 28), 15.5, 120.6, 19800],
    [tgl(1942, 1, 2), 14.65, 121.0, 19500], [tgl(1942, 1, 25), 14.6, 120.98, 19500], [tgl(1942, 2, 1), 12.0, 121.5, 19500], [tgl(1942, 2, 8), 6.05, 121.0, 19500],
    [tgl(1942, 2, 18), -1.0, 117.5, 20000], [tgl(1942, 2, 26), -5.4, 112.0, 20000], [tgl(1942, 2, 28), -6.3, 111.6, 20000], [tgl(1942, 3, 1), -6.66, 111.5, 20000], [tgl(1942, 3, 2), -7.15, 111.59, 20000],
    [tgl(1942, 3, 3), -7.15, 111.88, 19900], [tgl(1942, 3, 5), -7.11, 112.17, 19800], [tgl(1942, 3, 6), -7.12, 112.42, 19700], [tgl(1942, 3, 7), -7.16, 112.65, 19600],
    [tgl(1942, 3, 8), -7.25, 112.75, 19600], [tgl(1942, 3, 16), -7.25, 112.75, 19600], [tgl(1942, 11, 20), -7.25, 112.75, 19000], [tgl(1942, 11, 28), -8.6, 118.5, 19000],
    [tgl(1942, 12, 5), -10.17, 123.6, 19000], [tgl(1945, 9, 11), -10.17, 123.6, 15000]] },
  { id: "jp-div48-malang", nama: "Kolone Divisi 48 ke Malang", satuan: "Divisi 48 (Malang)", pihak: "jepang", jenis: "infanteri", eselon: "resimen", akhir: "bergabung", titik: [
    [tgl(1942, 3, 3), -7.15, 111.88], [tgl(1942, 3, 5), -7.55, 112.23], [tgl(1942, 3, 7), -7.87, 112.52], [tgl(1942, 3, 9), -7.98, 112.63],
    [tgl(1942, 3, 16), -7.98, 112.63], [tgl(1942, 4, 1), -7.25, 112.75]] },
  { id: "nl-div1", nama: "Divisi 1 KNIL (Schilling), Jawa Barat", satuan: "Divisi 1 KNIL", pihak: "belanda", jenis: "infanteri", eselon: "divisi", akhir: "menyerah", titik: [
    [tgl(1942, 2, 20), -6.25, 106.8, 12000], [tgl(1942, 3, 1), -6.3, 106.6, 12000], [tgl(1942, 3, 4), -6.5, 106.75, 11000], [tgl(1942, 3, 5), -6.6, 106.8, 10000],
    [tgl(1942, 3, 7), -6.82, 107.13, 9000], [tgl(1942, 3, 8), -6.9, 107.45, 8500], [tgl(1942, 3, 9), -6.9, 107.5, 8500]] },
  { id: "nl-bandung", nama: "Kelompok Bandung KNIL", satuan: "KNIL Bandung", pihak: "belanda", jenis: "infanteri", eselon: "brigade", akhir: "menyerah", titik: [
    [tgl(1942, 2, 20), -6.91, 107.61, 5000], [tgl(1942, 3, 2), -6.62, 107.66, 5000], [tgl(1942, 3, 3), -6.7, 107.65, 4300], [tgl(1942, 3, 5), -6.73, 107.65, 4000],
    [tgl(1942, 3, 7), -6.82, 107.62, 3500], [tgl(1942, 3, 8), -6.91, 107.61, 3000], [tgl(1942, 3, 9), -6.91, 107.61, 3000]] },
  { id: "nl-div2", nama: "Divisi 2 KNIL, Jawa Tengah", satuan: "Divisi 2 KNIL", pihak: "belanda", jenis: "infanteri", eselon: "divisi", akhir: "menyerah", titik: [
    [tgl(1942, 2, 20), -7.0, 110.4, 8000], [tgl(1942, 3, 1), -7.0, 110.4, 8000], [tgl(1942, 3, 3), -7.2, 110.4, 7500], [tgl(1942, 3, 6), -7.3, 109.3, 6000],
    [tgl(1942, 3, 8), -7.4, 108.6, 5000], [tgl(1942, 3, 9), -7.4, 108.6, 5000]] },
  { id: "nl-div3", nama: "Divisi 3 KNIL (Ilgen), Jawa Timur", satuan: "Divisi 3 KNIL", pihak: "belanda", jenis: "infanteri", eselon: "divisi", akhir: "menyerah", titik: [
    [tgl(1942, 2, 20), -7.3, 112.7, 10000], [tgl(1942, 3, 1), -7.3, 112.7, 10000], [tgl(1942, 3, 4), -7.45, 112.55, 9500], [tgl(1942, 3, 6), -7.65, 112.6, 8500],
    [tgl(1942, 3, 8), -7.95, 112.63, 7000], [tgl(1942, 3, 9), -7.98, 112.63, 7000]] },
  { id: "au-blackforce", nama: "Blackforce (Brigadir Blackburn), Australia", satuan: "Blackforce", pihak: "australia", jenis: "infanteri", eselon: "brigade", akhir: "menyerah", titik: [
    [tgl(1942, 2, 24), -6.6, 106.8, 3000], [tgl(1942, 3, 2), -6.58, 106.68, 3000], [tgl(1942, 3, 4), -6.57, 106.63, 2900], [tgl(1942, 3, 6), -6.75, 107.05, 2850],
    [tgl(1942, 3, 9), -7.2, 107.9, 2700], [tgl(1942, 3, 12), -7.22, 107.9, 2700]] },
  { id: "us-131", nama: "Batalion 2, Resimen Artileri Medan 131 AS", satuan: "Btl. 2/131 AS", pihak: "amerika", jenis: "artileri", eselon: "batalion", akhir: "menyerah", titik: [
    [tgl(1942, 2, 24), -6.62, 106.85, 534], [tgl(1942, 3, 3), -6.6, 106.7, 534], [tgl(1942, 3, 6), -6.78, 107.1, 530], [tgl(1942, 3, 9), -7.18, 107.88, 530],
    [tgl(1942, 3, 12), -7.2, 107.88, 530]] },

  // ——— Papua dan Morotai, April – September 1944 ———
  { id: "us-div24", nama: "Divisi 24 AS: Hollandia, Leyte, dan Mindanao", satuan: "Divisi 24 AS", pihak: "amerika", jenis: "infanteri", eselon: "divisi", akhir: "bergabung", titik: [
    [tgl(1944, 4, 19), -1.6, 141.4, 15000], [tgl(1944, 4, 22), -2.47, 140.3, 15000], [tgl(1944, 4, 26), -2.57, 140.45, 14800], [tgl(1944, 5, 31), -2.57, 140.48, 14800],
    [bln(1944, 9), -2.57, 140.48, 14500], [tgl(1944, 10, 14), 2.0, 130.5, 14500], [tgl(1944, 10, 20), 11.18, 125.0, 14500],
    [tgl(1944, 11, 5), 11.2, 124.65, 13500], [tgl(1944, 12, 15), 11.25, 124.6, 13000], [tgl(1945, 3, 1), 11.2, 125.0, 13000], [tgl(1945, 4, 22), 7.36, 124.25, 13000],
    [tgl(1945, 5, 3), 7.07, 125.61, 12500], [tgl(1945, 6, 10), 7.15, 125.45, 12000], [tgl(1945, 8, 15), 7.15, 125.45, 12000]] },
  { id: "us-div41", nama: "Divisi 41 AS (Fuller); di Biak dipecah per resimen", satuan: "Divisi 41 AS", pihak: "amerika", jenis: "infanteri", eselon: "divisi", akhir: "bergabung", titik: [
    [tgl(1944, 4, 19), -2.0, 141.6, 15000], [tgl(1944, 4, 22), -2.6, 140.75, 15000], [tgl(1944, 4, 26), -2.57, 140.56, 14900], [tgl(1944, 5, 22), -1.6, 138.0, 12500],
    [tgl(1944, 5, 26), -1.3, 136.42, 12000]] },
  { id: "jp-hollandia", nama: "Garnisun Jepang Hollandia (kebanyakan pasukan pendukung)", satuan: "Garnisun Hollandia", pihak: "jepang", jenis: "infanteri", eselon: "resimen", akhir: "hancur", titik: [
    [tgl(1944, 4, 1), -2.57, 140.55, 11000], [tgl(1944, 4, 22), -2.57, 140.55, 11000], [tgl(1944, 4, 26), -2.45, 140.1, 9000], [tgl(1944, 5, 20), -2.05, 139.2, 5000],
    [tgl(1944, 6, 15), -1.95, 138.7, 1000], [tgl(1944, 6, 20), -1.95, 138.7, 1000]] },
  { id: "us-163", nama: "Tim Tempur Resimen 163 AS: Sanananda, Aitape, Wakde, Biak, dan Jolo", satuan: "RCT 163 AS", pihak: "amerika", jenis: "infanteri", eselon: "resimen", akhir: "bergabung", titik: [
    [tgl(1942, 12, 30), -8.75, 148.3], [tgl(1943, 1, 22), -8.7, 148.32], [tgl(1943, 2, 15), -8.7, 148.32], [tgl(1943, 3, 1), -17.9, 146.0],
    [tgl(1944, 4, 10), -17.9, 146.0], [tgl(1944, 4, 22), -3.15, 142.35], [tgl(1944, 5, 10), -3.15, 142.35],
    [tgl(1944, 5, 14), -1.5, 140.0], [tgl(1944, 5, 17), -1.95, 139.0], [tgl(1944, 5, 18), -1.93, 139.02], [tgl(1944, 6, 15), -1.93, 139.0],
    [tgl(1944, 6, 18), -1.15, 136.2], [tgl(1944, 7, 22), -1.13, 136.03], [tgl(1944, 12, 20), -1.17, 136.05], [tgl(1945, 3, 8), 6.0, 122.5], [tgl(1945, 3, 10), 6.9, 122.08],
    [tgl(1945, 4, 9), 6.05, 121.0], [tgl(1945, 6, 15), 6.05, 121.0]] },
  { id: "us-div6", nama: "Divisi 6 AS: Lone Tree Hill, Sansapor, lalu Luzon", satuan: "Divisi 6 AS", pihak: "amerika", jenis: "infanteri", eselon: "divisi", akhir: "bergabung", titik: [
    [tgl(1944, 6, 14), -1.93, 139.05], [tgl(1944, 6, 20), -1.92, 138.85], [tgl(1944, 7, 20), -1.92, 138.85], [tgl(1944, 7, 27), -0.8, 134.0],
    [tgl(1944, 7, 30), -0.5, 132.05], [tgl(1944, 8, 31), -0.5, 132.05], [tgl(1944, 12, 20), -0.5, 132.05], [tgl(1944, 12, 27), 3.0, 131.0],
    [tgl(1945, 1, 9), 16.05, 120.38], [tgl(1945, 2, 1), 15.71, 120.9], [tgl(1945, 2, 20), 15.5, 121.0], [tgl(1945, 3, 15), 14.72, 121.2],
    [tgl(1945, 6, 1), 14.8, 121.3], [tgl(1945, 7, 15), 16.5, 121.1]] },
  { id: "jp-div36", nama: "Divisi 36 Jepang (Tagami) di Sarmi", satuan: "Divisi 36", pihak: "jepang", jenis: "infanteri", eselon: "divisi", akhir: "menyerah", titik: [
    [tgl(1944, 4, 1), -1.9, 138.75], [tgl(1944, 5, 17), -1.92, 138.85], [tgl(1944, 7, 1), -2.0, 138.6], [tgl(1944, 9, 30), -2.0, 138.6],
    [tgl(1945, 9, 15), -2.0, 138.6]] },
  { id: "jp-biak", nama: "Resimen 222 Jepang (Kuzume) di Biak", satuan: "Resimen 222", pihak: "jepang", jenis: "infanteri", eselon: "resimen", akhir: "hancur", titik: [
    [tgl(1944, 4, 1), -1.17, 136.1, 11000], [tgl(1944, 5, 27), -1.17, 136.1, 11000], [tgl(1944, 6, 7), -1.16, 136.08, 8000], [tgl(1944, 7, 22), -1.13, 136.03, 2000],
    [tgl(1944, 8, 20), -1.12, 136.0, 400]] },
  { id: "us-158", nama: "Tim Tempur Resimen 158 AS: Noemfoor, Luzon, dan Bicol", satuan: "RCT 158 AS", pihak: "amerika", jenis: "infanteri", eselon: "resimen", akhir: "bergabung", titik: [
    [tgl(1944, 6, 29), -1.3, 135.6], [tgl(1944, 7, 2), -1.0, 134.85], [tgl(1944, 7, 31), -1.05, 134.9], [tgl(1944, 8, 31), -1.05, 134.9],
    [tgl(1944, 12, 20), -1.05, 134.9], [tgl(1945, 1, 11), 16.0, 120.25], [tgl(1945, 1, 30), 15.9, 120.3],
    [tgl(1945, 3, 10), 13.5, 121.0], [tgl(1945, 4, 1), 13.14, 123.75], [tgl(1945, 6, 15), 12.9, 123.9]] },
  { id: "us-503", nama: "Resimen Infanteri Payung 503 AS", satuan: "Payung 503 AS", pihak: "amerika", jenis: "lintas-udara", eselon: "resimen", akhir: "bergabung", titik: [
    [tgl(1943, 9, 4), -9.44, 147.18, 1700], [tgl(1943, 9, 5), -6.57, 146.73, 1700], [tgl(1943, 9, 20), -6.57, 146.73, 1700],
    [tgl(1943, 10, 5), -17.1, 145.8, 1700], [tgl(1944, 6, 20), -17.1, 145.8, 1500], [tgl(1944, 6, 28), -2.57, 140.5, 1450],
    [tgl(1944, 7, 3), -1.0, 134.86, 1400], [tgl(1944, 7, 31), -1.02, 134.88, 1300], [tgl(1944, 8, 15), -1.02, 134.88, 1300], [tgl(1944, 11, 10), -1.02, 134.88, 1300],
    [tgl(1944, 12, 15), 12.35, 121.07, 2000], [tgl(1945, 2, 10), 12.35, 121.07, 2000],
    [tgl(1945, 2, 16), 14.385, 120.575, 2000], [tgl(1945, 3, 2), 14.385, 120.575, 1800], [tgl(1945, 4, 7), 10.4, 123.0, 1800], [tgl(1945, 7, 15), 10.4, 123.0, 1700]] },
  { id: "us-morotai", nama: "Satuan Tugas Tradewind (Divisi 31 AS): Morotai, lalu Mindanao", satuan: "Divisi 31 AS", pihak: "amerika", jenis: "infanteri", eselon: "divisi", akhir: "bergabung", titik: [
    [tgl(1944, 9, 12), -0.5, 130.5, 40000], [tgl(1944, 9, 15), 2.0, 128.3, 40000], [tgl(1944, 9, 30), 2.05, 128.3, 40000], [bln(1944, 12), 2.05, 128.3, 40000],
    [tgl(1945, 4, 12), 2.05, 128.3, 40000], [tgl(1945, 4, 15), 2.05, 128.3, 15000],
    [tgl(1945, 4, 22), 7.36, 124.25, 15000], [tgl(1945, 5, 10), 7.6, 124.95, 14500], [tgl(1945, 6, 15), 8.0, 125.1, 14000]] },
  { id: "jp-div32", nama: "Divisi 32 Jepang di Halmahera", satuan: "Divisi 32", pihak: "jepang", jenis: "infanteri", eselon: "divisi", akhir: "menyerah", titik: [
    [tgl(1944, 9, 1), 1.2, 127.9, 37000], [tgl(1944, 9, 30), 1.2, 127.9, 37000], [bln(1944, 12), 1.2, 127.9, 36000], [tgl(1945, 9, 9), 1.2, 127.9, 33000]] },

  // ——— Kalimantan, Mei – Juli 1945 ———
  { id: "au-tarakan", nama: "Brigade 26 Australia (Divisi 9): Lae, Sattelberg, lalu Tarakan (Oboe 1)", satuan: "Brigade 26 Australia", pihak: "australia", jenis: "infanteri", eselon: "brigade", akhir: "keluar", titik: [
    [tgl(1943, 9, 4), -6.7, 147.18, 3000], [tgl(1943, 9, 16), -6.73, 147.0, 3000], [tgl(1943, 11, 17), -6.5, 147.75, 2900],
    [tgl(1943, 11, 25), -6.48, 147.72, 2800], [tgl(1944, 1, 15), -6.2, 147.5, 2800], [tgl(1944, 2, 20), -17.3, 145.5, 2800], [tgl(1945, 4, 10), -17.3, 145.5, 12000],
    [tgl(1945, 4, 26), 2.35, 128.45, 12000], [tgl(1945, 4, 30), 3.0, 118.2, 12000], [tgl(1945, 5, 1), 3.29, 117.59, 12000], [tgl(1945, 5, 6), 3.33, 117.57, 11950],
    [tgl(1945, 6, 24), 3.4, 117.55, 11800], [tgl(1945, 7, 15), 3.4, 117.55, 11800], [tgl(1945, 12, 1), 3.4, 117.55, 11500], [tgl(1945, 12, 10), 0.0, 122.0, 11500],
    [tgl(1945, 12, 20), -12.5, 130.0, 11500]] },
  { id: "jp-tarakan", nama: "Batalion Infanteri Mandiri 455 dan AL Jepang di Tarakan", satuan: "Btl. 455 Tarakan", pihak: "jepang", jenis: "infanteri", eselon: "batalion", akhir: "hancur", titik: [
    [tgl(1945, 4, 25), 3.35, 117.55, 2200], [tgl(1945, 5, 1), 3.35, 117.55, 2200], [tgl(1945, 5, 20), 3.38, 117.52, 1200], [tgl(1945, 6, 24), 3.42, 117.5, 250],
    [tgl(1945, 7, 1), 3.42, 117.5, 250]] },
  { id: "au-b18", nama: "Brigade 18 Australia (Divisi 7): Teluk Milne, Buna, Shaggy Ridge, Balikpapan", satuan: "Brigade 18 Australia", pihak: "australia", jenis: "infanteri", eselon: "brigade", akhir: "keluar", titik: [
    [tgl(1942, 12, 15), -8.65, 148.45, 2000], [tgl(1943, 1, 2), -8.66, 148.4, 1600], [tgl(1943, 1, 22), -8.7, 148.32, 1000],
    [tgl(1943, 2, 10), -17.3, 145.5, 1000], [tgl(1943, 12, 30), -17.3, 145.5, 2800], [tgl(1944, 1, 8), -5.9, 145.85, 2800], [tgl(1944, 1, 22), -5.95, 145.75, 2700],
    [tgl(1944, 2, 10), -5.9, 145.85, 2700], [tgl(1944, 3, 15), -17.3, 145.5, 2700], [tgl(1945, 5, 20), -17.3, 145.5, 3500], [tgl(1945, 6, 27), -1.8, 117.4, 3500], [tgl(1945, 7, 1), -1.27, 116.83, 3500], [tgl(1945, 7, 3), -1.24, 116.86, 3450], [tgl(1945, 7, 10), -1.22, 116.82, 3400],
    [tgl(1945, 7, 31), -1.22, 116.82, 3400], [tgl(1945, 12, 15), -1.22, 116.82, 3300], [tgl(1946, 1, 5), -12.0, 125.0, 3300]] },
  { id: "au-b21", nama: "Brigade 21 Australia (Divisi 7): Kokoda, Gona, Lae, Balikpapan", satuan: "Brigade 21 Australia", pihak: "australia", jenis: "infanteri", eselon: "brigade", akhir: "keluar", titik: [
    [tgl(1942, 8, 16), -9.44, 147.18, 1500], [tgl(1942, 8, 26), -8.98, 147.72, 1500], [tgl(1942, 9, 8), -9.12, 147.65, 1000],
    [tgl(1942, 9, 16), -9.3, 147.43, 700], [tgl(1942, 9, 25), -9.44, 147.18, 700], [tgl(1942, 11, 28), -8.62, 148.25, 1000], [tgl(1942, 12, 9), -8.62, 148.25, 700],
    [tgl(1943, 1, 15), -9.44, 147.18, 700], [tgl(1943, 9, 5), -6.57, 146.73, 2500], [tgl(1943, 10, 10), -5.95, 145.95, 2500], [tgl(1943, 12, 27), -5.95, 145.75, 2400],
    [tgl(1944, 1, 20), -17.3, 145.5, 2400], [tgl(1945, 5, 20), -17.3, 145.5, 3500], [tgl(1945, 6, 27), -1.8, 117.5, 3500], [tgl(1945, 7, 1), -1.27, 116.9, 3500], [tgl(1945, 7, 4), -1.26, 116.9, 3450], [tgl(1945, 7, 9), -1.21, 116.97, 3400],
    [tgl(1945, 7, 31), -1.21, 116.97, 3400], [tgl(1945, 9, 15), -1.21, 116.97, 3400], [tgl(1945, 9, 22), -5.14, 119.42, 3400], [tgl(1946, 1, 20), -5.14, 119.42, 3300],
    [tgl(1946, 2, 1), -12.5, 125.0, 3300]] },
  { id: "au-b25", nama: "Brigade 25 Australia (Divisi 7): Kokoda, Gona, Lae, Balikpapan", satuan: "Brigade 25 Australia", pihak: "australia", jenis: "infanteri", eselon: "brigade", akhir: "keluar", titik: [
    [tgl(1942, 9, 14), -9.44, 147.18, 1800], [tgl(1942, 9, 20), -9.33, 147.42, 1800], [tgl(1942, 10, 15), -9.1, 147.6, 1700],
    [tgl(1942, 11, 2), -8.88, 147.74, 1600], [tgl(1942, 11, 11), -8.87, 148.0, 1400], [tgl(1942, 11, 25), -8.62, 148.25, 900], [tgl(1942, 12, 9), -8.62, 148.25, 700],
    [tgl(1943, 1, 15), -17.3, 145.5, 700], [tgl(1943, 9, 7), -6.57, 146.73, 2800], [tgl(1943, 9, 16), -6.73, 147.0, 2800], [tgl(1943, 10, 5), -6.0, 146.0, 2700],
    [tgl(1944, 1, 10), -17.3, 145.5, 2700], [tgl(1945, 5, 20), -17.3, 145.5, 3500], [tgl(1945, 6, 28), -1.8, 117.3, 3500], [tgl(1945, 7, 2), -1.27, 116.85, 3500], [tgl(1945, 7, 7), -1.15, 116.88, 3450], [tgl(1945, 7, 21), -1.05, 116.9, 3350],
    [tgl(1945, 7, 31), -1.05, 116.9, 3350], [tgl(1945, 9, 20), -0.5, 117.15, 3300], [tgl(1946, 1, 10), -0.5, 117.15, 3300], [tgl(1946, 1, 25), -12.0, 125.0, 3300]] },
  { id: "jp-balikpapan", nama: "Pasukan Pangkalan Khusus 22 dan AD Jepang di Balikpapan", satuan: "Garnisun Balikpapan", pihak: "jepang", jenis: "marinir", eselon: "resimen", akhir: "menyerah", bendera: "jepang-al", titik: [
    [tgl(1945, 6, 20), -1.22, 116.86, 3900], [tgl(1945, 7, 1), -1.22, 116.86, 3900], [tgl(1945, 7, 10), -1.12, 116.88, 2200], [tgl(1945, 7, 21), -1.0, 116.9, 1000],
    [tgl(1945, 7, 31), -1.0, 116.9, 1000], [tgl(1945, 9, 8), -0.6, 116.9, 1000]] },

  // ——— Revolusi 1945–1949 ———
  { id: "nl-agresi1-barat", nama: "Divisi C Belanda (Jawa Barat)", satuan: "Divisi C", pihak: "belanda", jenis: "infanteri", eselon: "divisi", akhir: "keluar", titik: [
    [tgl(1947, 7, 20), -6.2, 106.84], [tgl(1947, 7, 21), -6.3, 107.0], [tgl(1947, 7, 28), -6.73, 108.2], [tgl(1947, 8, 5), -6.87, 109.0],
    [bln(1947, 9), -6.87, 109.0], [bln(1948, 12), -6.87, 109.0], [bln(1949, 8), -6.87, 109.0], [bln(1950, 3), -6.1, 106.88],
    [tgl(1950, 4, 10), -3.0, 95.0]] },
  { id: "nl-agresi1-timur", nama: "Brigade Marinir Belanda (Jawa Timur)", satuan: "Brigade Marinir", pihak: "belanda", jenis: "marinir", eselon: "brigade", akhir: "keluar", titik: [
    [tgl(1947, 7, 20), -7.25, 112.75, 5000], [tgl(1947, 7, 21), -7.45, 112.7, 5000], [tgl(1947, 7, 31), -7.98, 112.63, 5000], [tgl(1947, 8, 5), -8.17, 113.7, 5000],
    [bln(1947, 9), -8.17, 113.7, 5000], [bln(1949, 12), -8.17, 113.7, 5000], [bln(1950, 2), -7.2, 112.73, 5000], [tgl(1950, 2, 25), -5.0, 105.0, 5000],
    [tgl(1950, 3, 5), -3.0, 95.0, 5000]] },
  { id: "nl-agresi1-sumatra", nama: "Brigade Belanda di Sumatra Timur", satuan: "Brigade Z (Sumatra)", pihak: "belanda", jenis: "infanteri", eselon: "brigade", akhir: "keluar", titik: [
    [tgl(1947, 7, 20), 3.59, 98.67], [tgl(1947, 7, 21), 3.45, 98.8], [tgl(1947, 8, 5), 2.96, 99.06], [bln(1947, 9), 2.96, 99.06],
    [bln(1949, 12), 2.96, 99.06], [bln(1950, 3), 3.59, 98.67], [tgl(1950, 3, 20), 6.5, 94.0]] },
  { id: "id-siliwangi", nama: "Divisi Siliwangi (hijrah)", satuan: "Divisi Siliwangi", pihak: "indonesia", jenis: "infanteri", eselon: "divisi", titik: [
    [bln(1948, 1), -6.95, 107.7, 35000], [bln(1948, 2), -7.4, 109.25, 35000], [bln(1948, 3), -7.8, 110.36, 35000], [bln(1948, 9), -7.57, 110.82, 30000],
    [tgl(1948, 9, 30), -7.63, 111.52, 30000], [bln(1948, 11), -7.6, 110.6, 29000], [tgl(1948, 12, 19), -7.6, 110.0, 29000], [bln(1949, 1), -7.4, 108.9, 27000],
    [tgl(1949, 1, 31), -7.35, 108.6, 26000], [bln(1949, 2), -7.1, 107.9, 25000], [bln(1949, 3), -7.0, 107.6, 25000], [tgl(1950, 1, 23), -6.91, 107.61, 25000],
    [bln(1950, 2), -6.95, 107.7, 25000], [bln(1955, 1), -7.2, 107.9, 25000], [tgl(1962, 6, 4), -7.08, 107.68, 25000], [bln(1962, 8), -6.91, 107.61, 25000],
    [bln(1966, 12), -6.91, 107.61, 25000]] },
  { id: "nl-kraai", nama: "Pasukan payung KST dan Brigade T", satuan: "KST + Brigade T", pihak: "belanda", jenis: "lintas-udara", eselon: "brigade", akhir: "keluar", titik: [
    [bln(1948, 11), -6.99, 110.42, 432], [tgl(1948, 12, 18), -7.2, 110.42, 432], [tgl(1948, 12, 19), -7.79, 110.43, 2600], [tgl(1948, 12, 20), -7.8, 110.36, 2600],
    [tgl(1949, 6, 29), -7.8, 110.36, 2600], [tgl(1949, 7, 1), -6.99, 110.42, 2600], [bln(1950, 2), -6.99, 110.42, 2600], [tgl(1950, 2, 15), -5.0, 108.0, 2600],
    [tgl(1950, 3, 1), -3.0, 95.0, 2600]] },
  { id: "id-soedirman", nama: "Rombongan gerilya Panglima Soedirman", satuan: "Soedirman", pihak: "indonesia", jenis: "infanteri", eselon: "kompi", akhir: "bergabung", titik: [
    [tgl(1948, 12, 19), -7.8, 110.36], [bln(1949, 1), -7.95, 111.1], [tgl(1949, 1, 31), -7.82, 111.95], [bln(1949, 2), -8.07, 111.2],
    [bln(1949, 6), -8.07, 111.2], [tgl(1949, 7, 10), -7.8, 110.36]] },
  { id: "id-su1maret", nama: "Komando Wehrkreise III (Letkol Soeharto), induk Serangan Umum 1 Maret", satuan: "Wehrkreise III", pihak: "indonesia", jenis: "infanteri", eselon: "brigade", akhir: "bergabung", titik: [
    [bln(1949, 2), -7.9, 110.42, 2500], [tgl(1949, 3, 1.25), -7.83, 110.39, 2500], [tgl(1949, 3, 1.5), -7.83, 110.39, 2500], [bln(1949, 4), -7.95, 110.3, 2300], [tgl(1949, 6, 29), -7.8, 110.37, 2300]] },

  // ——— Pertempuran Surabaya, 25 Oktober – 29 November 1945, per batalion ———
  // Susunan batalion Inggris-India mengikuti sumber umum (Brigade 49 India, lalu Brigade 9 dan 123 dari Divisi 5 India);
  // pasukan Indonesia dikelompokkan per badan perjuangan. Posisi adalah sektor kota, bukan titik pasti.
  { id: "sby-6mahratta", nama: "Batalion 6, Resimen Mahratta (Brigade 49 India)", satuan: "Btl. 6/5 Mahratta", pihak: "inggris", jenis: "infanteri", eselon: "batalion", bendera: "india", akhir: "keluar", titik: [
    [tgl(1945, 10, 24), -7.0, 112.8, 1100], [tgl(1945, 10, 25), -7.205, 112.735, 1100], [tgl(1945, 10, 27), -7.237, 112.737, 1100], [tgl(1945, 10, 28), -7.24, 112.737, 1050],
    [tgl(1945, 10, 30), -7.237, 112.737, 650], [tgl(1945, 11, 9), -7.21, 112.735, 700], [tgl(1945, 11, 12), -7.245, 112.735, 750], [tgl(1945, 11, 20), -7.285, 112.737, 700],
    [tgl(1945, 11, 29), -7.3, 112.73, 650], [bln(1946, 10), -7.3, 112.73, 650], [tgl(1946, 11, 10), -7.0, 112.8, 650], [tgl(1946, 11, 25), -4.0, 108.0, 650], [tgl(1946, 12, 5), -1.0, 96.0, 650]] },
  { id: "sby-4mahratta", nama: "Batalion 4, Resimen Mahratta (Brigade 49 India)", satuan: "Btl. 4/5 Mahratta", pihak: "inggris", jenis: "infanteri", eselon: "batalion", bendera: "india", akhir: "keluar", titik: [
    [tgl(1945, 10, 24), -7.0, 112.85, 1100], [tgl(1945, 10, 25), -7.205, 112.74, 1100], [tgl(1945, 10, 27), -7.27, 112.748, 1100], [tgl(1945, 10, 28), -7.272, 112.748, 1000],
    [tgl(1945, 10, 30), -7.27, 112.748, 550], [tgl(1945, 11, 2), -7.215, 112.738, 550], [tgl(1945, 11, 12), -7.26, 112.75, 650], [tgl(1945, 11, 22), -7.29, 112.755, 600],
    [tgl(1945, 11, 29), -7.31, 112.75, 600], [bln(1946, 10), -7.31, 112.75, 600], [tgl(1946, 11, 10), -7.0, 112.85, 600], [tgl(1946, 11, 25), -4.0, 108.2, 600], [tgl(1946, 12, 5), -1.0, 96.2, 600]] },
  { id: "sby-rajputana", nama: "Batalion 5, Resimen Rajputana Rifles (Brigade 49 India)", satuan: "Btl. 5/6 Rajputana", pihak: "inggris", jenis: "infanteri", eselon: "batalion", bendera: "india", akhir: "keluar", titik: [
    [tgl(1945, 10, 24), -7.0, 112.75, 1000], [tgl(1945, 10, 25), -7.205, 112.73, 1000], [tgl(1945, 10, 27), -7.225, 112.71, 1000], [tgl(1945, 10, 28), -7.228, 112.71, 950],
    [tgl(1945, 10, 30), -7.225, 112.71, 750], [tgl(1945, 11, 12), -7.25, 112.72, 800], [tgl(1945, 11, 24), -7.3, 112.72, 750], [tgl(1945, 11, 29), -7.32, 112.71, 750],
    [bln(1946, 10), -7.32, 112.71, 750], [tgl(1946, 11, 10), -7.0, 112.75, 750], [tgl(1946, 11, 25), -4.0, 107.8, 750], [tgl(1946, 12, 5), -1.0, 95.8, 750]] },
  { id: "sby-brigade9", nama: "Brigade 9 India (Divisi 5 India, Mansergh)", satuan: "Brigade 9 India", pihak: "inggris", jenis: "infanteri", eselon: "brigade", bendera: "india", akhir: "keluar", titik: [
    [tgl(1945, 10, 31), -6.6, 112.9, 3500], [tgl(1945, 11, 2), -7.205, 112.735, 3500], [tgl(1945, 11, 9), -7.215, 112.735, 3500], [tgl(1945, 11, 10), -7.24, 112.73, 3500],
    [tgl(1945, 11, 15), -7.255, 112.73, 3400], [tgl(1945, 11, 20), -7.3, 112.735, 3300], [tgl(1945, 11, 28), -7.315, 112.715, 3200], [bln(1946, 10), -7.32, 112.72, 3200],
    [tgl(1946, 11, 10), -7.0, 112.7, 3200], [tgl(1946, 11, 25), -4.0, 107.6, 3200], [tgl(1946, 12, 5), -1.0, 95.6, 3200]] },
  { id: "sby-brigade123", nama: "Brigade 123 India (Divisi 5 India)", satuan: "Brigade 123 India", pihak: "inggris", jenis: "infanteri", eselon: "brigade", bendera: "india", akhir: "keluar", titik: [
    [tgl(1945, 11, 7), -6.6, 113.0, 3500], [tgl(1945, 11, 9), -7.205, 112.745, 3500], [tgl(1945, 11, 10), -7.24, 112.75, 3500], [tgl(1945, 11, 15), -7.265, 112.752, 3400],
    [tgl(1945, 11, 22), -7.29, 112.755, 3300], [tgl(1945, 11, 29), -7.31, 112.745, 3200], [bln(1946, 10), -7.31, 112.745, 3200], [tgl(1946, 11, 10), -7.0, 112.9, 3200],
    [tgl(1946, 11, 25), -4.0, 108.4, 3200], [tgl(1946, 12, 5), -1.0, 96.4, 3200]] },
  { id: "sby-tank", nama: "Skuadron tank Sherman dan panser (Divisi 5 India)", satuan: "Tank Sherman", pihak: "inggris", jenis: "lapis-baja", eselon: "kompi", bendera: "india", akhir: "keluar", titik: [
    [tgl(1945, 11, 3), -6.6, 112.8], [tgl(1945, 11, 5), -7.205, 112.73], [tgl(1945, 11, 10), -7.235, 112.735], [tgl(1945, 11, 17), -7.265, 112.74],
    [tgl(1945, 11, 22), -7.295, 112.735], [tgl(1945, 11, 29), -7.32, 112.725], [bln(1946, 10), -7.32, 112.725], [tgl(1946, 11, 10), -7.0, 112.8], [tgl(1946, 12, 5), -1.0, 96.0]] },
  { id: "sby-kapal", nama: "Kapal perang Inggris di Selat Madura (antara lain HMS Sussex)", satuan: "Kapal perang Inggris", pihak: "inggris", jenis: "kapal", akhir: "keluar", titik: [
    [tgl(1945, 11, 6), -6.2, 113.0], [tgl(1945, 11, 9), -7.12, 112.78], [tgl(1945, 11, 29), -7.12, 112.78], [tgl(1945, 12, 5), -5.5, 111.0], [tgl(1945, 12, 15), -1.0, 105.5], [tgl(1945, 12, 20), 3.0, 104.5]] },
  { id: "sby-tkr", nama: "TKR Surabaya (Sungkono)", satuan: "TKR Surabaya", pihak: "indonesia", jenis: "infanteri", eselon: "resimen", akhir: "bergabung", titik: [
    [tgl(1945, 10, 20), -7.255, 112.745, 20000], [tgl(1945, 10, 27), -7.255, 112.745, 20000], [tgl(1945, 10, 28), -7.245, 112.74, 20000], [tgl(1945, 10, 30), -7.25, 112.742, 20000],
    [tgl(1945, 11, 10), -7.25, 112.742, 20000], [tgl(1945, 11, 15), -7.265, 112.74, 18500], [tgl(1945, 11, 20), -7.3, 112.735, 17000], [tgl(1945, 11, 28), -7.33, 112.72, 15500],
    [tgl(1945, 11, 29), -7.42, 112.72, 15000], [bln(1946, 1), -7.45, 112.72, 15000], [bln(1946, 6), -7.45, 112.72, 15000]] },
  { id: "sby-pri", nama: "Pemuda Republik Indonesia (PRI) Surabaya, Sumarsono", satuan: "PRI", pihak: "indonesia", jenis: "laskar", eselon: "resimen", akhir: "bergabung", titik: [
    [tgl(1945, 10, 20), -7.245, 112.73], [tgl(1945, 10, 27), -7.245, 112.73], [tgl(1945, 10, 28), -7.225, 112.732], [tgl(1945, 10, 30), -7.235, 112.733],
    [tgl(1945, 11, 10), -7.24, 112.728], [tgl(1945, 11, 17), -7.27, 112.725], [tgl(1945, 11, 25), -7.32, 112.71], [tgl(1945, 11, 30), -7.47, 112.43], [bln(1946, 6), -7.47, 112.43]] },
  { id: "sby-bpri", nama: "Barisan Pemberontakan Rakyat Indonesia (BPRI), Bung Tomo", satuan: "BPRI Bung Tomo", pihak: "indonesia", jenis: "laskar", eselon: "resimen", akhir: "bergabung", titik: [
    [tgl(1945, 10, 20), -7.28, 112.74], [tgl(1945, 10, 28), -7.27, 112.745], [tgl(1945, 11, 10), -7.275, 112.742], [tgl(1945, 11, 20), -7.305, 112.73],
    [tgl(1945, 11, 28), -7.4, 112.7], [tgl(1945, 12, 5), -7.98, 112.63], [bln(1946, 6), -7.98, 112.63]] },
  { id: "sby-polisi", nama: "Polisi Istimewa Surabaya (M. Jasin)", satuan: "Polisi Istimewa", pihak: "indonesia", jenis: "infanteri", eselon: "batalion", akhir: "bergabung", titik: [
    [tgl(1945, 10, 20), -7.262, 112.75], [tgl(1945, 10, 28), -7.268, 112.749], [tgl(1945, 10, 30), -7.265, 112.75], [tgl(1945, 11, 10), -7.262, 112.75],
    [tgl(1945, 11, 18), -7.285, 112.75], [tgl(1945, 11, 28), -7.34, 112.73], [tgl(1945, 11, 30), -7.45, 112.72], [bln(1946, 6), -7.45, 112.72]] },
  { id: "sby-trip", nama: "BKR Pelajar / TRIP Surabaya (Isman)", satuan: "TRIP", pihak: "indonesia", jenis: "laskar", eselon: "batalion", akhir: "bergabung", titik: [
    [tgl(1945, 10, 20), -7.285, 112.735], [tgl(1945, 10, 28), -7.272, 112.742], [tgl(1945, 11, 10), -7.28, 112.737], [tgl(1945, 11, 20), -7.305, 112.725],
    [tgl(1945, 11, 28), -7.36, 112.7], [tgl(1945, 12, 3), -7.47, 112.43], [bln(1946, 6), -7.47, 112.43]] },
  { id: "sby-hizbullah", nama: "Laskar Hizbullah dan Sabilillah Surabaya", satuan: "Hizbullah", pihak: "indonesia", jenis: "laskar", eselon: "batalion", akhir: "bergabung", titik: [
    [tgl(1945, 10, 22), -7.3, 112.73], [tgl(1945, 10, 28), -7.26, 112.732], [tgl(1945, 11, 10), -7.285, 112.73], [tgl(1945, 11, 24), -7.33, 112.72],
    [tgl(1945, 11, 30), -7.45, 112.7], [bln(1946, 6), -7.45, 112.7]] },
  { id: "sby-tkrlaut", nama: "TKR Laut Surabaya", satuan: "TKR Laut", pihak: "indonesia", jenis: "marinir", eselon: "batalion", akhir: "bergabung", titik: [
    [tgl(1945, 10, 20), -7.21, 112.738], [tgl(1945, 10, 28), -7.21, 112.738], [tgl(1945, 11, 10), -7.225, 112.74], [tgl(1945, 11, 15), -7.26, 112.745],
    [tgl(1945, 11, 28), -7.36, 112.74], [tgl(1945, 11, 30), -7.45, 112.75], [bln(1946, 6), -7.45, 112.75]] },

  // ——— 1950: APRA, Andi Azis, RMS ———
  { id: "apra", nama: "Angkatan Perang Ratu Adil (APRA) pimpinan Westerling, dari bekas KST dan KNIL", satuan: "APRA (Westerling)", pihak: "pemberontak", jenis: "komando", eselon: "batalion", akhir: "hancur", titik: [
    [tgl(1950, 1, 21), -6.88, 107.54, 800], [tgl(1950, 1, 23), -6.91, 107.61, 800], [tgl(1950, 1, 24), -6.88, 107.54, 600], [tgl(1950, 1, 26), -6.75, 107.25, 300], [tgl(1950, 2, 5), -6.6, 106.9, 150]] },
  { id: "andi-azis", nama: "Pasukan Kapten Andi Azis (bekas KNIL dalam APRIS)", satuan: "Pasukan Andi Azis", pihak: "pemberontak", jenis: "infanteri", eselon: "kompi", akhir: "menyerah", titik: [
    [tgl(1950, 4, 4), -5.16, 119.43, 350], [tgl(1950, 4, 5), -5.14, 119.42, 350], [tgl(1950, 4, 15), -5.14, 119.42, 300], [tgl(1950, 4, 26), -5.15, 119.44, 250]] },
  { id: "apris-worang", nama: "Batalion Worang (APRIS)", satuan: "Btl. Worang", pihak: "indonesia", jenis: "infanteri", eselon: "batalion", akhir: "bergabung", titik: [
    [tgl(1950, 4, 18), -6.9, 115.5], [tgl(1950, 4, 26), -5.14, 119.42], [tgl(1950, 9, 15), -5.14, 119.42], [tgl(1950, 9, 28), -3.6, 128.1],
    [tgl(1950, 11, 3), -3.69, 128.18], [bln(1950, 12), -3.69, 128.18]] },
  { id: "rms-pasukan", nama: "Pasukan RMS (bekas KNIL dan pasukan khusus Baret Hijau)", satuan: "Pasukan RMS", pihak: "pemberontak", jenis: "infanteri", eselon: "batalion", bendera: "rms", akhir: "menyerah", titik: [
    [tgl(1950, 4, 25), -3.7, 128.17, 2000], [tgl(1950, 9, 28), -3.66, 128.15, 2000], [tgl(1950, 10, 20), -3.68, 128.17, 1600], [tgl(1950, 11, 3), -3.7, 128.2, 1200],
    [tgl(1950, 12, 1), -3.15, 129.3, 800], [bln(1955, 1), -3.0, 129.5, 300], [tgl(1963, 12, 2), -3.0, 129.6, 50]] },
  { id: "apris-senopati", nama: "Pasukan Ekspedisi APRIS, Operasi Senopati (Kolonel A.E. Kawilarang)", satuan: "Ekspedisi APRIS", pihak: "indonesia", jenis: "infanteri", eselon: "brigade", akhir: "bergabung", titik: [
    [tgl(1950, 7, 8), -5.14, 119.42], [tgl(1950, 7, 13), -3.25, 127.1], [tgl(1950, 9, 26), -3.4, 127.6], [tgl(1950, 9, 28), -3.58, 128.32],
    [tgl(1950, 10, 15), -3.62, 128.25], [tgl(1950, 11, 3), -3.69, 128.18], [tgl(1950, 12, 5), -3.3, 128.96], [bln(1951, 6), -3.3, 128.96]] },

  // ——— DI/TII ———
  { id: "tii-jabar", nama: "Tentara Islam Indonesia di Jawa Barat (S.M. Kartosuwiryo)", satuan: "TII Jawa Barat", pihak: "pemberontak", jenis: "laskar", eselon: "divisi", bendera: "nii", akhir: "menyerah", titik: [
    [tgl(1949, 8, 7), -7.35, 108.2], [bln(1952, 1), -7.2, 107.95], [bln(1957, 1), -7.15, 107.85], [bln(1961, 1), -7.1, 107.75], [tgl(1962, 6, 4), -7.08, 107.68]] },
  { id: "tii-aceh", nama: "Tentara Islam Indonesia di Aceh (Teungku Daud Beureueh)", satuan: "TII Aceh", pihak: "pemberontak", jenis: "laskar", eselon: "divisi", bendera: "nii", akhir: "bergabung", titik: [
    [tgl(1953, 9, 21), 5.3, 96.0], [bln(1955, 1), 4.9, 96.3], [tgl(1959, 5, 26), 5.0, 96.0], [tgl(1962, 5, 9), 5.15, 95.95]] },
  { id: "tii-sulsel", nama: "Pasukan Kahar Muzakkar (TII Sulawesi Selatan)", satuan: "TII Kahar Muzakkar", pihak: "pemberontak", jenis: "laskar", eselon: "divisi", bendera: "nii", akhir: "hancur", titik: [
    [tgl(1951, 7, 1), -3.3, 119.95], [bln(1955, 1), -3.4, 120.2], [bln(1960, 1), -3.7, 121.0], [bln(1964, 6), -3.9, 121.6], [tgl(1965, 2, 3), -3.95, 122.05]] },

  // ——— PRRI dan Permesta, 1958 ———
  { id: "prri-banteng", nama: "Pasukan PRRI di Sumatra Barat (Letkol Ahmad Husein)", satuan: "PRRI (Ahmad Husein)", pihak: "pemberontak", jenis: "infanteri", eselon: "divisi", bendera: "indonesia", akhir: "menyerah", titik: [
    [tgl(1958, 2, 15), -0.95, 100.36], [tgl(1958, 4, 17), -0.93, 100.38], [tgl(1958, 4, 22), -0.8, 100.66], [tgl(1958, 5, 4), -0.3, 100.4],
    [tgl(1958, 5, 21), -0.2, 100.65], [bln(1958, 8), -0.05, 100.5], [bln(1960, 1), 0.1, 100.3], [tgl(1961, 6, 21), 0.1, 100.3]] },
  { id: "prri-tapanuli", nama: "Pasukan PRRI di Tapanuli (Kolonel Maludin Simbolon)", satuan: "PRRI (Simbolon)", pihak: "pemberontak", jenis: "infanteri", eselon: "brigade", bendera: "indonesia", akhir: "menyerah", titik: [
    [tgl(1958, 2, 15), 2.02, 98.97], [tgl(1958, 4, 18), 2.02, 98.97], [tgl(1958, 4, 25), 2.6, 98.45], [bln(1959, 6), 2.7, 98.35], [tgl(1961, 8, 1), 2.6, 98.4]] },
  { id: "op-tegas", nama: "Operasi Tegas: RPKAD, PGT, dan KKO (Letkol Kaharuddin Nasution)", satuan: "Operasi Tegas", pihak: "indonesia", jenis: "lintas-udara", eselon: "batalion", akhir: "bergabung", titik: [
    [tgl(1958, 3, 11), 1.0, 103.6], [tgl(1958, 3, 12), 0.46, 101.45], [tgl(1958, 3, 14), 0.53, 101.45], [tgl(1958, 3, 25), 1.4, 101.6],
    [tgl(1958, 4, 20), -0.38, 102.55], [bln(1958, 6), -0.38, 102.55]] },
  { id: "op-17agustus-payung", nama: "Pasukan payung RPKAD dan PGT, Operasi 17 Agustus", satuan: "RPKAD/PGT (Tabing)", pihak: "indonesia", jenis: "lintas-udara", eselon: "batalion", akhir: "bergabung", titik: [
    [tgl(1958, 4, 16.5), -1.5, 100.0], [tgl(1958, 4, 17), -0.87, 100.35], [tgl(1958, 4, 18), -0.92, 100.36], [tgl(1958, 5, 4), -0.32, 100.38], [bln(1958, 6), -0.3, 100.37]] },
  { id: "op-17agustus-kko", nama: "KKO Angkatan Laut, Operasi 17 Agustus", satuan: "KKO (Padang)", pihak: "indonesia", jenis: "marinir", eselon: "batalion", akhir: "bergabung", titik: [
    [tgl(1958, 4, 14), -3.0, 100.0], [tgl(1958, 4, 16), -1.0, 99.95], [tgl(1958, 4, 17), -0.95, 100.34], [tgl(1958, 4, 25), -0.95, 100.36], [bln(1958, 6), -0.95, 100.36]] },
  { id: "op-17agustus", nama: "Komando Operasi 17 Agustus (Kolonel Ahmad Yani)", satuan: "Operasi 17 Agustus", pihak: "indonesia", jenis: "infanteri", eselon: "divisi", akhir: "bergabung", titik: [
    [tgl(1958, 4, 12), -5.9, 106.2], [tgl(1958, 4, 16), -1.2, 99.9], [tgl(1958, 4, 17), -0.95, 100.36], [tgl(1958, 4, 29), -0.8, 100.66],
    [tgl(1958, 5, 4), -0.3, 100.37], [tgl(1958, 5, 21), -0.22, 100.63], [bln(1958, 9), -0.3, 100.37], [tgl(1961, 6, 21), -0.3, 100.37]] },
  { id: "op-saptamarga", nama: "Operasi Sapta Marga (Brigjen Djatikusumo)", satuan: "Operasi Sapta Marga", pihak: "indonesia", jenis: "infanteri", eselon: "brigade", akhir: "bergabung", titik: [
    [tgl(1958, 3, 25), 3.59, 98.67], [tgl(1958, 4, 5), 2.96, 99.06], [tgl(1958, 4, 15), 2.33, 99.07], [tgl(1958, 4, 20), 2.02, 98.97], [tgl(1958, 4, 28), 1.74, 98.78], [bln(1958, 8), 1.74, 98.78]] },
  { id: "permesta", nama: "Pasukan Permesta (Letkol Ventje Sumual, kemudian Kolonel Alex Kawilarang)", satuan: "Permesta", pihak: "pemberontak", jenis: "infanteri", eselon: "divisi", bendera: "indonesia", akhir: "menyerah", titik: [
    [tgl(1958, 2, 17), 1.49, 124.84], [tgl(1958, 6, 26), 1.45, 124.84], [tgl(1958, 6, 30), 1.32, 124.83], [tgl(1958, 7, 16), 1.2, 124.83],
    [bln(1959, 1), 1.05, 124.75], [bln(1960, 1), 0.9, 124.5], [tgl(1961, 4, 14), 0.9, 124.45]] },
  { id: "permesta-morotai", nama: "Detasemen Permesta di Morotai dan Jailolo", satuan: "Permesta (Morotai)", pihak: "pemberontak", jenis: "infanteri", eselon: "kompi", bendera: "indonesia", akhir: "menyerah", titik: [
    [tgl(1958, 4, 6), 1.5, 126.0], [tgl(1958, 4, 10), 2.05, 128.3], [tgl(1958, 5, 20), 2.05, 128.32]] },
  { id: "op-mena", nama: "Operasi Mena: KKO dan PGT merebut Morotai", satuan: "Operasi Mena", pihak: "indonesia", jenis: "marinir", eselon: "batalion", akhir: "bergabung", titik: [
    [tgl(1958, 5, 15), -0.5, 127.9], [tgl(1958, 5, 20), 2.02, 128.3], [bln(1958, 7), 2.05, 128.3]] },
  { id: "op-merdeka", nama: "Komando Operasi Merdeka (Letkol Rukmito Hendraningrat)", satuan: "Operasi Merdeka", pihak: "indonesia", jenis: "infanteri", eselon: "brigade", akhir: "bergabung", titik: [
    [tgl(1958, 4, 15), -1.5, 119.0], [tgl(1958, 4, 20), -0.68, 119.74], [tgl(1958, 5, 10), 0.3, 122.0], [tgl(1958, 5, 15), 0.54, 123.06], [tgl(1958, 6, 10), 0.54, 123.06], [tgl(1958, 6, 13), 0.95, 122.85], [tgl(1958, 6, 17), 1.6, 123.3],
    [tgl(1958, 6, 24), 2.05, 124.45], [tgl(1958, 6, 26), 1.49, 124.84], [tgl(1958, 7, 16), 1.32, 124.83], [bln(1959, 6), 1.32, 124.83], [tgl(1961, 4, 14), 1.2, 124.8]] },

  // ——— Trikora: pembebasan Irian Barat, Desember 1961 – Mei 1963 ———
  { id: "mandala", nama: "Komando Mandala Pembebasan Irian Barat (Mayjen Soeharto)", satuan: "Komando Mandala", pihak: "indonesia", jenis: "infanteri", eselon: "korps", akhir: "bergabung", titik: [
    [tgl(1962, 1, 23), -5.14, 119.42], [tgl(1963, 5, 1), -5.14, 119.42]] },
  { id: "kri-macantutul", nama: "RI Macan Tutul (Komodor Yos Sudarso)", satuan: "RI Macan Tutul", pihak: "indonesia", jenis: "kapal", akhir: "hancur", titik: [
    [tgl(1962, 1, 12), -5.63, 132.75], [tgl(1962, 1, 14), -5.2, 134.0], [tgl(1962, 1, 15), -4.6, 135.1]] },
  { id: "kri-mtb", nama: "RI Harimau dan RI Macan Kumbang", satuan: "RI Harimau, RI Macan Kumbang", pihak: "indonesia", jenis: "kapal", akhir: "bergabung", titik: [
    [tgl(1962, 1, 12), -5.65, 132.72], [tgl(1962, 1, 14), -5.22, 133.95], [tgl(1962, 1, 15), -4.65, 135.05], [tgl(1962, 1, 17), -5.6, 132.8], [bln(1962, 2), -5.63, 132.75]] },
  { id: "nl-kapal-ng", nama: "Kapal perusak Belanda HNLMS Evertsen dan Kortenaer", satuan: "Kapal perusak Belanda", pihak: "belanda", jenis: "kapal", akhir: "keluar", titik: [
    [tgl(1962, 1, 10), -1.3, 136.1], [tgl(1962, 1, 15), -4.55, 135.2], [tgl(1962, 1, 20), -1.3, 136.1], [tgl(1962, 8, 15), -1.3, 136.1],
    [tgl(1962, 11, 1), -1.3, 136.1], [tgl(1962, 11, 15), 3.0, 142.0]] },
  { id: "nl-marinir-ng", nama: "Batalion Marinir Belanda di Nugini", satuan: "Marinir Belanda", pihak: "belanda", jenis: "marinir", eselon: "batalion", akhir: "keluar", titik: [
    [bln(1962, 1), -2.53, 140.7, 1500], [tgl(1962, 5, 20), -2.9, 132.4, 1500], [tgl(1962, 7, 1), -0.88, 131.25, 1500], [tgl(1962, 8, 20), -2.53, 140.7, 1500],
    [tgl(1962, 11, 15), -2.53, 140.7, 1500], [tgl(1962, 11, 25), 3.0, 141.5, 1500]] },
  { id: "nl-pvk", nama: "Korps Sukarelawan Papua (Papoea Vrijwilligers Korps)", satuan: "PVK", pihak: "belanda", jenis: "infanteri", eselon: "batalion", akhir: "bergabung", titik: [
    [bln(1962, 1), -0.86, 134.06, 400], [tgl(1962, 10, 1), -0.86, 134.06, 400], [tgl(1963, 5, 1), -0.86, 134.06, 400]] },
  { id: "op-banteng-fakfak", nama: "Pasukan payung PGT, Operasi Banteng (Fakfak)", satuan: "PGT Fakfak", pihak: "indonesia", jenis: "lintas-udara", eselon: "peleton", akhir: "bergabung", titik: [
    [tgl(1962, 5, 14), -3.71, 128.09, 40], [tgl(1962, 5, 15), -2.95, 132.45, 40], [tgl(1962, 6, 30), -3.05, 132.6, 25], [tgl(1962, 8, 18), -3.0, 132.55, 20]] },
  { id: "op-banteng-kaimana", nama: "Pasukan payung RPKAD, Operasi Banteng (Kaimana)", satuan: "RPKAD Kaimana", pihak: "indonesia", jenis: "lintas-udara", eselon: "peleton", akhir: "bergabung", titik: [
    [tgl(1962, 5, 18), -3.71, 128.09, 40], [tgl(1962, 5, 19), -3.6, 133.9, 40], [tgl(1962, 7, 15), -3.55, 134.1, 25], [tgl(1962, 8, 18), -3.55, 134.1, 25]] },
  { id: "op-serigala", nama: "Pasukan payung PGT, Operasi Serigala (Sorong dan Teminabuan)", satuan: "PGT Sorong", pihak: "indonesia", jenis: "lintas-udara", eselon: "peleton", akhir: "bergabung", titik: [
    [tgl(1962, 5, 16), -3.71, 128.09, 40], [tgl(1962, 5, 17), -1.35, 131.75, 40], [tgl(1962, 7, 15), -1.3, 131.9, 25], [tgl(1962, 8, 18), -1.3, 131.9, 25]] },
  { id: "op-naga", nama: "Operasi Naga: RPKAD dan PGT di Merauke (Mayor L.B. Moerdani)", satuan: "Operasi Naga", pihak: "indonesia", jenis: "lintas-udara", eselon: "kompi", akhir: "bergabung", titik: [
    [tgl(1962, 6, 23), -3.71, 128.09, 215], [tgl(1962, 6, 24), -8.2, 140.6, 215], [tgl(1962, 7, 20), -8.05, 140.55, 170], [tgl(1962, 8, 18), -8.1, 140.5, 160]] },
  { id: "jayawijaya", nama: "Armada pendaratan Operasi Jayawijaya (dibatalkan)", satuan: "Armada Jayawijaya", pihak: "indonesia", jenis: "kapal", eselon: "korps", akhir: "bergabung", titik: [
    [tgl(1962, 7, 20), -7.2, 112.73], [tgl(1962, 8, 5), -3.7, 128.17], [tgl(1962, 8, 15), -2.3, 131.0], [tgl(1962, 8, 20), -3.7, 128.17]] },
  { id: "unsf", nama: "Pasukan Keamanan PBB (UNSF): batalion Pakistan", satuan: "UNSF (Pakistan)", pihak: "pbb", jenis: "infanteri", eselon: "batalion", akhir: "keluar", titik: [
    [tgl(1962, 10, 3), -1.18, 136.1, 1500], [tgl(1962, 10, 6), -2.53, 140.7, 1500], [tgl(1963, 4, 30), -2.53, 140.7, 1500], [tgl(1963, 5, 8), 3.0, 141.0, 1500]] },
  { id: "id-untea", nama: "Kontingen Indonesia di bawah UNTEA", satuan: "Kontingen RI (UNTEA)", pihak: "indonesia", jenis: "infanteri", eselon: "batalion", akhir: "bergabung", titik: [
    [tgl(1962, 10, 15), -2.6, 140.6], [tgl(1963, 5, 1), -2.53, 140.7], [bln(1963, 7), -2.53, 140.7]] },

  // ——— Konfrontasi: pemberontakan Brunei sampai Persetujuan Bangkok, 1962–1966 ———
  { id: "tnku", nama: "Tentara Nasional Kalimantan Utara (TNKU), Partai Rakyat Brunei", satuan: "TNKU", pihak: "pemberontak", jenis: "laskar", eselon: "brigade", akhir: "hancur", titik: [
    [tgl(1962, 12, 8), 4.75, 114.7, 4000], [tgl(1962, 12, 10), 4.7, 114.6, 3000], [tgl(1962, 12, 13), 4.6, 114.75, 1500], [tgl(1962, 12, 20), 4.45, 114.8, 500], [bln(1963, 5), 4.4, 114.85, 50]] },
  { id: "uk-1-2gr", nama: "Batalion 1, Resimen Gurkha 2 (1/2 GR)", satuan: "1/2 Gurkha", pihak: "inggris", jenis: "infanteri", eselon: "batalion", akhir: "keluar", titik: [
    [tgl(1962, 12, 8), 1.4, 103.9, 800], [tgl(1962, 12, 9), 4.89, 114.94, 800], [tgl(1962, 12, 12), 4.6, 114.35, 800], [bln(1963, 3), 4.6, 114.35, 800],
    [tgl(1963, 9, 30), 1.95, 114.2, 800], [bln(1964, 3), 1.6, 111.5, 800], [bln(1966, 9), 1.2, 110.5, 800], [tgl(1966, 10, 1), 1.55, 110.35, 800], [tgl(1966, 10, 15), 8.0, 111.0, 800]] },
  { id: "uk-qoh", nama: "Batalion 1, Queen's Own Highlanders", satuan: "Queen's Own Highlanders", pihak: "inggris", jenis: "infanteri", eselon: "batalion", akhir: "keluar", titik: [
    [tgl(1962, 12, 9), 1.4, 103.9, 700], [tgl(1962, 12, 10), 4.64, 114.38, 700], [tgl(1962, 12, 12), 4.6, 114.32, 700], [bln(1963, 4), 4.6, 114.32, 700], [tgl(1963, 4, 15), 8.0, 113.0, 700]] },
  { id: "uk-42cdo", nama: "Kompi L, 42 Commando Marinir Kerajaan", satuan: "Kompi L, 42 Commando", pihak: "inggris", jenis: "marinir", eselon: "kompi", akhir: "keluar", titik: [
    [tgl(1962, 12, 10), 4.89, 114.94, 89], [tgl(1962, 12, 11), 4.85, 114.98, 89], [tgl(1962, 12, 12), 4.75, 115.0, 84], [bln(1963, 2), 4.75, 115.0, 84], [tgl(1963, 2, 15), 8.0, 115.0, 84]] },
  { id: "inf-tebedu", nama: "Pasukan sukarelawan dan TNI di Tebedu", satuan: "Penyerbu Tebedu", pihak: "indonesia", jenis: "laskar", eselon: "peleton", akhir: "bergabung", titik: [
    [tgl(1963, 4, 11), 0.85, 110.4, 30], [tgl(1963, 4, 12), 1.03, 110.37, 30], [tgl(1963, 4, 13), 0.82, 110.45, 30], [tgl(1963, 4, 20), 0.7, 110.5, 30]] },
  { id: "inf-longjawi", nama: "Pasukan Indonesia penyerbu Long Jawi", satuan: "Penyerbu Long Jawi", pihak: "indonesia", jenis: "infanteri", eselon: "kompi", akhir: "hancur", titik: [
    [tgl(1963, 9, 20), 1.4, 114.8, 200], [tgl(1963, 9, 28), 1.9, 114.2, 200], [tgl(1963, 10, 5), 1.7, 114.4, 120], [tgl(1963, 10, 20), 1.5, 114.6, 40]] },
  { id: "inf-kalabakan", nama: "Pasukan penyusup KKO dan sukarelawan di Kalabakan", satuan: "Penyusup Kalabakan", pihak: "indonesia", jenis: "marinir", eselon: "kompi", akhir: "hancur", titik: [
    [tgl(1963, 12, 24), 4.1, 117.75, 128], [tgl(1963, 12, 29), 4.42, 117.48, 128], [tgl(1964, 1, 15), 4.5, 117.25, 80], [tgl(1964, 2, 15), 4.4, 117.1, 20]] },
  { id: "my-3rmr", nama: "Batalion 3, Rejimen Askar Melayu Diraja", satuan: "3 Askar Melayu", pihak: "malaysia", jenis: "infanteri", eselon: "batalion", titik: [
    [tgl(1963, 12, 1), 4.42, 117.48, 700], [tgl(1963, 12, 29), 4.42, 117.48, 690], [bln(1966, 12), 4.42, 117.48, 690]] },
  { id: "uk-1-10gr", nama: "Batalion 1, Resimen Gurkha 10 (1/10 GR)", satuan: "1/10 Gurkha", pihak: "inggris", jenis: "infanteri", eselon: "batalion", titik: [
    [tgl(1963, 12, 30), 4.24, 117.89, 800], [tgl(1964, 1, 10), 4.45, 117.4, 800], [bln(1964, 3), 4.42, 117.48, 800], [bln(1964, 8), 1.6, 103.5, 800],
    [tgl(1964, 8, 20), 1.5, 103.4, 800], [tgl(1964, 9, 5), 2.35, 103.05, 800], [bln(1966, 12), 2.0, 103.4, 800]] },
  { id: "inf-pontian", nama: "Pasukan penyusup PGT, KKO, dan sukarelawan di Pontian", satuan: "Penyusup Pontian", pihak: "indonesia", jenis: "marinir", eselon: "kompi", akhir: "menyerah", titik: [
    [tgl(1964, 8, 16), 1.0, 103.6, 100], [tgl(1964, 8, 17), 1.48, 103.39, 100], [tgl(1964, 8, 25), 1.6, 103.45, 45], [tgl(1964, 9, 5), 1.65, 103.5, 10]] },
  { id: "inf-labis", nama: "Pasukan payung PGT di Labis", satuan: "PGT Labis", pihak: "indonesia", jenis: "lintas-udara", eselon: "kompi", akhir: "menyerah", titik: [
    [tgl(1964, 9, 1), -6.2, 106.85, 96], [tgl(1964, 9, 2), 2.38, 103.02, 96], [tgl(1964, 9, 15), 2.4, 103.1, 50], [tgl(1964, 10, 1), 2.42, 103.12, 10]] },
  { id: "nz-1rnzir", nama: "Batalion 1, Resimen Infanteri Kerajaan Selandia Baru (1 RNZIR)", satuan: "1 RNZIR", pihak: "inggris", jenis: "infanteri", eselon: "batalion", bendera: "selandia-baru", titik: [
    [tgl(1964, 9, 2), 2.3, 102.1, 800], [tgl(1964, 9, 4), 2.38, 102.98, 800], [tgl(1964, 10, 1), 2.38, 102.98, 800], [bln(1965, 2), 2.3, 102.1, 800], [bln(1966, 12), 2.3, 102.1, 800]] },
  { id: "uk-2para", nama: "Kompi B, Batalion 2 Resimen Parasut", satuan: "Kompi B, 2 Para", pihak: "inggris", jenis: "lintas-udara", eselon: "kompi", akhir: "keluar", titik: [
    [tgl(1965, 3, 15), 1.15, 110.35, 36], [tgl(1965, 4, 27), 1.13, 110.33, 36], [bln(1965, 7), 1.13, 110.33, 30], [tgl(1965, 7, 15), 1.55, 110.35, 30], [tgl(1965, 7, 25), 8.0, 110.0, 30]] },
  { id: "inf-plamanmapu", nama: "Pasukan Indonesia penyerbu pos Plaman Mapu", satuan: "Penyerbu Plaman Mapu", pihak: "indonesia", jenis: "infanteri", eselon: "batalion", akhir: "bergabung", titik: [
    [tgl(1965, 4, 25), 0.92, 110.3, 400], [tgl(1965, 4, 27), 1.11, 110.33, 400], [tgl(1965, 4, 28), 0.93, 110.3, 350], [tgl(1965, 5, 10), 0.85, 110.4, 350]] },
  { id: "au-3rar", nama: "Batalion 3, Royal Australian Regiment (3 RAR)", satuan: "3 RAR", pihak: "australia", jenis: "infanteri", eselon: "batalion", titik: [
    [tgl(1965, 3, 15), 2.3, 102.1, 800], [tgl(1965, 3, 22), 1.4, 110.2, 800], [tgl(1965, 5, 27), 1.05, 109.95, 800], [tgl(1965, 6, 12), 1.1, 110.1, 800],
    [bln(1965, 7), 1.3, 110.25, 800], [tgl(1965, 8, 10), 2.3, 102.1, 800], [bln(1966, 12), 2.3, 102.1, 800]] },
  { id: "id-kolaga-kalbar", nama: "Pasukan Komando Mandala Siaga (Kolaga) di perbatasan Kalimantan Barat", satuan: "Kolaga Kalbar", pihak: "indonesia", jenis: "infanteri", eselon: "brigade", akhir: "bergabung", titik: [
    [bln(1964, 6), 0.9, 110.4], [bln(1965, 4), 0.9, 110.3], [tgl(1966, 8, 11), 0.9, 110.35], [bln(1966, 10), 0.03, 109.33]] },
  { id: "id-kko-sebatik", nama: "KKO di Nunukan dan Sebatik", satuan: "KKO Sebatik", pihak: "indonesia", jenis: "marinir", eselon: "batalion", akhir: "bergabung", titik: [
    [bln(1964, 1), 4.05, 117.65], [tgl(1966, 8, 11), 4.05, 117.65], [bln(1966, 10), 3.3, 117.6]] },

  // ——— Angkatan laut. Jumlah = jumlah kapal (perkiraan); rute adalah arah gerak umum di laut. ———
  { id: "nl-zevenprovincien", nama: "HNLMS De Zeven Provinciën, diambil alih awaknya yang memberontak", satuan: "De Zeven Provinciën", pihak: "belanda", jenis: "kapal", akhir: "menyerah", titik: [
    [tgl(1933, 2, 4), 5.6, 95.25, 1], [tgl(1933, 2, 6), 2.2, 95.8, 1], [tgl(1933, 2, 8), -2.3, 99.2, 1], [tgl(1933, 2, 10), -5.7, 104.4, 1]] },
  // Serbuan Jepang 1941–1942
  { id: "uk-forcez", nama: "Force Z: HMS Prince of Wales, HMS Repulse, dan empat kapal perusak", satuan: "Force Z", pihak: "inggris", jenis: "kapal", akhir: "hancur", titik: [
    [tgl(1941, 12, 8.7), 1.45, 104.1, 6], [tgl(1941, 12, 9.4), 4.0, 105.4, 6], [tgl(1941, 12, 9.9), 5.8, 105.0, 6], [tgl(1941, 12, 10.5), 3.6, 104.45, 2]] },
  { id: "jp-ozawa", nama: "Armada Malaya Jepang (Laksamana Madya Ozawa)", satuan: "Armada Malaya", pihak: "jepang", jenis: "kapal", bendera: "jepang-al", akhir: "keluar", titik: [
    [tgl(1941, 12, 6), 9.0, 104.0, 20], [tgl(1941, 12, 8), 7.0, 101.6, 20], [tgl(1941, 12, 14), 6.6, 103.2, 18], [tgl(1942, 1, 10), 4.2, 105.6, 18],
    [tgl(1942, 2, 1), 3.0, 106.0, 22], [tgl(1942, 2, 13), -1.2, 105.9, 22], [tgl(1942, 2, 16), -2.0, 105.6, 22], [tgl(1942, 3, 3), 2.0, 106.2, 20],
    [tgl(1942, 3, 20), 1.15, 103.7, 20], [tgl(1942, 3, 28), 4.0, 100.0, 20], [tgl(1942, 4, 1), 6.5, 97.3, 20]] },
  { id: "nl-kxvi", nama: "Kapal selam Belanda K XVI", satuan: "K XVI", pihak: "belanda", jenis: "kapal-selam", akhir: "hancur", titik: [
    [tgl(1941, 12, 18), 1.0, 107.8, 1], [tgl(1941, 12, 24), 1.85, 110.05, 1], [tgl(1941, 12, 25), 2.5, 109.0, 1]] },
  { id: "us-desdiv59", nama: "Divisi Kapal Perusak 59 AS: John D. Ford, Pope, Parrott, Paul Jones", satuan: "Kapal perusak AS", pihak: "amerika", jenis: "kapal", akhir: "bergabung", titik: [
    [tgl(1942, 1, 20), -10.2, 123.5, 4], [tgl(1942, 1, 22), -8.3, 117.8, 4], [tgl(1942, 1, 23), -4.0, 117.9, 4], [tgl(1942, 1, 24), -1.35, 117.0, 4],
    [tgl(1942, 1, 25), -4.8, 116.2, 4], [tgl(1942, 1, 26), -7.15, 112.75, 4]] },
  { id: "nl-doorman", nama: "Pasukan Pemukul Gabungan ABDA (Laksamana Muda Karel Doorman): De Ruyter, Java, dan kapal-kapal Sekutu", satuan: "Armada Doorman", pihak: "belanda", jenis: "kapal", akhir: "hancur", titik: [
    [tgl(1942, 2, 2), -7.15, 112.75, 9], [tgl(1942, 2, 4), -7.4, 115.6, 9], [tgl(1942, 2, 5), -8.9, 115.75, 8], [tgl(1942, 2, 7), -7.8, 109.0, 8],
    [tgl(1942, 2, 18), -7.8, 109.0, 7], [tgl(1942, 2, 19), -8.9, 113.0, 7], [tgl(1942, 2, 19.6), -8.8, 115.4, 7], [tgl(1942, 2, 20), -8.15, 114.45, 6],
    [tgl(1942, 2, 21), -7.15, 112.75, 6], [tgl(1942, 2, 26.7), -7.15, 112.75, 14], [tgl(1942, 2, 27.3), -6.5, 112.8, 14], [tgl(1942, 2, 27.7), -5.95, 112.55, 10],
    [tgl(1942, 2, 28), -5.9, 112.2, 2]] },
  { id: "ab-houston-perth", nama: "USS Houston dan HMAS Perth", satuan: "Houston dan Perth", pihak: "amerika", jenis: "kapal", akhir: "hancur", titik: [
    [tgl(1942, 2, 27.8), -6.0, 112.4, 2], [tgl(1942, 2, 28.6), -6.08, 106.88, 2], [tgl(1942, 2, 28.9), -5.95, 106.3, 2], [tgl(1942, 3, 1), -5.9, 106.0, 2]] },
  { id: "uk-exeter", nama: "HMS Exeter, HMS Encounter, dan USS Pope", satuan: "HMS Exeter", pihak: "inggris", jenis: "kapal", akhir: "hancur", titik: [
    [tgl(1942, 2, 27.8), -6.0, 112.45, 3], [tgl(1942, 2, 28.2), -7.15, 112.75, 3], [tgl(1942, 2, 28.9), -5.6, 112.9, 3], [tgl(1942, 3, 1.5), -4.3, 111.6, 3]] },
  { id: "jp-takagi", nama: "Armada Timur Jepang (Laksamana Muda Takagi): Nachi, Haguro, Jintsu, dan kapal perusak", satuan: "Armada Takagi", pihak: "jepang", jenis: "kapal", bendera: "jepang-al", akhir: "keluar", titik: [
    [tgl(1942, 2, 23), -1.4, 117.1, 14], [tgl(1942, 2, 26), -4.6, 114.3, 14], [tgl(1942, 2, 27.6), -5.8, 112.7, 14], [tgl(1942, 2, 28.5), -5.2, 112.0, 14],
    [tgl(1942, 3, 1.5), -4.35, 111.7, 14], [tgl(1942, 3, 6), -5.15, 119.3, 14], [tgl(1942, 3, 15), 0.0, 119.6, 12], [tgl(1942, 3, 22), 5.5, 120.5, 12]] },
  { id: "jp-kurita", nama: "Armada Barat Jepang: Divisi Penjelajah 7 (Laksamana Muda Kurita)", satuan: "Armada Kurita", pihak: "jepang", jenis: "kapal", bendera: "jepang-al", akhir: "keluar", titik: [
    [tgl(1942, 2, 20), 6.0, 106.0, 12], [tgl(1942, 2, 25), 0.0, 106.5, 12], [tgl(1942, 2, 28.5), -5.4, 106.2, 12], [tgl(1942, 3, 1), -5.85, 106.05, 12],
    [tgl(1942, 3, 3), -5.3, 106.5, 12], [tgl(1942, 3, 10), 0.0, 106.5, 12], [tgl(1942, 3, 16), 5.0, 104.5, 12]] },
  { id: "jp-kidobutai", nama: "Kido Butai: armada kapal induk Jepang (Laksamana Madya Nagumo)", satuan: "Kido Butai", pihak: "jepang", jenis: "kapal-induk", bendera: "jepang-al", akhir: "keluar", titik: [
    [tgl(1942, 2, 13), 5.0, 133.0, 20], [tgl(1942, 2, 17), -4.5, 128.6, 20], [tgl(1942, 2, 19), -9.6, 129.4, 20], [tgl(1942, 2, 21), -4.2, 122.8, 20],
    [tgl(1942, 2, 25), -4.2, 122.8, 20], [tgl(1942, 2, 26.5), -8.6, 124.8, 20], [tgl(1942, 2, 28), -11.5, 118.0, 20], [tgl(1942, 3, 3), -10.6, 110.5, 20],
    [tgl(1942, 3, 5), -9.4, 109.2, 20], [tgl(1942, 3, 7), -11.2, 115.0, 20], [tgl(1942, 3, 9), -8.8, 124.5, 20], [tgl(1942, 3, 11), -4.2, 122.8, 20],
    [tgl(1942, 3, 26), -4.2, 122.8, 20], [tgl(1942, 3, 27.5), -8.6, 124.8, 20], [tgl(1942, 3, 29), -11.2, 117.5, 20], [tgl(1942, 4, 1), -10.0, 104.0, 20],
    [tgl(1942, 4, 3), -6.0, 94.5, 20]] },
  // Serangan balik Sekutu 1944–1945
  { id: "uk-cockpit", nama: "Armada Timur Inggris: HMS Illustrious dan USS Saratoga (Operasi Cockpit)", satuan: "Armada Timur Inggris", pihak: "inggris", jenis: "kapal-induk", akhir: "keluar", titik: [
    [tgl(1944, 4, 17), 3.2, 92.3, 27], [tgl(1944, 4, 19), 5.0, 94.2, 27], [tgl(1944, 4, 21), 3.2, 92.3, 27]] },
  { id: "uk-transom", nama: "Armada Timur Inggris (Operasi Transom)", satuan: "Armada Timur Inggris", pihak: "inggris", jenis: "kapal-induk", akhir: "keluar", titik: [
    [tgl(1944, 5, 15), -14.0, 111.0, 20], [tgl(1944, 5, 17), -9.9, 112.5, 20], [tgl(1944, 5, 19), -14.0, 113.5, 20]] },
  { id: "us-tf58", nama: "Gugus Tugas 58 AS: armada kapal induk cepat (Laksamana Muda Mitscher)", satuan: "Gugus Tugas 58", pihak: "amerika", jenis: "kapal-induk", akhir: "keluar", titik: [
    [tgl(1944, 4, 19), 2.5, 141.5, 40], [tgl(1944, 4, 21), -1.3, 140.9, 40], [tgl(1944, 4, 24), -1.3, 140.9, 40], [tgl(1944, 4, 26), 3.0, 141.8, 40]] },
  { id: "us-armada7", nama: "Armada Ketujuh AS (Laksamana Madya Kinkaid): gugus pendaratan amfibi", satuan: "Armada Ketujuh AS", pihak: "amerika", jenis: "kapal-angkut", akhir: "keluar", titik: [
    [tgl(1944, 4, 20), -2.4, 141.8, 60], [tgl(1944, 4, 22), -2.45, 140.78, 60], [tgl(1944, 5, 15), -2.45, 140.78, 50], [tgl(1944, 5, 17), -1.85, 139.0, 50],
    [tgl(1944, 5, 27), -1.25, 136.15, 50], [tgl(1944, 6, 30), -1.2, 136.1, 45], [tgl(1944, 7, 2), -0.95, 134.85, 45], [tgl(1944, 7, 30), -0.4, 132.05, 45],
    [tgl(1944, 8, 25), -0.9, 134.5, 45], [tgl(1944, 9, 15), 2.0, 128.4, 60], [tgl(1944, 10, 12), 5.5, 129.5, 60], [tgl(1944, 10, 17), 9.5, 126.5, 700],
    [tgl(1944, 10, 20), 11.05, 125.2, 700], [tgl(1944, 10, 28), 11.0, 125.3, 500], [tgl(1944, 12, 15), 12.3, 121.3, 120], [tgl(1945, 1, 9), 16.15, 120.3, 850],
    [tgl(1945, 1, 20), 16.15, 120.3, 400], [tgl(1945, 3, 10), 6.9, 122.1, 80], [tgl(1945, 4, 17), 7.4, 124.1, 80], [tgl(1945, 5, 1), 9.0, 127.5, 60]] },
  { id: "jp-kon", nama: "Operasi Kon: kapal perusak Jepang membawa bala bantuan ke Biak", satuan: "Kapal perusak Jepang", pihak: "jepang", jenis: "kapal", bendera: "jepang-al", akhir: "keluar", titik: [
    [tgl(1944, 6, 7), -0.85, 131.2, 6], [tgl(1944, 6, 8.9), -0.75, 135.3, 6], [tgl(1944, 6, 10), -0.9, 131.4, 5], [tgl(1944, 6, 15), 3.0, 128.6, 5]] },
  { id: "uk-meridian", nama: "Armada Pasifik Inggris (Operasi Meridian): empat kapal induk", satuan: "Armada Pasifik Inggris", pihak: "inggris", jenis: "kapal-induk", akhir: "keluar", titik: [
    [tgl(1945, 1, 20), -2.5, 94.0, 26], [tgl(1945, 1, 24), -5.3, 100.6, 26], [tgl(1945, 1, 29), -5.3, 100.6, 26], [tgl(1945, 1, 31), -8.5, 98.5, 26], [tgl(1945, 2, 2), -12.5, 100.5, 26]] },
  // Revolusi 1945–1949
  { id: "alri-banyuwangi", nama: "ALRI Pangkalan Banyuwangi menyeberangkan pasukan ke Bali", satuan: "ALRI Banyuwangi", pihak: "indonesia", jenis: "kapal", akhir: "bergabung", titik: [
    [tgl(1946, 4, 3), -8.2, 114.38], [tgl(1946, 4, 4), -8.27, 114.48], [tgl(1946, 4, 5), -8.33, 114.6]] },
  { id: "nl-km-jawa", nama: "Eskader Koninklijke Marine di perairan Jawa (antara lain HNLMS Kortenaer)", satuan: "Koninklijke Marine", pihak: "belanda", jenis: "kapal", akhir: "keluar", titik: [
    [bln(1946, 3), -6.05, 106.88, 8], [tgl(1947, 1, 3), -6.05, 106.88, 8], [tgl(1947, 1, 5), -6.55, 108.72, 8], [tgl(1947, 1, 8), -6.05, 106.88, 8],
    [tgl(1947, 7, 18), -6.6, 112.9, 12], [tgl(1947, 7, 21), -7.6, 113.95, 12], [bln(1947, 9), -6.9, 110.42, 12], [bln(1948, 1), -6.05, 106.88, 12],
    [tgl(1949, 12, 27), -6.05, 106.88, 10], [tgl(1950, 3, 15), -5.95, 105.85, 10], [tgl(1950, 4, 1), -8.5, 102.0, 10]] },
  { id: "alri-gadjahmada", nama: "RI Gadjah Mada (ALRI), dipimpin Letnan Samadikun", satuan: "RI Gadjah Mada", pihak: "indonesia", jenis: "kapal", akhir: "hancur", titik: [
    [tgl(1947, 1, 4), -6.72, 108.57, 1], [tgl(1947, 1, 5), -6.57, 108.7, 1]] },
  { id: "nl-banckert", nama: "HNLMS Banckert di perairan Sumatra Barat", satuan: "HNLMS Banckert", pihak: "belanda", jenis: "kapal", akhir: "bergabung", titik: [
    [tgl(1947, 4, 9), -0.95, 100.3, 1], [tgl(1947, 4, 12), 1.68, 98.7, 1], [tgl(1947, 4, 15), -0.95, 100.3, 1]] },
  { id: "alri-sibolga", nama: "Kapal-kapal ALRI di Teluk Tapian Nauli, Sibolga", satuan: "ALRI Sibolga", pihak: "indonesia", jenis: "kapal", akhir: "bergabung", titik: [
    [tgl(1947, 4, 10), 1.74, 98.77], [tgl(1947, 4, 12), 1.72, 98.74], [tgl(1947, 4, 20), 1.74, 98.77]] },
  // 1950–1966
  { id: "alri-senopati", nama: "Armada ALRI dalam Operasi Senopati", satuan: "Armada Senopati", pihak: "indonesia", jenis: "kapal-angkut", akhir: "bergabung", titik: [
    [tgl(1950, 7, 1), -7.15, 112.75, 10], [tgl(1950, 7, 6), -5.15, 119.35, 10], [tgl(1950, 7, 13), -3.3, 127.0, 10], [tgl(1950, 9, 25), -3.45, 127.7, 12],
    [tgl(1950, 9, 28), -3.52, 128.3, 12], [tgl(1950, 11, 3), -3.72, 128.15, 12], [tgl(1950, 11, 20), -3.72, 128.15, 8], [bln(1951, 1), -7.15, 112.75, 8]] },
  { id: "alri-17agustus", nama: "Gugus Tugas Amfibi ALRI, Operasi 17 Agustus", satuan: "Armada 17 Agustus", pihak: "indonesia", jenis: "kapal-angkut", akhir: "bergabung", titik: [
    [tgl(1958, 4, 12), -6.05, 106.88, 20], [tgl(1958, 4, 13), -5.95, 105.85, 20], [tgl(1958, 4, 14.5), -5.0, 102.4, 20], [tgl(1958, 4, 16), -2.4, 99.9, 20],
    [tgl(1958, 4, 17), -0.95, 100.28, 20], [tgl(1958, 5, 5), -0.95, 100.28, 14], [tgl(1958, 5, 8), -5.0, 102.4, 14], [tgl(1958, 5, 12), -6.05, 106.88, 14]] },
  { id: "alri-merdeka", nama: "Gugus Tugas ALRI, Operasi Merdeka", satuan: "Armada Operasi Merdeka", pihak: "indonesia", jenis: "kapal-angkut", akhir: "bergabung", titik: [
    [tgl(1958, 6, 10), 0.6, 122.95, 12], [tgl(1958, 6, 13), 0.95, 122.85, 12], [tgl(1958, 6, 17), 1.6, 123.3, 12], [tgl(1958, 6, 24), 2.05, 124.45, 12],
    [tgl(1958, 6, 26), 1.53, 124.8, 12], [tgl(1958, 7, 10), 1.53, 124.8, 10], [tgl(1958, 7, 20), 1.42, 125.22, 10], [bln(1958, 9), 1.42, 125.22, 10]] },
  { id: "alri-tjakra", nama: "Kapal selam ALRI dalam Operasi Tjakra (antara lain RI Tjandrasa)", satuan: "Kapal selam ALRI", pihak: "indonesia", jenis: "kapal-selam", akhir: "bergabung", titik: [
    [tgl(1962, 8, 2), 1.42, 125.22, 1], [tgl(1962, 8, 7), 0.6, 133.0, 1], [tgl(1962, 8, 11), -2.3, 140.3, 1], [tgl(1962, 8, 15), 0.6, 135.0, 1], [tgl(1962, 8, 22), 1.42, 125.22, 1]] },
  { id: "uk-victorious", nama: "Kapal induk HMS Victorious dan kapal-kapal pengawalnya", satuan: "HMS Victorious", pihak: "inggris", jenis: "kapal-induk", akhir: "keluar", titik: [
    [tgl(1964, 8, 24), 1.3, 104.1, 4], [tgl(1964, 8, 26), -2.0, 106.6, 4], [tgl(1964, 8, 28), -5.95, 105.85, 4], [tgl(1964, 8, 30), -9.5, 103.5, 4]] },
  { id: "uk-selat-singapura", nama: "Kapal penyapu ranjau dan patroli Inggris dan Malaysia di Selat Singapura", satuan: "Patroli Selat Singapura", pihak: "inggris", jenis: "kapal", akhir: "keluar", titik: [
    [tgl(1963, 9, 20), 1.2, 103.95, 10], [tgl(1966, 8, 11), 1.22, 104.15, 10], [bln(1966, 10), 1.22, 104.15, 10], [bln(1966, 11), 4.5, 105.5, 10]] },
  { id: "alri-riau", nama: "Gugus tempur ALRI di Kepulauan Riau", satuan: "ALRI Riau", pihak: "indonesia", jenis: "kapal", akhir: "bergabung", titik: [
    [bln(1963, 10), 0.92, 104.45, 8], [tgl(1966, 8, 11), 0.92, 104.45, 8], [bln(1966, 10), 0.92, 104.45, 8]] },

  // ——— Biak, Mei – Agustus 1944, per resimen ———
  { id: "us-162", nama: "Resimen Infanteri 162 AS (Divisi 41): Salamaua, Biak, Zamboanga", satuan: "Resimen 162 AS", pihak: "amerika", jenis: "infanteri", eselon: "resimen", akhir: "bergabung", titik: [
    [tgl(1943, 6, 30), -7.33, 147.13, 4000], [tgl(1943, 8, 15), -7.1, 147.05, 3800], [tgl(1943, 9, 11), -7.05, 147.05, 3700],
    [tgl(1943, 10, 1), -17.9, 146.0, 3700], [tgl(1944, 4, 12), -17.9, 146.0, 4000], [tgl(1944, 4, 22), -2.6, 140.75, 4000], [tgl(1944, 5, 20), -2.6, 140.75, 4000],
    [tgl(1944, 5, 26), -1.3, 136.45, 4000], [tgl(1944, 5, 27), -1.15, 136.25, 4000], [tgl(1944, 5, 29), -1.18, 136.16, 3800], [tgl(1944, 6, 1), -1.16, 136.21, 3700],
    [tgl(1944, 6, 10), -1.18, 136.15, 3600], [tgl(1944, 7, 22), -1.17, 136.18, 3300], [tgl(1944, 8, 20), -1.17, 136.15, 3300], [tgl(1945, 1, 25), -1.17, 136.15, 3300],
    [tgl(1945, 3, 8), 6.0, 122.5, 3300], [tgl(1945, 3, 10), 6.9, 122.08, 3300], [tgl(1945, 4, 30), 6.95, 122.1, 3200],
    [tgl(1945, 6, 15), 6.95, 122.1, 3200]] },
  { id: "us-186", nama: "Resimen Infanteri 186 AS (Divisi 41): Biak, Palawan, Davao", satuan: "Resimen 186 AS", pihak: "amerika", jenis: "infanteri", eselon: "resimen", akhir: "bergabung", titik: [
    [tgl(1944, 5, 26), -1.3, 136.4, 4000], [tgl(1944, 5, 27), -1.15, 136.24, 4000], [tgl(1944, 6, 2), -1.15, 136.15, 3900], [tgl(1944, 6, 7), -1.19, 136.11, 3800],
    [tgl(1944, 6, 22), -1.165, 136.075, 3600], [tgl(1944, 6, 28), -1.17, 136.02, 3550], [tgl(1944, 7, 22), -1.17, 136.03, 3500], [tgl(1945, 1, 25), -1.17, 136.05, 3500],
    [tgl(1945, 2, 26), 8.0, 118.0, 3500], [tgl(1945, 2, 28), 9.74, 118.73, 3500], [tgl(1945, 4, 23), 9.74, 118.73, 3450],
    [tgl(1945, 5, 3), 7.07, 125.61, 3400], [tgl(1945, 7, 1), 7.1, 125.5, 3300]] },
  { id: "jp-biak-tank", nama: "Kompi tank Resimen 222 Jepang (tank ringan Tipe 95)", satuan: "Tank Jepang Biak", pihak: "jepang", jenis: "lapis-baja", eselon: "kompi", akhir: "hancur", titik: [
    [tgl(1944, 5, 20), -1.17, 136.1, 9], [tgl(1944, 5, 27), -1.17, 136.1, 9], [tgl(1944, 5, 29), -1.18, 136.16, 2]] },
  { id: "jp-ibdi", nama: "Kantong pertahanan Jepang di Ibdi", satuan: "Kantong Ibdi", pihak: "jepang", jenis: "infanteri", eselon: "batalion", akhir: "hancur", titik: [
    [tgl(1944, 5, 29), -1.17, 136.18, 800], [tgl(1944, 6, 20), -1.17, 136.18, 600], [tgl(1944, 7, 22), -1.17, 136.18, 50]] },

  // ——— Pertempuran Lima Hari di Semarang, 14–19 Oktober 1945 ———
  { id: "smg-kido", nama: "Batalion Kido Butai (Mayor Kido Shinichiro) dari tangsi Jatingaleh", satuan: "Btl. Kido", pihak: "jepang", jenis: "infanteri", eselon: "batalion", akhir: "menyerah", titik: [
    [tgl(1945, 10, 1), -7.035, 110.42, 1500], [tgl(1945, 10, 14.8), -7.035, 110.42, 1500], [tgl(1945, 10, 15.3), -7.0, 110.415, 1500], [tgl(1945, 10, 16), -6.985, 110.41, 1450],
    [tgl(1945, 10, 18), -6.99, 110.42, 1400], [tgl(1945, 10, 20), -7.0, 110.42, 1400], [tgl(1945, 10, 31), -7.0, 110.42, 1400]] },
  { id: "smg-jepang-kota", nama: "Kempeitai dan pasukan Jepang di kota bawah dan pelabuhan Semarang", satuan: "Jepang (kota)", pihak: "jepang", jenis: "infanteri", eselon: "kompi", akhir: "menyerah", titik: [
    [tgl(1945, 10, 1), -6.965, 110.42, 400], [tgl(1945, 10, 15), -6.965, 110.42, 400], [tgl(1945, 10, 17), -6.975, 110.415, 350], [tgl(1945, 10, 31), -6.975, 110.415, 350]] },
  { id: "smg-tkr", nama: "BKR/TKR Semarang", satuan: "TKR Semarang", pihak: "indonesia", jenis: "infanteri", eselon: "batalion", akhir: "bergabung", titik: [
    [tgl(1945, 10, 1), -6.99, 110.42], [tgl(1945, 10, 14), -6.99, 110.42], [tgl(1945, 10, 15.5), -6.995, 110.415], [tgl(1945, 10, 17), -7.02, 110.43],
    [tgl(1945, 10, 19), -7.06, 110.41], [tgl(1945, 10, 26), -7.14, 110.41], [bln(1945, 12), -7.14, 110.41]] },
  { id: "smg-amri", nama: "Angkatan Muda Republik Indonesia (AMRI) dan pemuda kampung Semarang", satuan: "AMRI", pihak: "indonesia", jenis: "laskar", eselon: "resimen", akhir: "bergabung", titik: [
    [tgl(1945, 10, 1), -6.975, 110.4], [tgl(1945, 10, 14), -6.98, 110.4], [tgl(1945, 10, 15.5), -6.984, 110.41], [tgl(1945, 10, 17), -6.99, 110.405],
    [tgl(1945, 10, 19), -7.03, 110.39], [tgl(1945, 10, 26), -7.1, 110.38], [bln(1945, 12), -7.1, 110.38]] },
  { id: "smg-polisi", nama: "Polisi Istimewa Semarang", satuan: "Polisi Istimewa", pihak: "indonesia", jenis: "infanteri", eselon: "kompi", akhir: "bergabung", titik: [
    [tgl(1945, 10, 1), -6.97, 110.425], [tgl(1945, 10, 15), -6.972, 110.425], [tgl(1945, 10, 17), -6.98, 110.43], [tgl(1945, 10, 19), -7.02, 110.45], [bln(1945, 12), -7.02, 110.45]] },

  // ——— Magelang dan Palagan Ambarawa, 20 Oktober – 15 Desember 1945 ———
  { id: "amb-310gr", nama: "Batalion 3, Resimen Gurkha 10 dan pasukan Sekutu (Brigadir Bethell)", satuan: "Btl. 3/10 Gurkha", pihak: "inggris", jenis: "infanteri", eselon: "batalion", bendera: "india", akhir: "keluar", titik: [
    [tgl(1945, 10, 19), -6.9, 110.42, 900], [tgl(1945, 10, 20), -6.99, 110.42, 900], [tgl(1945, 10, 26), -7.48, 110.22, 900], [tgl(1945, 11, 2), -7.48, 110.22, 880],
    [tgl(1945, 11, 21), -7.48, 110.22, 850], [tgl(1945, 11, 22), -7.32, 110.32, 850], [tgl(1945, 11, 23), -7.26, 110.4, 830], [tgl(1945, 12, 12), -7.26, 110.4, 780],
    [tgl(1945, 12, 15), -7.14, 110.41, 760], [tgl(1945, 12, 17), -6.99, 110.42, 760], [tgl(1946, 5, 15), -6.99, 110.42, 760], [tgl(1946, 5, 25), -5.0, 108.0, 760],
    [tgl(1946, 6, 5), -2.0, 96.0, 760]] },
  { id: "amb-sekutu", nama: "Pasukan Sekutu dan NICA di Ambarawa (artileri, tank, dan bekas tawanan Belanda yang dipersenjatai)", satuan: "Sekutu Ambarawa", pihak: "inggris", jenis: "artileri", eselon: "kompi", bendera: "india", akhir: "keluar", titik: [
    [tgl(1945, 10, 22), -6.99, 110.42], [tgl(1945, 11, 1), -7.26, 110.4], [tgl(1945, 12, 12), -7.26, 110.4], [tgl(1945, 12, 15), -7.14, 110.41], [tgl(1945, 12, 17), -6.99, 110.42],
    [tgl(1946, 5, 15), -6.99, 110.42], [tgl(1946, 5, 25), -5.0, 108.2], [tgl(1946, 6, 5), -2.0, 96.2]] },
  { id: "amb-kedu", nama: "Resimen Kedu Tengah (Letkol M. Sarbini)", satuan: "Resimen Kedu Tengah", pihak: "indonesia", jenis: "infanteri", eselon: "resimen", akhir: "bergabung", titik: [
    [tgl(1945, 10, 20), -7.5, 110.25], [tgl(1945, 10, 28), -7.46, 110.23], [tgl(1945, 11, 21), -7.45, 110.24], [tgl(1945, 11, 23), -7.33, 110.32],
    [tgl(1945, 12, 12), -7.28, 110.36], [tgl(1945, 12, 15), -7.26, 110.4], [bln(1946, 2), -7.48, 110.22]] },
  { id: "amb-banyumas", nama: "Resimen Banyumas, Divisi V (Kolonel Soedirman)", satuan: "Resimen Banyumas", pihak: "indonesia", jenis: "infanteri", eselon: "resimen", akhir: "bergabung", titik: [
    [tgl(1945, 11, 15), -7.42, 109.23], [tgl(1945, 11, 22), -7.4, 110.0], [tgl(1945, 11, 26), -7.29, 110.36], [tgl(1945, 12, 11), -7.3, 110.37],
    [tgl(1945, 12, 12), -7.27, 110.39], [tgl(1945, 12, 15), -7.26, 110.4], [bln(1946, 2), -7.42, 109.23]] },
  { id: "amb-isdiman", nama: "Batalion Letkol Isdiman (Resimen Banyumas)", satuan: "Btl. Isdiman", pihak: "indonesia", jenis: "infanteri", eselon: "batalion", akhir: "bergabung", titik: [
    [tgl(1945, 11, 18), -7.42, 109.23], [tgl(1945, 11, 23), -7.35, 110.25], [tgl(1945, 11, 26), -7.29, 110.355], [tgl(1945, 12, 12), -7.28, 110.38], [tgl(1945, 12, 16), -7.29, 110.37]] },
  { id: "amb-yogya", nama: "Resimen Yogyakarta dan laskar dari Yogyakarta", satuan: "Resimen Yogyakarta", pihak: "indonesia", jenis: "infanteri", eselon: "resimen", akhir: "bergabung", titik: [
    [tgl(1945, 11, 20), -7.8, 110.36], [tgl(1945, 11, 26), -7.45, 110.4], [tgl(1945, 12, 11), -7.31, 110.42], [tgl(1945, 12, 12), -7.27, 110.41],
    [tgl(1945, 12, 15), -7.25, 110.41], [bln(1946, 2), -7.8, 110.36]] },
  { id: "amb-salatiga", nama: "TKR dan laskar dari Salatiga dan Solo", satuan: "TKR Salatiga", pihak: "indonesia", jenis: "laskar", eselon: "batalion", akhir: "bergabung", titik: [
    [tgl(1945, 11, 22), -7.33, 110.5], [tgl(1945, 12, 11), -7.27, 110.45], [tgl(1945, 12, 12), -7.255, 110.42], [tgl(1945, 12, 16), -7.2, 110.42], [bln(1946, 2), -7.33, 110.5]] },

  // ——— Medan Area, Oktober 1945 – 1947 ———
  { id: "mdn-26div", nama: "Brigade Inggris-India di Medan (Divisi 26 India, Brigadir T.E.D. Kelly) bersama NICA", satuan: "Brigade Medan", pihak: "inggris", jenis: "infanteri", eselon: "brigade", bendera: "india", akhir: "keluar", titik: [
    [tgl(1945, 10, 9), 4.2, 98.9, 3000], [tgl(1945, 10, 10), 3.78, 98.69, 3000], [tgl(1945, 10, 12), 3.59, 98.67, 3000], [tgl(1945, 12, 10), 3.6, 98.7, 3000],
    [tgl(1946, 4, 10), 3.58, 98.72, 2900], [bln(1946, 10), 3.59, 98.67, 2900], [tgl(1946, 11, 28), 3.78, 98.69, 2900], [tgl(1946, 12, 5), 5.5, 97.0, 2900]] },
  { id: "mdn-tkr", nama: "TKR Divisi IV dan Resimen Medan (Achmad Tahir)", satuan: "TKR Medan", pihak: "indonesia", jenis: "infanteri", eselon: "resimen", akhir: "bergabung", titik: [
    [tgl(1945, 10, 10), 3.58, 98.66], [tgl(1945, 10, 13), 3.585, 98.665], [tgl(1945, 12, 10), 3.56, 98.7], [tgl(1946, 4, 10), 3.5, 98.8],
    [bln(1946, 6), 3.33, 99.16], [bln(1947, 7), 3.33, 99.16], [tgl(1947, 8, 5), 2.96, 99.06]] },
  { id: "mdn-laskar", nama: "Resimen Laskar Rakyat Medan Area (Pesindo, Napindo, Hizbullah)", satuan: "Laskar Medan Area", pihak: "indonesia", jenis: "laskar", eselon: "resimen", akhir: "bergabung", titik: [
    [tgl(1945, 10, 10), 3.6, 98.69], [tgl(1945, 10, 13), 3.59, 98.68], [tgl(1945, 12, 10), 3.62, 98.74], [tgl(1946, 4, 10), 3.6, 98.78],
    [bln(1946, 8), 3.6, 98.76], [bln(1947, 7), 3.6, 98.76], [tgl(1947, 7, 28), 3.33, 99.16]] },

  // ——— Bandung Lautan Api, 24 Maret 1946 ———
  { id: "bdg-inggris", nama: "Brigade Inggris-India di Bandung (Divisi 23 India)", satuan: "Brigade Bandung", pihak: "inggris", jenis: "infanteri", eselon: "brigade", bendera: "india", akhir: "keluar", titik: [
    [tgl(1945, 10, 12), -6.9, 107.6, 2500], [bln(1946, 3), -6.9, 107.6, 2500], [tgl(1946, 3, 25), -6.93, 107.61, 2500], [bln(1946, 10), -6.92, 107.61, 2500],
    [tgl(1946, 11, 20), -6.2, 106.85, 2500], [tgl(1946, 11, 30), -3.0, 100.0, 2500]] },
  { id: "bdg-tri", nama: "Divisi III TRI (Kolonel A.H. Nasution)", satuan: "Divisi III TRI", pihak: "indonesia", jenis: "infanteri", eselon: "divisi", akhir: "bergabung", titik: [
    [bln(1946, 3), -6.94, 107.61], [tgl(1946, 3, 24), -6.95, 107.61], [tgl(1946, 3, 25), -7.03, 107.62], [tgl(1946, 3, 28), -7.04, 107.7], [bln(1947, 7), -7.04, 107.7]] },
  { id: "bdg-mp3", nama: "Laskar Majelis Persatuan Perjuangan Priangan (MP3)", satuan: "Laskar MP3", pihak: "indonesia", jenis: "laskar", eselon: "resimen", akhir: "bergabung", titik: [
    [bln(1946, 3), -6.945, 107.6], [tgl(1946, 3, 24), -6.95, 107.6], [tgl(1946, 3, 25), -7.02, 107.55], [tgl(1946, 3, 28), -7.03, 107.52], [bln(1947, 7), -7.03, 107.52]] },
  { id: "bdg-toha", nama: "Pasukan Barisan Rakyat Indonesia (Muhammad Toha) di Dayeuhkolot", satuan: "Pasukan Toha", pihak: "indonesia", jenis: "laskar", eselon: "peleton", akhir: "hancur", titik: [
    [tgl(1946, 7, 1), -7.03, 107.62], [tgl(1946, 7, 10), -6.995, 107.63]] },

  // ——— Puputan Margarana, 20 November 1946 ———
  { id: "bali-ciungwanara", nama: "Pasukan Ciung Wanara (Letkol I Gusti Ngurah Rai)", satuan: "Ciung Wanara", pihak: "indonesia", jenis: "infanteri", eselon: "kompi", akhir: "hancur", titik: [
    [tgl(1946, 4, 5), -8.33, 114.6, 200], [bln(1946, 5), -8.3, 115.1, 200], [bln(1946, 7), -8.34, 115.45, 200], [bln(1946, 10), -8.4, 115.2, 150],
    [tgl(1946, 11, 18), -8.45, 115.16, 96], [tgl(1946, 11, 20), -8.47, 115.17, 96]] },
  { id: "bali-knil", nama: "Pasukan KNIL dan NICA di Bali, didukung pesawat", satuan: "KNIL Bali", pihak: "belanda", jenis: "infanteri", eselon: "batalion", akhir: "bergabung", titik: [
    [bln(1946, 3), -8.65, 115.22], [bln(1946, 7), -8.5, 115.35], [tgl(1946, 11, 19), -8.54, 115.12], [tgl(1946, 11, 20), -8.475, 115.165], [bln(1946, 12), -8.54, 115.12]] },

  // ——— Pertempuran Lima Hari Lima Malam di Palembang, 1–5 Januari 1947 ———
  { id: "plg-nl", nama: "Pasukan Belanda di Palembang (KNIL dan Koninklijke Landmacht)", satuan: "Belanda Palembang", pihak: "belanda", jenis: "infanteri", eselon: "brigade", akhir: "bergabung", titik: [
    [bln(1946, 11), -2.985, 104.745, 2500], [tgl(1947, 1, 1), -2.985, 104.745, 2500], [tgl(1947, 1, 3), -2.99, 104.755, 2400], [tgl(1947, 1, 6), -2.99, 104.755, 2350],
    [bln(1947, 7), -2.99, 104.755, 2350]] },
  { id: "plg-kapal", nama: "Kapal-kapal Belanda di Sungai Musi", satuan: "Kapal Belanda (Musi)", pihak: "belanda", jenis: "kapal", akhir: "bergabung", titik: [
    [tgl(1946, 12, 30), -2.9, 104.95, 3], [tgl(1947, 1, 1), -2.995, 104.79, 3], [tgl(1947, 1, 6), -2.995, 104.79, 3], [bln(1947, 2), -2.9, 104.95, 3]] },
  { id: "plg-tri", nama: "Divisi II TRI Sumatra Selatan (Kolonel Bambang Utoyo)", satuan: "Divisi II TRI", pihak: "indonesia", jenis: "infanteri", eselon: "divisi", akhir: "bergabung", titik: [
    [bln(1946, 11), -2.995, 104.765], [tgl(1947, 1, 1), -2.995, 104.765], [tgl(1947, 1, 3), -2.993, 104.76], [tgl(1947, 1, 6), -3.0, 104.77],
    [tgl(1947, 1, 10), -3.15, 104.72], [bln(1947, 7), -3.15, 104.72]] },
  { id: "plg-laskar", nama: "Laskar Napindo, Pesindo, dan Hizbullah Palembang", satuan: "Laskar Palembang", pihak: "indonesia", jenis: "laskar", eselon: "resimen", akhir: "bergabung", titik: [
    [bln(1946, 11), -2.975, 104.75], [tgl(1947, 1, 1), -2.978, 104.75], [tgl(1947, 1, 4), -3.0, 104.78], [tgl(1947, 1, 10), -3.1, 104.85], [bln(1947, 7), -3.1, 104.85]] },

  // ——— Serangan Umum 1 Maret 1949 di Yogyakarta, per sektor ———
  { id: "su-barat", nama: "Sektor Barat Serangan Umum (Mayor Ventje Sumual)", satuan: "Sektor Barat", pihak: "indonesia", jenis: "infanteri", eselon: "batalion", akhir: "bergabung", titik: [
    [tgl(1949, 2, 28), -7.77, 110.29], [tgl(1949, 3, 1.25), -7.79, 110.34], [tgl(1949, 3, 1.35), -7.795, 110.36], [tgl(1949, 3, 1.5), -7.795, 110.36], [tgl(1949, 3, 2), -7.77, 110.29]] },
  { id: "su-selatan", nama: "Sektor Selatan dan Timur Serangan Umum (Mayor Sardjono)", satuan: "Sektor Selatan-Timur", pihak: "indonesia", jenis: "infanteri", eselon: "batalion", akhir: "bergabung", titik: [
    [tgl(1949, 2, 28), -7.89, 110.36], [tgl(1949, 3, 1.25), -7.82, 110.37], [tgl(1949, 3, 1.35), -7.805, 110.37], [tgl(1949, 3, 1.5), -7.805, 110.37], [tgl(1949, 3, 2), -7.89, 110.36]] },
  { id: "su-utara", nama: "Sektor Utara Serangan Umum (Mayor Kusno)", satuan: "Sektor Utara", pihak: "indonesia", jenis: "infanteri", eselon: "batalion", akhir: "bergabung", titik: [
    [tgl(1949, 2, 28), -7.7, 110.38], [tgl(1949, 3, 1.25), -7.77, 110.37], [tgl(1949, 3, 1.35), -7.785, 110.367], [tgl(1949, 3, 1.5), -7.785, 110.367], [tgl(1949, 3, 2), -7.7, 110.38]] },
  { id: "su-kota", nama: "Sektor Kota Serangan Umum (Letnan Amir Murtono dan Letnan Masduki)", satuan: "Sektor Kota", pihak: "indonesia", jenis: "infanteri", eselon: "kompi", akhir: "bergabung", titik: [
    [tgl(1949, 2, 28), -7.8, 110.375], [tgl(1949, 3, 1.25), -7.8, 110.37], [tgl(1949, 3, 1.35), -7.8, 110.366], [tgl(1949, 3, 1.5), -7.8, 110.366], [tgl(1949, 3, 2), -7.81, 110.38]] },
  { id: "su-magelang", nama: "Pasukan bantuan Belanda dari Magelang", satuan: "Bantuan Belanda", pihak: "belanda", jenis: "lapis-baja", eselon: "batalion", akhir: "bergabung", titik: [
    [tgl(1949, 3, 1.3), -7.48, 110.22], [tgl(1949, 3, 1.5), -7.77, 110.36], [tgl(1949, 3, 1.6), -7.795, 110.365], [tgl(1949, 3, 5), -7.795, 110.365]] },

  // ——— Serangan Umum Empat Hari di Surakarta, 7–10 Agustus 1949 ———
  { id: "slo-riyadi", nama: "Brigade V/Panembahan Senopati (Letkol Slamet Riyadi)", satuan: "Brigade Slamet Riyadi", pihak: "indonesia", jenis: "infanteri", eselon: "brigade", akhir: "bergabung", titik: [
    [tgl(1949, 8, 1), -7.68, 110.76], [tgl(1949, 8, 7), -7.6, 110.8], [tgl(1949, 8, 8), -7.575, 110.815], [tgl(1949, 8, 10), -7.575, 110.815],
    [tgl(1949, 8, 12), -7.6, 110.8], [tgl(1949, 12, 12), -7.57, 110.82]] },
  { id: "slo-tp", nama: "Detasemen II Brigade 17 Tentara Pelajar (Mayor Achmadi)", satuan: "Tentara Pelajar", pihak: "indonesia", jenis: "laskar", eselon: "batalion", akhir: "bergabung", titik: [
    [tgl(1949, 8, 1), -7.5, 110.9], [tgl(1949, 8, 7), -7.55, 110.84], [tgl(1949, 8, 8), -7.565, 110.825], [tgl(1949, 8, 10), -7.565, 110.825], [tgl(1949, 8, 12), -7.55, 110.84],
    [tgl(1949, 12, 12), -7.57, 110.82]] },
  { id: "slo-nl", nama: "Garnisun Belanda di Surakarta", satuan: "Garnisun Surakarta", pihak: "belanda", jenis: "infanteri", eselon: "brigade", akhir: "keluar", titik: [
    [tgl(1948, 12, 19), -6.99, 110.42], [tgl(1948, 12, 20), -7.33, 110.5], [tgl(1948, 12, 20.6), -7.53, 110.6], [tgl(1948, 12, 21), -7.57, 110.82], [tgl(1949, 8, 7), -7.57, 110.82], [tgl(1949, 8, 11), -7.57, 110.82], [tgl(1949, 12, 12), -7.57, 110.82], [tgl(1949, 12, 15), -6.99, 110.42],
    [bln(1950, 2), -6.99, 110.42], [tgl(1950, 2, 15), -5.0, 108.0], [tgl(1950, 3, 1), -3.0, 95.0]] },
  ...PASUKAN_UDARA,
  ...PASUKAN_PASIFIK,
  ...PASUKAN_TIMOR,
  ...PASUKAN_PAPUA42,
  ...PASUKAN_SOLOMON,
];

/** Pertempuran dan pendaratan: kabar dan penanda muncul saat pasukannya tiba di titik itu. */
export const BENTROK_MERDEKA: Bentrok[] = [
  // Malaya, Kalimantan, Sulawesi, Maluku
  { id: "b-kotabharu", waktu: tgl(1941, 12, 8), lat: 6.13, lng: 102.24, nama: "Divisi 18 Jepang mendarat di Kota Bharu" },
  { id: "b-jitra", waktu: tgl(1941, 12, 12), lat: 6.27, lng: 100.42, nama: "Pertempuran Jitra" },
  { id: "b-miri", waktu: tgl(1941, 12, 16), lat: 4.4, lng: 114.0, nama: "Detasemen Kawaguchi mendarat di Miri" },
  { id: "b-kuching", waktu: tgl(1941, 12, 24), lat: 1.55, lng: 110.35, nama: "Jepang merebut Kuching" },
  { id: "b-kampar", waktu: tgl(1941, 12, 30), lat: 4.3, lng: 101.15, nama: "Pertempuran Kampar" },
  { id: "b-slim", waktu: tgl(1942, 1, 7), lat: 3.83, lng: 101.4, nama: "Pertempuran Sungai Slim" },
  { id: "b-tarakan42", waktu: tgl(1942, 1, 11), lat: 3.3, lng: 117.6, nama: "Pertempuran Tarakan: KNIL menyerah esok harinya" },
  { id: "b-kema", waktu: tgl(1942, 1, 11), lat: 1.36, lng: 125.07, nama: "AL Jepang mendarat di Kema dan Manado" },
  { id: "b-langoan", waktu: tgl(1942, 1, 11), lat: 1.18, lng: 124.83, nama: "Pasukan payung pertama Jepang diterjunkan di Langoan" },
  { id: "b-kl", waktu: tgl(1942, 1, 11), lat: 3.14, lng: 101.69, nama: "Kuala Lumpur jatuh" },
  { id: "b-gemas", waktu: tgl(1942, 1, 14), lat: 2.58, lng: 102.61, nama: "Divisi 8 Australia menyergap di Gemas" },
  { id: "b-muar", waktu: tgl(1942, 1, 16), lat: 2.05, lng: 102.57, nama: "Pertempuran Muar" },
  { id: "b-gorontalo", waktu: tgl(1942, 1, 23), lat: 0.54, lng: 123.06, nama: "Nani Wartabone mengibarkan Merah Putih di Gorontalo", lama: 6 / 372 },
  { id: "b-balikpapan42", waktu: tgl(1942, 1, 24), lat: -1.27, lng: 116.83, nama: "Detasemen Sakaguchi merebut Balikpapan" },
  { id: "b-kendari", waktu: tgl(1942, 1, 24), lat: -3.97, lng: 122.51, nama: "Jepang merebut lapangan terbang Kendari" },
  { id: "b-pontianak", waktu: tgl(1942, 1, 29), lat: 0.03, lng: 109.33, nama: "Jepang memasuki Pontianak" },
  { id: "b-ambon", waktu: tgl(1942, 1, 30), lat: -3.6, lng: 128.1, nama: "Detasemen Ito mendarat di Ambon" },
  { id: "b-laha", waktu: tgl(1942, 2, 3), lat: -3.71, lng: 128.09, nama: "Gull Force menyerah di Laha" },
  { id: "b-johor", waktu: tgl(1942, 2, 8), lat: 1.43, lng: 103.7, nama: "Jepang menyeberangi Selat Johor" },
  { id: "b-makassar", waktu: tgl(1942, 2, 9), lat: -5.14, lng: 119.42, nama: "Jepang mendarat di Makassar" },
  { id: "b-banjarmasin", waktu: tgl(1942, 2, 10), lat: -3.32, lng: 114.59, nama: "Batalion Kanai merebut Banjarmasin" },
  { id: "b-palembang", waktu: tgl(1942, 2, 14), lat: -2.9, lng: 104.7, nama: "Pasukan payung Jepang di Pangkalan Benteng dan Pladju" },
  { id: "b-singapura", waktu: tgl(1942, 2, 15), lat: 1.3, lng: 103.84, nama: "Singapura menyerah", lama: 4 / 372 },
  { id: "b-musi", waktu: tgl(1942, 2, 15), lat: -2.3, lng: 104.95, nama: "Divisi 38 masuk lewat muara Musi" },
  { id: "b-sanur", waktu: tgl(1942, 2, 19), lat: -8.68, lng: 115.26, nama: "Jepang mendarat di Sanur, Bali" },
  { id: "b-badung", waktu: tgl(1942, 2, 19.5), lat: -8.8, lng: 115.45, nama: "Pertempuran Selat Badung" },
  { id: "b-kupang", waktu: tgl(1942, 2, 20), lat: -10.25, lng: 123.72, nama: "Detasemen Ito mendarat di Timor" },
  { id: "b-dili", waktu: tgl(1942, 2, 20), lat: -8.55, lng: 125.58, nama: "Jepang mendarat di Dili" },
  { id: "b-usapa", waktu: tgl(1942, 2, 23), lat: -10.06, lng: 123.84, nama: "Batalion 2/40 menyerah di Usapa Besar" },
  { id: "b-seulimeum", waktu: tgl(1942, 2, 23), lat: 5.37, lng: 95.57, nama: "Pemuda PUSA bangkit di Seulimeum" },
  { id: "b-lautjawa", waktu: tgl(1942, 2, 27), lat: -5.9, lng: 112.6, nama: "Pertempuran Laut Jawa", lama: 2 / 372 },
  // Jawa
  { id: "b-selatsunda", waktu: tgl(1942, 3, 1), lat: -5.9, lng: 105.95, nama: "Pertempuran Selat Sunda" },
  { id: "b-merak", waktu: tgl(1942, 3, 1.1), lat: -6.0, lng: 106.12, nama: "Divisi 2 mendarat di Merak dan Teluk Banten" },
  { id: "b-eretan", waktu: tgl(1942, 3, 1.15), lat: -6.31, lng: 108.04, nama: "Detasemen Shoji mendarat di Eretan Wetan" },
  { id: "b-kragan", waktu: tgl(1942, 3, 1.2), lat: -6.66, lng: 111.45, nama: "Divisi 48 dan Detasemen Sakaguchi mendarat di Kragan" },
  { id: "b-kalijati", waktu: tgl(1942, 3, 1.6), lat: -6.53, lng: 107.66, nama: "Detasemen Shoji merebut lapangan terbang Kalijati" },
  { id: "b-kalijati-balas", waktu: tgl(1942, 3, 3), lat: -6.6, lng: 107.7, nama: "Serangan balik KNIL ke Kalijati gagal" },
  { id: "b-leuwiliang", waktu: tgl(1942, 3, 4), lat: -6.57, lng: 106.63, nama: "Pertempuran Leuwiliang: Blackforce menahan Divisi 2" },
  { id: "b-batavia", waktu: tgl(1942, 3, 5), lat: -6.17, lng: 106.83, nama: "Batavia diduduki Jepang" },
  { id: "b-solo", waktu: tgl(1942, 3, 5), lat: -7.57, lng: 110.82, nama: "Detasemen Sakaguchi memasuki Surakarta" },
  { id: "b-ciater", waktu: tgl(1942, 3, 5.5), lat: -6.73, lng: 107.65, nama: "Pertempuran Ciater" },
  { id: "b-lembang", waktu: tgl(1942, 3, 7), lat: -6.81, lng: 107.62, nama: "Jepang menembus Lembang, Bandung terancam" },
  { id: "b-surabaya42", waktu: tgl(1942, 3, 8), lat: -7.25, lng: 112.75, nama: "Divisi 48 memasuki Surabaya" },
  { id: "b-cilacap", waktu: tgl(1942, 3, 8), lat: -7.72, lng: 109.0, nama: "Detasemen Sakaguchi merebut Cilacap" },
  { id: "b-kalijati-menyerah", waktu: tgl(1942, 3, 8.5), lat: -6.53, lng: 107.66, nama: "Belanda menyerah di Kalijati", lama: 5 / 372 },
  // Sumatra Utara
  { id: "b-tanjungtiram", waktu: tgl(1942, 3, 12), lat: 3.22, lng: 99.55, nama: "Divisi Konoe mendarat di pantai timur Sumatra" },
  { id: "b-kutaraja", waktu: tgl(1942, 3, 12), lat: 5.55, lng: 95.32, nama: "Jepang mendarat di Aceh" },
  { id: "b-medan", waktu: tgl(1942, 3, 13), lat: 3.59, lng: 98.67, nama: "Jepang memasuki Medan" },
  { id: "b-padang", waktu: tgl(1942, 3, 17), lat: -0.95, lng: 100.36, nama: "Jepang memasuki Padang" },
  { id: "b-kutacane", waktu: tgl(1942, 3, 28), lat: 3.5, lng: 97.8, nama: "KNIL Sumatra menyerah di Kutacane" },
  // Serangan balik Sekutu 1944
  { id: "b-tanahmerah", waktu: tgl(1944, 4, 22), lat: -2.47, lng: 140.3, nama: "Divisi 24 AS mendarat di Teluk Tanahmerah" },
  { id: "b-humboldt", waktu: tgl(1944, 4, 22.1), lat: -2.6, lng: 140.75, nama: "Divisi 41 AS mendarat di Teluk Humboldt (Hollandia)" },
  { id: "b-sentani", waktu: tgl(1944, 4, 26), lat: -2.57, lng: 140.5, nama: "Lapangan terbang Sentani direbut" },
  { id: "b-wakde", waktu: tgl(1944, 5, 17), lat: -1.95, lng: 139.0, nama: "Pendaratan di Arare dan Wakde" },
  { id: "b-biak", waktu: tgl(1944, 5, 27), lat: -1.15, lng: 136.25, nama: "Divisi 41 AS mendarat di Bosnek, Biak" },
  { id: "b-mokmer", waktu: tgl(1944, 6, 7), lat: -1.19, lng: 136.11, nama: "Lapangan terbang Mokmer direbut" },
  { id: "b-lonetree", waktu: tgl(1944, 6, 20), lat: -1.92, lng: 138.85, nama: "Pertempuran Lone Tree Hill, Sarmi" },
  { id: "b-noemfoor", waktu: tgl(1944, 7, 2), lat: -1.0, lng: 134.85, nama: "Pendaratan di Noemfoor" },
  { id: "b-noemfoor-payung", waktu: tgl(1944, 7, 3), lat: -1.0, lng: 134.86, nama: "Resimen Payung 503 diterjunkan di Kamiri" },
  { id: "b-binsari", waktu: tgl(1944, 7, 22), lat: -1.13, lng: 136.03, nama: "Pertempuran gua Binsari, Biak" },
  { id: "b-sansapor", waktu: tgl(1944, 7, 30), lat: -0.5, lng: 132.05, nama: "Divisi 6 AS mendarat di Sansapor" },
  { id: "b-morotai", waktu: tgl(1944, 9, 15), lat: 2.0, lng: 128.3, nama: "Sekutu mendarat di Morotai" },
  // Kalimantan 1945
  { id: "b-tarakan45", waktu: tgl(1945, 5, 1), lat: 3.29, lng: 117.59, nama: "Brigade 26 Australia mendarat di Lingkas, Tarakan" },
  { id: "b-balikpapan45", waktu: tgl(1945, 7, 1), lat: -1.27, lng: 116.83, nama: "Divisi 7 Australia mendarat di Balikpapan" },
  { id: "b-manggar", waktu: tgl(1945, 7, 9), lat: -1.21, lng: 116.97, nama: "Brigade 21 merebut lapangan terbang Manggar" },
  // Revolusi
  { id: "b-semarang45", waktu: tgl(1945, 10, 15), lat: -6.99, lng: 110.41, nama: "Pertempuran Lima Hari di Semarang", lama: 5 / 372 },
  { id: "b-surabaya-darat", waktu: tgl(1945, 10, 25), lat: -7.2, lng: 112.73, nama: "Brigade 49 Inggris mendarat di Surabaya" },
  { id: "b-mallaby", waktu: tgl(1945, 10, 30), lat: -7.24, lng: 112.74, nama: "Brigadir Mallaby tewas di Jembatan Merah" },
  { id: "b-surabaya45", waktu: tgl(1945, 11, 10), lat: -7.26, lng: 112.74, nama: "Pertempuran Surabaya 10 November", lama: 6 / 372 },
  { id: "b-ambarawa", waktu: tgl(1945, 12, 12), lat: -7.26, lng: 110.4, nama: "Palagan Ambarawa", lama: 4 / 372 },
  { id: "b-product", waktu: tgl(1947, 7, 21), lat: -6.3, lng: 107.0, nama: "Agresi Militer I dimulai (Operatie Product)" },
  { id: "b-maguwo", waktu: tgl(1948, 12, 19), lat: -7.79, lng: 110.43, nama: "Pasukan payung Belanda merebut Maguwo", lama: 2 / 372 },
  // Surabaya per sektor
  { id: "b-sby-28okt", waktu: tgl(1945, 10, 28), lat: -7.245, lng: 112.738, nama: "Serangan umum ke pos-pos Brigade 49 di seluruh kota" },
  { id: "b-sby-internatio", waktu: tgl(1945, 10, 29), lat: -7.237, lng: 112.737, nama: "Batalion 6 Mahratta terkepung di gedung Internatio" },
  { id: "b-sby-pasarturi", waktu: tgl(1945, 11, 12), lat: -7.247, lng: 112.73, nama: "Pertempuran di Pasar Turi dan Tugu Pahlawan" },
  { id: "b-sby-wonokromo", waktu: tgl(1945, 11, 20), lat: -7.3, lng: 112.737, nama: "Pertahanan Wonokromo" },
  { id: "b-sby-gunungsari", waktu: tgl(1945, 11, 28), lat: -7.315, lng: 112.715, nama: "Pertempuran Gunungsari: garis terakhir di selatan kota", lama: 2 / 372 },
  // 1950
  { id: "b-apra", waktu: tgl(1950, 1, 23), lat: -6.91, lng: 107.61, nama: "APRA menyerbu Bandung, Letkol Lembong gugur" },
  { id: "b-andiazis", waktu: tgl(1950, 4, 5), lat: -5.14, lng: 119.42, nama: "Pasukan Andi Azis menduduki Makassar" },
  { id: "b-makassar50", waktu: tgl(1950, 8, 5), lat: -5.15, lng: 119.43, nama: "Pertempuran APRIS melawan KNIL di Makassar", lama: 3 / 372 },
  { id: "b-buru", waktu: tgl(1950, 7, 14), lat: -3.25, lng: 127.1, nama: "APRIS mendarat di Pulau Buru" },
  { id: "b-hitu", waktu: tgl(1950, 9, 28), lat: -3.58, lng: 128.32, nama: "APRIS mendarat di pantai Hitu, Ambon" },
  { id: "b-ambon50", waktu: tgl(1950, 11, 3), lat: -3.69, lng: 128.18, nama: "Kota Ambon direbut; Letkol Slamet Riyadi gugur", lama: 3 / 372 },
  // PRRI dan Permesta
  { id: "b-manado-bom", waktu: tgl(1958, 2, 22), lat: 1.49, lng: 124.84, nama: "AURI membom stasiun radio Manado" },
  { id: "b-simpangtiga", waktu: tgl(1958, 3, 12), lat: 0.46, lng: 101.45, nama: "Pasukan payung merebut Simpang Tiga, Pekanbaru" },
  { id: "b-tabing", waktu: tgl(1958, 4, 17), lat: -0.87, lng: 100.35, nama: "Pendaratan di Tabing dan Padang (Operasi 17 Agustus)" },
  { id: "b-donggala", waktu: tgl(1958, 4, 20), lat: -0.68, lng: 119.74, nama: "Pasukan pusat merebut Donggala dan Palu" },
  { id: "b-tarutung", waktu: tgl(1958, 4, 20), lat: 2.02, lng: 98.97, nama: "Operasi Sapta Marga merebut Tarutung" },
  { id: "b-bukittinggi", waktu: tgl(1958, 5, 4), lat: -0.3, lng: 100.37, nama: "Bukittinggi direbut tanpa perlawanan berarti" },
  { id: "b-allenpope", waktu: tgl(1958, 5, 18), lat: -3.65, lng: 128.2, nama: "Pesawat B-26 Allen Pope ditembak jatuh di Ambon" },
  { id: "b-morotai58", waktu: tgl(1958, 5, 20), lat: 2.02, lng: 128.3, nama: "Operasi Mena merebut Morotai" },
  { id: "b-manado58", waktu: tgl(1958, 6, 26), lat: 1.49, lng: 124.84, nama: "Pasukan pusat mendarat dan merebut Manado", lama: 3 / 372 },
  // Trikora
  { id: "b-aru", waktu: tgl(1962, 1, 15), lat: -4.6, lng: 135.1, nama: "Pertempuran Laut Aru: Yos Sudarso gugur bersama RI Macan Tutul", lama: 3 / 372 },
  { id: "b-fakfak", waktu: tgl(1962, 5, 15), lat: -2.95, lng: 132.45, nama: "PGT diterjunkan di Fakfak (Operasi Banteng)" },
  { id: "b-kaimana", waktu: tgl(1962, 5, 19), lat: -3.6, lng: 133.9, nama: "RPKAD diterjunkan di Kaimana" },
  { id: "b-sorong", waktu: tgl(1962, 5, 17), lat: -1.35, lng: 131.75, nama: "PGT diterjunkan dekat Sorong dan Teminabuan" },
  { id: "b-merauke", waktu: tgl(1962, 6, 24), lat: -8.2, lng: 140.6, nama: "Operasi Naga: penerjunan di Merauke" },
  { id: "b-gencatan62", waktu: tgl(1962, 8, 18), lat: -2.53, lng: 140.7, nama: "Gencatan senjata setelah Persetujuan New York", lama: 3 / 372 },
  { id: "b-untea", waktu: tgl(1962, 10, 1), lat: -2.53, lng: 140.7, nama: "Belanda menyerahkan pemerintahan kepada UNTEA" },
  { id: "b-irianri", waktu: tgl(1963, 5, 1), lat: -2.53, lng: 140.7, nama: "UNTEA menyerahkan Irian Barat kepada Indonesia", lama: 4 / 372 },
  // Konfrontasi
  { id: "b-brunei", waktu: tgl(1962, 12, 8), lat: 4.89, lng: 114.94, nama: "Pemberontakan TNKU di Brunei" },
  { id: "b-seria", waktu: tgl(1962, 12, 12), lat: 4.6, lng: 114.32, nama: "Queen's Own Highlanders merebut kembali Seria" },
  { id: "b-limbang", waktu: tgl(1962, 12, 12), lat: 4.75, lng: 115.0, nama: "Marinir Inggris merebut Limbang" },
  { id: "b-tebedu", waktu: tgl(1963, 4, 12), lat: 1.03, lng: 110.37, nama: "Serangan ke kantor polisi Tebedu" },
  { id: "b-longjawi", waktu: tgl(1963, 9, 28), lat: 1.9, lng: 114.2, nama: "Serangan ke pos Long Jawi" },
  { id: "b-kalabakan", waktu: tgl(1963, 12, 29), lat: 4.42, lng: 117.48, nama: "Serangan ke pos Askar Melayu di Kalabakan" },
  { id: "b-pontian", waktu: tgl(1964, 8, 17), lat: 1.48, lng: 103.39, nama: "Pendaratan di Pontian, Johor" },
  { id: "b-labis", waktu: tgl(1964, 9, 2), lat: 2.38, lng: 103.02, nama: "Penerjunan PGT di Labis, Johor" },
  { id: "b-macdonald", waktu: tgl(1965, 3, 10), lat: 1.3, lng: 103.85, nama: "Ledakan bom MacDonald House, Singapura" },
  { id: "b-plamanmapu", waktu: tgl(1965, 4, 27), lat: 1.11, lng: 110.33, nama: "Serangan ke pos Plaman Mapu" },
  { id: "b-koemba", waktu: tgl(1965, 6, 12), lat: 1.1, lng: 110.1, nama: "Penyergapan di Sungai Koemba (operasi Claret)" },
  { id: "b-bangkok", waktu: tgl(1966, 8, 11), lat: 0.9, lng: 110.35, nama: "Persetujuan Jakarta mengakhiri Konfrontasi", lama: 4 / 372 },
  // Pertempuran laut
  { id: "b-zeven", waktu: tgl(1933, 2, 10), lat: -5.7, lng: 104.4, nama: "Pesawat Belanda membom De Zeven Provinciën; awak yang memberontak menyerah" },
  { id: "b-kuantan", waktu: tgl(1941, 12, 10.5), lat: 3.6, lng: 104.45, nama: "Prince of Wales dan Repulse ditenggelamkan pesawat Jepang di lepas Kuantan", lama: 3 / 372 },
  { id: "b-sagiri", waktu: tgl(1941, 12, 24), lat: 1.85, lng: 110.05, nama: "K XVI menenggelamkan kapal perusak Sagiri di dekat Kuching" },
  { id: "b-balikpapan-laut", waktu: tgl(1942, 1, 24), lat: -1.35, lng: 117.0, nama: "Kapal perusak AS menyerang konvoi Jepang di Balikpapan" },
  { id: "b-kangean", waktu: tgl(1942, 2, 4), lat: -7.4, lng: 115.6, nama: "Pesawat Jepang merusak USS Houston dan USS Marblehead di dekat Kangean" },
  { id: "b-darwin", waktu: tgl(1942, 2, 19), lat: -12.46, lng: 130.84, nama: "Pesawat Kido Butai membom Darwin" },
  { id: "b-cilacap-udara", waktu: tgl(1942, 3, 5), lat: -7.73, lng: 109.0, nama: "Pesawat Kido Butai membom pelabuhan Cilacap" },
  { id: "b-lautjawa2", waktu: tgl(1942, 3, 1.5), lat: -4.3, lng: 111.6, nama: "Pertempuran Laut Jawa Kedua: HMS Exeter tenggelam" },
  { id: "b-sabang", waktu: tgl(1944, 4, 19), lat: 5.89, lng: 95.32, nama: "Pesawat kapal induk Sekutu menyerang Sabang" },
  { id: "b-transom", waktu: tgl(1944, 5, 17), lat: -7.2, lng: 112.73, nama: "Pesawat kapal induk Sekutu membom pangkalan dan kilang di Surabaya" },
  { id: "b-kon", waktu: tgl(1944, 6, 8.9), lat: -0.75, lng: 135.3, nama: "Kapal perusak Jepang dipukul mundur di lepas Biak" },
  { id: "b-pladju", waktu: tgl(1945, 1, 24), lat: -2.98, lng: 104.82, nama: "Pesawat Armada Pasifik Inggris membom kilang Pladju dan Sungai Gerong" },
  { id: "b-selatbali", waktu: tgl(1946, 4, 4), lat: -8.27, lng: 114.48, nama: "Pertempuran Laut Selat Bali: ALRI menyeberangkan pasukan ke Bali" },
  { id: "b-cirebon47", waktu: tgl(1947, 1, 5), lat: -6.57, lng: 108.7, nama: "Pertempuran Laut Cirebon: RI Gadjah Mada tenggelam, Letnan Samadikun gugur" },
  { id: "b-sibolga47", waktu: tgl(1947, 4, 12), lat: 1.7, lng: 98.72, nama: "Pertempuran Laut Sibolga" },
  { id: "b-tjakra", waktu: tgl(1962, 8, 11), lat: -2.3, lng: 140.3, nama: "Kapal selam ALRI mendaratkan pasukan di Teluk Tanah Merah" },
  { id: "b-victorious", waktu: tgl(1964, 8, 28), lat: -5.95, lng: 105.85, nama: "HMS Victorious melintasi Selat Sunda; Indonesia memprotes" },
  // Rincian pertempuran penting
  { id: "b-parai", waktu: tgl(1944, 5, 29), lat: -1.18, lng: 136.16, nama: "Pertempuran tank di Parai: tank Jepang dihancurkan" },
  { id: "b-guabarat", waktu: tgl(1944, 6, 22), lat: -1.165, lng: 136.075, nama: "Pengepungan Gua Barat; Kolonel Kuzume tewas (tanggal perkiraan)" },
  { id: "b-ibdi", waktu: tgl(1944, 7, 22), lat: -1.17, lng: 136.18, nama: "Kantong Ibdi dibersihkan; Biak dikuasai Sekutu" },
  { id: "b-kariadi", waktu: tgl(1945, 10, 14.8), lat: -7.0, lng: 110.415, nama: "dr. Kariadi gugur dalam perjalanan memeriksa tandon air Siranda" },
  { id: "b-jatingaleh", waktu: tgl(1945, 10, 15.2), lat: -7.03, lng: 110.42, nama: "Batalion Kido bergerak dari Jatingaleh menyerbu kota" },
  { id: "b-lawangsewu", waktu: tgl(1945, 10, 16), lat: -6.984, lng: 110.41, nama: "Pertempuran di Lawang Sewu dan Tugu Muda" },
  { id: "b-smg-gencatan", waktu: tgl(1945, 10, 19), lat: -6.99, lng: 110.42, nama: "Gencatan senjata; Brigade Bethell mendarat di Semarang" },
  { id: "b-magelang45", waktu: tgl(1945, 10, 31), lat: -7.48, lng: 110.22, nama: "TKR mengepung pasukan Sekutu di Magelang" },
  { id: "b-magelang-mundur", waktu: tgl(1945, 11, 21), lat: -7.4, lng: 110.27, nama: "Sekutu mundur dari Magelang ke Ambarawa sambil dihadang TKR" },
  { id: "b-jambu", waktu: tgl(1945, 11, 26), lat: -7.29, lng: 110.355, nama: "Letkol Isdiman gugur diserang pesawat di Jambu" },
  { id: "b-ambarawa-mundur", waktu: tgl(1945, 12, 15), lat: -7.2, lng: 110.41, nama: "Sekutu mundur dari Ambarawa ke Semarang" },
  { id: "b-medan-bali", waktu: tgl(1945, 10, 13), lat: 3.585, lng: 98.67, nama: "Insiden Jalan Bali: awal Pertempuran Medan Area" },
  { id: "b-medan-des", waktu: tgl(1945, 12, 10), lat: 3.6, lng: 98.72, nama: "Inggris menyerbu kantong-kantong Republik di Medan Area" },
  { id: "b-medan-apr", waktu: tgl(1946, 4, 10), lat: 3.56, lng: 98.75, nama: "TRI terdesak keluar dari kota Medan" },
  { id: "b-bandung-api", waktu: tgl(1946, 3, 24), lat: -6.94, lng: 107.61, nama: "Bandung Lautan Api: Bandung selatan dibakar dan dikosongkan", lama: 3 / 372 },
  { id: "b-dayeuhkolot", waktu: tgl(1946, 7, 10), lat: -6.995, lng: 107.63, nama: "Muhammad Toha meledakkan gudang mesiu Dayeuhkolot" },
  { id: "b-margarana", waktu: tgl(1946, 11, 20), lat: -8.47, lng: 115.17, nama: "Puputan Margarana: Ngurah Rai dan pasukannya gugur", lama: 3 / 372 },
  { id: "b-plg-charitas", waktu: tgl(1947, 1, 1), lat: -2.98, lng: 104.75, nama: "Pertempuran Lima Hari Lima Malam dimulai di sekitar Charitas" },
  { id: "b-plg-kutobesak", waktu: tgl(1947, 1, 3), lat: -2.993, lng: 104.76, nama: "Pertempuran di sekitar Benteng Kuto Besak" },
  { id: "b-plg-ulu", waktu: tgl(1947, 1, 4), lat: -3.0, lng: 104.78, nama: "Kapal Belanda menembaki Seberang Ulu" },
  { id: "b-plg-gencatan", waktu: tgl(1947, 1, 6), lat: -3.0, lng: 104.77, nama: "Gencatan senjata; TRI mundur 20 km dari kota" },
  { id: "b-su1maret", waktu: tgl(1949, 3, 1.25), lat: -7.8, lng: 110.366, nama: "Serangan Umum 1 Maret: TNI menduduki Yogyakarta selama enam jam", lama: 2 / 372 },
  { id: "b-su-mundur", waktu: tgl(1949, 3, 1.5), lat: -7.77, lng: 110.36, nama: "Bantuan Belanda dari Magelang tiba; TNI mundur" },
  { id: "b-solo49", waktu: tgl(1949, 8, 7), lat: -7.57, lng: 110.82, nama: "Serangan Umum Empat Hari di Surakarta", lama: 4 / 372 },
  { id: "b-solo-gencatan", waktu: tgl(1949, 8, 11), lat: -7.57, lng: 110.82, nama: "Gencatan senjata berlaku di Surakarta" },
  ...BENTROK_UDARA,
  ...BENTROK_PASIFIK,
  ...BENTROK_TIMOR,
  ...BENTROK_PAPUA42,
  ...BENTROK_SOLOMON,
];
