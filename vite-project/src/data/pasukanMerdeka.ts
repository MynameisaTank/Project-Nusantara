/*
 * Pasukan bergerak di era "Jalan Menuju Kemerdekaan". Tiap titik: [waktu, lat, lng, jumlah?].
 * Posisi diperhalus per bulan, jadi hanya menunjukkan arah gerak umum, bukan jalur pasti.
 * Jumlah dibulatkan dari angka yang lazim dipakai sejarawan dan berbeda antar-sumber;
 * pasukan tanpa angka yang cukup pasti hanya ditandai benderanya.
 */
import type { Pasukan } from "../types";
import { bln } from "../lib/waktu";

export const PASUKAN_MERDEKA: Pasukan[] = [
  // ——— Perang kolonial awal abad ke-20 ———
  { id: "nl-gayo", nama: "Kolone marsose Van Daalen", pihak: "belanda", titik: [[bln(1904, 2), 5.55, 95.32, 220], [bln(1904, 4), 4.6, 96.8, 210], [bln(1904, 6), 3.6, 97.6, 200], [bln(1904, 7), 3.3, 97.7, 200]] },
  { id: "nl-bone", nama: "Ekspedisi Belanda ke Bone", pihak: "belanda", titik: [[bln(1905, 7), -4.5, 120.6], [bln(1905, 8), -4.54, 120.33], [bln(1905, 11), -4.54, 120.33]] },
  { id: "nl-badung", nama: "Ekspedisi militer Belanda ke Badung", pihak: "belanda", titik: [[bln(1906, 8), -8.95, 115.4], [bln(1906, 9), -8.68, 115.26], [bln(1906, 10), -8.65, 115.22]] },
  { id: "nl-klungkung", nama: "Pasukan Belanda ke Klungkung", pihak: "belanda", titik: [[bln(1908, 4), -8.75, 115.5], [bln(1908, 5), -8.54, 115.4], [bln(1908, 6), -8.54, 115.4]] },

  // ——— Serbuan Jepang 1941–1942 ———
  { id: "jp-malaya", nama: "Tentara ke-25 Jepang (Yamashita)", pihak: "jepang", titik: [[bln(1941, 11), 7.6, 102.6, 60000], [bln(1941, 12), 6.0, 101.0, 60000], [bln(1942, 1), 3.1, 101.7, 57000], [bln(1942, 2), 1.5, 103.7, 55000], [bln(1942, 3), 1.35, 103.82, 55000]] },
  { id: "uk-malaya", nama: "Pasukan Persemakmuran di Malaya (Percival)", pihak: "inggris", titik: [[bln(1941, 11), 5.2, 100.6, 88000], [bln(1941, 12), 4.6, 101.1, 86000], [bln(1942, 1), 2.4, 102.4, 82000], [bln(1942, 2), 1.36, 103.84, 80000]] },
  { id: "jp-kawaguchi", nama: "Detasemen Kawaguchi", pihak: "jepang", titik: [[bln(1941, 11), 6.6, 113.2, 4500], [bln(1941, 12), 4.4, 114.0, 4500], [bln(1942, 1), 1.55, 110.35, 4300], [bln(1942, 2), 0.03, 109.33, 4000], [bln(1942, 3), 0.03, 109.33, 4000]] },
  { id: "jp-sakaguchi", nama: "Detasemen Sakaguchi", pihak: "jepang", titik: [[bln(1941, 12), 7.07, 125.61, 5500], [bln(1942, 1), 3.3, 117.6, 5500], [bln(1942, 2), -1.27, 116.83, 5200], [bln(1942, 3), -6.66, 111.45, 5000], [bln(1942, 4), -7.72, 109.0, 5000]] },
  { id: "nl-tarakan", nama: "Garnisun KNIL Tarakan", pihak: "belanda", titik: [[bln(1941, 12), 3.3, 117.6, 1300], [bln(1942, 1), 3.3, 117.6, 0]] },
  { id: "jp-sasebo", nama: "Pasukan Khusus Angkatan Laut Sasebo", pihak: "jepang", titik: [[bln(1941, 12), 6.5, 125.4, 2500], [bln(1942, 1), 1.49, 124.84, 2500], [bln(1942, 2), -5.14, 119.42, 2300], [bln(1942, 3), -5.14, 119.42, 2300]] },
  { id: "nl-manado", nama: "KNIL di Minahasa", pihak: "belanda", titik: [[bln(1941, 12), 1.3, 124.9, 1500], [bln(1942, 1), 1.3, 124.9, 0]] },
  { id: "jp-ito", nama: "Detasemen Ito (Divisi 38)", pihak: "jepang", titik: [[bln(1942, 1), 2.0, 127.5, 5300], [bln(1942, 2), -3.7, 128.17, 5300], [bln(1942, 3), -10.17, 123.6, 5000], [bln(1942, 4), -10.17, 123.6, 5000]] },
  { id: "au-gull", nama: "Gull Force dan KNIL di Ambon", pihak: "australia", titik: [[bln(1942, 1), -3.7, 128.17, 3900], [bln(1942, 2), -3.7, 128.17, 0]] },
  { id: "au-sparrow", nama: "Sparrow Force di Timor", pihak: "australia", titik: [[bln(1942, 1), -10.17, 123.6, 1400], [bln(1942, 2), -10.1, 123.8, 1400], [bln(1942, 3), -8.85, 125.7, 400], [bln(1943, 1), -8.85, 125.9, 300]] },
  { id: "jp-payung", nama: "Pasukan payung Jepang di Palembang", pihak: "jepang", titik: [[bln(1942, 1), 1.6, 103.9, 460], [bln(1942, 2), -2.99, 104.76, 460], [bln(1942, 3), -2.99, 104.76, 400]] },
  { id: "jp-konoe", nama: "Divisi Pengawal Kekaisaran (Konoe)", pihak: "jepang", titik: [[bln(1942, 2), 1.35, 103.8, 15000], [bln(1942, 3), 3.4, 99.3, 15000], [bln(1942, 4), -0.95, 100.36, 14500]] },
  { id: "jp-div2", nama: "Divisi 2 Jepang (Imamura)", pihak: "jepang", titik: [[bln(1942, 2), -4.4, 106.2, 25000], [bln(1942, 3), -6.4, 106.8, 25000], [bln(1942, 4), -6.91, 107.61, 24500]] },
  { id: "jp-shoji", nama: "Detasemen Shoji", pihak: "jepang", titik: [[bln(1942, 2), -5.0, 107.9, 3000], [bln(1942, 3), -6.53, 107.66, 3000], [bln(1942, 4), -6.78, 107.6, 2900]] },
  { id: "jp-div48", nama: "Divisi 48 Jepang", pihak: "jepang", titik: [[bln(1942, 2), -5.6, 111.8, 20000], [bln(1942, 3), -7.25, 112.75, 20000], [bln(1942, 4), -7.25, 112.75, 19500]] },
  { id: "nl-jawa", nama: "KNIL dan pasukan Sekutu di Jawa (Ter Poorten)", pihak: "belanda", titik: [[bln(1942, 1), -6.95, 107.55, 33000], [bln(1942, 2), -6.95, 107.55, 33000], [bln(1942, 3), -6.91, 107.61, 0]] },

  // ——— Serangan balik Sekutu 1944–1945 ———
  { id: "us-hollandia", nama: "Pasukan AS, Operasi Reckless", pihak: "amerika", titik: [[bln(1944, 3), -1.2, 143.8, 52000], [bln(1944, 4), -2.53, 140.7, 52000], [bln(1944, 6), -2.53, 140.7, 50000]] },
  { id: "us-biak", nama: "Divisi 41 AS di Biak", pihak: "amerika", titik: [[bln(1944, 4), -2.53, 140.7, 12000], [bln(1944, 5), -1.18, 136.08, 12000], [bln(1944, 8), -1.18, 136.08, 10000]] },
  { id: "jp-biak", nama: "Garnisun Jepang di Biak", pihak: "jepang", titik: [[bln(1944, 4), -1.1, 136.0, 11000], [bln(1944, 5), -1.1, 136.0, 11000], [bln(1944, 8), -1.0, 135.9, 400]] },
  { id: "us-morotai", nama: "Pasukan AS ke Morotai", pihak: "amerika", titik: [[bln(1944, 8), -0.9, 131.0, 40000], [bln(1944, 9), 2.35, 128.45, 40000], [bln(1944, 12), 2.35, 128.45, 40000]] },
  { id: "au-tarakan", nama: "Brigade 26 Australia", pihak: "australia", titik: [[bln(1945, 4), 2.35, 128.45, 12000], [bln(1945, 5), 3.3, 117.6, 12000], [bln(1945, 7), 3.3, 117.6, 11800]] },
  { id: "jp-tarakan", nama: "Garnisun Jepang di Tarakan", pihak: "jepang", titik: [[bln(1945, 4), 3.35, 117.55, 2200], [bln(1945, 5), 3.35, 117.55, 2200], [bln(1945, 6), 3.4, 117.5, 250]] },
  { id: "au-balikpapan", nama: "Divisi 7 Australia", pihak: "australia", titik: [[bln(1945, 6), 2.35, 128.45, 33000], [bln(1945, 7), -1.27, 116.83, 33000], [bln(1945, 9), -1.27, 116.83, 32500]] },

  // ——— Revolusi 1945–1949 ———
  { id: "id-surabaya", nama: "TKR dan laskar rakyat Surabaya", pihak: "indonesia", titik: [[bln(1945, 9), -7.27, 112.74, 120000], [bln(1945, 10), -7.27, 112.74, 120000], [bln(1945, 11), -7.33, 112.72, 110000], [bln(1945, 12), -7.45, 112.7, 100000], [bln(1946, 1), -7.45, 112.7, 100000]] },
  { id: "uk-surabaya", nama: "Brigade 49 dan Divisi 5 India (Inggris)", pihak: "inggris", titik: [[bln(1945, 9), -6.9, 112.8, 6000], [bln(1945, 10), -7.2, 112.73, 6000], [bln(1945, 11), -7.25, 112.75, 24000], [bln(1946, 1), -7.28, 112.74, 24000]] },
  { id: "jp-kido", nama: "Batalion Kido Butai (Jepang)", pihak: "jepang", titik: [[bln(1945, 9), -7.04, 110.42], [bln(1945, 10), -6.99, 110.41], [bln(1945, 11), -6.99, 110.41]] },
  { id: "id-semarang", nama: "Pemuda AMRI dan rakyat Semarang", pihak: "indonesia", titik: [[bln(1945, 9), -6.96, 110.39], [bln(1945, 10), -7.01, 110.42], [bln(1945, 11), -7.06, 110.4]] },
  { id: "uk-ambarawa", nama: "Pasukan Sekutu di Magelang dan Ambarawa", pihak: "inggris", titik: [[bln(1945, 10), -6.99, 110.42], [bln(1945, 11), -7.48, 110.22], [bln(1945, 12), -7.26, 110.4], [bln(1946, 1), -6.99, 110.42]] },
  { id: "id-ambarawa", nama: "TKR di bawah Kolonel Soedirman", pihak: "indonesia", titik: [[bln(1945, 11), -7.42, 109.23], [bln(1945, 12), -7.3, 110.36], [bln(1946, 1), -7.3, 110.36]] },
  { id: "nl-agresi1-barat", nama: "Divisi C Belanda (Jawa Barat)", pihak: "belanda", titik: [[bln(1947, 6), -6.2, 106.84], [bln(1947, 7), -6.73, 108.2], [bln(1947, 8), -6.87, 109.0], [bln(1947, 9), -6.87, 109.0]] },
  { id: "nl-agresi1-timur", nama: "Brigade Marinir Belanda (Jawa Timur)", pihak: "belanda", titik: [[bln(1947, 6), -7.25, 112.75, 5000], [bln(1947, 7), -7.98, 112.63, 5000], [bln(1947, 8), -8.17, 113.7, 5000], [bln(1947, 9), -8.17, 113.7, 5000]] },
  { id: "nl-agresi1-sumatra", nama: "Brigade Belanda di Sumatra Timur", pihak: "belanda", titik: [[bln(1947, 6), 3.59, 98.67], [bln(1947, 7), 2.96, 99.06], [bln(1947, 8), 2.96, 99.06]] },
  { id: "id-siliwangi", nama: "Divisi Siliwangi (hijrah)", pihak: "indonesia", titik: [[bln(1948, 1), -6.95, 107.7, 35000], [bln(1948, 2), -7.4, 109.25, 35000], [bln(1948, 3), -7.8, 110.36, 35000], [bln(1948, 4), -7.8, 110.36, 35000]] },
  { id: "nl-kraai", nama: "Pasukan payung KST dan Brigade T", pihak: "belanda", titik: [[bln(1948, 11), -6.99, 110.42, 432], [bln(1948, 12), -7.79, 110.43, 2600], [bln(1949, 1), -7.8, 110.36, 2600], [bln(1949, 6), -7.8, 110.36, 2600]] },
  { id: "id-soedirman", nama: "Rombongan gerilya Panglima Soedirman", pihak: "indonesia", titik: [[bln(1948, 12), -7.8, 110.36], [bln(1949, 1), -7.82, 111.95], [bln(1949, 2), -8.07, 111.2], [bln(1949, 6), -8.07, 111.2], [bln(1949, 7), -7.8, 110.36]] },
  { id: "id-siliwangi-pulang", nama: "Long march Siliwangi kembali ke Jawa Barat", pihak: "indonesia", titik: [[bln(1948, 12), -7.6, 110.0], [bln(1949, 1), -7.35, 108.6], [bln(1949, 2), -7.1, 107.9], [bln(1949, 3), -7.0, 107.6]] },
  { id: "id-su1maret", nama: "Pasukan Wehrkreise III (Serangan Umum)", pihak: "indonesia", titik: [[bln(1949, 2), -7.95, 110.45, 2500], [bln(1949, 3), -7.8, 110.37, 2500], [bln(1949, 4), -7.95, 110.3, 2300]] },
];
