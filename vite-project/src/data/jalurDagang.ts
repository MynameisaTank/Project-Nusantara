/*
 * Jalur dagang utama di Nusantara dan sekitarnya, dari abad ke-5 sampai sekarang.
 * Garisnya kasar: mengikuti lintasan laut yang umum dipakai, bukan rute kapal tertentu.
 * Tahun mulai dan akhir menandai masa jalur itu ramai menurut sumber sejarah, jadi juga perkiraan.
 */
export type JenisJalur = "umum" | "rempah" | "kolonial" | "modern";

export interface JalurDagang {
  id: string;
  nama: string;
  /** barang utama yang diangkut */
  barang: string;
  mulai: number;
  akhir: number;
  jenis: JenisJalur;
  /** satu atau lebih potongan garis [lat, lng] */
  bagian: [number, number][][];
  catatan?: string;
}

export const WARNA_JALUR: Record<JenisJalur, string> = {
  umum: "#8a4f22",
  rempah: "#b8862f",
  kolonial: "#9b2f24",
  modern: "#2f5d78",
};

export const LABEL_JENIS_JALUR: Record<JenisJalur, string> = {
  umum: "Jalur dagang",
  rempah: "Jalur rempah",
  kolonial: "Jalur kolonial",
  modern: "Jalur modern",
};

export const JALUR_DAGANG: JalurDagang[] = [
  {
    id: "selat-malaka",
    nama: "Jalur Selat Malaka",
    barang: "lada, timah, kapur barus, emas, kain India",
    mulai: 400,
    akhir: 2026,
    jenis: "umum",
    bagian: [[
      [6.5, 94.5], [5.8, 97.4], [4.3, 99.4], [2.9, 100.8], [1.9, 102.2], [1.18, 103.6],
      [0.3, 104.5], [-1.1, 105.0], [-1.9, 105.15], [-2.32, 104.95],
    ]],
    catatan: "Jalur tersibuk di kawasan ini sejak masa Sriwijaya sampai sekarang.",
  },
  {
    id: "laut-tiongkok",
    nama: "Jalur Laut Tiongkok Selatan ke Guangzhou",
    barang: "keramik, sutra, logam dari Tiongkok; hasil hutan dan lada dari Nusantara",
    mulai: 400,
    akhir: 1900,
    jenis: "umum",
    bagian: [[
      [1.18, 103.85], [2.5, 105.4], [5.4, 107.0], [8.5, 108.7], [11.5, 109.6], [14.2, 110.2],
      [17.2, 111.4], [21.8, 113.4],
    ]],
  },
  {
    id: "samudra-hindia",
    nama: "Jalur Samudra Hindia ke India dan Sri Lanka",
    barang: "kain India, manik-manik, lada, kapur barus, kemenyan",
    mulai: 400,
    akhir: 1800,
    jenis: "umum",
    bagian: [[
      [5.65, 100.2], [6.2, 98.0], [6.6, 95.5], [6.8, 92.0], [7.3, 85.0], [7.8, 81.8],
    ]],
  },
  {
    id: "pantai-barat-sumatra",
    nama: "Jalur pantai barat Sumatra",
    barang: "kapur barus, kemenyan, emas, lada",
    mulai: 600,
    akhir: 1800,
    jenis: "umum",
    bagian: [[
      [2.0, 98.35], [0.5, 98.7], [-1.0, 99.95], [-2.0, 100.55], [-3.0, 101.0], [-4.2, 102.4],
      [-5.3, 103.9], [-6.2, 105.4], [-5.87, 105.82], [-5.95, 106.15], [-5.95, 106.6], [-6.1, 106.8],
    ]],
    catatan: "Menghubungkan Barus dengan Selat Sunda dan pesisir Jawa bagian barat.",
  },
  {
    id: "rempah-maluku",
    nama: "Jalur rempah Jawa–Maluku",
    barang: "cengkih, pala, fuli; ditukar dengan beras dan kain dari Jawa",
    mulai: 900,
    akhir: 1650,
    jenis: "rempah",
    bagian: [
      [
        [-6.85, 112.06], [-6.6, 113.0], [-6.6, 114.5], [-7.8, 116.5], [-7.9, 118.0], [-7.6, 120.0],
        [-6.5, 123.0], [-5.3, 126.5], [-4.53, 129.88],
      ],
      [
        [-5.3, 126.5], [-3.4, 127.6], [-2.2, 126.8], [-0.7, 127.0], [0.5, 127.2], [0.78, 127.32],
      ],
    ],
    catatan: "Cengkih dari Ternate dan Tidore, pala dari Banda.",
  },
  {
    id: "cendana-timor",
    nama: "Jalur kayu cendana Timor",
    barang: "kayu cendana, lilin lebah",
    mulai: 1000,
    akhir: 1800,
    jenis: "rempah",
    bagian: [[
      [-9.0, 124.85], [-8.45, 124.0], [-8.0, 123.4], [-7.9, 122.5], [-7.9, 120.5], [-7.8, 116.5],
      [-7.55, 114.0], [-7.3, 112.85], [-7.15, 112.66],
    ]],
  },
  {
    id: "poni-sulu-butuan",
    nama: "Jalur Po-ni–Sulu–Butuan",
    barang: "kapur barus, kulit penyu, mutiara, emas",
    mulai: 900,
    akhir: 1600,
    jenis: "umum",
    bagian: [[
      [4.95, 114.95], [6.5, 115.7], [7.3, 116.7], [7.0, 118.5], [6.05, 121.0], [7.0, 121.6],
      [8.6, 121.9], [8.85, 123.0], [9.0, 124.0], [9.1, 125.3], [8.95, 125.5],
    ]],
  },
  {
    id: "pesisir-utara-jawa",
    nama: "Jalur pesisir utara Jawa",
    barang: "beras, garam, kain, lada, rempah",
    mulai: 1300,
    akhir: 1750,
    jenis: "umum",
    bagian: [[
      [-5.95, 106.15], [-6.1, 106.8], [-6.0, 107.5], [-6.1, 108.4], [-6.6, 108.7], [-6.6, 109.5],
      [-6.85, 110.4], [-6.35, 111.0], [-6.75, 111.6], [-6.85, 112.06], [-6.95, 112.65], [-7.15, 112.66],
    ]],
    catatan: "Bandar-bandar pesisir seperti Banten, Demak, Tuban, dan Gresik tumbuh di jalur ini.",
  },
  {
    id: "lada-banjar",
    nama: "Jalur lada Banjarmasin–Jawa",
    barang: "lada, emas, intan",
    mulai: 1500,
    akhir: 1860,
    jenis: "rempah",
    bagian: [[
      [-3.45, 114.5], [-4.5, 113.5], [-5.8, 112.7], [-6.95, 112.65], [-7.15, 112.66],
    ]],
  },
  {
    id: "voc-tanjung-harapan",
    nama: "Jalur VOC Batavia–Tanjung Harapan",
    barang: "lada, kopi, gula, rempah ke Eropa",
    mulai: 1619,
    akhir: 1799,
    jenis: "kolonial",
    bagian: [[
      [-6.1, 106.8], [-5.95, 106.15], [-5.87, 105.82], [-6.4, 105.3], [-7.5, 104.3], [-10.0, 100.0],
      [-14.0, 92.0], [-18.0, 85.0],
    ]],
    catatan: "Kapal VOC keluar lewat Selat Sunda menuju Tanjung Harapan dan Belanda.",
  },
  {
    id: "voc-maluku",
    nama: "Jalur VOC Batavia–Maluku",
    barang: "cengkih, pala, fuli di bawah monopoli VOC",
    mulai: 1605,
    akhir: 1799,
    jenis: "kolonial",
    bagian: [
      [
        [-6.0, 106.8], [-5.8, 108.5], [-6.2, 110.5], [-6.4, 112.5], [-6.6, 114.5], [-6.3, 116.5],
        [-5.13, 119.4], [-5.5, 121.5], [-5.0, 124.0], [-4.1, 127.0], [-3.8, 128.15],
      ],
      [[-3.8, 128.15], [-4.3, 129.2], [-4.53, 129.88]],
    ],
  },
  {
    id: "kpm",
    nama: "Jalur kapal uap KPM",
    barang: "penumpang, surat, hasil perkebunan",
    mulai: 1891,
    akhir: 1957,
    jenis: "kolonial",
    bagian: [
      [
        [-6.1, 106.9], [-5.85, 108.5], [-6.85, 110.42], [-6.3, 111.5], [-6.85, 112.7], [-7.2, 112.73],
        [-6.85, 112.75], [-6.6, 114.5], [-5.6, 117.5], [-5.13, 119.4], [-5.5, 121.5], [-4.6, 124.5],
        [-3.85, 128.0], [-3.7, 128.18],
      ],
      [[-5.13, 119.4], [-3.8, 118.6], [0.5, 118.9], [1.3, 120.5], [1.6, 122.5], [1.7, 124.0], [1.5, 124.83]],
    ],
    catatan: "Koninklijke Paketvaart-Maatschappij menghubungkan pelabuhan-pelabuhan Hindia Belanda.",
  },
  {
    id: "tol-laut",
    nama: "Tol Laut",
    barang: "bahan pokok, semen, barang kebutuhan sehari-hari",
    mulai: 2015,
    akhir: 2026,
    jenis: "modern",
    bagian: [[
      [-6.1, 106.9], [-5.9, 108.5], [-6.4, 111.0], [-6.85, 112.7], [-7.2, 112.73], [-6.85, 112.75],
      [-6.6, 114.5], [-5.13, 119.4], [-4.6, 122.5], [-2.9, 125.8], [-2.0, 129.5], [-1.3, 130.5], [-0.88, 131.25],
    ]],
    catatan: "Program angkutan laut terjadwal untuk menekan beda harga antara barat dan timur Indonesia.",
  },
];
