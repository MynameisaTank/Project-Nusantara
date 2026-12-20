/*
 * Pasukan dan pertempuran era-era tahunan (sebelum 1900). Peta melangkah per tahun, jadi tiap pertempuran
 * tampil sepanjang tahun terjadinya: pasukan tiba di medan tempur tepat pada angka tahunnya dan bergerak
 * di sela langkah setahun. Beberapa tahap dalam satu tahun diberi waktu sedikit sebelum angka tahun supaya
 * kabarnya muncul berurutan. Jumlah pasukan perkiraan dan sering berasal dari satu pihak saja.
 */
import type { Bentrok, Pasukan } from "../types";

type LL = [number, number];
/** Beberapa tahap dalam satu tahun: tahap ke-i dari n berakhir tepat di angka tahun. */
const tahap = (tahun: number, i: number, n: number) => tahun - (n - 1 - i) * 0.001;

// ——— Tempat ———
const KAUTHARA: LL = [12.265, 109.195];
const LAUT_KAUTHARA: LL = [12.1, 109.6];
const PANDURANGA: LL = [11.58, 108.99];
const PALEMBANG: LL = [-2.99, 104.76];
const JAMBI: LL = [-1.48, 103.67];
const KADARAM: LL = [5.74, 100.42];
const LAMURI: LL = [5.6, 95.45];
const LANGKASUKA: LL = [6.85, 101.3];
const PANNAI: LL = [1.6, 100.0];
const PANTAI_JAWA_TIMUR: LL = [-6.9, 112.6];
const TUMAPEL: LL = [-7.98, 112.63];
const GANTER: LL = [-7.88, 112.4];
const DAHA: LL = [-7.82, 112.01];
const TROWULAN: LL = [-7.56, 112.38];
const TUBAN: LL = [-6.9, 112.05];
const LAUT_TUBAN: LL = [-6.72, 112.1];
const HUJUNG_GALUH: LL = [-7.25, 112.73];
const GELAM: LL = [-2.75, 107.65];
const BUBAT: LL = [-7.52, 112.42];
const KAWALI: LL = [-7.19, 108.36];
const MELAKA: LL = [2.195, 102.25];
const LAUT_MELAKA: LL = [2.1, 102.1];
const BINTAN: LL = [1.05, 104.45];
const JEPARA: LL = [-6.59, 110.67];
const KARTA: LL = [-7.83, 110.4];
const BATAVIA: LL = [-6.135, 106.815];
const TEGAL: LL = [-6.85, 109.14];
const JOHOR_LAMA: LL = [1.6, 104.0];
const SOMBA_OPU: LL = [-5.19, 119.41];
const LAUT_MAKASSAR: LL = [-5.13, 119.35];
const BUTON: LL = [-5.47, 122.6];
const BONE: LL = [-4.54, 120.33];
const MADURA: LL = [-7.05, 113.3];
const GEGODOG: LL = [-6.9, 111.95];
const PLERED: LL = [-7.87, 110.4];
const KEDIRI: LL = [-7.82, 112.01];
const NGANTANG: LL = [-7.87, 112.37];
const TEGALREJO: LL = [-7.79, 110.35];
const SELARONG: LL = [-7.89, 110.3];
const YOGYAKARTA: LL = [-7.8, 110.365];
const GAWOK: LL = [-7.65, 110.77];
const BAGELEN: LL = [-7.71, 110.01];
const KULON_PROGO: LL = [-7.82, 110.15];
const MAGELANG: LL = [-7.48, 110.22];
const BUKITTINGGI: LL = [-0.3, 100.37];
const BONJOL: LL = [0.0, 100.22];
const BANDA_ACEH: LL = [5.55, 95.32];
const LAUT_ACEH: LL = [5.75, 95.05];
const CAKRANEGARA: LL = [-8.59, 116.14];
const AMPENAN: LL = [-8.57, 116.07];
const LAUT_LOMBOK: LL = [-8.5, 115.95];
// Semenanjung Melayu dan Kalimantan utara
/** Teluk Manila berada di luar batas peta, jadi titik berangkat digeser ke selatan Luzon. */
const MANILA: LL = [13.8, 120.6];
const BRUNEI_KOTA: LL = [4.89, 114.97];
const LAUT_BRUNEI: LL = [5.05, 114.92];
const BATU_SAWAR: LL = [1.72, 103.93];
const KUALA_KEDAH: LL = [6.1, 100.29];
const ALOR_SETAR: LL = [6.12, 100.37];
const PATANI: LL = [6.87, 101.25];
const SONGKHLA: LL = [7.2, 100.6];
const GEORGE_TOWN: LL = [5.42, 100.34];
const PRAI: LL = [5.38, 100.39];
const TABOH: LL = [2.38, 102.2];
const KUCHING: LL = [1.56, 110.34];
const BUKIT_SADOK: LL = [1.27, 111.68];
const PASIR_SALAK: LL = [4.18, 100.98];
const LUBUK_TERUA: LL = [3.6, 102.25];
const KUALA_LIPIS: LL = [4.18, 102.05];
const TAMBUNAN: LL = [5.67, 116.36];

export interface DataPasukanEra {
  pasukan: Pasukan[];
  bentrok: Bentrok[];
}

export const PASUKAN_LAMA: Record<string, DataPasukanEra> = {
  // ——— Dari Yupa Kutai ke Sriwijaya ———
  "era-kuno": {
    pasukan: [
      { id: "kuno-penyerbu-774", nama: "Penyerbu dari seberang laut yang membakar kuil Po Nagar", satuan: "Penyerbu 774", pihak: "jawa", jenis: "kapal", akhir: "hancur", titik: [
        [773.6, 8.0, 108.8], [773.9, ...KAUTHARA], [773.99, ...LAUT_KAUTHARA]] },
      { id: "kuno-champa-774", nama: "Armada Raja Satyavarman dari Champa", satuan: "Armada Champa", pihak: "champa", jenis: "kapal", titik: [
        [773.5, ...KAUTHARA], [774, ...LAUT_KAUTHARA], [774.4, ...KAUTHARA]] },
      { id: "kuno-jawa-787", nama: "Tentara Jawa yang datang dengan kapal ke Panduranga", satuan: "Tentara Jawa 787", pihak: "jawa", jenis: "kapal", akhir: "keluar", titik: [
        [786.55, -5.6, 110.6], [786.8, 4.5, 108.8], [787, ...PANDURANGA], [787.35, 9.4, 108.6]] },
      { id: "kuno-siddhayatra-682", nama: "Bala tentara Dapunta Hyang dalam perjalanan suci (siddhayatra)", satuan: "Siddhayatra", pihak: "sriwijaya", jenis: "infanteri", akhir: "bergabung", titik: [
        [681.85, -2.55, 103.95, 20000], [682, ...PALEMBANG, 20000], [682.3, ...PALEMBANG, 20000]] },
    ],
    bentrok: [
      { id: "b-siddhayatra682", waktu: 682, lat: PALEMBANG[0], lng: PALEMBANG[1], nama: "Siddhayatra Sriwijaya berhasil", ket: "16 Juni 682 (Kedukan Bukit)" },
      { id: "b-ponagar774", waktu: tahap(774, 0, 2), lat: KAUTHARA[0], lng: KAUTHARA[1], nama: "Kuil Po Nagar dibakar", ket: "774" },
      { id: "b-laut774", waktu: tahap(774, 1, 2), lat: LAUT_KAUTHARA[0], lng: LAUT_KAUTHARA[1], nama: "Satyavarman mengejar penyerbu di laut", ket: "774" },
      { id: "b-panduranga787", waktu: 787, lat: PANDURANGA[0], lng: PANDURANGA[1], nama: "Kuil di Panduranga dibakar", ket: "787" },
    ],
  },

  // ——— Dari Borobudur ke Kadiri ———
  "era-0": {
    pasukan: [
      { id: "e0-medang-990", nama: "Armada Medang yang dikirim Dharmawangsa Teguh ke Sriwijaya", satuan: "Armada Medang", pihak: "jawa", jenis: "kapal", akhir: "keluar", titik: [
        [989.7, ...PANTAI_JAWA_TIMUR], [989.92, -3.8, 106.3], [990, ...PALEMBANG], [990.4, -5.4, 108.6]] },
      { id: "e0-sriwijaya-990", nama: "Pasukan Sriwijaya yang mempertahankan ibu kota", satuan: "Sriwijaya", pihak: "sriwijaya", jenis: "infanteri", titik: [
        [989.5, ...PALEMBANG], [990.6, ...PALEMBANG]] },
      { id: "e0-chola-1025", nama: "Armada Rajendra Chola I", satuan: "Armada Chola", pihak: "chola", jenis: "kapal", akhir: "keluar", titik: [
        [1024.55, 9.0, 88.8], [1024.75, ...LAMURI], [1024.88, ...KADARAM], [1025, -2.85, 104.85], [1025.25, ...JAMBI], [1025.55, 6.5, 94.0]] },
      { id: "e0-sriwijaya-1025", nama: "Pasukan Sriwijaya di bawah Sanggramawijayottunggawarman", satuan: "Sriwijaya", pihak: "sriwijaya", jenis: "infanteri", akhir: "ditangkap", titik: [
        [1024.5, ...PALEMBANG], [1024.99, ...PALEMBANG]] },
    ],
    bentrok: [
      { id: "b-sriwijaya990", waktu: 990, lat: PALEMBANG[0], lng: PALEMBANG[1], nama: "Jawa menyerang Sriwijaya", ket: "990–992 (catatan Song)" },
      { id: "b-lamuri1025", waktu: tahap(1025, 0, 6), lat: LAMURI[0], lng: LAMURI[1], nama: "Ilamuri-desam", ket: "1025" },
      { id: "b-kadaram1025", waktu: tahap(1025, 1, 6), lat: KADARAM[0], lng: KADARAM[1], nama: "Kadaram", ket: "1025" },
      { id: "b-langkasuka1025", waktu: tahap(1025, 2, 6), lat: LANGKASUKA[0], lng: LANGKASUKA[1], nama: "Ilangasoka", ket: "1025" },
      { id: "b-pannai1025", waktu: tahap(1025, 3, 6), lat: PANNAI[0], lng: PANNAI[1], nama: "Pannai", ket: "1025" },
      { id: "b-malaiyur1025", waktu: tahap(1025, 4, 6), lat: JAMBI[0], lng: JAMBI[1], nama: "Malaiyur", ket: "1025" },
      { id: "b-sriwijaya1025", waktu: tahap(1025, 5, 6), lat: PALEMBANG[0], lng: PALEMBANG[1], nama: "Chola menyerbu Sriwijaya", ket: "1025" },
    ],
  },

  // ——— Dari Majapahit ke Awal Perdagangan Global ———
  "era-1": {
    pasukan: [
      // Ganter, 1222
      { id: "e1-tumapel-1222", nama: "Pasukan Tumapel di bawah Ken Arok", satuan: "Pasukan Ken Arok", pihak: "singhasari", jenis: "infanteri", titik: [
        [1221.7, ...TUMAPEL], [1222, ...GANTER], [1222.4, ...DAHA], [1222.8, ...TUMAPEL]] },
      { id: "e1-kediri-1222", nama: "Pasukan Kediri di bawah Kertajaya", satuan: "Pasukan Kertajaya", pihak: "kediri", jenis: "infanteri", akhir: "hancur", titik: [
        [1221.6, ...DAHA], [1221.99, ...GANTER]] },
      // Serbuan Yuan dan lahirnya Majapahit, 1293
      { id: "e1-yuan-armada", nama: "Armada Yuan di bawah Ike Mese", satuan: "Armada Yuan", pihak: "yuan", jenis: "kapal", akhir: "keluar", titik: [
        [1292.75, 4.5, 108.5, 1000], [1292.85, ...GELAM, 1000], [1292.92, ...LAUT_TUBAN, 1000], [1293.4, ...LAUT_TUBAN, 1000], [1293.6, -3.5, 109.5, 1000]] },
      { id: "e1-yuan-darat", nama: "Pasukan darat Yuan di bawah Shi Bi dan Gao Xing", satuan: "Pasukan Yuan", pihak: "yuan", jenis: "infanteri", akhir: "keluar", titik: [
        [1292.92, ...TUBAN, 20000], [1292.97, ...TROWULAN, 20000], [1293, -7.87, 111.92, 20000], [1293.25, -7.87, 111.92, 20000], [1293.33, ...HUJUNG_GALUH, 17000], [1293.4, ...TUBAN, 17000]] },
      { id: "e1-majapahit-1293", nama: "Pasukan Raden Wijaya dari Majapahit", satuan: "Pasukan Majapahit", pihak: "majapahit", jenis: "infanteri", titik: [
        [1292.6, ...TROWULAN], [1292.97, ...TROWULAN], [1293, -7.73, 112.13], [1293.25, ...TROWULAN], [1293.33, -7.32, 112.66], [1293.6, ...TROWULAN]] },
      { id: "e1-kediri-1293", nama: "Pasukan Kediri di bawah Jayakatwang", satuan: "Pasukan Jayakatwang", pihak: "kediri", jenis: "infanteri", akhir: "menyerah", titik: [
        [1292.6, ...DAHA], [1292.95, -7.62, 112.3], [1292.99, ...DAHA]] },
      // Bubat, 1357
      { id: "e1-sunda-1357", nama: "Rombongan Prabu Maharaja Lingga Buana dan para pengiringnya", satuan: "Rombongan Sunda", pihak: "sunda", jenis: "infanteri", akhir: "hancur", titik: [
        [1356.7, ...KAWALI], [1356.85, -6.3, 110.6], [1356.95, ...BUBAT], [1356.99, ...BUBAT]] },
      { id: "e1-majapahit-1357", nama: "Pasukan Majapahit di bawah Gajah Mada", satuan: "Pasukan Gajah Mada", pihak: "majapahit", jenis: "infanteri", titik: [
        [1356.9, ...TROWULAN], [1357, -7.535, 112.405], [1357.3, ...TROWULAN]] },
      // Melaka, 1511
      { id: "e1-portugis-armada-1511", nama: "Armada Portugis di bawah Afonso de Albuquerque", satuan: "Armada Albuquerque", pihak: "portugis", jenis: "kapal", titik: [
        [1510.8, 6.5, 96.5, 18], [1510.98, ...LAUT_MELAKA, 18], [1511.9, ...LAUT_MELAKA, 18]] },
      { id: "e1-portugis-darat-1511", nama: "Pasukan pendarat Portugis dan prajurit Malabar", satuan: "Pendarat Portugis", pihak: "portugis", jenis: "infanteri", akhir: "bergabung", titik: [
        [1510.98, ...LAUT_MELAKA, 1200], [1511, 2.2, 102.24, 1200], [1511.5, 2.2, 102.24]] },
      { id: "e1-melaka-1511", nama: "Pasukan Kesultanan Melaka di bawah Sultan Mahmud Syah", satuan: "Pasukan Melaka", pihak: "melaka", jenis: "infanteri", titik: [
        [1510.5, ...MELAKA, 20000], [1511, 2.19, 102.26, 20000], [1511.3, 2.05, 102.57], [1511.65, 3.8, 103.33], [1512, ...BINTAN]] },
      // Pati Unus, 1513
      { id: "e1-demak-1513", nama: "Armada Demak dan Jepara di bawah Pati Unus", satuan: "Armada Pati Unus", pihak: "demak", jenis: "kapal", titik: [
        [1512.6, ...JEPARA, 100], [1513, 2.0, 102.05, 100], [1513.35, ...JEPARA]] },
      { id: "e1-portugis-1513", nama: "Armada Portugis Melaka di bawah Fernão Peres de Andrade", satuan: "Armada Portugis", pihak: "portugis", jenis: "kapal", titik: [
        [1512.9, ...LAUT_MELAKA], [1513, 2.05, 102.15], [1513.3, ...LAUT_MELAKA]] },
      // Perang Kastila, 1578
      { id: "e1-spanyol-1578", nama: "Armada Spanyol dari Manila di bawah Gubernur Francisco de Sande", satuan: "Armada De Sande", pihak: "spanyol", jenis: "kapal", titik: [
        [1577.7, ...MANILA], [1577.9, 9.5, 118.4], [1578, ...LAUT_BRUNEI], [1578.45, ...LAUT_BRUNEI], [1578.7, 9.5, 118.4], [1578.9, ...MANILA]] },
      { id: "e1-brunei-1578", nama: "Pasukan Brunei di bawah Sultan Saiful Rijal dan Pengiran Bendahara Sakam", satuan: "Pasukan Brunei", pihak: "brunei", jenis: "infanteri", titik: [
        [1577.5, ...BRUNEI_KOTA], [1578, 4.9, 114.95], [1578.3, 4.82, 114.78], [1578.6, ...BRUNEI_KOTA]] },
      // Johor mengepung Melaka dan Portugis menghancurkan Johor Lama, 1586–1587
      { id: "e1-johor-1587", nama: "Pasukan Johor di bawah Sultan Ali Jalla Abdul Jalil Syah II", satuan: "Pasukan Johor", pihak: "johor", jenis: "infanteri", titik: [
        [1585.8, ...JOHOR_LAMA], [1586, 2.24, 102.3], [1586.6, ...JOHOR_LAMA], [1587, ...JOHOR_LAMA], [1587.35, ...BATU_SAWAR]] },
      { id: "e1-portugis-1587", nama: "Armada Portugis di bawah Paulo de Lima Pereira", satuan: "Armada De Lima", pihak: "portugis", jenis: "kapal", titik: [
        [1586.7, ...LAUT_MELAKA], [1586.92, 1.3, 104.15], [1587, 1.58, 104.02], [1587.35, ...LAUT_MELAKA]] },
      // Aceh menghancurkan Batu Sawar, 1613
      { id: "e1-aceh-1613", nama: "Armada Aceh yang dikirim Sultan Iskandar Muda", satuan: "Armada Aceh", pihak: "aceh", jenis: "kapal", titik: [
        [1612.6, ...LAUT_ACEH], [1612.85, 3.4, 100.9], [1613, 1.71, 103.94], [1613.35, 3.4, 100.9], [1613.6, ...LAUT_ACEH]] },
      { id: "e1-johor-1613", nama: "Pasukan Johor di bawah Sultan Alauddin Riayat Syah III", satuan: "Johor 1613", pihak: "johor", jenis: "infanteri", akhir: "ditangkap", titik: [
        [1612.5, ...BATU_SAWAR], [1612.99, ...BATU_SAWAR]] },
    ],
    bentrok: [
      { id: "b-ganter1222", waktu: 1222, lat: GANTER[0], lng: GANTER[1], nama: "Pertempuran Ganter", ket: "1222" },
      { id: "b-majapahit1293", waktu: tahap(1293, 0, 3), lat: -7.6, lng: 112.33, nama: "Serangan Kediri ke Majapahit dipatahkan", ket: "Maret 1293" },
      { id: "b-daha1293", waktu: tahap(1293, 1, 3), lat: DAHA[0], lng: DAHA[1], nama: "Daha jatuh, Jayakatwang menyerah", ket: "Maret–April 1293" },
      { id: "b-usir-yuan1293", waktu: tahap(1293, 2, 3), lat: -7.36, lng: 112.6, nama: "Raden Wijaya menyerang pasukan Yuan", ket: "Mei 1293" },
      { id: "b-bubat1357", waktu: 1357, lat: BUBAT[0], lng: BUBAT[1], nama: "Peristiwa Bubat", ket: "1357" },
      { id: "b-jembatan1511", waktu: tahap(1511, 0, 2), lat: 2.196, lng: 102.247, nama: "Serangan pertama ke jembatan Melaka", ket: "25 Juli 1511" },
      { id: "b-melaka1511", waktu: tahap(1511, 1, 2), lat: MELAKA[0], lng: MELAKA[1], nama: "Melaka jatuh ke tangan Portugis", ket: "24 Agustus 1511" },
      { id: "b-melaka1513", waktu: 1513, lat: 2.03, lng: 102.1, nama: "Armada Pati Unus dipukul mundur", ket: "Januari 1513" },
      { id: "b-brunei1578", waktu: 1578, lat: BRUNEI_KOTA[0], lng: BRUNEI_KOTA[1], nama: "Spanyol merebut ibu kota Brunei", ket: "April–Juni 1578" },
      { id: "b-melaka1586", waktu: 1586, lat: 2.24, lng: 102.3, nama: "Johor mengepung Melaka", ket: "1586" },
      { id: "b-johorlama1587", waktu: 1587, lat: JOHOR_LAMA[0], lng: JOHOR_LAMA[1], nama: "Johor Lama jatuh ke Portugis", ket: "15 Agustus 1587" },
      { id: "b-batusawar1613", waktu: 1613, lat: BATU_SAWAR[0], lng: BATU_SAWAR[1], nama: "Aceh merebut Batu Sawar", ket: "Pertengahan 1613" },
    ],
  },

  // ——— Perdagangan dan Kekuasaan Kolonial ———
  "era-2": {
    pasukan: [
      // Mataram mengepung Batavia, 1628 dan 1629
      { id: "e2-mataram-1628", nama: "Pasukan Mataram di bawah Tumenggung Bahureksa dan Pangeran Mandurareja", satuan: "Mataram 1628", pihak: "mataram", jenis: "infanteri", titik: [
        [1627.7, ...KARTA, 10000], [1627.92, -6.45, 107.6, 10000], [1628, -6.16, 106.83, 10000], [1628.3, -6.16, 106.83], [1628.6, ...KARTA]] },
      { id: "e2-mataram-1629", nama: "Pasukan Mataram di bawah Adipati Puger dan Adipati Purbaya", satuan: "Mataram 1629", pihak: "mataram", jenis: "infanteri", titik: [
        [1628.7, ...KARTA, 14000], [1628.92, -6.45, 107.6, 14000], [1629, -6.16, 106.84, 14000], [1629.3, -6.16, 106.84], [1629.6, ...KARTA]] },
      { id: "e2-voc-batavia", nama: "Garnisun VOC di Kasteel Batavia", satuan: "Garnisun Batavia", pihak: "voc", bendera: "belanda", jenis: "infanteri", titik: [
        [1627.9, ...BATAVIA], [1629.9, ...BATAVIA]] },
      { id: "e2-voc-armada-1629", nama: "Armada VOC yang memburu lumbung beras Mataram di pesisir utara", satuan: "Armada VOC", pihak: "voc", bendera: "belanda", jenis: "kapal", titik: [
        [1628.9, -6.08, 106.8], [1629, -6.83, 109.14], [1629.25, -6.08, 106.8]] },
      // Malaka, 1641
      { id: "e2-voc-melaka-1641", nama: "Pasukan dan armada VOC pengepung Malaka", satuan: "VOC", pihak: "voc", bendera: "belanda", jenis: "infanteri", akhir: "bergabung", titik: [
        [1640.5, -5.5, 106.5], [1640.99, 2.18, 102.23], [1641, 2.18, 102.23], [1641.3, ...MELAKA]] },
      { id: "e2-johor-1641", nama: "Pasukan Johor sekutu VOC", satuan: "Johor", pihak: "johor", jenis: "infanteri", titik: [
        [1640.6, ...JOHOR_LAMA], [1641, 2.22, 102.28], [1641.3, ...JOHOR_LAMA]] },
      { id: "e2-portugis-1641", nama: "Garnisun Portugis di benteng A Famosa", satuan: "Portugis Malaka", pihak: "portugis", jenis: "infanteri", akhir: "menyerah", titik: [
        [1640.4, ...MELAKA], [1640.99, ...MELAKA]] },
      // Perang Makassar, 1666–1669
      { id: "e2-voc-speelman", nama: "Armada VOC di bawah Cornelis Speelman", satuan: "Armada Speelman", pihak: "voc", bendera: "belanda", jenis: "kapal", titik: [
        [1666.85, -6.08, 106.8, 21], [1666.97, -5.6, 121.5, 21], [1667, -5.42, 122.55, 21], [1667.5, ...LAUT_MAKASSAR, 21], [1669, ...LAUT_MAKASSAR], [1669.5, -6.08, 106.8]] },
      { id: "e2-bone-palakka", nama: "Pasukan Bugis di bawah Arung Palakka", satuan: "Pasukan Arung Palakka", pihak: "bone", jenis: "infanteri", titik: [
        [1666.97, -5.6, 121.5], [1667, -5.5, 122.58], [1667.6, ...BONE], [1668.6, -5.0, 119.7], [1669, -5.2, 119.43], [1669.5, ...BONE]] },
      { id: "e2-gowa-buton", nama: "Pasukan Gowa di Buton di bawah Karaeng Bontomarannu", satuan: "Gowa di Buton", pihak: "gowa", jenis: "infanteri", akhir: "menyerah", titik: [
        [1666.7, ...SOMBA_OPU], [1666.9, -5.5, 122.62], [1666.99, -5.5, 122.62]] },
      { id: "e2-gowa-hasanuddin", nama: "Pasukan Gowa di Somba Opu di bawah Sultan Hasanuddin", satuan: "Gowa", pihak: "gowa", jenis: "infanteri", titik: [
        [1666, ...SOMBA_OPU], [1669, ...SOMBA_OPU]] },
      // Perang Trunajaya, 1676–1679
      { id: "e2-trunajaya", nama: "Pasukan Trunajaya bersama orang Makassar di bawah Karaeng Galesong", satuan: "Pasukan Trunajaya", pihak: "trunajaya", jenis: "infanteri", akhir: "menyerah", titik: [
        [1675.5, ...MADURA], [1676, -6.92, 111.98], [1676.5, -7.2, 111.0], [1677, -7.86, 110.42], [1677.6, ...KEDIRI], [1678, -7.8, 112.03], [1678.85, -7.8, 112.03], [1678.99, ...NGANTANG]] },
      { id: "e2-mataram-1676", nama: "Pasukan Mataram di bawah Adipati Anom", satuan: "Mataram", pihak: "mataram", jenis: "infanteri", titik: [
        [1675.7, ...PLERED], [1676, -6.88, 111.92], [1676.3, ...PLERED], [1677, -7.88, 110.38]] },
      { id: "e2-voc-hurdt", nama: "Pasukan VOC di bawah Anthonio Hurdt bersama Kapitan Jonker", satuan: "VOC", pihak: "voc", bendera: "belanda", jenis: "infanteri", titik: [
        [1677.9, ...JEPARA], [1678, -7.84, 112.0], [1678.5, -7.84, 112.0], [1679, -7.89, 112.35], [1679.3, -7.25, 112.73]] },
      { id: "e2-amangkurat2", nama: "Pasukan Amangkurat II", satuan: "Amangkurat II", pihak: "mataram", jenis: "infanteri", titik: [
        [1677.9, -6.62, 110.7], [1678, -7.81, 111.98], [1678.6, -7.81, 111.98], [1679.3, -7.45, 110.7]] },
      // Aceh merebut Kedah, 1619
      { id: "e2-aceh-1619", nama: "Armada Aceh yang dikirim Sultan Iskandar Muda ke Kedah", satuan: "Armada Aceh", pihak: "aceh", jenis: "kapal", titik: [
        [1618.7, ...LAUT_ACEH], [1619, 6.08, 100.27], [1619.4, ...LAUT_ACEH]] },
      { id: "e2-kedah-1619", nama: "Pasukan Kedah yang mempertahankan Kuala Kedah", satuan: "Kedah 1619", pihak: "kedah", jenis: "infanteri", akhir: "ditangkap", titik: [
        [1618.5, ...ALOR_SETAR], [1618.99, ...KUALA_KEDAH]] },
      // Siam menaklukkan Patani, 1785–1786
      { id: "e2-siam-1786", nama: "Pasukan Siam di bawah Pangeran Surasinghanat", satuan: "Pasukan Siam", pihak: "siam", jenis: "infanteri", titik: [
        [1785.6, ...SONGKHLA], [1786, 6.86, 101.24], [1786.4, ...SONGKHLA]] },
      { id: "e2-patani-1786", nama: "Pasukan Patani di bawah Sultan Muhammad", satuan: "Pasukan Patani", pihak: "patani", jenis: "infanteri", akhir: "hancur", titik: [
        [1785.5, ...PATANI], [1785.99, ...PATANI]] },
      // Kedah mencoba merebut kembali Pulau Pinang, 1791
      { id: "e2-eic-1791", nama: "Pasukan Kompeni Inggris di bawah Francis Light", satuan: "Pasukan Light", pihak: "eic", jenis: "infanteri", titik: [
        [1790.7, ...GEORGE_TOWN], [1791, 5.39, 100.38], [1791.3, ...GEORGE_TOWN]] },
      { id: "e2-kedah-1791", nama: "Pasukan Kedah yang berkumpul di Seberang Perai", satuan: "Kedah 1791", pihak: "kedah", jenis: "infanteri", akhir: "keluar", titik: [
        [1790.6, ...ALOR_SETAR], [1790.9, ...PRAI], [1791, ...PRAI], [1791.3, ...ALOR_SETAR]] },
    ],
    bentrok: [
      { id: "b-batavia1628", waktu: 1628, lat: BATAVIA[0], lng: BATAVIA[1], nama: "Mataram menyerang Batavia", ket: "Agustus–Desember 1628" },
      { id: "b-tegal1629", waktu: tahap(1629, 0, 2), lat: TEGAL[0], lng: TEGAL[1], nama: "VOC membakar lumbung beras Mataram", ket: "Pertengahan 1629" },
      { id: "b-batavia1629", waktu: tahap(1629, 1, 2), lat: BATAVIA[0], lng: BATAVIA[1], nama: "Pengepungan kedua Batavia", ket: "Agustus–Oktober 1629" },
      { id: "b-melaka1641", waktu: 1641, lat: MELAKA[0], lng: MELAKA[1], nama: "Malaka jatuh ke VOC", ket: "14 Januari 1641" },
      { id: "b-buton1667", waktu: 1667, lat: BUTON[0], lng: BUTON[1], nama: "Pasukan Gowa di Buton menyerah", ket: "Januari 1667" },
      { id: "b-sombaopu1669", waktu: 1669, lat: SOMBA_OPU[0], lng: SOMBA_OPU[1], nama: "Benteng Somba Opu jatuh", ket: "Juni 1669" },
      { id: "b-gegodog1676", waktu: 1676, lat: GEGODOG[0], lng: GEGODOG[1], nama: "Pertempuran Gegodog", ket: "Oktober 1676" },
      { id: "b-plered1677", waktu: 1677, lat: PLERED[0], lng: PLERED[1], nama: "Istana Plered direbut", ket: "Pertengahan 1677" },
      { id: "b-kediri1678", waktu: 1678, lat: KEDIRI[0], lng: KEDIRI[1], nama: "Kediri direbut VOC dan Mataram", ket: "November 1678" },
      { id: "b-ngantang1679", waktu: 1679, lat: NGANTANG[0], lng: NGANTANG[1], nama: "Trunajaya menyerah", ket: "Desember 1679" },
      { id: "b-kedah1619", waktu: 1619, lat: KUALA_KEDAH[0], lng: KUALA_KEDAH[1], nama: "Aceh merebut Kedah", ket: "1619" },
      { id: "b-patani1786", waktu: 1786, lat: PATANI[0], lng: PATANI[1], nama: "Siam merebut Patani", ket: "Akhir 1785–awal 1786" },
      { id: "b-prai1791", waktu: 1791, lat: PRAI[0], lng: PRAI[1], nama: "Light menyerang kubu Kedah di Prai", ket: "April 1791" },
    ],
  },

  // ——— Kolonialisme Abad ke-19 ———
  "era-3": {
    pasukan: [
      // Perang Jawa, 1825–1830
      { id: "e3-diponegoro", nama: "Pasukan Pangeran Diponegoro", satuan: "Pasukan Diponegoro", pihak: "diponegoro", jenis: "infanteri", akhir: "ditangkap", titik: [
        [1824.9, ...TEGALREJO], [1825, ...SELARONG], [1825.8, ...SELARONG], [1826, -7.66, 110.79], [1826.4, ...SELARONG], [1827, ...BAGELEN], [1828, ...KULON_PROGO], [1829, -7.75, 110.06], [1829.99, -7.47, 110.21]] },
      { id: "e3-sentot", nama: "Pasukan berkuda Alibasah Sentot Prawirodirjo", satuan: "Pasukan Sentot", pihak: "diponegoro", jenis: "kavaleri", akhir: "menyerah", titik: [
        [1825.6, ...SELARONG], [1826, -7.64, 110.75], [1827, -7.69, 110.04], [1828, -7.6, 110.55], [1828.99, -7.84, 110.38]] },
      { id: "e3-knil-dekock", nama: "Pasukan Hindia Belanda di bawah Letnan Jenderal De Kock", satuan: "Pasukan De Kock", pihak: "belanda", bendera: "belanda", jenis: "infanteri", titik: [
        [1825, ...YOGYAKARTA], [1826, -7.63, 110.74], [1827, ...MAGELANG], [1828, -7.73, 110.04], [1829, -7.8, 110.17], [1830, -7.485, 110.225], [1830.3, ...MAGELANG]] },
      // Benteng Bonjol, 1837
      { id: "e3-knil-bonjol", nama: "Pasukan Hindia Belanda pengepung Bonjol", satuan: "Pengepung Bonjol", pihak: "belanda", bendera: "belanda", jenis: "infanteri", titik: [
        [1836.8, ...BUKITTINGGI], [1837, -0.01, 100.21], [1837.4, ...BUKITTINGGI]] },
      { id: "e3-padri-bonjol", nama: "Kaum Padri di benteng Bonjol di bawah Tuanku Imam Bonjol", satuan: "Padri Bonjol", pihak: "padri", jenis: "infanteri", akhir: "gerilya", titik: [
        [1836, ...BONJOL], [1837, ...BONJOL], [1837.3, 0.12, 100.12]] },
      // Perang Aceh: ekspedisi pertama dan kedua, 1873–1874
      { id: "e3-knil-kohler", nama: "Ekspedisi Aceh pertama di bawah Jenderal J.H.R. Köhler", satuan: "Ekspedisi Köhler", pihak: "belanda", bendera: "belanda", jenis: "infanteri", akhir: "keluar", titik: [
        [1872.9, ...LAUT_ACEH, 3000], [1873, 5.56, 95.31, 3000], [1873.2, ...LAUT_ACEH]] },
      { id: "e3-knil-swieten", nama: "Ekspedisi Aceh kedua di bawah Jenderal Jan van Swieten", satuan: "Ekspedisi Van Swieten", pihak: "belanda", bendera: "belanda", jenis: "infanteri", akhir: "bergabung", titik: [
        [1873.9, ...LAUT_ACEH, 8000], [1874, 5.56, 95.31, 8000], [1874.5, 5.56, 95.31]] },
      { id: "e3-aceh", nama: "Pasukan Kesultanan Aceh", satuan: "Pasukan Aceh", pihak: "aceh", jenis: "infanteri", akhir: "gerilya", titik: [
        [1872.5, ...BANDA_ACEH], [1874, 5.54, 95.33], [1874.3, 5.4, 95.45]] },
      // Lombok, 1894
      { id: "e3-knil-lombok", nama: "Ekspedisi Lombok di bawah Jenderal J.A. Vetter", satuan: "Ekspedisi Lombok", pihak: "belanda", bendera: "belanda", jenis: "infanteri", titik: [
        [1893.9, ...LAUT_LOMBOK], [1893.97, ...AMPENAN], [1894, -8.585, 116.125], [1894.5, ...AMPENAN]] },
      { id: "e3-lombok", nama: "Pasukan Kerajaan Mataram-Lombok (wangsa Karangasem)", satuan: "Pasukan Cakranegara", pihak: "lombok", jenis: "infanteri", titik: [
        [1893.5, ...CAKRANEGARA], [1894, -8.592, 116.15]] },
      // Siam menyerbu Kedah, 1821
      { id: "e3-siam-1821", nama: "Pasukan Siam dari Ligor (Nakhon Si Thammarat)", satuan: "Pasukan Ligor", pihak: "siam", jenis: "infanteri", titik: [
        [1820.7, ...SONGKHLA], [1821, 6.1, 100.3], [1821.5, ...ALOR_SETAR]] },
      { id: "e3-kedah-1821", nama: "Pasukan Kedah di bawah Sultan Ahmad Tajuddin Halim Syah II", satuan: "Kedah 1821", pihak: "kedah", jenis: "infanteri", akhir: "keluar", titik: [
        [1820.5, ...ALOR_SETAR], [1821, ...KUALA_KEDAH], [1821.3, ...PRAI]] },
      // Perang Naning, 1831–1832
      { id: "e3-eic-naning1831", nama: "Ekspedisi pertama Kompeni Inggris ke Naning", satuan: "Ekspedisi 1831", pihak: "eic", jenis: "infanteri", titik: [
        [1830.8, ...MELAKA, 150], [1831, 2.35, 102.21, 150], [1831.3, ...MELAKA]] },
      { id: "e3-eic-naning1832", nama: "Ekspedisi kedua Kompeni Inggris ke Naning", satuan: "Ekspedisi 1832", pihak: "eic", jenis: "infanteri", titik: [
        [1831.8, ...MELAKA], [1832, 2.37, 102.2], [1832.4, ...MELAKA]] },
      { id: "e3-naning", nama: "Pengikut Dol Said, penghulu Naning", satuan: "Naning", pihak: "naning", jenis: "infanteri", akhir: "gerilya", titik: [
        [1830.5, ...TABOH], [1831, 2.36, 102.2], [1831.5, ...TABOH], [1832, ...TABOH], [1832.3, 2.48, 102.27]] },
      // Inggris menggempur Brunei, 1846
      { id: "e3-inggris-brunei1846", nama: "Skuadron Angkatan Laut Inggris di bawah Laksamana Thomas Cochrane", satuan: "Skuadron Cochrane", pihak: "inggris", jenis: "kapal", titik: [
        [1845.8, 3.0, 111.0], [1846, 4.9, 114.95], [1846.4, ...LAUT_BRUNEI], [1846.7, 3.0, 111.0]] },
      { id: "e3-brunei-1846", nama: "Pasukan Brunei di kubu-kubu Sungai Brunei", satuan: "Brunei 1846", pihak: "brunei", jenis: "infanteri", titik: [
        [1845.5, ...BRUNEI_KOTA], [1846, 4.89, 114.94], [1846.3, 4.75, 114.88], [1846.8, ...BRUNEI_KOTA]] },
      // Bukit Sadok, 1861
      { id: "e3-sarawak-sadok1861", nama: "Pasukan Sarawak di bawah Charles Brooke", satuan: "Pasukan Brooke", pihak: "sarawak", jenis: "infanteri", titik: [
        [1860.7, ...KUCHING], [1861, 1.28, 111.67], [1861.4, ...KUCHING]] },
      { id: "e3-rentap", nama: "Pengikut Rentap di benteng Bukit Sadok", satuan: "Rentap", pihak: "iban", jenis: "infanteri", akhir: "gerilya", titik: [
        [1860.5, ...BUKIT_SADOK], [1861, ...BUKIT_SADOK], [1861.3, 1.45, 111.95]] },
      // Perang Perak, 1875
      { id: "e3-inggris-perak1875", nama: "Pasukan Inggris dari Pulau Pinang, Singapura, India, dan Hong Kong", satuan: "Pasukan Perak", pihak: "inggris", jenis: "infanteri", titik: [
        [1874.85, ...GEORGE_TOWN], [1875, 4.17, 100.97], [1875.5, 4.4, 100.95], [1876, 4.77, 100.94]] },
      { id: "e3-perak-lela", nama: "Pengikut Maharaja Lela di Pasir Salak", satuan: "Maharaja Lela", pihak: "perak", jenis: "infanteri", akhir: "gerilya", titik: [
        [1874.7, ...PASIR_SALAK], [1875, ...PASIR_SALAK], [1875.4, 4.5, 101.1]] },
      // Perlawanan Pahang, 1891
      { id: "e3-pahang-bahaman", nama: "Pengikut Dato' Bahaman, Tok Gajah, dan Mat Kilau", satuan: "Bahaman", pihak: "pahang", jenis: "infanteri", akhir: "gerilya", titik: [
        [1890.7, 3.45, 102.4], [1891, ...LUBUK_TERUA], [1891.5, 4.3, 102.2], [1892, 4.6, 102.4]] },
      { id: "e3-inggris-pahang1891", nama: "Polisi Sikh dan Melayu di bawah pejabat Residen Pahang", satuan: "Polisi Pahang", pihak: "inggris", jenis: "infanteri", titik: [
        [1890.8, ...KUALA_LIPIS], [1891, 3.62, 102.23], [1891.5, ...KUALA_LIPIS]] },
      // Mat Salleh di Tambunan, 1900
      { id: "e3-kompeni-tambunan", nama: "Pasukan polisi Kompeni Borneo Utara", satuan: "Polisi Kompeni", pihak: "kompeni-bu", jenis: "infanteri", titik: [
        [1899.6, 5.98, 116.07], [1899.8, 5.82, 116.22], [1900, 5.66, 116.35]] },
      { id: "e3-matsalleh", nama: "Pengikut Mat Salleh di benteng Tambunan", satuan: "Mat Salleh", pihak: "matsalleh", jenis: "infanteri", akhir: "hancur", titik: [
        [1899.5, 5.75, 116.45], [1899.99, ...TAMBUNAN]] },
    ],
    bentrok: [
      { id: "b-tegalrejo1825", waktu: 1825, lat: TEGALREJO[0], lng: TEGALREJO[1], nama: "Belanda menyerbu Tegalrejo", ket: "20 Juli 1825" },
      { id: "b-gawok1826", waktu: 1826, lat: GAWOK[0], lng: GAWOK[1], nama: "Pertempuran Gawok", ket: "15 Oktober 1826" },
      { id: "b-magelang1830", waktu: 1830, lat: MAGELANG[0], lng: MAGELANG[1], nama: "Diponegoro ditangkap di Magelang", ket: "28 Maret 1830" },
      { id: "b-bonjol1837", waktu: 1837, lat: BONJOL[0], lng: BONJOL[1], nama: "Benteng Bonjol jatuh", ket: "16 Agustus 1837" },
      { id: "b-masjidraya1873", waktu: 1873, lat: BANDA_ACEH[0], lng: BANDA_ACEH[1], nama: "Köhler tewas di Masjid Raya", ket: "14 April 1873" },
      { id: "b-dalam1874", waktu: 1874, lat: 5.548, lng: 95.318, nama: "Belanda merebut Dalam (istana)", ket: "24 Januari 1874" },
      { id: "b-cakranegara-malam1894", waktu: tahap(1894, 0, 2), lat: CAKRANEGARA[0], lng: CAKRANEGARA[1], nama: "Serangan malam di Cakranegara", ket: "25–26 Agustus 1894" },
      { id: "b-cakranegara1894", waktu: tahap(1894, 1, 2), lat: -8.595, lng: 116.135, nama: "Cakranegara direbut", ket: "November 1894" },
      { id: "b-kualakedah1821", waktu: 1821, lat: KUALA_KEDAH[0], lng: KUALA_KEDAH[1], nama: "Siam merebut Kuala Kedah", ket: "November 1821" },
      { id: "b-naning1831", waktu: 1831, lat: 2.35, lng: 102.21, nama: "Ekspedisi pertama ke Naning dipukul mundur", ket: "Agustus 1831" },
      { id: "b-taboh1832", waktu: 1832, lat: TABOH[0], lng: TABOH[1], nama: "Taboh direbut", ket: "1832" },
      { id: "b-brunei1846", waktu: 1846, lat: BRUNEI_KOTA[0], lng: BRUNEI_KOTA[1], nama: "Kapal perang Inggris menggempur Brunei", ket: "Juli 1846" },
      { id: "b-sadok1861", waktu: 1861, lat: BUKIT_SADOK[0], lng: BUKIT_SADOK[1], nama: "Benteng Bukit Sadok jatuh", ket: "1861" },
      { id: "b-birch1875", waktu: tahap(1875, 0, 2), lat: PASIR_SALAK[0], lng: PASIR_SALAK[1], nama: "Birch dibunuh di Pasir Salak", ket: "2 November 1875" },
      { id: "b-pasirsalak1875", waktu: tahap(1875, 1, 2), lat: 4.175, lng: 100.985, nama: "Pasukan Inggris membakar Pasir Salak", ket: "November 1875" },
      { id: "b-lubukterua1891", waktu: 1891, lat: LUBUK_TERUA[0], lng: LUBUK_TERUA[1], nama: "Bahaman menyerang pos polisi Lubuk Terua", ket: "Desember 1891" },
      { id: "b-tambunan1900", waktu: 1900, lat: TAMBUNAN[0], lng: TAMBUNAN[1], nama: "Mat Salleh gugur di Tambunan", ket: "31 Januari 1900" },
    ],
  },
};
