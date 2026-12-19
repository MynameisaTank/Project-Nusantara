import { KERAJAAN_ERA1, type Kerajaan } from "./kerajaan";
import { KEDAH, LANGKASUKA } from "./bentukSemenanjung";

/* Wilayah era kuno (400–800). Sumbernya hanya prasasti dan catatan Tiongkok, jadi semua bentuk di sini perkiraan kasar.
   Bentuk Sumatra dan Kalimantan dipakai ulang dari era 1; bentuk Jawa digambar ulang supaya Kalingga dan Medang tidak bertumpuk. */
const bentuk = (id: string): Kerajaan["wilayah"] => KERAJAAN_ERA1.find((k) => k.id === id)?.wilayah ?? [];

// Pesisir utara Jawa Tengah, dari Batang sampai Rembang, termasuk Semenanjung Muria.
const KALINGGA: Kerajaan["wilayah"] = [[
  [-6.88, 109.72], [-6.95, 110.42], [-6.85, 110.6], [-6.58, 110.66], [-6.42, 110.95], [-6.68, 111.12],
  [-6.7, 111.38], [-7.0, 111.3], [-7.1, 110.9], [-7.15, 110.42], [-7.1, 109.92], [-7.0, 109.72],
]];
// Pedalaman Jawa Tengah: Dataran Kedu sampai dataran Prambanan.
const MEDANG_AWAL: Kerajaan["wilayah"] = [[
  [-7.18, 109.92], [-7.2, 110.42], [-7.22, 110.75], [-7.55, 110.95], [-7.95, 110.75], [-8.12, 110.35],
  [-7.85, 110.02], [-7.55, 109.92],
]];
// Lembah Malang di antara Arjuno, Kawi, dan Semeru.
const KANJURUHAN: Kerajaan["wilayah"] = [[
  [-7.72, 112.45], [-7.75, 112.85], [-8.05, 112.95], [-8.25, 112.7], [-8.15, 112.4], [-7.9, 112.35],
]];
// Priangan timur sampai Cipamali, sungai yang dalam tradisi Sunda menjadi batas dengan Jawa.
const GALUH: Kerajaan["wilayah"] = [[
  [-6.3, 108.0], [-6.45, 108.45], [-6.75, 108.6], [-6.85, 108.95], [-7.15, 108.9], [-7.55, 108.85],
  [-7.7, 108.6], [-7.75, 108.1], [-7.6, 107.75], [-7.2, 107.75], [-6.85, 107.9], [-6.55, 107.95],
]];
// Dataran rendah antara Batanghari dan Musi; letak Kantoli hanya dugaan.
const KANTOLI: Kerajaan["wilayah"] = [[
  [-0.95, 103.2], [-1.0, 103.8], [-1.35, 104.35], [-1.8, 104.6], [-2.3, 104.45], [-2.5, 103.85],
  [-2.2, 103.15], [-1.65, 102.9], [-1.2, 102.95],
]];
// Lembah Sungai Tulang Bawang di Lampung bagian timur, di selatan daerah pusat Sriwijaya.
const TULANG_BAWANG: Kerajaan["wilayah"] = [[
  [-4.25, 104.85], [-4.2, 105.7], [-4.3, 105.88], [-4.75, 105.88], [-5.1, 105.8], [-5.2, 105.25],
  [-4.95, 104.9], [-4.6, 104.8],
]];

export const WILAYAH_ERA_KUNO: Kerajaan[] = [
  // --- Kalimantan ---
  {
    id: "kutai-mulawarman",
    nama: "Kutai (masa Mulawarman)",
    warna: "#b0793a",
    wilayah: bentuk("kutai"),
    catatan: "Hanya diketahui dari tujuh yupa di Muara Kaman. Keberlanjutannya setelah abad ke-5 tidak tercatat, jadi warnanya dibuat makin pudar.",
    kekuatan: [[390, 0.35], [430, 0.4], [480, 0.25], [600, 0.12], [800, 0.08]],
  },

  // --- Jawa ---
  {
    id: "tarumanagara",
    nama: "Tarumanagara",
    warna: "#5f8f3e",
    wilayah: [...bentuk("pajajaran"), ...bentuk("banten")],
    labelPoint: [-6.62, 106.9],
    catatan: "Luasnya ditarik dari tujuh prasasti Purnawarman di Jakarta, Bogor, dan Banten. Belum tentu seluruh daerah ini diperintah langsung.",
    kekuatan: [[400, 0.25], [450, 0.6], [535, 0.5], [669, 0.35], [686, 0.25], [700, 0]],
  },
  {
    id: "kalingga",
    nama: "Kalingga (Holing)",
    warna: "#a65a3c",
    wilayah: KALINGGA,
    catatan: "Letaknya di pesisir utara Jawa Tengah hanya dugaan yang paling umum. Sumber utamanya catatan Dinasti Tang.",
    kekuatan: [[600, 0.2], [640, 0.45], [674, 0.55], [732, 0.3], [752, 0.1], [760, 0]],
  },
  {
    id: "medang-awal",
    nama: "Medang (masa Sanjaya dan Panangkaran)",
    warna: "#a8742c",
    wilayah: MEDANG_AWAL,
    catatan: "Dihitung dari Prasasti Canggal (732). Tahun raja mengikuti daftar Prasasti Wanua Tengah III.",
    kekuatan: [[717, 0.2], [732, 0.55], [760, 0.65], [778, 0.75], [800, 0.8]],
  },
  {
    id: "kanjuruhan",
    nama: "Kanjuruhan",
    warna: "#6f7f9c",
    wilayah: KANJURUHAN,
    catatan: "Dikenal dari Prasasti Dinoyo (760). Hubungannya dengan Medang tidak diketahui.",
    kekuatan: [[740, 0.2], [760, 0.45], [800, 0.3]],
  },
  {
    id: "galuh",
    nama: "Galuh",
    warna: "#7b62a8",
    wilayah: GALUH,
    labelPoint: [-7.25, 108.35],
    catatan: "Hanya dikenal dari naskah Sunda yang jauh lebih muda, terutama Carita Parahyangan (akhir abad ke-16). Belum ada prasasti Galuh dari masa ini. Tahun 612 untuk pendiriannya berasal dari naskah Wangsakerta yang keasliannya diragukan, jadi warnanya dibuat tipis.",
    kekuatan: [[612, 0.1], [670, 0.28], [732, 0.32], [800, 0.28]],
  },

  // --- Sumatra ---
  {
    id: "sriwijaya-kuno",
    nama: "Sriwijaya",
    warna: "#3f8f8a",
    wilayah: bentuk("sriwijaya"),
    catatan: "Yang diwarnai hanya daerah pusat. Prasasti kutukan di Bangka, Jambi, dan Lampung menunjukkan pengaruh yang lebih luas lewat sungai dan selat.",
    kekuatan: [[650, 0.2], [671, 0.45], [682, 0.65], [686, 0.75], [775, 0.8], [800, 0.85]],
  },
  {
    id: "malayu-awal",
    nama: "Malayu (Jambi)",
    warna: "#9e5a7a",
    wilayah: bentuk("jambi"),
    catatan: "Mengirim utusan sendiri ke Tiongkok pada 644. Menurut Yijing sudah menjadi bagian Sriwijaya pada awal 690-an.",
    kekuatan: [[630, 0.25], [644, 0.35], [672, 0.35], [686, 0.15], [692, 0]],
  },
  {
    id: "kantoli",
    nama: "Kantoli",
    warna: "#5a7fb0",
    wilayah: KANTOLI,
    catatan: "Dikenal dari utusan ke Tiongkok antara 441 dan 563. Letaknya diperdebatkan; di sini mengikuti pendapat Wolters yang menaruhnya di Sumatra bagian tenggara, sebelum Malayu dan Sriwijaya muncul.",
    kekuatan: [[430, 0.15], [441, 0.3], [502, 0.4], [520, 0.4], [563, 0.25], [580, 0]],
  },
  {
    id: "tulang-bawang",
    nama: "Tulang Bawang",
    warna: "#c4733a",
    wilayah: TULANG_BAWANG,
    catatan: "Keberadaannya sebelum Sriwijaya hanya dugaan: penyamaan dengan negeri To-lang-p'o-hwang dari catatan Tiongkok bertumpu pada kemiripan bunyi, dan sumber asli nama itu sulit ditelusuri. Prasasti Palas Pasemah dan Bungkuk menunjukkan Lampung sudah tunduk pada Sriwijaya pada akhir abad ke-7.",
    kekuatan: [[450, 0.1], [600, 0.2], [670, 0.25], [686, 0.12], [700, 0]],
  },

  // --- Semenanjung Melayu ---
  {
    id: "kedah-kataha",
    nama: "Kedah (Kataha)",
    warna: "#b0485e",
    wilayah: KEDAH,
    labelPoint: [5.6, 100.6],
    catatan: "Situs Lembah Bujang dan prasasti pelaut Buddhagupta menunjukkan pelabuhan yang ramai sejak abad ke-5. Yijing menyebutnya Jiecha dan singgah di sana dalam perjalanan ke India.",
    kekuatan: [[400, 0.15], [450, 0.25], [600, 0.25], [671, 0.35], [700, 0.3], [800, 0.3]],
  },
  {
    id: "langkasuka-awal",
    nama: "Langkasuka",
    warna: "#4f9a6a",
    wilayah: LANGKASUKA,
    labelPoint: [6.75, 101.4],
    catatan: "Disebut Langyaxiu dalam catatan Dinasti Liang, yang mencatat utusannya pada 515. Letaknya di sekitar Pattani didukung situs Yarang, tetapi batasnya tidak diketahui.",
    kekuatan: [[500, 0.15], [515, 0.3], [568, 0.3], [700, 0.25], [800, 0.25]],
  },
];
