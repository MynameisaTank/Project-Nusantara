import { KERAJAAN_ERA1, type Kerajaan } from "./kerajaan";
import { WILAYAH_PROVINSI } from "./wilayahProvinsi";
import { KEDAH, LANGKASUKA } from "./bentukSemenanjung";

/* Wilayah era awal (800–1200). Bentuknya dipakai ulang dari era 1; hanya perkiraan kasar, bukan batas yang tercatat. */
const bentuk = (id: string): Kerajaan["wilayah"] => KERAJAAN_ERA1.find((k) => k.id === id)?.wilayah ?? [];

const JAWA_TIMUR = bentuk("kadiri");
// Jawa Timur dibelah di sekitar Gunung Kawi untuk masa Panjalu dan Janggala.
const PANJALU: Kerajaan["wilayah"] = [[
  [-6.734, 111.673], [-6.813, 112.2], [-8.406, 112.35], [-8.226, 110.944],
  [-7.838, 111.308], [-7.267, 111.203], [-7.154, 111.608],
]];
const JANGGALA: Kerajaan["wilayah"] = [[
  [-6.813, 112.2], [-6.871, 112.583], [-7.531, 112.761], [-7.728, 113.133], [-7.9, 113.5],
  [-8.35, 113.5], [-8.281, 113.241], [-8.447, 112.673], [-8.406, 112.35],
]];
// Lwaram, yang biasa disamakan dengan Ngloram dekat Cepu, di pedalaman Blora.
const WURAWARI: Kerajaan["wilayah"] = [[
  [-6.85, 111.2], [-6.88, 111.7], [-7.2, 111.78], [-7.35, 111.5], [-7.25, 111.15], [-7.0, 111.05],
]];
// Padang Lawas di hulu Barumun, tempat kompleks Biaro Bahal.
const PANAI: Kerajaan["wilayah"] = [[
  [1.95, 99.5], [1.9, 100.15], [1.55, 100.4], [1.05, 100.3], [0.9, 99.85], [1.2, 99.45], [1.6, 99.35],
]];
// Ujung utara Sumatra di sekitar Banda Aceh dan Teluk Lamreh.
const LAMURI: Kerajaan["wilayah"] = [[
  [5.62, 95.2], [5.62, 95.65], [5.35, 96.0], [5.05, 95.95], [4.95, 95.55], [5.25, 95.25],
]];

export const WILAYAH_ERA0: Kerajaan[] = [
  // --- Jawa ---
  {
    id: "medang-tengah",
    grup: "medang",
    nama: "Medang (Mataram Kuno)",
    warna: "#a8742c",
    wilayah: bentuk("mataram"),
    catatan: "Pusat kerajaan sampai awal abad ke-10, dengan Borobudur, Prambanan, dan ratusan candi lain.",
    kekuatan: [[800, 0.8], [856, 0.9], [907, 0.95], [928, 0.5], [935, 0]],
  },
  {
    id: "medang-timur",
    grup: "medang",
    nama: "Medang (Jawa Timur)",
    warna: "#a8742c",
    wilayah: JAWA_TIMUR,
    catatan: "Sudah mengenal pengaruh istana sejak masa Balitung, lalu menjadi pusat kerajaan sejak Mpu Sindok (929).",
    kekuatan: [[898, 0.3], [929, 0.6], [990, 0.85], [1015, 0.8], [1016, 0.1], [1018, 0]],
  },
  {
    id: "kahuripan",
    nama: "Kerajaan Airlangga (Kahuripan)",
    warna: "#b4502f",
    wilayah: JAWA_TIMUR,
    kekuatan: [[1019, 0.15], [1029, 0.4], [1037, 0.9], [1042, 0.8], [1043, 0]],
  },
  {
    id: "janggala",
    nama: "Janggala",
    warna: "#5f7f3a",
    wilayah: JANGGALA,
    labelPoint: [-7.85, 112.8],
    kekuatan: [[1043, 0.5], [1060, 0.4], [1134, 0.2], [1135, 0]],
  },
  {
    id: "panjalu",
    grup: "kadiri",
    nama: "Panjalu (Kadiri)",
    warna: "#9c6b2e",
    wilayah: PANJALU,
    labelPoint: [-7.75, 111.8],
    kekuatan: [[1043, 0.45], [1117, 0.55], [1134, 0.65], [1135, 0]],
  },
  {
    id: "kadiri",
    nama: "Kadiri",
    warna: "#9c6b2e",
    wilayah: JAWA_TIMUR,
    kekuatan: [[1135, 0.75], [1157, 0.9], [1194, 0.6], [1200, 0.5]],
  },
  {
    id: "sunda-kuno",
    nama: "Sunda",
    warna: "#7a9c3f",
    wilayah: bentuk("pajajaran"),
    kekuatan: [[800, 0.2], [932, 0.3], [1030, 0.45], [1200, 0.35]],
  },
  {
    id: "wurawari",
    nama: "Wurawari (Lwaram)",
    warna: "#6a6fb0",
    wilayah: WURAWARI,
    catatan: "Hanya dikenal dari Prasasti Pucangan (1041), yang menyebut Haji Wurawari dari Lwaram menyerang istana Medang pada 1016 dan dikalahkan Airlangga pada 1032. Letak Lwaram di sekitar Cepu masih dugaan.",
    kekuatan: [[1000, 0.1], [1016, 0.4], [1020, 0.25], [1032, 0.12], [1033, 0]],
  },

  // --- Bali ---
  {
    id: "bali-kuno",
    nama: "Bali Kuno",
    warna: "#b5523b",
    wilayah: WILAYAH_PROVINSI["gelgel"] ?? [],
    labelPoint: [-8.5, 115.27],
    kekuatan: [[882, 0.25], [914, 0.45], [989, 0.6], [1077, 0.6], [1200, 0.45]],
  },

  // --- Sumatra dan Kalimantan ---
  {
    id: "sriwijaya-awal",
    nama: "Sriwijaya",
    warna: "#3f8f8a",
    wilayah: bentuk("sriwijaya"),
    catatan: "Yang diwarnai hanya daerah pusatnya. Pengaruh Sriwijaya menyebar lewat pelabuhan di kedua sisi Selat Malaka, bukan lewat daratan yang utuh.",
    kekuatan: [[800, 0.85], [988, 0.9], [1024, 0.9], [1026, 0.5], [1079, 0.4], [1200, 0.35]],
  },
  {
    id: "malayu-kuno",
    nama: "Malayu (Jambi)",
    warna: "#9e5a7a",
    wilayah: bentuk("jambi"),
    kekuatan: [[800, 0.2], [1025, 0.3], [1079, 0.5], [1183, 0.7], [1200, 0.65]],
  },
  {
    id: "barus-kuno",
    nama: "Barus (Lobu Tua)",
    warna: "#3f7a5a",
    chip: "Kota pelabuhan",
    wilayah: [[[2.3, 98.2], [2.35, 98.5], [2.0, 98.68], [1.82, 98.72], [2.0, 98.4]]],
    labelPoint: [2.02, 98.4],
    kekuatan: [[850, 0.25], [1000, 0.5], [1088, 0.6], [1120, 0]],
  },
  {
    id: "poni",
    nama: "Po-ni (Kalimantan utara)",
    warna: "#2f5a7a",
    wilayah: bentuk("brunei"),
    kekuatan: [[977, 0.25], [1082, 0.3], [1200, 0.3]],
  },
  {
    id: "panai",
    nama: "Panai (Padang Lawas)",
    warna: "#c0803a",
    wilayah: PANAI,
    catatan: "Disebut Pannai dalam Prasasti Tanjore (1030–1031) sebagai negeri yang diserang Chola. Candi-candi bata Biaro Bahal di Padang Lawas kebanyakan berasal dari abad ke-11 sampai ke-14.",
    kekuatan: [[1000, 0.15], [1025, 0.3], [1030, 0.2], [1100, 0.3], [1200, 0.35]],
  },
  {
    id: "lamuri",
    nama: "Lamuri",
    warna: "#8a4fa0",
    wilayah: LAMURI,
    catatan: "Disebut Ramni atau Lamuri dalam kabar pelaut Arab dan Ilamuridesam dalam Prasasti Tanjore. Situs Lamreh di Aceh Besar sering dikaitkan dengannya, tetapi pusatnya belum pasti.",
    kekuatan: [[850, 0.15], [1000, 0.25], [1025, 0.3], [1100, 0.3], [1200, 0.35]],
  },

  // --- Semenanjung Melayu ---
  {
    id: "kadaram",
    nama: "Kadaram (Kedah)",
    warna: "#b0485e",
    wilayah: KEDAH,
    labelPoint: [5.6, 100.6],
    catatan: "Pelabuhan di pantai barat Semenanjung yang erat dengan Sriwijaya. Prasasti Chola menyebutnya Kadaram; serangan Chola melanda pada 1025 dan sekali lagi sekitar 1068.",
    kekuatan: [[800, 0.3], [1000, 0.35], [1025, 0.15], [1068, 0.2], [1200, 0.25]],
  },
  {
    id: "langkasuka",
    nama: "Langkasuka",
    warna: "#4f9a6a",
    wilayah: LANGKASUKA,
    labelPoint: [6.75, 101.4],
    catatan: "Disebut Ilangasoka dalam Prasasti Tanjore. Pada masa ini sering dianggap berada dalam lingkup pengaruh Sriwijaya.",
    kekuatan: [[800, 0.25], [1025, 0.2], [1200, 0.2]],
  },
];
