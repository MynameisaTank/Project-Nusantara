/*
 * Pasukan bergerak di era "Jalan Menuju Kemerdekaan". Tiap titik: [waktu, lat, lng, jumlah?].
 * Serbuan Jepang 1941–1942 dan serangan balik Sekutu 1944–1945 dirinci per divisi/detasemen
 * dengan tanggal (kalender harian); di luar itu posisi diperhalus per bulan.
 * Rute adalah perkiraan arah gerak umum, bukan jalur pasti.
 * Jumlah dibulatkan dari angka yang lazim dipakai sejarawan dan berbeda antar-sumber;
 * satuan tanpa angka yang cukup pasti hanya ditandai benderanya.
 */
import type { Bentrok, Pasukan } from "../types";
import { bln, tgl } from "../lib/waktu";

export const PASUKAN_MERDEKA: Pasukan[] = [
  // ——— Perang kolonial awal abad ke-20 ———
  { id: "nl-gayo", nama: "Kolone marsose Van Daalen", satuan: "Marsose Van Daalen", pihak: "belanda", jenis: "infanteri", eselon: "kompi", titik: [[bln(1904, 2), 5.55, 95.32, 220], [bln(1904, 4), 4.6, 96.8, 210], [bln(1904, 6), 3.6, 97.6, 200], [bln(1904, 7), 3.3, 97.7, 200]] },
  { id: "nl-bone", nama: "Ekspedisi Belanda ke Bone", satuan: "Ekspedisi Bone", pihak: "belanda", jenis: "infanteri", eselon: "batalion", titik: [[bln(1905, 7), -4.5, 120.6], [bln(1905, 8), -4.54, 120.33], [bln(1905, 11), -4.54, 120.33]] },
  { id: "nl-badung", nama: "Ekspedisi militer Belanda ke Badung", satuan: "Ekspedisi Badung", pihak: "belanda", jenis: "infanteri", eselon: "batalion", titik: [[bln(1906, 8), -8.95, 115.4], [bln(1906, 9), -8.68, 115.26], [bln(1906, 10), -8.65, 115.22]] },
  { id: "nl-klungkung", nama: "Pasukan Belanda ke Klungkung", satuan: "Ekspedisi Klungkung", pihak: "belanda", jenis: "infanteri", eselon: "batalion", titik: [[bln(1908, 4), -8.75, 115.5], [bln(1908, 5), -8.54, 115.4], [bln(1908, 6), -8.54, 115.4]] },

  // ——— Malaya dan Singapura, Desember 1941 – Februari 1942 ———
  { id: "jp-div5", nama: "Divisi 5 Jepang (Matsui), Tentara ke-25", satuan: "Divisi 5", pihak: "jepang", jenis: "infanteri", eselon: "divisi", titik: [
    [tgl(1941, 12, 6), 7.6, 100.9, 16000], [tgl(1941, 12, 8), 7.2, 100.6, 16000], [tgl(1941, 12, 12), 6.27, 100.42, 15800], [tgl(1941, 12, 19), 5.4, 100.45, 15600],
    [tgl(1941, 12, 30), 4.3, 101.15, 15200], [tgl(1942, 1, 7), 3.83, 101.4, 15000], [tgl(1942, 1, 11), 3.14, 101.69, 14900], [tgl(1942, 1, 22), 2.5, 102.85, 14700],
    [tgl(1942, 1, 31), 1.5, 103.72, 14500], [tgl(1942, 2, 8), 1.43, 103.7, 14200], [tgl(1942, 2, 15), 1.36, 103.8, 13800], [tgl(1942, 2, 18), 1.36, 103.8, 13800]] },
  { id: "jp-div18", nama: "Divisi 18 Jepang (Mutaguchi), termasuk Detasemen Takumi", satuan: "Divisi 18", pihak: "jepang", jenis: "infanteri", eselon: "divisi", titik: [
    [tgl(1941, 12, 6), 6.6, 102.9, 5300], [tgl(1941, 12, 8), 6.13, 102.24, 5300], [tgl(1941, 12, 20), 5.4, 102.5, 5200], [tgl(1941, 12, 31), 3.8, 103.33, 5100],
    [tgl(1942, 1, 26), 2.45, 103.83, 13000], [tgl(1942, 2, 1), 1.55, 103.8, 12800], [tgl(1942, 2, 8), 1.42, 103.65, 12600], [tgl(1942, 2, 15), 1.33, 103.86, 12000], [tgl(1942, 2, 18), 1.33, 103.86, 12000]] },
  { id: "jp-konoe", nama: "Divisi Pengawal Kekaisaran (Konoe)", satuan: "Divisi Konoe", pihak: "jepang", jenis: "infanteri", eselon: "divisi", titik: [
    [tgl(1942, 1, 5), 4.0, 101.3, 12500], [tgl(1942, 1, 11), 3.14, 101.6, 12500], [tgl(1942, 1, 16), 2.05, 102.57, 12300], [tgl(1942, 1, 25), 1.85, 102.93, 12000],
    [tgl(1942, 2, 9), 1.44, 103.77, 11800], [tgl(1942, 2, 15), 1.38, 103.85, 11500], [tgl(1942, 3, 1), 1.4, 103.85, 11500], [tgl(1942, 3, 10), 3.3, 100.4, 11500],
    [tgl(1942, 3, 12), 3.22, 99.55, 11500], [tgl(1942, 3, 13), 3.59, 98.67, 11400], [tgl(1942, 3, 14), 2.96, 99.06, 11300], [tgl(1942, 3, 15), 2.02, 98.97, 11300],
    [tgl(1942, 3, 16), 1.38, 99.27, 11200], [tgl(1942, 3, 17), -0.3, 100.37, 11200], [tgl(1942, 3, 18), -0.95, 100.36, 11200], [tgl(1942, 3, 31), -0.95, 100.36, 11200]] },
  { id: "jp-konoe-aceh", nama: "Kolone Divisi Konoe ke Aceh", satuan: "Konoe (Aceh)", pihak: "jepang", jenis: "infanteri", eselon: "resimen", titik: [
    [tgl(1942, 3, 10), 6.2, 95.7], [tgl(1942, 3, 12), 5.55, 95.32], [tgl(1942, 3, 14), 5.2, 96.7], [tgl(1942, 3, 17), 4.63, 96.84], [tgl(1942, 3, 22), 3.99, 97.34],
    [tgl(1942, 3, 28), 3.49, 97.8], [tgl(1942, 4, 3), 3.49, 97.8]] },
  { id: "uk-div11", nama: "Divisi 11 India (Murray-Lyon), Inggris", satuan: "Divisi 11 India", pihak: "inggris", jenis: "infanteri", eselon: "divisi", titik: [
    [tgl(1941, 12, 7), 6.3, 100.4, 15000], [tgl(1941, 12, 12), 6.2, 100.42, 13000], [tgl(1941, 12, 19), 5.3, 100.5, 11000], [tgl(1942, 1, 1), 4.3, 101.15, 9000],
    [tgl(1942, 1, 7), 3.8, 101.42, 6000], [tgl(1942, 1, 20), 2.3, 102.9, 5500], [tgl(1942, 1, 31), 1.4, 103.8, 5000], [tgl(1942, 2, 15), 1.33, 103.85, 0]] },
  { id: "uk-div9", nama: "Divisi 9 India, Inggris", satuan: "Divisi 9 India", pihak: "inggris", jenis: "infanteri", eselon: "divisi", titik: [
    [tgl(1941, 12, 7), 6.0, 102.2, 12000], [tgl(1941, 12, 20), 5.53, 102.2, 11000], [tgl(1942, 1, 3), 3.8, 103.2, 10000], [tgl(1942, 1, 20), 2.6, 102.65, 8000],
    [tgl(1942, 1, 31), 1.42, 103.85, 6000], [tgl(1942, 2, 15), 1.35, 103.87, 0]] },
  { id: "au-div8", nama: "Divisi 8 Australia (Bennett)", satuan: "Divisi 8 Australia", pihak: "australia", jenis: "infanteri", eselon: "divisi", titik: [
    [tgl(1941, 12, 7), 2.4, 103.5, 15000], [tgl(1942, 1, 14), 2.58, 102.61, 15000], [tgl(1942, 1, 20), 2.05, 102.57, 13500], [tgl(1942, 1, 31), 1.42, 103.72, 12500],
    [tgl(1942, 2, 8), 1.42, 103.68, 12000], [tgl(1942, 2, 15), 1.33, 103.8, 0]] },
  { id: "uk-div18", nama: "Divisi 18 Inggris (Beckwith-Smith)", satuan: "Divisi 18 Inggris", pihak: "inggris", jenis: "infanteri", eselon: "divisi", titik: [
    [tgl(1942, 1, 26), 0.8, 104.6, 17000], [tgl(1942, 1, 29), 1.27, 103.85, 17000], [tgl(1942, 2, 9), 1.4, 103.88, 16500], [tgl(1942, 2, 15), 1.31, 103.85, 0]] },

  // ——— Kalimantan ———
  { id: "jp-kawaguchi", nama: "Detasemen Kawaguchi (Brigade 35)", satuan: "Det. Kawaguchi", pihak: "jepang", jenis: "infanteri", eselon: "brigade", titik: [
    [tgl(1941, 12, 14), 6.6, 113.2, 4500], [tgl(1941, 12, 16), 4.4, 114.0, 4500], [tgl(1941, 12, 22), 2.6, 111.3, 4400], [tgl(1941, 12, 24), 1.55, 110.35, 4300],
    [tgl(1942, 1, 27), 0.91, 108.98, 4100], [tgl(1942, 1, 29), 0.03, 109.33, 4000], [tgl(1942, 2, 20), 0.03, 109.33, 4000]] },
  { id: "nl-kalbar", nama: "KNIL Kalimantan Barat", satuan: "KNIL Kalbar", pihak: "belanda", jenis: "infanteri", eselon: "batalion", titik: [
    [tgl(1941, 12, 20), 1.05, 109.6], [tgl(1941, 12, 31), 0.5, 110.5], [tgl(1942, 2, 15), -1.0, 111.5], [tgl(1942, 3, 8), -2.4, 111.6]] },
  { id: "jp-sakaguchi", nama: "Detasemen Sakaguchi (Kelompok Infanteri 56)", satuan: "Det. Sakaguchi", pihak: "jepang", jenis: "infanteri", eselon: "brigade", titik: [
    [tgl(1942, 1, 7), 6.5, 125.0, 5500], [tgl(1942, 1, 10), 3.8, 118.6, 5500], [tgl(1942, 1, 11), 3.3, 117.6, 5500], [tgl(1942, 1, 18), 3.0, 118.9, 5400], [tgl(1942, 1, 21), 0.0, 118.6, 5400], [tgl(1942, 1, 23), -1.1, 117.2, 5300],
    [tgl(1942, 1, 24), -1.27, 116.83, 5300], [tgl(1942, 2, 18), -1.27, 116.83, 5000], [tgl(1942, 2, 24), -4.0, 115.0, 5000], [tgl(1942, 2, 28), -6.2, 111.7, 5000],
    [tgl(1942, 3, 1), -6.66, 111.45, 5000], [tgl(1942, 3, 2), -6.97, 111.42, 5000], [tgl(1942, 3, 5), -7.57, 110.82, 4900], [tgl(1942, 3, 6), -7.8, 110.37, 4900],
    [tgl(1942, 3, 7), -7.71, 110.01, 4850], [tgl(1942, 3, 7.5), -7.67, 109.65, 4850], [tgl(1942, 3, 8), -7.72, 109.0, 4800], [tgl(1942, 3, 14), -7.72, 109.0, 4800]] },
  { id: "jp-kanai", nama: "Batalion Kanai (Detasemen Sakaguchi)", satuan: "Btl. Kanai", pihak: "jepang", jenis: "infanteri", eselon: "batalion", titik: [
    [tgl(1942, 1, 27), -1.27, 116.83, 1000], [tgl(1942, 2, 4), -2.3, 115.9, 1000], [tgl(1942, 2, 10), -3.32, 114.59, 950], [tgl(1942, 2, 20), -3.32, 114.59, 950]] },
  { id: "nl-tarakan", nama: "Garnisun KNIL Tarakan", satuan: "KNIL Tarakan", pihak: "belanda", jenis: "infanteri", eselon: "batalion", titik: [[tgl(1942, 1, 8), 3.3, 117.6, 1300], [tgl(1942, 1, 11), 3.3, 117.6, 1300], [tgl(1942, 1, 12), 3.32, 117.58, 0], [tgl(1942, 1, 13), 3.32, 117.58, 0]] },
  { id: "nl-balikpapan", nama: "Garnisun KNIL Balikpapan", satuan: "KNIL Balikpapan", pihak: "belanda", jenis: "infanteri", eselon: "batalion", titik: [[tgl(1942, 1, 20), -1.25, 116.85, 1100], [tgl(1942, 1, 24), -1.25, 116.85, 1100], [tgl(1942, 1, 26), -1.0, 116.6, 400], [tgl(1942, 1, 30), -0.7, 116.4, 0]] },

  // ——— Sulawesi, Maluku, Bali, Timor ———
  { id: "jp-sasebo", nama: "Pasukan Khusus Angkatan Laut Sasebo", satuan: "SNLF Sasebo", pihak: "jepang", jenis: "marinir", eselon: "resimen", titik: [
    [tgl(1942, 1, 9), 3.5, 125.6, 2500], [tgl(1942, 1, 11), 1.36, 125.07, 2500], [tgl(1942, 1, 16), 1.49, 124.84, 2450], [tgl(1942, 1, 21), -1.0, 123.9, 2400],
    [tgl(1942, 1, 24), -3.97, 122.51, 2400], [tgl(1942, 2, 6), -5.8, 121.0, 2350], [tgl(1942, 2, 9), -5.14, 119.42, 2300], [tgl(1942, 2, 25), -5.14, 119.42, 2300]] },
  { id: "jp-yokosuka1", nama: "Pasukan payung AL Yokosuka 1 di Langoan", satuan: "Payung Yokosuka 1", pihak: "jepang", jenis: "lintas-udara", eselon: "batalion", titik: [[tgl(1942, 1, 10.5), 2.2, 125.6, 334], [tgl(1942, 1, 11), 1.18, 124.83, 334], [tgl(1942, 1, 13), 1.3, 124.9, 300], [tgl(1942, 1, 16), 1.3, 124.9, 300]] },
  { id: "nl-manado", nama: "KNIL di Minahasa", satuan: "KNIL Minahasa", pihak: "belanda", jenis: "infanteri", eselon: "batalion", titik: [[tgl(1942, 1, 8), 1.3, 124.9, 1500], [tgl(1942, 1, 11), 1.3, 124.9, 1500], [tgl(1942, 1, 13), 1.2, 124.8, 300], [tgl(1942, 1, 16), 1.1, 124.7, 0]] },
  { id: "jp-ito", nama: "Detasemen Ito (Resimen 228, Divisi 38)", satuan: "Det. Ito", pihak: "jepang", jenis: "infanteri", eselon: "resimen", titik: [
    [tgl(1942, 1, 27), -1.0, 127.9, 5300], [tgl(1942, 1, 30), -3.6, 128.1, 5300], [tgl(1942, 2, 3), -3.7, 128.17, 5100], [tgl(1942, 2, 17), -7.5, 126.0, 5000],
    [tgl(1942, 2, 20), -10.25, 123.72, 5000], [tgl(1942, 2, 23), -10.05, 123.85, 4900], [tgl(1942, 3, 1), -10.17, 123.6, 4900], [tgl(1942, 3, 15), -10.17, 123.6, 4900]] },
  { id: "jp-dili", nama: "Batalion Resimen 228 ke Dili", satuan: "Resimen 228 (Dili)", pihak: "jepang", jenis: "infanteri", eselon: "batalion", titik: [[tgl(1942, 2, 17), -7.6, 125.9], [tgl(1942, 2, 20), -8.55, 125.58], [tgl(1942, 3, 1), -8.75, 125.7], [tgl(1942, 3, 31), -8.75, 125.7]] },
  { id: "au-gull", nama: "Gull Force (Batalion 2/21 Australia) di Laha", satuan: "Gull Force", pihak: "australia", jenis: "infanteri", eselon: "batalion", titik: [[tgl(1942, 1, 25), -3.71, 128.09, 1100], [tgl(1942, 1, 30), -3.71, 128.09, 1100], [tgl(1942, 2, 3), -3.72, 128.1, 0], [tgl(1942, 2, 4), -3.72, 128.1, 0]] },
  { id: "nl-ambon", nama: "KNIL di Ambon", satuan: "KNIL Ambon", pihak: "belanda", jenis: "infanteri", eselon: "batalion", titik: [[tgl(1942, 1, 25), -3.69, 128.2, 2800], [tgl(1942, 1, 30), -3.69, 128.2, 2800], [tgl(1942, 2, 2), -3.69, 128.18, 0], [tgl(1942, 2, 3), -3.69, 128.18, 0]] },
  { id: "jp-kanemura", nama: "Detasemen Kanemura (Divisi 48) ke Bali", satuan: "Det. Kanemura", pihak: "jepang", jenis: "infanteri", eselon: "batalion", titik: [[tgl(1942, 2, 17), -7.6, 115.8], [tgl(1942, 2, 19), -8.68, 115.26], [tgl(1942, 2, 20), -8.65, 115.22], [tgl(1942, 3, 1), -8.65, 115.22]] },
  { id: "jp-yokosuka3", nama: "Pasukan payung AL Yokosuka 3 di Usapa Besar", satuan: "Payung Yokosuka 3", pihak: "jepang", jenis: "lintas-udara", eselon: "batalion", titik: [[tgl(1942, 2, 19.5), -9.0, 124.3, 630], [tgl(1942, 2, 20), -10.05, 123.85, 630], [tgl(1942, 2, 23), -10.08, 123.8, 300], [tgl(1942, 2, 28), -10.08, 123.8, 300]] },
  { id: "au-sparrow", nama: "Batalion 2/40 Australia (Sparrow Force)", satuan: "Btl. 2/40 (Sparrow)", pihak: "australia", jenis: "infanteri", eselon: "batalion", titik: [[tgl(1942, 2, 15), -10.17, 123.6, 1400], [tgl(1942, 2, 20), -10.17, 123.62, 1400], [tgl(1942, 2, 21), -10.08, 123.78, 1300], [tgl(1942, 2, 23), -10.06, 123.84, 0], [tgl(1942, 2, 24), -10.06, 123.84, 0]] },
  { id: "au-kompi22", nama: "Kompi Independen 2/2 Australia, gerilya di Timor", satuan: "Kompi 2/2", pihak: "australia", jenis: "komando", eselon: "kompi", titik: [
    [tgl(1942, 2, 15), -8.56, 125.57, 270], [tgl(1942, 2, 25), -8.8, 125.6, 270], [bln(1942, 6), -8.9, 125.95, 270], [bln(1942, 10), -8.85, 126.2, 300], [bln(1943, 2), -8.95, 126.5, 300]] },

  // ——— Sumatra Selatan ———
  { id: "jp-payung", nama: "Kelompok Serbu Payung 1 di Palembang", satuan: "Payung Palembang", pihak: "jepang", jenis: "lintas-udara", eselon: "batalion", titik: [[tgl(1942, 2, 13), 0.8, 104.2, 360], [tgl(1942, 2, 14), -2.9, 104.7, 360], [tgl(1942, 2, 15), -3.0, 104.82, 320], [tgl(1942, 2, 17), -2.99, 104.76, 300], [tgl(1942, 2, 28), -2.99, 104.76, 300]] },
  { id: "jp-div38", nama: "Divisi 38 Jepang (Sano) ke Bangka dan Palembang", satuan: "Divisi 38", pihak: "jepang", jenis: "infanteri", eselon: "divisi", titik: [[tgl(1942, 2, 12), -0.8, 105.6], [tgl(1942, 2, 15), -2.3, 104.95], [tgl(1942, 2, 16), -2.99, 104.76], [tgl(1942, 3, 4), -1.6, 103.6], [tgl(1942, 3, 15), -1.6, 103.6]] },
  { id: "jp-div38-lampung", nama: "Kolone Divisi 38 ke Lampung", satuan: "Divisi 38 (Lampung)", pihak: "jepang", jenis: "infanteri", eselon: "resimen", titik: [
    [tgl(1942, 2, 20), -2.99, 104.76], [tgl(1942, 2, 26), -4.13, 104.17], [tgl(1942, 3, 3), -4.83, 104.9], [tgl(1942, 3, 10), -5.43, 105.26], [tgl(1942, 3, 20), -5.43, 105.26]] },
  { id: "jp-div38-bengkulu", nama: "Kolone Divisi 38 ke Bengkulu", satuan: "Divisi 38 (Bengkulu)", pihak: "jepang", jenis: "infanteri", eselon: "batalion", titik: [
    [tgl(1942, 3, 1), -2.99, 104.76], [tgl(1942, 3, 6), -3.8, 103.53], [tgl(1942, 3, 12), -3.47, 102.52], [tgl(1942, 3, 16), -3.8, 102.27], [tgl(1942, 3, 25), -3.8, 102.27]] },
  { id: "nl-palembang", nama: "KNIL dan RAF di Palembang", satuan: "KNIL Palembang", pihak: "belanda", jenis: "infanteri", eselon: "batalion", titik: [[tgl(1942, 2, 10), -2.95, 104.7], [tgl(1942, 2, 14), -2.95, 104.7], [tgl(1942, 2, 16), -3.5, 104.4], [tgl(1942, 2, 18), -5.45, 105.27]] },
  { id: "nl-sumut", nama: "KNIL Sumatra Utara (Overakker)", satuan: "KNIL Sumatra", pihak: "belanda", jenis: "infanteri", eselon: "resimen", titik: [[tgl(1942, 3, 8), 3.59, 98.67], [tgl(1942, 3, 13), 3.4, 98.5], [tgl(1942, 3, 20), 3.8, 97.9], [tgl(1942, 3, 28), 3.5, 97.8]] },

  // ——— Jawa, 28 Februari – 9 Maret 1942 ———
  { id: "jp-div2", nama: "Divisi 2 Jepang (Maruyama), Tentara ke-16", satuan: "Divisi 2", pihak: "jepang", jenis: "infanteri", eselon: "divisi", titik: [
    [tgl(1942, 2, 26), -4.6, 105.9, 25000], [tgl(1942, 2, 28), -5.8, 106.05, 25000], [tgl(1942, 3, 1), -6.0, 106.12, 25000], [tgl(1942, 3, 2), -6.12, 106.15, 25000],
    [tgl(1942, 3, 3), -6.36, 106.25, 24900], [tgl(1942, 3, 4), -6.48, 106.45, 24700], [tgl(1942, 3, 5), -6.6, 106.63, 24500], [tgl(1942, 3, 6), -6.6, 106.8, 24400],
    [tgl(1942, 3, 7), -6.82, 107.14, 24300], [tgl(1942, 3, 8), -6.84, 107.45, 24300], [tgl(1942, 3, 10), -6.91, 107.55, 24300], [tgl(1942, 3, 16), -6.91, 107.55, 24300]] },
  { id: "jp-div2-batavia", nama: "Kolone Divisi 2 ke Batavia", satuan: "Divisi 2 (Batavia)", pihak: "jepang", jenis: "infanteri", eselon: "resimen", titik: [
    [tgl(1942, 3, 1), -6.02, 106.18], [tgl(1942, 3, 2), -6.12, 106.17], [tgl(1942, 3, 3), -6.2, 106.45], [tgl(1942, 3, 4), -6.18, 106.63], [tgl(1942, 3, 5), -6.17, 106.83], [tgl(1942, 3, 12), -6.17, 106.83]] },
  { id: "jp-shoji", nama: "Detasemen Shoji (Resimen 230, Divisi 38)", satuan: "Det. Shoji", pihak: "jepang", jenis: "infanteri", eselon: "resimen", titik: [
    [tgl(1942, 2, 27), -5.3, 108.0, 3000], [tgl(1942, 3, 1), -6.31, 108.04, 3000], [tgl(1942, 3, 1.5), -6.57, 107.76, 3000], [tgl(1942, 3, 2), -6.53, 107.66, 3000],
    [tgl(1942, 3, 3), -6.56, 107.72, 2950], [tgl(1942, 3, 5), -6.65, 107.68, 2900], [tgl(1942, 3, 7), -6.81, 107.62, 2850], [tgl(1942, 3, 9), -6.9, 107.61, 2850], [tgl(1942, 3, 16), -6.9, 107.61, 2850]] },
  { id: "jp-div48", nama: "Divisi 48 Jepang (Tsuchihashi)", satuan: "Divisi 48", pihak: "jepang", jenis: "infanteri", eselon: "divisi", titik: [
    [tgl(1942, 2, 26), -5.4, 112.0, 20000], [tgl(1942, 2, 28), -6.3, 111.6, 20000], [tgl(1942, 3, 1), -6.66, 111.5, 20000], [tgl(1942, 3, 2), -7.15, 111.59, 20000],
    [tgl(1942, 3, 3), -7.15, 111.88, 19900], [tgl(1942, 3, 5), -7.11, 112.17, 19800], [tgl(1942, 3, 6), -7.12, 112.42, 19700], [tgl(1942, 3, 7), -7.16, 112.65, 19600],
    [tgl(1942, 3, 8), -7.25, 112.75, 19600], [tgl(1942, 3, 16), -7.25, 112.75, 19600]] },
  { id: "jp-div48-malang", nama: "Kolone Divisi 48 ke Malang", satuan: "Divisi 48 (Malang)", pihak: "jepang", jenis: "infanteri", eselon: "resimen", titik: [
    [tgl(1942, 3, 3), -7.15, 111.88], [tgl(1942, 3, 5), -7.55, 112.23], [tgl(1942, 3, 7), -7.87, 112.52], [tgl(1942, 3, 9), -7.98, 112.63], [tgl(1942, 3, 16), -7.98, 112.63]] },
  { id: "nl-div1", nama: "Divisi 1 KNIL (Schilling), Jawa Barat", satuan: "Divisi 1 KNIL", pihak: "belanda", jenis: "infanteri", eselon: "divisi", titik: [
    [tgl(1942, 2, 20), -6.25, 106.8, 12000], [tgl(1942, 3, 1), -6.3, 106.6, 12000], [tgl(1942, 3, 4), -6.5, 106.75, 11000], [tgl(1942, 3, 5), -6.6, 106.8, 10000],
    [tgl(1942, 3, 7), -6.82, 107.13, 9000], [tgl(1942, 3, 8), -6.9, 107.45, 8500], [tgl(1942, 3, 9), -6.9, 107.5, 0], [tgl(1942, 3, 10), -6.9, 107.5, 0]] },
  { id: "nl-bandung", nama: "Kelompok Bandung KNIL", satuan: "KNIL Bandung", pihak: "belanda", jenis: "infanteri", eselon: "brigade", titik: [
    [tgl(1942, 2, 20), -6.91, 107.61, 5000], [tgl(1942, 3, 2), -6.62, 107.66, 5000], [tgl(1942, 3, 3), -6.7, 107.65, 4300], [tgl(1942, 3, 5), -6.73, 107.65, 4000],
    [tgl(1942, 3, 7), -6.82, 107.62, 3500], [tgl(1942, 3, 8), -6.91, 107.61, 3000], [tgl(1942, 3, 9), -6.91, 107.61, 0], [tgl(1942, 3, 10), -6.91, 107.61, 0]] },
  { id: "nl-div2", nama: "Divisi 2 KNIL, Jawa Tengah", satuan: "Divisi 2 KNIL", pihak: "belanda", jenis: "infanteri", eselon: "divisi", titik: [
    [tgl(1942, 2, 20), -7.0, 110.4, 8000], [tgl(1942, 3, 1), -7.0, 110.4, 8000], [tgl(1942, 3, 3), -7.2, 110.4, 7500], [tgl(1942, 3, 6), -7.3, 109.3, 6000],
    [tgl(1942, 3, 8), -7.4, 108.6, 5000], [tgl(1942, 3, 9), -7.4, 108.6, 0], [tgl(1942, 3, 10), -7.4, 108.6, 0]] },
  { id: "nl-div3", nama: "Divisi 3 KNIL (Ilgen), Jawa Timur", satuan: "Divisi 3 KNIL", pihak: "belanda", jenis: "infanteri", eselon: "divisi", titik: [
    [tgl(1942, 2, 20), -7.3, 112.7, 10000], [tgl(1942, 3, 1), -7.3, 112.7, 10000], [tgl(1942, 3, 4), -7.45, 112.55, 9500], [tgl(1942, 3, 6), -7.65, 112.6, 8500],
    [tgl(1942, 3, 8), -7.95, 112.63, 7000], [tgl(1942, 3, 9), -7.98, 112.63, 0], [tgl(1942, 3, 10), -7.98, 112.63, 0]] },
  { id: "au-blackforce", nama: "Blackforce (Brigadir Blackburn), Australia", satuan: "Blackforce", pihak: "australia", jenis: "infanteri", eselon: "brigade", titik: [
    [tgl(1942, 2, 24), -6.6, 106.8, 3000], [tgl(1942, 3, 2), -6.58, 106.68, 3000], [tgl(1942, 3, 4), -6.57, 106.63, 2900], [tgl(1942, 3, 6), -6.75, 107.05, 2850],
    [tgl(1942, 3, 9), -7.2, 107.9, 2700], [tgl(1942, 3, 12), -7.22, 107.9, 0], [tgl(1942, 3, 13), -7.22, 107.9, 0]] },
  { id: "us-131", nama: "Batalion 2, Resimen Artileri Medan 131 AS", satuan: "Btl. 2/131 AS", pihak: "amerika", jenis: "artileri", eselon: "batalion", titik: [
    [tgl(1942, 2, 24), -6.62, 106.85, 534], [tgl(1942, 3, 3), -6.6, 106.7, 534], [tgl(1942, 3, 6), -6.78, 107.1, 530], [tgl(1942, 3, 9), -7.18, 107.88, 530], [tgl(1942, 3, 12), -7.2, 107.88, 0], [tgl(1942, 3, 13), -7.2, 107.88, 0]] },

  // ——— Papua dan Morotai, April – September 1944 ———
  { id: "us-div24", nama: "Divisi 24 AS di Teluk Tanahmerah", satuan: "Divisi 24 AS", pihak: "amerika", jenis: "infanteri", eselon: "divisi", titik: [
    [tgl(1944, 4, 19), -1.6, 141.4, 15000], [tgl(1944, 4, 22), -2.47, 140.3, 15000], [tgl(1944, 4, 26), -2.57, 140.45, 14800], [tgl(1944, 5, 31), -2.57, 140.48, 14800]] },
  { id: "us-div41", nama: "Divisi 41 AS (Fuller)", satuan: "Divisi 41 AS", pihak: "amerika", jenis: "infanteri", eselon: "divisi", titik: [
    [tgl(1944, 4, 19), -2.0, 141.6, 15000], [tgl(1944, 4, 22), -2.6, 140.75, 15000], [tgl(1944, 4, 26), -2.57, 140.56, 14900], [tgl(1944, 5, 22), -1.6, 138.0, 12500],
    [tgl(1944, 5, 27), -1.15, 136.25, 12000], [tgl(1944, 6, 7), -1.19, 136.11, 11600], [tgl(1944, 7, 22), -1.17, 136.05, 11000], [tgl(1944, 8, 20), -1.17, 136.05, 11000]] },
  { id: "jp-hollandia", nama: "Garnisun Jepang Hollandia (kebanyakan pasukan pendukung)", satuan: "Garnisun Hollandia", pihak: "jepang", jenis: "infanteri", eselon: "resimen", titik: [
    [tgl(1944, 4, 1), -2.57, 140.55, 11000], [tgl(1944, 4, 22), -2.57, 140.55, 11000], [tgl(1944, 4, 26), -2.45, 140.1, 9000], [tgl(1944, 5, 20), -2.05, 139.2, 5000], [tgl(1944, 6, 15), -1.95, 138.7, 1000], [tgl(1944, 6, 20), -1.95, 138.7, 1000]] },
  { id: "us-163", nama: "Tim Tempur Resimen 163 AS (Wakde)", satuan: "RCT 163 AS", pihak: "amerika", jenis: "infanteri", eselon: "resimen", titik: [[tgl(1944, 5, 14), -1.5, 140.0], [tgl(1944, 5, 17), -1.95, 139.0], [tgl(1944, 5, 18), -1.93, 139.02], [tgl(1944, 6, 15), -1.93, 139.0]] },
  { id: "us-div6", nama: "Divisi 6 AS (Lone Tree Hill, lalu Sansapor)", satuan: "Divisi 6 AS", pihak: "amerika", jenis: "infanteri", eselon: "divisi", titik: [
    [tgl(1944, 6, 14), -1.93, 139.05], [tgl(1944, 6, 20), -1.92, 138.85], [tgl(1944, 7, 20), -1.92, 138.85], [tgl(1944, 7, 27), -0.8, 134.0], [tgl(1944, 7, 30), -0.5, 132.05], [tgl(1944, 8, 31), -0.5, 132.05]] },
  { id: "jp-div36", nama: "Divisi 36 Jepang (Tagami) di Sarmi", satuan: "Divisi 36", pihak: "jepang", jenis: "infanteri", eselon: "divisi", titik: [[tgl(1944, 4, 1), -1.9, 138.75], [tgl(1944, 5, 17), -1.92, 138.85], [tgl(1944, 7, 1), -2.0, 138.6], [tgl(1944, 9, 30), -2.0, 138.6]] },
  { id: "jp-biak", nama: "Resimen 222 Jepang (Kuzume) di Biak", satuan: "Resimen 222", pihak: "jepang", jenis: "infanteri", eselon: "resimen", titik: [
    [tgl(1944, 4, 1), -1.17, 136.1, 11000], [tgl(1944, 5, 27), -1.17, 136.1, 11000], [tgl(1944, 6, 7), -1.16, 136.08, 8000], [tgl(1944, 7, 22), -1.13, 136.03, 2000], [tgl(1944, 8, 20), -1.12, 136.0, 400], [tgl(1944, 8, 25), -1.12, 136.0, 400]] },
  { id: "us-158", nama: "Tim Tempur Resimen 158 AS (Noemfoor)", satuan: "RCT 158 AS", pihak: "amerika", jenis: "infanteri", eselon: "resimen", titik: [[tgl(1944, 6, 29), -1.3, 135.6], [tgl(1944, 7, 2), -1.0, 134.85], [tgl(1944, 7, 31), -1.05, 134.9], [tgl(1944, 8, 31), -1.05, 134.9]] },
  { id: "us-503", nama: "Resimen Infanteri Payung 503 AS", satuan: "Payung 503 AS", pihak: "amerika", jenis: "lintas-udara", eselon: "resimen", titik: [[tgl(1944, 7, 3), -1.0, 134.86, 1400], [tgl(1944, 7, 31), -1.02, 134.88, 1300], [tgl(1944, 8, 15), -1.02, 134.88, 1300]] },
  { id: "us-morotai", nama: "Satuan Tugas Tradewind (Divisi 31 AS) ke Morotai", satuan: "Divisi 31 AS", pihak: "amerika", jenis: "infanteri", eselon: "divisi", titik: [[tgl(1944, 9, 12), -0.5, 130.5, 40000], [tgl(1944, 9, 15), 2.0, 128.3, 40000], [tgl(1944, 9, 30), 2.05, 128.3, 40000], [bln(1944, 12), 2.05, 128.3, 40000]] },
  { id: "jp-div32", nama: "Divisi 32 Jepang di Halmahera", satuan: "Divisi 32", pihak: "jepang", jenis: "infanteri", eselon: "divisi", titik: [[tgl(1944, 9, 1), 1.2, 127.9, 37000], [tgl(1944, 9, 30), 1.2, 127.9, 37000], [bln(1944, 12), 1.2, 127.9, 36000]] },

  // ——— Kalimantan, Mei – Juli 1945 ———
  { id: "au-tarakan", nama: "Brigade 26 Australia (Operasi Oboe 1)", satuan: "Brigade 26 Australia", pihak: "australia", jenis: "infanteri", eselon: "brigade", titik: [
    [tgl(1945, 4, 26), 2.35, 128.45, 12000], [tgl(1945, 4, 30), 3.0, 118.2, 12000], [tgl(1945, 5, 1), 3.29, 117.59, 12000], [tgl(1945, 5, 6), 3.33, 117.57, 11950],
    [tgl(1945, 6, 24), 3.4, 117.55, 11800], [tgl(1945, 7, 15), 3.4, 117.55, 11800]] },
  { id: "jp-tarakan", nama: "Batalion Infanteri Mandiri 455 dan AL Jepang di Tarakan", satuan: "Btl. 455 Tarakan", pihak: "jepang", jenis: "infanteri", eselon: "batalion", titik: [
    [tgl(1945, 4, 25), 3.35, 117.55, 2200], [tgl(1945, 5, 1), 3.35, 117.55, 2200], [tgl(1945, 5, 20), 3.38, 117.52, 1200], [tgl(1945, 6, 24), 3.42, 117.5, 250], [tgl(1945, 7, 1), 3.42, 117.5, 250]] },
  { id: "au-b18", nama: "Brigade 18 Australia (Divisi 7)", satuan: "Brigade 18 Australia", pihak: "australia", jenis: "infanteri", eselon: "brigade", titik: [[tgl(1945, 6, 27), -1.8, 117.4, 3500], [tgl(1945, 7, 1), -1.27, 116.83, 3500], [tgl(1945, 7, 3), -1.24, 116.86, 3450], [tgl(1945, 7, 10), -1.22, 116.82, 3400], [tgl(1945, 7, 31), -1.22, 116.82, 3400]] },
  { id: "au-b21", nama: "Brigade 21 Australia (Divisi 7)", satuan: "Brigade 21 Australia", pihak: "australia", jenis: "infanteri", eselon: "brigade", titik: [[tgl(1945, 6, 27), -1.8, 117.5, 3500], [tgl(1945, 7, 1), -1.27, 116.9, 3500], [tgl(1945, 7, 4), -1.26, 116.9, 3450], [tgl(1945, 7, 9), -1.21, 116.97, 3400], [tgl(1945, 7, 31), -1.21, 116.97, 3400]] },
  { id: "au-b25", nama: "Brigade 25 Australia (Divisi 7)", satuan: "Brigade 25 Australia", pihak: "australia", jenis: "infanteri", eselon: "brigade", titik: [[tgl(1945, 6, 28), -1.8, 117.3, 3500], [tgl(1945, 7, 2), -1.27, 116.85, 3500], [tgl(1945, 7, 7), -1.15, 116.88, 3450], [tgl(1945, 7, 21), -1.05, 116.9, 3350], [tgl(1945, 7, 31), -1.05, 116.9, 3350]] },
  { id: "jp-balikpapan", nama: "Pasukan Pangkalan Khusus 22 dan AD Jepang di Balikpapan", satuan: "Garnisun Balikpapan", pihak: "jepang", jenis: "marinir", eselon: "resimen", titik: [[tgl(1945, 6, 20), -1.22, 116.86, 3900], [tgl(1945, 7, 1), -1.22, 116.86, 3900], [tgl(1945, 7, 10), -1.12, 116.88, 2200], [tgl(1945, 7, 21), -1.0, 116.9, 1000], [tgl(1945, 7, 31), -1.0, 116.9, 1000]] },

  // ——— Revolusi 1945–1949 ———
  { id: "jp-kido", nama: "Batalion Kido Butai (Jepang)", satuan: "Kido Butai", pihak: "jepang", jenis: "infanteri", eselon: "batalion", titik: [[tgl(1945, 10, 1), -7.04, 110.42], [tgl(1945, 10, 14), -7.04, 110.42], [tgl(1945, 10, 16), -6.99, 110.41], [tgl(1945, 10, 20), -7.0, 110.41], [tgl(1945, 10, 31), -7.0, 110.41]] },
  { id: "id-semarang", nama: "Pemuda AMRI dan rakyat Semarang", satuan: "Pemuda Semarang", pihak: "indonesia", jenis: "laskar", titik: [[tgl(1945, 10, 1), -6.96, 110.39], [tgl(1945, 10, 14), -6.97, 110.4], [tgl(1945, 10, 16), -7.01, 110.42], [tgl(1945, 10, 19), -7.06, 110.4], [tgl(1945, 10, 31), -7.06, 110.4]] },
  { id: "id-surabaya", nama: "TKR dan laskar rakyat Surabaya", satuan: "TKR Surabaya", pihak: "indonesia", jenis: "laskar", eselon: "divisi", titik: [
    [tgl(1945, 9, 15), -7.27, 112.74, 120000], [tgl(1945, 10, 28), -7.27, 112.74, 120000], [tgl(1945, 11, 10), -7.27, 112.73, 120000], [tgl(1945, 11, 20), -7.33, 112.72, 110000],
    [tgl(1945, 11, 29), -7.45, 112.7, 100000], [bln(1946, 1), -7.45, 112.7, 100000]] },
  { id: "uk-surabaya", nama: "Brigade 49 dan Divisi 5 India (Inggris)", satuan: "Brigade 49 / Divisi 5 India", pihak: "inggris", jenis: "infanteri", eselon: "divisi", titik: [
    [tgl(1945, 10, 22), -6.9, 112.8, 6000], [tgl(1945, 10, 25), -7.2, 112.73, 6000], [tgl(1945, 10, 30), -7.22, 112.73, 5000], [tgl(1945, 11, 9), -7.2, 112.74, 24000],
    [tgl(1945, 11, 10), -7.23, 112.74, 24000], [tgl(1945, 11, 29), -7.28, 112.74, 24000], [bln(1946, 1), -7.28, 112.74, 24000]] },
  { id: "uk-ambarawa", nama: "Pasukan Sekutu di Magelang dan Ambarawa", satuan: "Sekutu (Ambarawa)", pihak: "inggris", jenis: "infanteri", eselon: "brigade", titik: [[tgl(1945, 10, 20), -6.99, 110.42], [tgl(1945, 10, 26), -7.48, 110.22], [tgl(1945, 11, 21), -7.26, 110.4], [tgl(1945, 12, 15), -7.1, 110.42], [bln(1946, 1), -6.99, 110.42]] },
  { id: "id-ambarawa", nama: "TKR di bawah Kolonel Soedirman", satuan: "TKR Soedirman", pihak: "indonesia", jenis: "infanteri", eselon: "resimen", titik: [[tgl(1945, 11, 15), -7.42, 109.23], [tgl(1945, 11, 26), -7.3, 110.36], [tgl(1945, 12, 15), -7.26, 110.4], [bln(1946, 1), -7.26, 110.4]] },
  { id: "nl-agresi1-barat", nama: "Divisi C Belanda (Jawa Barat)", satuan: "Divisi C", pihak: "belanda", jenis: "infanteri", eselon: "divisi", titik: [[tgl(1947, 7, 20), -6.2, 106.84], [tgl(1947, 7, 21), -6.3, 107.0], [tgl(1947, 7, 28), -6.73, 108.2], [tgl(1947, 8, 5), -6.87, 109.0], [bln(1947, 9), -6.87, 109.0]] },
  { id: "nl-agresi1-timur", nama: "Brigade Marinir Belanda (Jawa Timur)", satuan: "Brigade Marinir", pihak: "belanda", jenis: "marinir", eselon: "brigade", titik: [[tgl(1947, 7, 20), -7.25, 112.75, 5000], [tgl(1947, 7, 21), -7.45, 112.7, 5000], [tgl(1947, 7, 31), -7.98, 112.63, 5000], [tgl(1947, 8, 5), -8.17, 113.7, 5000], [bln(1947, 9), -8.17, 113.7, 5000]] },
  { id: "nl-agresi1-sumatra", nama: "Brigade Belanda di Sumatra Timur", satuan: "Brigade Z (Sumatra)", pihak: "belanda", jenis: "infanteri", eselon: "brigade", titik: [[tgl(1947, 7, 20), 3.59, 98.67], [tgl(1947, 7, 21), 3.45, 98.8], [tgl(1947, 8, 5), 2.96, 99.06], [bln(1947, 9), 2.96, 99.06]] },
  { id: "id-siliwangi", nama: "Divisi Siliwangi (hijrah)", satuan: "Divisi Siliwangi", pihak: "indonesia", jenis: "infanteri", eselon: "divisi", titik: [[bln(1948, 1), -6.95, 107.7, 35000], [bln(1948, 2), -7.4, 109.25, 35000], [bln(1948, 3), -7.8, 110.36, 35000], [bln(1948, 4), -7.8, 110.36, 35000]] },
  { id: "nl-kraai", nama: "Pasukan payung KST dan Brigade T", satuan: "KST + Brigade T", pihak: "belanda", jenis: "lintas-udara", eselon: "brigade", titik: [[bln(1948, 11), -6.99, 110.42, 432], [tgl(1948, 12, 18), -7.2, 110.42, 432], [tgl(1948, 12, 19), -7.79, 110.43, 2600], [tgl(1948, 12, 20), -7.8, 110.36, 2600], [bln(1949, 6), -7.8, 110.36, 2600]] },
  { id: "id-soedirman", nama: "Rombongan gerilya Panglima Soedirman", satuan: "Soedirman", pihak: "indonesia", jenis: "infanteri", eselon: "kompi", titik: [[tgl(1948, 12, 19), -7.8, 110.36], [bln(1949, 1), -7.95, 111.1], [tgl(1949, 1, 31), -7.82, 111.95], [bln(1949, 2), -8.07, 111.2], [bln(1949, 6), -8.07, 111.2], [bln(1949, 7), -7.8, 110.36]] },
  { id: "id-siliwangi-pulang", nama: "Long march Siliwangi kembali ke Jawa Barat", satuan: "Siliwangi (long march)", pihak: "indonesia", jenis: "infanteri", eselon: "divisi", titik: [[tgl(1948, 12, 19), -7.6, 110.0], [bln(1949, 1), -7.4, 108.9], [tgl(1949, 1, 31), -7.35, 108.6], [bln(1949, 2), -7.1, 107.9], [bln(1949, 3), -7.0, 107.6]] },
  { id: "id-su1maret", nama: "Pasukan Wehrkreise III (Serangan Umum)", satuan: "Wehrkreise III", pihak: "indonesia", jenis: "infanteri", eselon: "brigade", titik: [[bln(1949, 2), -7.95, 110.45, 2500], [bln(1949, 3), -7.8, 110.37, 2500], [bln(1949, 4), -7.95, 110.3, 2300]] },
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
];
