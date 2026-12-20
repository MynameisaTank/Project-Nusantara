/*
 * Satuan dan bentrok di Filipina dan Nugini timur, 1900–1954: Perang Filipina-Amerika dan perlawanan Moro,
 * Nugini Jerman 1914, Perang Pasifik 1941–1945, dan pemberontakan Huk.
 * Satuan yang juga bertempur di Indonesia (mis. Divisi 48 Jepang, Brigade 21 Australia, Resimen Payung 503 AS)
 * tidak diulang di sini; rutenya diperpanjang di pasukanMerdeka.ts.
 * Rute adalah perkiraan arah gerak umum. Jumlah dibulatkan dan berbeda antar-sumber.
 */
import type { Bentrok, Pasukan } from "../types";
import { bln, tgl } from "../lib/waktu";

const MANILA = [14.6, 120.98] as const;
const RABAUL = [-4.2, 152.17] as const;
const MORESBY = [-9.44, 147.18] as const;
const LINGAYEN = [16.05, 120.33] as const;
const TOROKINA = [-6.23, 155.05] as const;
const WEWAK = [-3.55, 143.63] as const;
const KOKODA = [-8.88, 147.74] as const;

export const PASUKAN_PASIFIK: Pasukan[] = [
  // ——— Perang Filipina-Amerika, 1900–1902 ———
  { id: "fil-aguinaldo", nama: "Markas Presiden Aguinaldo dan pengawalnya", satuan: "Pengawal Aguinaldo", pihak: "revfil", jenis: "infanteri", eselon: "kompi", akhir: "ditangkap", titik: [
    [bln(1900, 1), 17.5, 121.0, 300], [bln(1900, 6), 17.3, 121.6, 250], [bln(1900, 9), 17.06, 122.43, 150], [tgl(1901, 3, 23), 17.06, 122.43, 50]] },
  { id: "us-funston", nama: "Rombongan Funston dan Pengintai Macabebe", satuan: "Rombongan Funston", pihak: "amerika", jenis: "komando", eselon: "kompi", akhir: "bergabung", titik: [
    [tgl(1901, 3, 6), 14.6, 120.95, 90], [tgl(1901, 3, 14), 16.28, 122.12, 90], [tgl(1901, 3, 23), 17.06, 122.43, 90], [tgl(1901, 3, 28), 17.06, 122.43, 90]] },
  { id: "fil-lukban", nama: "Gerilya Samar (Jenderal Vicente Lukban)", satuan: "Gerilya Samar", pihak: "revfil", jenis: "laskar", eselon: "brigade", akhir: "ditangkap", titik: [
    [bln(1900, 1), 11.78, 124.88, 3000], [bln(1901, 6), 11.6, 125.2, 2500], [tgl(1901, 9, 28), 11.11, 125.39, 2500], [tgl(1901, 11, 1), 11.8, 125.1, 2000],
    [tgl(1902, 2, 18), 12.0, 124.8, 1000]] },
  { id: "us-balangiga", nama: "Kompi C, Resimen Infanteri 9 AS di Balangiga", satuan: "Kompi C/9 AS", pihak: "amerika", jenis: "infanteri", eselon: "kompi", akhir: "hancur", titik: [
    [tgl(1901, 8, 11), 11.11, 125.39, 74], [tgl(1901, 9, 28), 11.11, 125.39, 74], [tgl(1901, 9, 28.5), 11.11, 125.39, 26]] },
  { id: "us-smith-samar", nama: "Brigade 6 AS (Jacob H. Smith), kampanye hukuman di Samar", satuan: "Brigade 6 AS", pihak: "amerika", jenis: "infanteri", eselon: "brigade", akhir: "bergabung", titik: [
    [tgl(1901, 10, 10), 11.78, 124.88, 4000], [tgl(1901, 11, 15), 11.3, 125.3, 4000], [tgl(1902, 1, 20), 11.8, 125.2, 4000], [tgl(1902, 4, 27), 11.78, 124.88, 4000]] },
  { id: "fil-malvar", nama: "Tentara Filipina di Batangas (Jenderal Miguel Malvar)", satuan: "Pasukan Malvar", pihak: "revfil", jenis: "laskar", eselon: "brigade", akhir: "menyerah", titik: [
    [bln(1900, 1), 13.94, 121.16, 5000], [bln(1901, 6), 13.9, 121.3, 4000], [tgl(1902, 1, 1), 13.95, 121.4, 3000], [tgl(1902, 4, 16), 13.94, 121.16, 1500]] },
  { id: "us-bell", nama: "Brigade 3 AS (J. Franklin Bell) di Batangas dan Laguna", satuan: "Brigade Bell", pihak: "amerika", jenis: "infanteri", eselon: "brigade", akhir: "bergabung", titik: [
    [tgl(1901, 12, 8), 13.76, 121.06, 4000], [tgl(1902, 1, 15), 13.94, 121.16, 4000], [tgl(1902, 3, 1), 13.95, 121.4, 4000], [tgl(1902, 4, 20), 13.94, 121.16, 4000]] },

  // ——— Perlawanan Moro ———
  { id: "moro-dajo", nama: "Penduduk Tausug yang bertahan di kawah Bud Dajo", satuan: "Bud Dajo", pihak: "moro", jenis: "laskar", eselon: "batalion", akhir: "hancur", titik: [
    [bln(1906, 1), 5.98, 121.05, 1000], [tgl(1906, 3, 6), 5.98, 121.05, 1000], [tgl(1906, 3, 8), 5.98, 121.05, 1000]] },
  { id: "us-dajo", nama: "Pasukan AS ke Bud Dajo (Kolonel J.W. Duncan)", satuan: "Ekspedisi Bud Dajo", pihak: "amerika", jenis: "infanteri", eselon: "batalion", akhir: "bergabung", titik: [
    [tgl(1906, 3, 4), 6.05, 121.0, 790], [tgl(1906, 3, 6), 5.99, 121.04, 790], [tgl(1906, 3, 8), 5.98, 121.05, 770], [tgl(1906, 3, 12), 6.05, 121.0, 770]] },
  { id: "moro-bagsak", nama: "Pejuang Tausug di benteng Bud Bagsak", satuan: "Bud Bagsak", pihak: "moro", jenis: "laskar", eselon: "batalion", akhir: "hancur", titik: [
    [bln(1913, 1), 5.99, 121.2, 600], [tgl(1913, 6, 11), 5.99, 121.2, 600], [tgl(1913, 6, 15), 5.99, 121.2, 300]] },
  { id: "us-pershing", nama: "Pasukan Pershing: Pengintai Filipina dan Infanteri 8 AS", satuan: "Pasukan Pershing", pihak: "amerika", jenis: "infanteri", eselon: "batalion", akhir: "bergabung", titik: [
    [tgl(1913, 6, 9), 6.05, 121.0, 1200], [tgl(1913, 6, 11), 6.0, 121.17, 1200], [tgl(1913, 6, 15), 5.99, 121.2, 1150], [tgl(1913, 6, 20), 6.05, 121.0, 1150]] },

  // ——— Nugini Jerman, September 1914 ———
  { id: "au-anmef", nama: "Pasukan Ekspedisi Laut dan Militer Australia (AN&MEF)", satuan: "AN&MEF", pihak: "australia", jenis: "infanteri", eselon: "batalion", akhir: "bergabung", titik: [
    [tgl(1914, 9, 9), -3.9, 152.7, 1500], [tgl(1914, 9, 11), -4.33, 152.33, 1500], [tgl(1914, 9, 13), ...RABAUL, 1480], [tgl(1914, 9, 14), -4.37, 152.18, 1480],
    [tgl(1914, 9, 21), -4.35, 152.25, 1480], [tgl(1914, 9, 24), -5.22, 145.8, 1000], [bln(1914, 11), -5.22, 145.8, 1000], [bln(1915, 1), ...RABAUL, 1000]] },
  { id: "de-polisi", nama: "Pasukan polisi Melanesia dan cadangan Jerman (Kapten Carl von Klewitz)", satuan: "Polisi Jerman", pihak: "jerman", jenis: "infanteri", eselon: "kompi", akhir: "menyerah", titik: [
    [tgl(1914, 9, 1), -4.4, 152.3, 300], [tgl(1914, 9, 11), -4.4, 152.3, 300], [tgl(1914, 9, 12), -4.37, 152.18, 260], [tgl(1914, 9, 17), -4.37, 152.18, 250]] },
  { id: "au-ae1", nama: "Kapal selam HMAS AE1", satuan: "HMAS AE1", pihak: "australia", jenis: "kapal-selam", akhir: "hancur", titik: [
    [tgl(1914, 9, 9), -3.9, 152.7, 1], [tgl(1914, 9, 14), -4.1, 152.45, 1]] },

  // ——— Filipina, Desember 1941 – Mei 1942 ———
  { id: "jp-tanaka", nama: "Detasemen Tanaka dan Kanno (Divisi 48) di Aparri dan Vigan", satuan: "Det. Tanaka", pihak: "jepang", jenis: "infanteri", eselon: "batalion", akhir: "bergabung", titik: [
    [tgl(1941, 12, 8), 20.0, 121.5, 4000], [tgl(1941, 12, 10), 17.9, 120.6, 4000], [tgl(1941, 12, 14), 17.57, 120.39, 3900], [tgl(1941, 12, 20), 16.6, 120.33, 3900],
    [tgl(1941, 12, 24), 16.1, 120.35, 3900]] },
  { id: "jp-kimura", nama: "Detasemen Kimura (Divisi 16) di Legaspi", satuan: "Det. Kimura", pihak: "jepang", jenis: "infanteri", eselon: "batalion", akhir: "bergabung", titik: [
    [tgl(1941, 12, 11), 14.0, 124.5, 2500], [tgl(1941, 12, 12), 13.14, 123.75, 2500], [tgl(1941, 12, 20), 13.6, 123.2, 2500], [tgl(1941, 12, 28), 14.0, 121.8, 2400],
    [tgl(1942, 1, 2), 14.2, 121.3, 2400]] },
  { id: "jp-div16", nama: "Divisi 16 Jepang (Morioka, lalu Makino)", satuan: "Divisi 16", pihak: "jepang", jenis: "infanteri", eselon: "divisi", akhir: "hancur", titik: [
    [tgl(1941, 12, 22), 14.5, 122.5, 7000], [tgl(1941, 12, 24), 14.0, 121.6, 7000], [tgl(1941, 12, 30), 14.2, 121.3, 6900], [tgl(1942, 1, 2), 14.55, 121.05, 6800],
    [tgl(1942, 1, 25), 14.62, 120.35, 6000], [tgl(1942, 2, 15), 14.65, 120.4, 4500], [tgl(1942, 4, 9), 14.55, 120.45, 4500], [bln(1942, 6), ...MANILA, 9000],
    [bln(1944, 4), 11.0, 125.0, 18000], [tgl(1944, 10, 20), 11.0, 125.0, 18000], [tgl(1944, 10, 25), 10.95, 124.88, 14000], [tgl(1944, 11, 10), 10.9, 124.75, 9000],
    [tgl(1944, 12, 10), 10.9, 124.7, 4000], [tgl(1944, 12, 25), 10.92, 124.65, 1500]] },
  { id: "jp-bde65", nama: "Brigade 65 Jepang (Nara, lalu Matsuda)", satuan: "Brigade 65", pihak: "jepang", jenis: "infanteri", eselon: "brigade", akhir: "menyerah", titik: [
    [tgl(1942, 1, 1), 16.05, 120.35, 6500], [tgl(1942, 1, 9), 14.85, 120.52, 6500], [tgl(1942, 1, 25), 14.7, 120.5, 4500], [tgl(1942, 4, 3), 14.6, 120.45, 5000],
    [tgl(1942, 4, 9), 14.47, 120.5, 4800], [tgl(1942, 6, 1), ...MANILA, 4800], [tgl(1942, 12, 10), ...RABAUL, 4800], [bln(1943, 3), -5.5, 148.4, 4500],
    [tgl(1943, 12, 26), -5.5, 148.45, 4500], [tgl(1944, 1, 16), -5.6, 148.6, 3500], [tgl(1944, 3, 6), -5.3, 150.0, 2500], [tgl(1944, 4, 30), -4.6, 151.9, 2000],
    [tgl(1945, 9, 6), -4.4, 152.0, 2000]] },
  { id: "jp-div4", nama: "Divisi 4 Jepang (Kitano)", satuan: "Divisi 4", pihak: "jepang", jenis: "infanteri", eselon: "divisi", akhir: "keluar", titik: [
    [tgl(1942, 3, 15), 14.85, 120.55, 11000], [tgl(1942, 4, 3), 14.62, 120.45, 11000], [tgl(1942, 4, 9), 14.45, 120.5, 10800], [tgl(1942, 5, 5), 14.42, 120.53, 10500],
    [tgl(1942, 5, 6), 14.38, 120.59, 10000], [tgl(1942, 6, 15), ...MANILA, 10000], [tgl(1942, 7, 15), 21.8, 122.0, 10000]] },
  { id: "us-fildiv", nama: "Divisi Filipina AS (Infanteri 31 dan Pengintai Filipina 45 dan 57)", satuan: "Divisi Filipina", pihak: "amerika", jenis: "infanteri", eselon: "divisi", akhir: "menyerah", titik: [
    [tgl(1941, 12, 8), 14.6, 121.05, 10000], [tgl(1941, 12, 30), 14.95, 120.6, 10000], [tgl(1942, 1, 9), 14.72, 120.55, 9500], [tgl(1942, 1, 25), 14.62, 120.5, 9000],
    [tgl(1942, 4, 9), 14.47, 120.5, 7000]] },
  { id: "fil-korps1", nama: "Korps I Filipina (Wainwright): Divisi 1, 11, 21, 91 Tentara Filipina", satuan: "Korps I Filipina", pihak: "filipina", jenis: "infanteri", eselon: "korps", akhir: "menyerah", titik: [
    [tgl(1941, 12, 21), 16.0, 120.4, 28000], [tgl(1941, 12, 26), 15.6, 120.6, 26000], [tgl(1942, 1, 1), 15.05, 120.6, 24000], [tgl(1942, 1, 9), 14.8, 120.3, 22500],
    [tgl(1942, 1, 26), 14.65, 120.3, 21000], [tgl(1942, 4, 9), 14.55, 120.35, 18000]] },
  { id: "fil-korps2", nama: "Korps II Filipina (Parker): Divisi 21, 31, 41, 51 Tentara Filipina", satuan: "Korps II Filipina", pihak: "filipina", jenis: "infanteri", eselon: "korps", akhir: "menyerah", titik: [
    [tgl(1941, 12, 24), 14.1, 121.5, 26000], [tgl(1941, 12, 31), 14.85, 120.8, 25000], [tgl(1942, 1, 9), 14.73, 120.55, 25000], [tgl(1942, 1, 26), 14.6, 120.55, 24000],
    [tgl(1942, 4, 9), 14.5, 120.55, 20000]] },
  { id: "us-corregidor", nama: "Garnisun Corregidor: Marinir 4 AS dan Artileri Pantai", satuan: "Garnisun Corregidor", pihak: "amerika", jenis: "marinir", eselon: "resimen", akhir: "menyerah", titik: [
    [tgl(1941, 12, 27), 14.385, 120.575, 11000], [tgl(1942, 4, 10), 14.385, 120.575, 13000], [tgl(1942, 5, 6), 14.385, 120.575, 11500]] },
  { id: "fil-sharp", nama: "Pasukan Visayas-Mindanao (Brigjen William Sharp)", satuan: "Pasukan Mindanao", pihak: "filipina", jenis: "infanteri", eselon: "korps", akhir: "menyerah", titik: [
    [bln(1942, 1), 8.15, 125.0, 25000], [tgl(1942, 4, 29), 7.6, 124.4, 25000], [tgl(1942, 5, 3), 7.9, 124.6, 22000], [tgl(1942, 5, 10), 8.15, 125.13, 20000]] },

  // ——— Nugini, Januari 1942 – Januari 1943 ———
  { id: "au-lark", nama: "Lark Force (Batalion 2/22 Australia) di Rabaul", satuan: "Lark Force", pihak: "australia", jenis: "infanteri", eselon: "batalion", akhir: "menyerah", titik: [
    [bln(1941, 4), ...RABAUL, 1400], [tgl(1942, 1, 23), ...RABAUL, 1400], [tgl(1942, 1, 26), -4.5, 152.1, 1100], [tgl(1942, 2, 4), -4.95, 151.95, 900]] },
  { id: "jp-nankai", nama: "Detasemen Laut Selatan (Nankai Shitai, Mayor Jenderal Horii)", satuan: "Det. Laut Selatan", pihak: "jepang", jenis: "infanteri", eselon: "brigade", akhir: "hancur", titik: [
    [tgl(1942, 1, 20), -3.2, 152.6, 5300], [tgl(1942, 1, 23), ...RABAUL, 5300], [tgl(1942, 7, 18), ...RABAUL, 5300], [tgl(1942, 7, 21), -8.62, 148.25, 5300],
    [tgl(1942, 7, 29), ...KOKODA, 5000], [tgl(1942, 8, 26), -8.98, 147.72, 6500], [tgl(1942, 9, 8), -9.12, 147.65, 6000], [tgl(1942, 9, 16), -9.25, 147.43, 5500],
    [tgl(1942, 9, 26), -9.2, 147.5, 5000], [tgl(1942, 10, 28), -9.0, 147.7, 4000], [tgl(1942, 11, 11), -8.87, 148.0, 3000], [tgl(1942, 11, 19), -8.7, 148.3, 2500],
    [tgl(1943, 1, 22), -8.7, 148.32, 1000]] },
  { id: "au-39", nama: "Batalion 39 Australia (Maroubra Force)", satuan: "Btl. 39 Australia", pihak: "australia", jenis: "infanteri", eselon: "batalion", akhir: "bergabung", titik: [
    [tgl(1942, 7, 7), ...MORESBY, 550], [tgl(1942, 7, 20), -9.0, 147.65, 550], [tgl(1942, 7, 29), ...KOKODA, 500], [tgl(1942, 8, 10), -8.92, 147.72, 450],
    [tgl(1942, 8, 26), -8.98, 147.72, 400], [tgl(1942, 9, 5), -9.13, 147.65, 250], [tgl(1942, 9, 15), ...MORESBY, 200], [tgl(1942, 12, 10), -8.7, 148.3, 300],
    [tgl(1943, 1, 22), -8.7, 148.32, 200]] },
  { id: "jp-milne", nama: "Pasukan Pendarat Khusus AL Jepang (Kure 5 dan Sasebo 5) di Teluk Milne", satuan: "SNLF Teluk Milne", pihak: "jepang", jenis: "marinir", eselon: "batalion", bendera: "jepang-al", akhir: "keluar", titik: [
    [tgl(1942, 8, 25), -10.2, 150.7, 1900], [tgl(1942, 8, 26), -10.33, 150.55, 1900], [tgl(1942, 8, 31), -10.35, 150.45, 1400], [tgl(1942, 9, 5), -10.3, 150.6, 1300],
    [tgl(1942, 9, 7), -9.3, 151.5, 1300]] },
  { id: "au-milne", nama: "Milne Force (Mayor Jenderal Clowes): Brigade 7 dan 18 Australia", satuan: "Milne Force", pihak: "australia", jenis: "infanteri", eselon: "divisi", akhir: "bergabung", titik: [
    [tgl(1942, 7, 1), -10.36, 150.42, 4500], [tgl(1942, 8, 25), -10.36, 150.42, 8800], [tgl(1942, 8, 31), -10.36, 150.45, 8700], [tgl(1942, 9, 7), -10.3, 150.6, 8600],
    [bln(1942, 11), -10.36, 150.42, 8000]] },
  { id: "jp-buna", nama: "Garnisun Buna (AL Yasuda dan Resimen 229)", satuan: "Garnisun Buna", pihak: "jepang", jenis: "infanteri", eselon: "resimen", akhir: "hancur", titik: [
    [tgl(1942, 8, 13), -8.66, 148.4, 2500], [tgl(1942, 11, 19), -8.66, 148.4, 2500], [tgl(1942, 12, 20), -8.67, 148.38, 1500], [tgl(1943, 1, 2), -8.66, 148.38, 600]] },
  { id: "us-div32", nama: "Divisi 32 AS (Harding, lalu Eichelberger)", satuan: "Divisi 32 AS", pihak: "amerika", jenis: "infanteri", eselon: "divisi", akhir: "bergabung", titik: [
    [tgl(1942, 11, 8), -9.0, 148.6, 10800], [tgl(1942, 11, 19), -8.7, 148.38, 10800], [tgl(1943, 1, 2), -8.67, 148.38, 9000], [tgl(1943, 1, 22), -8.7, 148.32, 8500],
    [tgl(1943, 2, 20), -17.9, 146.0, 8500], [tgl(1943, 12, 20), -17.9, 146.0, 13000], [tgl(1944, 1, 2), -5.62, 146.47, 13000], [tgl(1944, 4, 1), -5.62, 146.47, 13000],
    [tgl(1944, 4, 30), -3.15, 142.4, 13000], [tgl(1944, 7, 10), -3.2, 142.75, 12500], [tgl(1944, 8, 25), -3.2, 142.75, 12000], [tgl(1944, 11, 14), 11.2, 125.0, 12000],
    [tgl(1944, 12, 5), 11.2, 124.62, 11000], [tgl(1944, 12, 31), 11.3, 124.5, 10500], [tgl(1945, 1, 27), ...LINGAYEN, 10500], [tgl(1945, 3, 1), 16.1, 120.75, 10000],
    [tgl(1945, 5, 28), 16.3, 120.88, 9000], [tgl(1945, 7, 1), 16.3, 120.88, 9000]] },

  // ——— Laut Karang, Mei 1942 ———
  { id: "jp-kd5", nama: "Divisi Kapal Induk 5 Jepang: Shokaku dan Zuikaku (Laksamana Hara)", satuan: "Shokaku dan Zuikaku", pihak: "jepang", jenis: "kapal-induk", bendera: "jepang-al", akhir: "keluar", titik: [
    [tgl(1942, 5, 4), -7.5, 157.8, 2], [tgl(1942, 5, 6), -12.0, 157.0, 2], [tgl(1942, 5, 8), -13.7, 156.4, 2], [tgl(1942, 5, 10), -9.0, 157.0, 1], [tgl(1942, 5, 12), -5.0, 157.8, 1]] },
  { id: "us-tf17", nama: "Gugus Tugas 17 AS: Lexington dan Yorktown (Laksamana Muda Fletcher)", satuan: "Gugus Tugas 17", pihak: "amerika", jenis: "kapal-induk", akhir: "keluar", titik: [
    [tgl(1942, 5, 4), -15.5, 157.8, 2], [tgl(1942, 5, 7), -15.5, 155.5, 2], [tgl(1942, 5, 8), -15.2, 156.2, 2], [tgl(1942, 5, 9), -16.5, 157.0, 1], [tgl(1942, 5, 11), -17.9, 157.8, 1]] },
  { id: "jp-mo", nama: "Gugus pendaratan Operasi MO ke Port Moresby dan kapal induk ringan Shoho", satuan: "Konvoi Operasi MO", pihak: "jepang", jenis: "kapal-angkut", bendera: "jepang-al", akhir: "keluar", titik: [
    [tgl(1942, 5, 4), ...RABAUL, 14], [tgl(1942, 5, 6), -9.0, 152.5, 14], [tgl(1942, 5, 7), -10.4, 152.8, 13], [tgl(1942, 5, 9), -7.0, 152.5, 12], [tgl(1942, 5, 11), ...RABAUL, 12]] },

  // ——— Nugini, 1943 ———
  { id: "jp-okabe", nama: "Detasemen Okabe (Resimen 102 Jepang)", satuan: "Det. Okabe", pihak: "jepang", jenis: "infanteri", eselon: "resimen", akhir: "bergabung", titik: [
    [tgl(1943, 1, 7), -6.73, 147.0, 3000], [tgl(1943, 1, 16), -7.15, 146.95, 3000], [tgl(1943, 1, 29), -7.32, 146.74, 2700], [tgl(1943, 2, 5), -7.22, 146.88, 2000],
    [tgl(1943, 2, 15), -7.18, 147.0, 1800]] },
  { id: "au-kanga", nama: "Kanga Force dan Brigade 17 Australia (Moten) di Wau", satuan: "Brigade 17 Australia", pihak: "australia", jenis: "infanteri", eselon: "brigade", akhir: "bergabung", titik: [
    [tgl(1942, 5, 1), -7.34, 146.72, 700], [tgl(1943, 1, 14), -7.34, 146.72, 900], [tgl(1943, 1, 29), -7.34, 146.72, 3000], [tgl(1943, 2, 15), -7.25, 146.85, 3000],
    [tgl(1943, 7, 14), -7.18, 147.0, 2800], [tgl(1943, 9, 11), -7.05, 147.05, 2600], [tgl(1943, 9, 20), -7.05, 147.05, 2600]] },
  { id: "jp-konvoi81", nama: "Konvoi Operasi 81: delapan kapal angkut dan delapan kapal perusak Jepang", satuan: "Konvoi Operasi 81", pihak: "jepang", jenis: "kapal-angkut", bendera: "jepang-al", akhir: "hancur", titik: [
    [tgl(1943, 2, 28), ...RABAUL, 16], [tgl(1943, 3, 1), -5.0, 150.5, 16], [tgl(1943, 3, 2), -5.6, 149.0, 15], [tgl(1943, 3, 3), -7.0, 148.25, 4]] },
  { id: "us-bismarck", nama: "Pembom Angkatan Udara Kelima AS dan RAAF dalam Pertempuran Laut Bismarck", satuan: "Pembom Sekutu", pihak: "amerika", jenis: "pesawat-pembom", bendera: "amerika-48", akhir: "keluar", titik: [
    [tgl(1943, 3, 1), ...MORESBY, 130], [tgl(1943, 3, 2), -6.0, 148.8, 130], [tgl(1943, 3, 3), -7.0, 148.25, 130], [tgl(1943, 3, 4), ...MORESBY, 126]] },
  { id: "jp-yamamoto", nama: "Pembom G4M yang membawa Laksamana Yamamoto", satuan: "Pesawat Yamamoto", pihak: "jepang", jenis: "pesawat-angkut", bendera: "jepang-al", akhir: "hancur", titik: [
    [tgl(1943, 4, 18), ...RABAUL, 2], [tgl(1943, 4, 18.3), -6.6, 155.4, 2], [tgl(1943, 4, 18.32), -6.82, 155.62, 2]] },
  { id: "us-339fs", nama: "Skuadron Pemburu 339 AS (P-38 Lightning)", satuan: "P-38 Skuadron 339", pihak: "amerika", jenis: "pesawat-pemburu", bendera: "amerika-48", akhir: "keluar", titik: [
    [tgl(1943, 4, 18), -8.5, 157.9, 16], [tgl(1943, 4, 18.3), -6.6, 155.4, 16], [tgl(1943, 4, 18.32), -6.82, 155.62, 16], [tgl(1943, 4, 18.6), -8.5, 157.9, 15]] },
  { id: "jp-div51", nama: "Divisi 51 Jepang (Nakano) di Salamaua dan Lae", satuan: "Divisi 51", pihak: "jepang", jenis: "infanteri", eselon: "divisi", akhir: "bergabung", titik: [
    [tgl(1943, 3, 10), -6.73, 147.0, 6000], [bln(1943, 5), -7.05, 147.05, 7000], [tgl(1943, 9, 11), -7.0, 147.05, 6500], [tgl(1943, 9, 16), -6.73, 147.0, 8000],
    [tgl(1943, 10, 15), -6.2, 147.3, 6000], [tgl(1944, 1, 15), -5.95, 147.35, 5000], [tgl(1944, 2, 15), -5.22, 145.8, 4500], [tgl(1944, 4, 1), -4.15, 144.9, 4500],
    [tgl(1944, 5, 1), ...WEWAK, 4500]] },
  { id: "jp-div20", nama: "Divisi 20 Jepang (Katagiri) di Finschhafen dan Sattelberg", satuan: "Divisi 20", pihak: "jepang", jenis: "infanteri", eselon: "divisi", akhir: "bergabung", titik: [
    [bln(1943, 6), -5.22, 145.8, 10000], [tgl(1943, 9, 25), -6.48, 147.72, 9000], [tgl(1943, 10, 16), -6.55, 147.8, 8500], [tgl(1943, 11, 25), -6.48, 147.72, 7000],
    [tgl(1944, 1, 15), -5.95, 147.35, 5000], [tgl(1944, 2, 15), -5.22, 145.8, 4500], [tgl(1944, 5, 1), ...WEWAK, 4000]] },
  { id: "au-b20", nama: "Brigade 20 Australia (Divisi 9) di Finschhafen", satuan: "Brigade 20 Australia", pihak: "australia", jenis: "infanteri", eselon: "brigade", akhir: "keluar", titik: [
    [tgl(1943, 9, 4), -6.7, 147.18, 3500], [tgl(1943, 9, 16), -6.73, 147.0, 3500], [tgl(1943, 9, 22), -6.55, 147.85, 3500], [tgl(1943, 10, 2), -6.6, 147.85, 3400],
    [tgl(1943, 10, 16), -6.55, 147.82, 3200], [tgl(1943, 11, 25), -6.5, 147.75, 3100], [tgl(1944, 1, 15), -5.95, 147.35, 3000], [tgl(1944, 2, 20), -6.6, 147.85, 3000],
    [tgl(1944, 3, 5), -17.9, 146.0, 3000]] },
  { id: "us-mar1", nama: "Divisi Marinir 1 AS (Rupertus) di Tanjung Gloucester", satuan: "Divisi Marinir 1", pihak: "amerika", jenis: "marinir", eselon: "divisi", akhir: "keluar", titik: [
    [tgl(1943, 12, 24), -6.5, 148.5, 19000], [tgl(1943, 12, 26), -5.45, 148.43, 19000], [tgl(1943, 12, 30), -5.47, 148.42, 19000], [tgl(1944, 1, 16), -5.6, 148.6, 18500],
    [tgl(1944, 3, 6), -5.27, 150.03, 18000], [tgl(1944, 4, 25), -5.45, 148.43, 18000], [tgl(1944, 5, 5), -8.0, 157.9, 18000]] },
  { id: "us-112", nama: "Resimen Kavaleri 112 AS di Arawe", satuan: "Kavaleri 112 AS", pihak: "amerika", jenis: "kavaleri", eselon: "resimen", akhir: "bergabung", titik: [
    [tgl(1943, 12, 14), -6.6, 149.2, 1900], [tgl(1943, 12, 15), -6.17, 149.03, 1900], [bln(1944, 2), -6.17, 149.03, 1800], [tgl(1944, 5, 1), -6.17, 149.03, 1800]] },

  // ——— Bougainville, November 1943 – Agustus 1945 ———
  { id: "us-mar3", nama: "Divisi Marinir 3 AS (Turnage) di Teluk Empress Augusta", satuan: "Divisi Marinir 3", pihak: "amerika", jenis: "marinir", eselon: "divisi", akhir: "keluar", titik: [
    [tgl(1943, 10, 30), -7.2, 156.5, 14000], [tgl(1943, 11, 1), ...TOROKINA, 14000], [tgl(1943, 11, 20), -6.15, 155.1, 13500], [tgl(1943, 12, 28), -6.15, 155.1, 13000],
    [tgl(1944, 1, 10), -7.5, 157.9, 13000]] },
  { id: "us-div37", nama: "Divisi 37 AS (Beightler)", satuan: "Divisi 37 AS", pihak: "amerika", jenis: "infanteri", eselon: "divisi", akhir: "bergabung", titik: [
    [tgl(1943, 7, 20), -8.4, 157.31, 14000], [tgl(1943, 7, 23), -8.36, 157.3, 14000], [tgl(1943, 8, 5), -8.33, 157.26, 13500], [tgl(1943, 9, 5), -9.42, 160.05, 13500],
    [tgl(1943, 11, 1), -9.42, 160.05, 14000], [tgl(1943, 11, 8), -6.6, 156.0, 14000], [tgl(1943, 11, 10), ...TOROKINA, 14000], [tgl(1944, 3, 8), -6.15, 155.08, 14000], [tgl(1944, 3, 25), -6.15, 155.08, 13800],
    [tgl(1944, 12, 15), ...TOROKINA, 14000], [tgl(1945, 1, 9), ...LINGAYEN, 14000], [tgl(1945, 1, 23), 15.18, 120.55, 14000], [tgl(1945, 2, 4), 14.62, 120.98, 13800],
    [tgl(1945, 2, 23), 14.59, 120.975, 13000], [tgl(1945, 3, 3), ...MANILA, 12500], [tgl(1945, 4, 26), 16.41, 120.6, 12000], [tgl(1945, 6, 26), 17.6, 121.72, 11500],
    [tgl(1945, 8, 15), 17.6, 121.72, 11500]] },
  { id: "jp-div6", nama: "Divisi 6 Jepang (Kanda) di Bougainville", satuan: "Divisi 6", pihak: "jepang", jenis: "infanteri", eselon: "divisi", akhir: "menyerah", titik: [
    [bln(1943, 1), -6.75, 155.68, 15000], [tgl(1944, 2, 20), -6.5, 155.4, 15000], [tgl(1944, 3, 8), -6.15, 155.12, 12000], [tgl(1944, 3, 27), -6.35, 155.3, 8000],
    [bln(1944, 12), -6.6, 155.5, 8000], [tgl(1945, 3, 28), -6.4, 155.3, 7000], [bln(1945, 6), -6.65, 155.55, 6000], [tgl(1945, 9, 8), -6.75, 155.68, 5500]] },
  { id: "au-korps2", nama: "Korps II Australia (Savige) di Bougainville", satuan: "Korps II Australia", pihak: "australia", jenis: "infanteri", eselon: "korps", akhir: "bergabung", titik: [
    [tgl(1944, 11, 22), ...TOROKINA, 30000], [tgl(1945, 1, 15), -6.3, 155.2, 30000], [tgl(1945, 3, 28), -6.4, 155.3, 29000], [bln(1945, 6), -6.6, 155.5, 29000],
    [tgl(1945, 9, 8), -6.6, 155.5, 29000]] },

  // ——— Kepulauan Admiralty, Aitape, Wewak, Rabaul ———
  { id: "jp-manus", nama: "Garnisun Jepang Kepulauan Admiralty (Kolonel Ezaki)", satuan: "Garnisun Admiralty", pihak: "jepang", jenis: "infanteri", eselon: "resimen", akhir: "hancur", titik: [
    [tgl(1942, 4, 8), -2.03, 147.27, 1000], [bln(1943, 12), -2.03, 147.27, 3800], [tgl(1944, 2, 29), -2.06, 147.42, 3800], [tgl(1944, 3, 15), -2.03, 147.27, 2000],
    [tgl(1944, 3, 25), -2.05, 147.1, 800]] },
  { id: "us-kav1", nama: "Divisi Kavaleri 1 AS (Swift, lalu Mudge)", satuan: "Kavaleri 1 AS", pihak: "amerika", jenis: "kavaleri", eselon: "divisi", akhir: "bergabung", titik: [
    [tgl(1944, 2, 28), -2.6, 147.6, 1000], [tgl(1944, 2, 29), -2.06, 147.42, 1000], [tgl(1944, 3, 15), -2.03, 147.27, 9000], [tgl(1944, 5, 18), -2.03, 147.27, 9000],
    [tgl(1944, 10, 12), -2.03, 147.4, 12000], [tgl(1944, 10, 20), 11.22, 125.02, 12000], [tgl(1944, 11, 15), 11.4, 124.95, 11800], [tgl(1944, 12, 31), 11.3, 124.6, 11500],
    [tgl(1945, 1, 27), ...LINGAYEN, 11500], [tgl(1945, 2, 1), 15.5, 121.0, 11500], [tgl(1945, 2, 3), 14.61, 120.99, 11300], [tgl(1945, 3, 3), 14.62, 121.05, 11000],
    [tgl(1945, 5, 1), 14.6, 121.3, 10500], [tgl(1945, 6, 30), 14.0, 121.6, 10500]] },
  { id: "jp-ta18", nama: "Tentara ke-18 Jepang (Adachi): Divisi 20, 41, dan 51", satuan: "Tentara ke-18", pihak: "jepang", jenis: "infanteri", eselon: "tentara", akhir: "menyerah", titik: [
    [tgl(1944, 5, 1), ...WEWAK, 55000], [tgl(1944, 7, 1), -3.3, 143.0, 50000], [tgl(1944, 7, 10), -3.2, 142.78, 45000], [tgl(1944, 8, 5), -3.3, 143.0, 35000],
    [bln(1944, 11), -3.5, 143.3, 35000], [tgl(1945, 5, 11), -3.6, 143.5, 20000], [tgl(1945, 9, 13), -3.6, 143.5, 13000]] },
  { id: "au-div6", nama: "Divisi 6 Australia (Stevens): kampanye Aitape-Wewak", satuan: "Divisi 6 Australia", pihak: "australia", jenis: "infanteri", eselon: "divisi", akhir: "bergabung", titik: [
    [tgl(1944, 11, 1), -3.15, 142.35, 13000], [tgl(1945, 1, 15), -3.3, 142.9, 13000], [tgl(1945, 3, 17), -3.4, 143.25, 12800], [tgl(1945, 5, 11), ...WEWAK, 12500],
    [tgl(1945, 8, 15), -3.6, 143.5, 12000], [tgl(1945, 9, 13), -3.53, 143.55, 12000]] },
  { id: "jp-ta8", nama: "Tentara Wilayah ke-8 Jepang (Imamura) di Rabaul", satuan: "Tentara Wilayah 8", pihak: "jepang", jenis: "infanteri", eselon: "tentara", akhir: "menyerah", titik: [
    [tgl(1942, 11, 26), ...RABAUL, 50000], [bln(1943, 12), ...RABAUL, 90000], [bln(1944, 6), -4.3, 152.1, 100000], [tgl(1945, 9, 6), -4.3, 152.1, 100000]] },
  { id: "au-div5", nama: "Divisi 5 Australia di Britania Baru", satuan: "Divisi 5 Australia", pihak: "australia", jenis: "infanteri", eselon: "divisi", akhir: "bergabung", titik: [
    [tgl(1944, 11, 4), -5.6, 151.5, 8000], [tgl(1945, 3, 1), -5.1, 151.8, 8000], [tgl(1945, 9, 6), -4.95, 151.95, 8000], [tgl(1945, 9, 15), -4.4, 152.1, 8000]] },

  // ——— Leyte, Oktober – Desember 1944 ———
  { id: "jp-kurita44", nama: "Pasukan Serang Pertama Jepang (Kurita): Yamato, Musashi, dan 37 kapal", satuan: "Pasukan Kurita", pihak: "jepang", jenis: "kapal", bendera: "jepang-al", akhir: "keluar", titik: [
    [tgl(1944, 10, 18), -0.15, 104.6, 39], [tgl(1944, 10, 20.5), 4.95, 114.9, 39], [tgl(1944, 10, 22), 4.95, 114.9, 39], [tgl(1944, 10, 23), 9.5, 117.5, 36], [tgl(1944, 10, 24), 12.8, 122.5, 33], [tgl(1944, 10, 25), 11.8, 126.0, 30],
    [tgl(1944, 10, 26), 12.55, 124.25, 26], [tgl(1944, 10, 28), 4.95, 114.9, 26]] },
  { id: "jp-nishimura", nama: "Pasukan Nishimura: kapal tempur Yamashiro dan Fuso", satuan: "Pasukan Nishimura", pihak: "jepang", jenis: "kapal", bendera: "jepang-al", akhir: "hancur", titik: [
    [tgl(1944, 10, 18), -0.15, 104.6, 7], [tgl(1944, 10, 20.5), 4.95, 114.9, 7], [tgl(1944, 10, 22), 4.95, 114.9, 7], [tgl(1944, 10, 24), 9.0, 122.5, 7], [tgl(1944, 10, 25), 10.2, 125.4, 1]] },
  { id: "jp-shima", nama: "Pasukan Serang Kedua Jepang (Laksamana Madya Shima): dua kapal penjelajah berat dan kapal perusak", satuan: "Pasukan Shima", pihak: "jepang", jenis: "kapal", bendera: "jepang-al", akhir: "keluar", titik: [
    [tgl(1944, 10, 21), 21.8, 119.8, 7], [tgl(1944, 10, 24), 11.9, 120.2, 7], [tgl(1944, 10, 25.1), 10.1, 125.3, 7], [tgl(1944, 10, 25.3), 9.5, 124.8, 6], [tgl(1944, 10, 28), 11.9, 120.2, 6]] },
  { id: "jp-ozawa44", nama: "Pasukan Utara Jepang (Ozawa): umpan empat kapal induk", satuan: "Pasukan Ozawa", pihak: "jepang", jenis: "kapal-induk", bendera: "jepang-al", akhir: "keluar", titik: [
    [tgl(1944, 10, 22), 21.9, 128.5, 17], [tgl(1944, 10, 24), 20.0, 126.8, 17], [tgl(1944, 10, 25), 19.3, 126.2, 10], [tgl(1944, 10, 27), 21.9, 127.0, 10]] },
  { id: "us-tf38", nama: "Gugus Tugas 38 AS: kapal induk cepat Armada Ketiga (Halsey)", satuan: "Gugus Tugas 38", pihak: "amerika", jenis: "kapal-induk", akhir: "keluar", titik: [
    [tgl(1944, 10, 15), 16.0, 127.5, 17], [tgl(1944, 10, 24), 14.5, 125.0, 17], [tgl(1944, 10, 25), 17.5, 126.0, 16], [tgl(1944, 10, 27), 13.5, 126.5, 16],
    [bln(1944, 12), 14.0, 127.0, 16], [tgl(1945, 1, 9), 18.0, 122.5, 16], [tgl(1945, 1, 20), 21.9, 121.0, 16]] },
  { id: "us-taffy3", nama: "Taffy 3: enam kapal induk pengawal (Laksamana Muda Clifton Sprague)", satuan: "Taffy 3", pihak: "amerika", jenis: "kapal-induk", akhir: "keluar", titik: [
    [tgl(1944, 10, 18), 11.2, 126.3, 13], [tgl(1944, 10, 25), 11.7, 126.0, 9], [tgl(1944, 10, 27), 10.9, 125.6, 8], [tgl(1944, 11, 1), 8.0, 128.0, 8]] },
  { id: "us-oldendorf", nama: "Gugus bombardemen Oldendorf: enam kapal tempur di Selat Surigao", satuan: "Kapal tempur Oldendorf", pihak: "amerika", jenis: "kapal", akhir: "keluar", titik: [
    [tgl(1944, 10, 18), 10.6, 125.6, 42], [tgl(1944, 10, 24), 10.6, 125.4, 42], [tgl(1944, 10, 25), 10.4, 125.38, 42], [tgl(1944, 11, 25), 10.9, 125.3, 40],
    [tgl(1944, 12, 31), 15.0, 120.0, 40], [tgl(1945, 1, 6), 16.2, 120.2, 38], [tgl(1945, 1, 15), 16.2, 120.2, 38], [tgl(1945, 1, 25), 21.9, 121.5, 38]] },
  { id: "us-korps24", nama: "Korps XXIV AS (Hodge): Divisi 7, 77, dan 96", satuan: "Korps XXIV AS", pihak: "amerika", jenis: "infanteri", eselon: "korps", akhir: "keluar", titik: [
    [tgl(1944, 10, 19), 10.9, 125.4, 50000], [tgl(1944, 10, 20), 10.95, 125.03, 50000], [tgl(1944, 11, 1), 10.95, 124.9, 49000], [tgl(1944, 12, 7), 10.95, 124.6, 48000],
    [tgl(1944, 12, 25), 11.0, 124.6, 47000], [tgl(1945, 2, 10), 11.0, 125.0, 47000], [tgl(1945, 3, 15), 21.9, 127.5, 47000]] },
  { id: "jp-div1", nama: "Divisi 1 Jepang (Kataoka) di Ormoc dan Breakneck Ridge", satuan: "Divisi 1", pihak: "jepang", jenis: "infanteri", eselon: "divisi", akhir: "hancur", titik: [
    [tgl(1944, 11, 1), 11.0, 124.6, 11000], [tgl(1944, 11, 5), 11.2, 124.6, 11000], [tgl(1944, 12, 10), 11.15, 124.58, 5000], [tgl(1944, 12, 31), 11.2, 124.5, 1500]] },
  { id: "fil-kangleon", nama: "Gerilya Leyte (Kolonel Ruperto Kangleon)", satuan: "Gerilya Leyte", pihak: "filipina", jenis: "laskar", eselon: "resimen", akhir: "bergabung", titik: [
    [bln(1943, 6), 10.6, 124.9, 3000], [tgl(1944, 10, 20), 10.95, 124.9, 3200], [tgl(1944, 12, 31), 10.95, 124.9, 3200]] },

  // ——— Luzon dan pulau-pulau selatan, Desember 1944 – September 1945 ———
  { id: "us-11ab", nama: "Divisi Lintas Udara 11 AS (Swing)", satuan: "Lintas Udara 11 AS", pihak: "amerika", jenis: "lintas-udara", eselon: "divisi", akhir: "bergabung", titik: [
    [tgl(1944, 11, 18), 10.95, 125.03, 8000], [tgl(1944, 12, 15), 10.95, 124.85, 8000], [tgl(1945, 1, 20), 10.95, 125.03, 8000], [tgl(1945, 1, 31), 14.07, 120.63, 8000],
    [tgl(1945, 2, 3), 14.1, 120.93, 8000], [tgl(1945, 2, 5), 14.5, 121.0, 7800], [tgl(1945, 2, 23), 14.17, 121.24, 7500], [tgl(1945, 4, 1), 13.76, 121.06, 7500],
    [tgl(1945, 6, 23), 18.3, 121.6, 7300], [tgl(1945, 7, 15), 18.3, 121.6, 7300]] },
  { id: "jp-shobu", nama: "Kelompok Shobu (Yamashita): Tentara Wilayah ke-14 di Luzon utara", satuan: "Kelompok Shobu", pihak: "jepang", jenis: "infanteri", eselon: "tentara", akhir: "menyerah", titik: [
    [bln(1945, 1), 16.0, 120.6, 152000], [tgl(1945, 1, 25), 16.41, 120.6, 150000], [tgl(1945, 4, 26), 16.5, 120.7, 110000], [tgl(1945, 6, 15), 16.78, 121.09, 80000],
    [tgl(1945, 9, 2), 16.78, 121.09, 50000]] },
  { id: "jp-kembu", nama: "Kelompok Kembu (Tsukada) di Clark Field", satuan: "Kelompok Kembu", pihak: "jepang", jenis: "infanteri", eselon: "korps", akhir: "menyerah", titik: [
    [bln(1945, 1), 15.18, 120.5, 30000], [tgl(1945, 1, 23), 15.18, 120.5, 30000], [tgl(1945, 2, 28), 15.2, 120.35, 15000], [tgl(1945, 9, 2), 15.2, 120.35, 1500]] },
  { id: "jp-shimbu", nama: "Kelompok Shimbu (Yokoyama) di pegunungan timur Manila", satuan: "Kelompok Shimbu", pihak: "jepang", jenis: "infanteri", eselon: "korps", akhir: "menyerah", titik: [
    [bln(1945, 1), 14.7, 121.25, 80000], [tgl(1945, 3, 15), 14.7, 121.25, 70000], [tgl(1945, 5, 28), 14.8, 121.35, 40000], [tgl(1945, 9, 2), 14.8, 121.45, 6000]] },
  { id: "jp-manila", nama: "Pasukan Pertahanan Laut Manila (Laksamana Muda Iwabuchi)", satuan: "Pertahanan Manila", pihak: "jepang", jenis: "marinir", eselon: "brigade", bendera: "jepang-al", akhir: "hancur", titik: [
    [bln(1945, 1), 14.59, 120.98, 17000], [tgl(1945, 2, 3), 14.59, 120.98, 17000], [tgl(1945, 2, 23), 14.59, 120.975, 6000], [tgl(1945, 3, 3), 14.588, 120.975, 1000]] },
  { id: "fil-usafipnl", nama: "USAFIP-NL: gerilya Luzon Utara (Kolonel Russell Volckmann)", satuan: "USAFIP-NL", pihak: "filipina", jenis: "laskar", eselon: "divisi", akhir: "bergabung", titik: [
    [bln(1943, 1), 17.0, 120.8, 8000], [bln(1944, 12), 17.0, 120.7, 18000], [tgl(1945, 3, 20), 16.62, 120.32, 20000], [tgl(1945, 6, 14), 16.95, 120.6, 20000],
    [tgl(1945, 9, 2), 16.85, 121.0, 20000]] },
  { id: "fil-fertig", nama: "Gerilya Mindanao (Kolonel Wendell Fertig)", satuan: "Gerilya Mindanao", pihak: "filipina", jenis: "laskar", eselon: "divisi", akhir: "bergabung", titik: [
    [bln(1942, 10), 8.15, 123.84, 5000], [bln(1943, 6), 8.0, 124.2, 15000], [bln(1944, 9), 8.0, 124.5, 33000], [tgl(1945, 6, 15), 8.0, 124.9, 33000]] },
  { id: "jp-ta35", nama: "Tentara ke-35 Jepang di Mindanao (Divisi 30 dan 100)", satuan: "Tentara ke-35", pihak: "jepang", jenis: "infanteri", eselon: "tentara", akhir: "menyerah", titik: [
    [bln(1945, 1), 7.3, 125.3, 43000], [tgl(1945, 4, 17), 7.3, 125.3, 43000], [tgl(1945, 5, 3), 7.2, 125.5, 35000], [tgl(1945, 6, 15), 7.6, 125.6, 20000],
    [tgl(1945, 9, 2), 7.6, 125.6, 15000]] },

  // ——— Pemberontakan Huk, 1942–1954 ———
  { id: "huk", nama: "Hukbalahap, lalu Tentara Pembebasan Rakyat (Luis Taruc)", satuan: "Hukbalahap", pihak: "huk", jenis: "laskar", eselon: "divisi", akhir: "menyerah", titik: [
    [bln(1942, 3), 15.2, 120.74, 3000], [bln(1944, 12), 15.2, 120.74, 10000], [bln(1946, 8), 15.3, 120.8, 10000], [bln(1950, 8), 15.45, 120.85, 12000],
    [bln(1952, 1), 15.3, 120.9, 5000], [tgl(1954, 5, 17), 15.2, 120.74, 1500]] },
  { id: "fil-afp-huk", nama: "Batalion Tempur AFP melawan Huk (Menteri Pertahanan Magsaysay)", satuan: "BCT AFP", pihak: "filipina", jenis: "infanteri", eselon: "brigade", akhir: "bergabung", titik: [
    [bln(1950, 9), 15.4, 120.7, 6000], [bln(1952, 1), 15.35, 120.85, 15000], [tgl(1954, 5, 17), 15.2, 120.74, 15000]] },
];

export const BENTROK_PASIFIK: Bentrok[] = [
  // Perang Filipina-Amerika dan Moro
  { id: "b-palanan", waktu: tgl(1901, 3, 23), lat: 17.06, lng: 122.43, nama: "Funston menangkap Aguinaldo di Palanan" },
  { id: "b-balangiga", waktu: tgl(1901, 9, 28), lat: 11.11, lng: 125.39, nama: "Serangan Balangiga: warga dan gerilya menyerbu Kompi C" },
  { id: "b-samar", waktu: tgl(1901, 11, 15), lat: 11.5, lng: 125.2, nama: "Kampanye hukuman Jenderal Smith di Samar", lama: 60 / 372 },
  { id: "b-lukban", waktu: tgl(1902, 2, 18), lat: 12.0, lng: 124.8, nama: "Vicente Lukban tertangkap" },
  { id: "b-batangas", waktu: tgl(1902, 1, 15), lat: 13.94, lng: 121.16, nama: "Kamp konsentrasi Bell di Batangas", lama: 60 / 372 },
  { id: "b-malvar", waktu: tgl(1902, 4, 16), lat: 13.94, lng: 121.16, nama: "Miguel Malvar menyerah di Lipa" },
  { id: "b-buddajo", waktu: tgl(1906, 3, 7), lat: 5.98, lng: 121.05, nama: "Pembantaian Bud Dajo", lama: 3 / 372 },
  { id: "b-budbagsak", waktu: tgl(1913, 6, 11), lat: 5.99, lng: 121.2, nama: "Pertempuran Bud Bagsak", lama: 5 / 372 },
  // Nugini 1914
  { id: "b-bitapaka", waktu: tgl(1914, 9, 11), lat: -4.4, lng: 152.3, nama: "Pertempuran Bita Paka: stasiun radio Jerman direbut" },
  { id: "b-toma", waktu: tgl(1914, 9, 14), lat: -4.37, lng: 152.18, nama: "Pengepungan Toma" },
  { id: "b-ae1", waktu: tgl(1914, 9, 14), lat: -4.1, lng: 152.45, nama: "Kapal selam AE1 hilang dengan 35 awaknya" },
  { id: "b-nugini-menyerah", waktu: tgl(1914, 9, 17), lat: -4.37, lng: 152.18, nama: "Nugini Jerman menyerah kepada Australia" },
  // Filipina 1941–1942
  { id: "b-clark41", waktu: tgl(1941, 12, 8), lat: 15.18, lng: 120.56, nama: "Pesawat Jepang menghancurkan pembom AS di Clark Field" },
  { id: "b-aparri", waktu: tgl(1941, 12, 10), lat: 18.36, lng: 121.64, nama: "Jepang mendarat di Aparri" },
  { id: "b-vigan", waktu: tgl(1941, 12, 10.2), lat: 17.57, lng: 120.39, nama: "Jepang mendarat di Vigan" },
  { id: "b-legaspi", waktu: tgl(1941, 12, 12), lat: 13.14, lng: 123.75, nama: "Detasemen Kimura mendarat di Legaspi" },
  { id: "b-davao41", waktu: tgl(1941, 12, 20), lat: 7.07, lng: 125.61, nama: "Detasemen Sakaguchi mendarat di Davao" },
  { id: "b-lingayen41", waktu: tgl(1941, 12, 22), lat: 16.1, lng: 120.33, nama: "Tentara ke-14 Jepang mendarat di Teluk Lingayen" },
  { id: "b-lamon", waktu: tgl(1941, 12, 24), lat: 14.0, lng: 121.6, nama: "Divisi 16 mendarat di Teluk Lamon" },
  { id: "b-manila42", waktu: tgl(1942, 1, 2), lat: 14.6, lng: 120.98, nama: "Jepang memasuki Manila, kota terbuka" },
  { id: "b-abucay", waktu: tgl(1942, 1, 9), lat: 14.72, lng: 120.53, nama: "Pertempuran garis Abucay-Mauban, Bataan" },
  { id: "b-points", waktu: tgl(1942, 1, 23), lat: 14.45, lng: 120.43, nama: "Pertempuran Points: pendaratan Jepang di pantai barat Bataan" },
  { id: "b-bataan", waktu: tgl(1942, 4, 9), lat: 14.5, lng: 120.5, nama: "Pasukan di Bataan menyerah: 76.000 orang tertawan", lama: 3 / 372 },
  { id: "b-marsmaut", waktu: tgl(1942, 4, 10), lat: 14.9, lng: 120.6, nama: "Mars Maut Bataan: tawanan digiring ke Camp O'Donnell", lama: 12 / 372 },
  { id: "b-cebu42", waktu: tgl(1942, 4, 10), lat: 10.3, lng: 123.9, nama: "Detasemen Kawaguchi mendarat di Cebu" },
  { id: "b-corregidor42", waktu: tgl(1942, 5, 5.9), lat: 14.39, lng: 120.59, nama: "Divisi 4 mendarat di Corregidor" },
  { id: "b-corregidor-menyerah", waktu: tgl(1942, 5, 6), lat: 14.385, lng: 120.575, nama: "Wainwright menyerahkan Corregidor", lama: 3 / 372 },
  { id: "b-mindanao42", waktu: tgl(1942, 5, 10), lat: 8.15, lng: 125.13, nama: "Pasukan Visayas-Mindanao menyerah" },
  // Nugini 1942–1943
  { id: "b-rabaul42", waktu: tgl(1942, 1, 23), lat: -4.2, lng: 152.17, nama: "Detasemen Laut Selatan merebut Rabaul" },
  { id: "b-tol", waktu: tgl(1942, 2, 4), lat: -4.95, lng: 151.95, nama: "Pembantaian Perkebunan Tol: sekitar 160 tawanan Australia dibunuh" },
  { id: "b-shoho", waktu: tgl(1942, 5, 7), lat: -10.4, lng: 152.85, nama: "Kapal induk ringan Shoho tenggelam" },
  { id: "b-lautkarang", waktu: tgl(1942, 5, 8), lat: -14.6, lng: 156.0, nama: "Pertempuran Laut Karang: Lexington tenggelam, invasi Port Moresby dibatalkan", lama: 2 / 372 },
  { id: "b-gona42", waktu: tgl(1942, 7, 21), lat: -8.62, lng: 148.25, nama: "Detasemen Laut Selatan mendarat di Gona" },
  { id: "b-kokoda1", waktu: tgl(1942, 7, 29), lat: -8.88, lng: 147.74, nama: "Pertempuran pertama di Kokoda" },
  { id: "b-isurava", waktu: tgl(1942, 8, 26), lat: -8.98, lng: 147.72, nama: "Pertempuran Isurava", lama: 5 / 372 },
  { id: "b-milne", waktu: tgl(1942, 8, 26), lat: -10.33, lng: 150.55, nama: "Pertempuran Teluk Milne: kekalahan darat pertama Jepang", lama: 10 / 372 },
  { id: "b-brigadehill", waktu: tgl(1942, 9, 8), lat: -9.12, lng: 147.65, nama: "Pertempuran Brigade Hill (Mission Ridge)" },
  { id: "b-ioribaiwa", waktu: tgl(1942, 9, 16), lat: -9.25, lng: 147.43, nama: "Jepang tiba di Ioribaiwa, 40 km dari Port Moresby" },
  { id: "b-eora", waktu: tgl(1942, 10, 28), lat: -9.0, lng: 147.7, nama: "Pertempuran Eora Creek" },
  { id: "b-kokoda2", waktu: tgl(1942, 11, 2), lat: -8.88, lng: 147.74, nama: "Australia merebut kembali Kokoda" },
  { id: "b-oivi", waktu: tgl(1942, 11, 11), lat: -8.87, lng: 148.0, nama: "Pertempuran Oivi-Gorari" },
  { id: "b-buna", waktu: tgl(1942, 11, 19), lat: -8.66, lng: 148.4, nama: "Pertempuran Buna-Gona dimulai", lama: 5 / 372 },
  { id: "b-gona", waktu: tgl(1942, 12, 9), lat: -8.62, lng: 148.25, nama: "Brigade 21 merebut Gona: \"Gona's gone\"" },
  { id: "b-buna-jatuh", waktu: tgl(1943, 1, 2), lat: -8.66, lng: 148.38, nama: "Buna jatuh ke tangan Sekutu" },
  { id: "b-sanananda", waktu: tgl(1943, 1, 22), lat: -8.7, lng: 148.32, nama: "Sanananda jatuh; pertempuran Papua berakhir" },
  { id: "b-wau", waktu: tgl(1943, 1, 29), lat: -7.33, lng: 146.72, nama: "Pertempuran Wau: bala bantuan Australia diterbangkan ke landasan" },
  { id: "b-lautbismarck", waktu: tgl(1943, 3, 3), lat: -7.0, lng: 148.25, nama: "Pertempuran Laut Bismarck: konvoi Jepang dihancurkan pembom", lama: 2 / 372 },
  { id: "b-yamamoto", waktu: tgl(1943, 4, 18.32), lat: -6.82, lng: 155.62, nama: "Pesawat Laksamana Yamamoto ditembak jatuh di atas Bougainville" },
  { id: "b-salamaua", waktu: tgl(1943, 9, 11), lat: -7.05, lng: 147.05, nama: "Salamaua direbut" },
  { id: "b-lae-pendaratan", waktu: tgl(1943, 9, 4), lat: -6.7, lng: 147.18, nama: "Divisi 9 Australia mendarat di timur Lae" },
  { id: "b-nadzab", waktu: tgl(1943, 9, 5), lat: -6.57, lng: 146.73, nama: "Resimen Payung 503 diterjunkan di Nadzab" },
  { id: "b-lae", waktu: tgl(1943, 9, 16), lat: -6.73, lng: 147.0, nama: "Lae direbut" },
  { id: "b-scarlet", waktu: tgl(1943, 9, 22), lat: -6.55, lng: 147.85, nama: "Brigade 20 mendarat di Pantai Scarlet, Finschhafen" },
  { id: "b-finschhafen", waktu: tgl(1943, 10, 16), lat: -6.55, lng: 147.8, nama: "Serangan balik Jepang di Finschhafen dipatahkan" },
  { id: "b-sattelberg", waktu: tgl(1943, 11, 25), lat: -6.48, lng: 147.72, nama: "Sattelberg direbut" },
  { id: "b-torokina", waktu: tgl(1943, 11, 1), lat: -6.23, lng: 155.05, nama: "Divisi Marinir 3 mendarat di Tanjung Torokina" },
  { id: "b-arawe", waktu: tgl(1943, 12, 15), lat: -6.17, lng: 149.03, nama: "Kavaleri 112 mendarat di Arawe" },
  { id: "b-gloucester", waktu: tgl(1943, 12, 26), lat: -5.45, lng: 148.43, nama: "Divisi Marinir 1 mendarat di Tanjung Gloucester" },
  { id: "b-shaggy", waktu: tgl(1944, 1, 22), lat: -5.95, lng: 145.75, nama: "Pertempuran Shaggy Ridge" },
  { id: "b-saidor", waktu: tgl(1944, 1, 2), lat: -5.62, lng: 146.47, nama: "Divisi 32 AS mendarat di Saidor" },
  { id: "b-losnegros", waktu: tgl(1944, 2, 29), lat: -2.06, lng: 147.42, nama: "Kavaleri 1 AS mendarat di Los Negros" },
  { id: "b-hill700", waktu: tgl(1944, 3, 8), lat: -6.15, lng: 155.1, nama: "Serangan balik Jepang ke Torokina (Hill 700)", lama: 10 / 372 },
  { id: "b-lorengau", waktu: tgl(1944, 3, 15), lat: -2.03, lng: 147.27, nama: "Manus dan Lorengau direbut" },
  { id: "b-madang", waktu: tgl(1944, 4, 24), lat: -5.22, lng: 145.8, nama: "Australia memasuki Madang" },
  { id: "b-aitape", waktu: tgl(1944, 4, 22), lat: -3.15, lng: 142.35, nama: "Pendaratan di Aitape" },
  { id: "b-driniumor", waktu: tgl(1944, 7, 10), lat: -3.2, lng: 142.75, nama: "Pertempuran Sungai Driniumor", lama: 26 / 372 },
  { id: "b-slaters", waktu: tgl(1945, 3, 28), lat: -6.4, lng: 155.3, nama: "Pertempuran Slater's Knoll, Bougainville" },
  { id: "b-wewak", waktu: tgl(1945, 5, 11), lat: -3.55, lng: 143.63, nama: "Divisi 6 Australia merebut Wewak" },
  { id: "b-rabaul45", waktu: tgl(1945, 9, 6), lat: -4.2, lng: 152.17, nama: "Imamura menyerahkan Rabaul di atas HMS Glory", lama: 3 / 372 },
  { id: "b-bougainville45", waktu: tgl(1945, 9, 8), lat: -6.23, lng: 155.05, nama: "Jepang di Bougainville menyerah di Torokina" },
  { id: "b-wom", waktu: tgl(1945, 9, 13), lat: -3.53, lng: 143.55, nama: "Adachi menyerahkan Tentara ke-18 di Tanjung Wom", lama: 3 / 372 },
  // Filipina 1944–1945
  { id: "b-palawan-pembantaian", waktu: tgl(1944, 12, 14), lat: 9.74, lng: 118.73, nama: "Pembantaian Palawan: 139 tawanan AS dibakar hidup-hidup" },
  { id: "b-leyte", waktu: tgl(1944, 10, 20), lat: 11.18, lng: 125.02, nama: "Pendaratan di Leyte: MacArthur kembali ke Filipina", lama: 3 / 372 },
  { id: "b-dulag", waktu: tgl(1944, 10, 20.1), lat: 10.95, lng: 125.03, nama: "Korps XXIV mendarat di Dulag" },
  { id: "b-palawanpass", waktu: tgl(1944, 10, 23), lat: 9.5, lng: 117.5, nama: "Kapal selam Darter dan Dace menyerang Kurita di Selat Palawan" },
  { id: "b-sibuyan", waktu: tgl(1944, 10, 24), lat: 12.8, lng: 122.5, nama: "Pertempuran Laut Sibuyan: Musashi tenggelam" },
  { id: "b-surigao", waktu: tgl(1944, 10, 25), lat: 10.25, lng: 125.4, nama: "Pertempuran Selat Surigao: pertempuran kapal tempur terakhir" },
  { id: "b-samar44", waktu: tgl(1944, 10, 25.3), lat: 11.7, lng: 126.0, nama: "Pertempuran lepas Samar: Taffy 3 menahan Kurita" },
  { id: "b-kamikaze", waktu: tgl(1944, 10, 25.5), lat: 11.2, lng: 126.2, nama: "Serangan kamikaze terencana pertama menenggelamkan St. Lo" },
  { id: "b-engano", waktu: tgl(1944, 10, 25.4), lat: 19.3, lng: 126.2, nama: "Pertempuran Tanjung Engaño: empat kapal induk Ozawa tenggelam" },
  { id: "b-breakneck", waktu: tgl(1944, 11, 5), lat: 11.2, lng: 124.6, nama: "Pertempuran Breakneck Ridge", lama: 30 / 372 },
  { id: "b-ormoc", waktu: tgl(1944, 12, 7), lat: 10.95, lng: 124.6, nama: "Divisi 77 mendarat di Teluk Ormoc" },
  { id: "b-mindoro", waktu: tgl(1944, 12, 15), lat: 12.35, lng: 121.07, nama: "Pendaratan di Mindoro" },
  { id: "b-lingayen45", waktu: tgl(1945, 1, 9), lat: 16.05, lng: 120.33, nama: "Tentara ke-6 AS mendarat di Teluk Lingayen", lama: 3 / 372 },
  { id: "b-clark45", waktu: tgl(1945, 1, 23), lat: 15.18, lng: 120.55, nama: "Pertempuran Clark Field" },
  { id: "b-cabanatuan", waktu: tgl(1945, 1, 30), lat: 15.49, lng: 120.97, nama: "Penyerbuan Cabanatuan: 552 tawanan dibebaskan" },
  { id: "b-nasugbu", waktu: tgl(1945, 1, 31), lat: 14.07, lng: 120.63, nama: "Divisi Lintas Udara 11 mendarat di Nasugbu" },
  { id: "b-santotomas", waktu: tgl(1945, 2, 3), lat: 14.61, lng: 120.99, nama: "Pasukan terbang Kavaleri 1 membebaskan kamp Santo Tomas" },
  { id: "b-manila45", waktu: tgl(1945, 2, 10), lat: 14.58, lng: 120.98, nama: "Pertempuran Manila: kota hancur dan pembantaian warga sipil", lama: 20 / 372 },
  { id: "b-corregidor45", waktu: tgl(1945, 2, 16), lat: 14.385, lng: 120.575, nama: "Resimen Payung 503 diterjunkan di Corregidor" },
  { id: "b-intramuros", waktu: tgl(1945, 2, 23), lat: 14.59, lng: 120.975, nama: "Serbuan ke Intramuros" },
  { id: "b-losbanos", waktu: tgl(1945, 2, 23.2), lat: 14.17, lng: 121.24, nama: "Penyerbuan Los Baños: 2.147 tawanan dibebaskan" },
  { id: "b-manila-selesai", waktu: tgl(1945, 3, 3), lat: 14.6, lng: 120.98, nama: "Pertempuran Manila berakhir" },
  { id: "b-zamboanga45", waktu: tgl(1945, 3, 10), lat: 6.9, lng: 122.08, nama: "Divisi 41 mendarat di Zamboanga" },
  { id: "b-panay45", waktu: tgl(1945, 3, 18), lat: 10.7, lng: 122.56, nama: "Pendaratan di Panay disambut gerilyawan Peralta" },
  { id: "b-cebu45", waktu: tgl(1945, 3, 26), lat: 10.3, lng: 123.9, nama: "Divisi Americal mendarat di Cebu" },
  { id: "b-legaspi45", waktu: tgl(1945, 4, 1), lat: 13.14, lng: 123.75, nama: "Resimen 158 mendarat di Legaspi" },
  { id: "b-jolo45", waktu: tgl(1945, 4, 9), lat: 6.05, lng: 121.0, nama: "Resimen 163 mendarat di Jolo" },
  { id: "b-parang", waktu: tgl(1945, 4, 17), lat: 7.36, lng: 124.25, nama: "Korps X mendarat di Parang, Mindanao" },
  { id: "b-baguio", waktu: tgl(1945, 4, 26), lat: 16.41, lng: 120.6, nama: "Baguio, markas Yamashita, direbut" },
  { id: "b-davao45", waktu: tgl(1945, 5, 3), lat: 7.07, lng: 125.61, nama: "Divisi 24 memasuki Davao" },
  { id: "b-bessang", waktu: tgl(1945, 6, 14), lat: 16.95, lng: 120.6, nama: "Gerilya USAFIP-NL merebut Bessang Pass" },
  { id: "b-aparri45", waktu: tgl(1945, 6, 23), lat: 18.3, lng: 121.6, nama: "Pasukan payung diterjunkan dekat Aparri" },
  { id: "b-kiangan", waktu: tgl(1945, 9, 2), lat: 16.78, lng: 121.09, nama: "Yamashita menyerah di Kiangan", lama: 3 / 372 },
  // Huk
  { id: "b-makabulos", waktu: tgl(1950, 8, 26), lat: 15.48, lng: 120.6, nama: "Huk menyerbu Camp Makabulos, Tarlac" },
  { id: "b-politbiro", waktu: tgl(1950, 10, 18), lat: 14.6, lng: 120.97, nama: "Politbiro Partai Komunis ditangkap di Manila" },
  { id: "b-taruc", waktu: tgl(1954, 5, 17), lat: 15.2, lng: 120.74, nama: "Luis Taruc menyerah kepada pemerintah" },
];
