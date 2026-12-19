import type { DetailKerajaan, Penguasa } from "./kerajaanDetail";
import type { DetailPenguasa } from "./penguasaDetail";

/* Kerajaan dan penguasa era kuno (400–800). Belum ditinjau sejarawan.
   Kebanyakan tahun hanya perkiraan dari bentuk aksara atau dari catatan Tiongkok, jadi ditandai perkiraan. */
const kira = (nama: string, mulai: number, akhir: number): Penguasa => ({ nama, mulai, akhir, perkiraan: true });

export const DETAIL_KERAJAAN_KUNO: Record<string, DetailKerajaan> = {
  "kutai-mulawarman": {
    tahunDidirikan: "tidak diketahui; yupa diperkirakan dari sekitar 400",
    ringkasan: "Kerajaan di tepi Mahakam yang dikenal dari tujuh yupa berbahasa Sanskerta. Nama Kutai Martadipura berasal dari naskah yang jauh lebih muda. Tahun raja di bawah hanya perkiraan kasar dari urutan tiga generasi.",
    penguasa: [kira("Kudungga", 360, 380), kira("Aswawarman", 380, 400), kira("Mulawarman", 400, 430)],
  },
  tarumanagara: {
    tahunDidirikan: "tidak diketahui; prasasti Purnawarman dari abad ke-5",
    ringkasan: "Kerajaan di Jawa bagian barat yang dikenal dari tujuh prasasti Purnawarman dan dari utusan To-lo-mo ke Tiongkok (528–669). Daftar raja lengkap yang sering beredar berasal dari naskah Wangsakerta yang keasliannya diragukan.",
    penguasa: [kira("Purnawarman", 430, 470)],
  },
  kalingga: {
    tahunDidirikan: "utusan Holing ke Tiongkok tercatat sejak abad ke-7",
    ringkasan: "Negeri yang dalam catatan Tiongkok disebut Holing. Biasanya ditempatkan di pesisir utara Jawa Tengah dan terkenal karena kisah Ratu Sima serta biksu Huining.",
    penguasa: [kira("Sima", 674, 695)],
  },
  "medang-awal": {
    tahunDidirikan: "sekitar 717–732 (Prasasti Wanua Tengah III dan Canggal)",
    ringkasan: "Awal kerajaan Medang atau Mataram Kuno di pedalaman Jawa Tengah. Prasasti Canggal menyebut Sanna sebagai raja sebelum Sanjaya, tetapi masa pemerintahannya tidak diketahui. Pada masa Panangkaran mulai dibangun candi Buddha besar seperti Kalasan.",
    penguasa: [kira("Sanjaya", 717, 746), kira("Rakai Panangkaran", 746, 784), kira("Rakai Panaraban", 784, 803)],
  },
  kanjuruhan: {
    tahunDidirikan: "sudah ada pada 760 (Prasasti Dinoyo)",
    ringkasan: "Kerajaan di lembah Malang yang dikenal dari Prasasti Dinoyo. Rajanya memuja Resi Agastya.",
    penguasa: [kira("Dewasimha", 740, 759), kira("Gajayana", 760, 790)],
  },
  "sriwijaya-kuno": {
    tahunDidirikan: "abad ke-7; prasasti tertua bertahun 682",
    ringkasan: "Kerajaan maritim di Sumatra bagian selatan yang muncul pada akhir abad ke-7. Prasasti kutukannya tersebar dari Bangka sampai Lampung, dan Yijing menyebutnya pusat belajar agama Buddha.",
    penguasa: [kira("Dapunta Hyang Sri Jayanasa", 682, 702), kira("Sri Indrawarman", 702, 728)],
  },
  "malayu-awal": {
    tahunDidirikan: "utusan ke Tiongkok tercatat pada 644",
    ringkasan: "Negeri di tepi Batanghari yang disinggahi Yijing pada 672 lalu masuk ke dalam kekuasaan Sriwijaya. Nama penguasanya pada masa ini tidak diketahui.",
    penguasa: [],
  },
  kantoli: {
    tahunDidirikan: "utusan pertama ke Tiongkok tercatat pada 441",
    ringkasan: "Negeri dagang di laut selatan yang mengirim utusan ke istana Tiongkok antara 441 dan 563. Wolters menganggapnya pendahulu Sriwijaya di Sumatra bagian tenggara, tetapi letaknya belum dapat dipastikan. Nama raja di bawah adalah bacaan modern atas tulisan Tiongkok.",
    penguasa: [kira("Gautama Subhadra", 502, 517), kira("Vijayavarman", 518, 530)],
  },
  "tulang-bawang": {
    tahunDidirikan: "tidak diketahui; sumber tertulisnya diperdebatkan",
    ringkasan: "Negeri di Lampung bagian timur yang dalam buku populer sering disamakan dengan To-lang-p'o-hwang dari catatan Tiongkok, padahal sumber asli nama itu sulit ditelusuri. Yang lebih pasti, Prasasti Palas Pasemah dan Prasasti Bungkuk menunjukkan Lampung sudah berada di bawah Sriwijaya pada akhir abad ke-7. Nama penguasanya tidak diketahui.",
    penguasa: [],
  },
  galuh: {
    tahunDidirikan: "menurut tradisi 612; tidak ada prasasti",
    ringkasan: "Kerajaan di Priangan timur yang dikenal dari Carita Parahyangan dan naskah Sunda lain. Tradisi menyebut Wretikandayun sebagai pendirinya dan mengaitkan Sanjaya dengan Galuh, tetapi tidak ada prasasti sezaman. Penguasanya tidak dicantumkan karena tahunnya hanya berasal dari naskah Wangsakerta.",
    penguasa: [],
  },
  "kedah-kataha": {
    tahunDidirikan: "permukiman pelabuhan di Lembah Bujang sejak abad ke-5",
    ringkasan: "Pelabuhan di pantai barat Semenanjung yang dalam sumber India disebut Kataha dan dalam catatan Yijing disebut Jiecha. Prasasti Buddhagupta, seorang nakhoda dari Raktamrittika, menunjukkan pelaut India singgah di sini. Nama penguasanya tidak diketahui.",
    penguasa: [],
  },
  "langkasuka-awal": {
    tahunDidirikan: "utusan ke Tiongkok tercatat pada 515",
    ringkasan: "Negeri di pantai timur Semenanjung, di sekitar Pattani, yang dalam catatan Dinasti Liang disebut Langyaxiu. Catatan itu menyebut raja bernama Bhagadatta mengirim utusan pada 515, lalu utusan lain pada 523, 531, dan 568.",
    penguasa: [kira("Bhagadatta", 515, 530)],
  },
};

export const PENGUASA_KUNO: Record<string, DetailPenguasa> = {
  "kutai-mulawarman|Kudungga": {
    tentang: ["Penguasa pertama yang disebut dalam yupa. Namanya tidak berbunyi Sanskerta, sehingga sering dianggap pemimpin setempat sebelum gelar India dipakai."],
    sorotan: ["Kakek Mulawarman"],
  },
  "kutai-mulawarman|Aswawarman": {
    tentang: ["Putra Kudungga. Yupa menyebutnya pendiri wangsa, mungkin karena ia yang pertama memakai nama dan upacara bercorak India."],
    sorotan: ["Digelari pendiri wangsa"],
  },
  "kutai-mulawarman|Mulawarman": {
    tentang: ["Raja yang paling dipuji dalam yupa Muara Kaman. Ia memberi sedekah dua puluh ribu ekor sapi kepada para brahmana di tempat suci Waprakeswara."],
    sorotan: ["Disebut dalam tulisan tertua di Indonesia", "Sedekah besar kepada brahmana"],
  },
  "tarumanagara|Purnawarman": {
    tentang: ["Raja Tarumanagara yang namanya tercatat dalam tujuh prasasti, dari Tugu di Jakarta sampai Cidanghiang di Banten.", "Prasasti Tugu mencatat ia menggali Sungai Gomati pada tahun ke-22 pemerintahannya."],
    sorotan: ["Telapak kakinya dipahat di Ciaruteun", "Menggali saluran Gomati"],
  },
  "kalingga|Sima": {
    tentang: ["Ratu Holing yang menurut Xin Tangshu diangkat rakyat pada 674. Ia terkenal karena menegakkan hukum bahkan terhadap putra mahkota."],
    sorotan: ["Dikenal dari catatan Dinasti Tang", "Kisah kantong emas di jalan"],
  },
  "medang-awal|Sanjaya": {
    tentang: ["Raja yang mendirikan lingga di Gunung Wukir pada 732 menurut Prasasti Canggal. Prasasti Mantyasih (907) menempatkannya di urutan pertama raja Medang."],
    sorotan: ["Prasasti Canggal (732)", "Dianggap pendiri Medang"],
  },
  "medang-awal|Rakai Panangkaran": {
    tentang: ["Raja yang menurut Prasasti Kalasan (778) membangun bangunan suci untuk Dewi Tara atas permintaan guru-guru raja Syailendra.", "Hubungannya dengan Wangsa Syailendra masih diperdebatkan."],
    sorotan: ["Membangun Candi Kalasan", "Raja kedua dalam daftar Mantyasih"],
  },
  "medang-awal|Rakai Panaraban": {
    tentang: ["Raja Medang menjelang akhir abad ke-8 menurut daftar Wanua Tengah III. Sebagian ahli menyamakannya dengan Dharanindra dari Prasasti Kelurak, tetapi penyamaan itu belum disepakati."],
    sorotan: ["Diganti Rakai Warak pada 803"],
  },
  "kanjuruhan|Dewasimha": {
    tentang: ["Ayah Gajayana yang disebut dalam Prasasti Dinoyo sebagai raja Kanjuruhan."],
    sorotan: ["Disebut dalam Prasasti Dinoyo"],
  },
  "kanjuruhan|Gajayana": {
    tentang: ["Raja Kanjuruhan yang bernama kecil Limwa. Pada 760 ia mengganti arca Agastya dari kayu cendana dengan arca batu hitam."],
    sorotan: ["Prasasti Dinoyo (760)", "Pemuja Resi Agastya"],
  },
  "sriwijaya-kuno|Dapunta Hyang Sri Jayanasa": {
    tentang: ["Penguasa Sriwijaya yang memimpin perjalanan suci tahun 682 dan membuat taman Sriksetra pada 684. Namanya tercatat dalam Prasasti Talang Tuwo."],
    sorotan: ["Prasasti Kedukan Bukit (682)", "Taman Sriksetra (684)"],
  },
  "sriwijaya-kuno|Sri Indrawarman": {
    tentang: ["Raja Sriwijaya yang dikenal dari catatan Tiongkok dan dari kabar Arab tentang surat raja Sriwijaya kepada khalifah Umar bin Abdul Aziz. Tahunnya hanya perkiraan."],
    sorotan: ["Dikenal dari sumber Tiongkok dan Arab"],
  },
  "kantoli|Gautama Subhadra": {
    tentang: ["Raja Kantoli yang menurut Liangshu bermimpi bertemu seorang biksu, lalu mengirim utusan ke istana Liang pada 502. Namanya hanya bacaan modern atas tulisan Tiongkok."],
    sorotan: ["Utusan ke istana Liang (502)", "Kisah mimpi tentang biksu"],
  },
  "kantoli|Vijayavarman": {
    tentang: ["Putra Gautama Subhadra yang mengirim utusan ke Tiongkok pada 518 dengan surat bernada Buddhis. Setelah masanya, utusan Kantoli makin jarang tercatat."],
    sorotan: ["Utusan ke Tiongkok (518)"],
  },
  "langkasuka-awal|Bhagadatta": {
    tentang: ["Raja Langyaxiu yang menurut Liangshu mengirim utusan dengan surat ke kaisar Liang pada 515. Ia satu-satunya raja Langkasuka masa ini yang namanya tercatat."],
    sorotan: ["Utusan ke istana Liang (515)"],
  },
};
