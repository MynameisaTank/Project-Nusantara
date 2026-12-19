import type { DetailKerajaan, Penguasa } from "./kerajaanDetail";
import type { DetailPenguasa } from "./penguasaDetail";

/* Kerajaan dan penguasa era awal (800–1200). Belum ditinjau sejarawan.
   Hampir semua tahun disimpulkan dari prasasti yang tersisa, jadi ditandai perkiraan. */
const kira = (nama: string, mulai: number, akhir: number): Penguasa => ({ nama, mulai, akhir, perkiraan: true });

export const DETAIL_KERAJAAN_AWAL: Record<string, DetailKerajaan> = {
  medang: {
    tahunDidirikan: "sekitar 732 (Prasasti Canggal)",
    ringkasan: "Kerajaan agraris yang membangun Borobudur dan Prambanan. Pusatnya berpindah dari Jawa Tengah ke Jawa Timur sekitar 929, lalu runtuh dalam pralaya tahun 1016.",
    penguasa: [
      kira("Rakai Warak", 803, 827),
      kira("Rakai Garung", 828, 846),
      kira("Rakai Pikatan", 847, 855),
      kira("Rakai Kayuwangi", 856, 885),
      kira("Rakai Watuhumalang", 894, 897),
      kira("Dyah Balitung", 898, 910),
      kira("Mpu Daksa", 911, 918),
      kira("Dyah Tulodong", 919, 924),
      kira("Dyah Wawa", 925, 928),
      kira("Mpu Sindok", 929, 947),
      kira("Sri Isanatunggawijaya", 948, 960),
      kira("Makutawangsawardhana", 961, 989),
      kira("Dharmawangsa Teguh", 990, 1016),
    ],
  },
  kahuripan: {
    tahunDidirikan: "1019",
    ringkasan: "Kerajaan yang dibangun Airlangga setelah pralaya. Pusatnya beberapa kali berpindah di sekitar Gunung Penanggungan dan Lembah Brantas, lalu terbagi menjadi Janggala dan Panjalu pada 1042.",
    penguasa: [{ nama: "Airlangga", mulai: 1019, akhir: 1042 }],
  },
  janggala: {
    tahunDidirikan: "1042",
    ringkasan: "Pecahan timur kerajaan Airlangga yang lama berperang dengan Panjalu. Berita tentang kerajaan ini makin jarang setelah sekitar 1060.",
    penguasa: [kira("Mapanji Garasakan", 1042, 1052), kira("Alanjung Ahyes", 1053, 1058), kira("Samarotsaha", 1059, 1060)],
  },
  "sunda-kuno": {
    tahunDidirikan: "tidak diketahui; namanya sering dilacak ke Prasasti Kebon Kopi II (932, diperdebatkan)",
    ringkasan: "Kerajaan di bagian barat Jawa yang berkembang terpisah dari Medang dan Kadiri. Sumbernya sangat sedikit sebelum abad ke-14.",
    penguasa: [kira("Sri Jayabhupati", 1030, 1042)],
  },
  "bali-kuno": {
    tahunDidirikan: "prasasti tertua tahun 882",
    ringkasan: "Kerajaan dengan raja-raja yang banyak memakai nama Warmadewa. Hubungannya dengan Jawa makin erat sejak pernikahan Udayana dan Mahendradatta.",
    penguasa: [
      kira("Sri Kesari Warmadewa", 913, 914),
      kira("Ugrasena", 915, 942),
      kira("Tabanendra Warmadewa", 955, 967),
      kira("Udayana dan Mahendradatta", 989, 1011),
      kira("Marakata", 1022, 1026),
      kira("Anak Wungsu", 1049, 1077),
      kira("Jayasakti", 1133, 1150),
      kira("Jayapangus", 1178, 1181),
    ],
  },
  "sriwijaya-awal": {
    tahunDidirikan: "abad ke-7",
    ringkasan: "Kerajaan maritim yang mengikat pelabuhan di sekitar Selat Malaka dan menjadi pusat belajar agama Buddha. Jaringannya longgar setelah serangan Chola pada 1025.",
    penguasa: [
      kira("Balaputradewa", 850, 870),
      kira("Sri Cudamani Warmadewa", 988, 1007),
      kira("Marawijayottunggawarman", 1008, 1017),
      kira("Sanggramawijayottunggawarman", 1018, 1025),
    ],
  },
  "malayu-kuno": {
    tahunDidirikan: "sudah disebut pada abad ke-7",
    ringkasan: "Kekuasaan di tepi Batanghari yang menonjol setelah Sriwijaya di Palembang melemah. Kompleks Muaro Jambi adalah peninggalan terbesarnya.",
    penguasa: [kira("Trailokyaraja", 1183, 1190)],
  },
  "barus-kuno": {
    tahunDidirikan: "permukiman Lobu Tua dari sekitar pertengahan abad ke-9",
    ringkasan: "Kota pelabuhan penghasil kapur barus yang didatangi pedagang Tamil, Timur Tengah, dan Nusantara. Nama penguasanya pada masa ini tidak diketahui.",
    penguasa: [],
  },
  poni: {
    tahunDidirikan: "utusan ke Tiongkok tercatat pada 977",
    ringkasan: "Negeri di pesisir utara Kalimantan yang dikenal dari catatan Dinasti Song. Sering dianggap pendahulu Brunei, tetapi letak dan luasnya tidak pasti.",
    penguasa: [],
  },
  wurawari: {
    tahunDidirikan: "tidak diketahui; disebut dalam Prasasti Pucangan",
    ringkasan: "Penguasa daerah dari Lwaram yang menurut Prasasti Pucangan menyerbu istana Dharmawangsa Teguh pada 1016 sehingga terjadi pralaya. Sebagian ahli dulu mengaitkannya dengan Sriwijaya, tetapi kini lebih sering dianggap bawahan setempat yang memberontak. Airlangga mengalahkannya pada 1032.",
    penguasa: [],
  },
  panai: {
    tahunDidirikan: "tidak diketahui; disebut dalam Prasasti Tanjore (1030–1031)",
    ringkasan: "Negeri di Padang Lawas, Sumatra Utara, di jalur darat antara pantai timur dan pantai barat. Prasasti Tanjore menyebutnya di antara negeri yang ditaklukkan Chola, dan candi-candi bata Biaro Bahal menunjukkan pemeluk Buddha Wajrayana di sana. Nama penguasanya tidak diketahui.",
    penguasa: [],
  },
  lamuri: {
    tahunDidirikan: "disebut dalam sumber Arab sejak abad ke-9",
    ringkasan: "Negeri pelabuhan di ujung utara Sumatra yang menjadi persinggahan pertama kapal dari Samudra Hindia. Sumber Arab menyebutnya Ramni, sedangkan Prasasti Tanjore menyebutnya Ilamuridesam. Nama penguasanya tidak diketahui.",
    penguasa: [],
  },
  kadaram: {
    tahunDidirikan: "permukiman pelabuhan sejak abad ke-5",
    ringkasan: "Pelabuhan Kedah yang dalam prasasti Chola disebut Kadaram dan sering dianggap pelabuhan kedua Sriwijaya. Raja Sanggramawijayottunggawarman ditawan di sini menurut Prasasti Tanjore. Sekitar 1068 Chola kembali datang dan, menurut prasasti Virarajendra, menyerahkan negeri itu kepada rajanya yang meminta bantuan.",
    penguasa: [],
  },
  langkasuka: {
    tahunDidirikan: "sudah ada sejak awal abad ke-6",
    ringkasan: "Negeri di pantai timur Semenanjung yang dalam Prasasti Tanjore disebut Ilangasoka. Pada masa ini Langkasuka lebih banyak tercatat sebagai bagian dari jaringan pelabuhan Sriwijaya daripada sebagai kerajaan yang berdiri sendiri.",
    penguasa: [],
  },
};

export const PENGUASA_AWAL: Record<string, DetailPenguasa> = {
  "medang|Rakai Warak": {
    tentang: ["Raja Medang yang namanya tercantum dalam Prasasti Mantyasih dan Wanua Tengah III. Masa pemerintahannya bertepatan dengan tahap akhir pembangunan Borobudur."],
    sorotan: ["Disebut dalam Prasasti Mantyasih (907)"],
  },
  "medang|Rakai Garung": {
    tentang: ["Raja Medang pada paruh pertama abad ke-9. Sebagian ahli menyamakannya dengan Samaratungga dari Prasasti Karangtengah, tetapi pendapat itu tidak diterima semua peneliti."],
    sorotan: ["Hubungannya dengan Samaratungga diperdebatkan"],
  },
  "medang|Rakai Pikatan": {
    tentang: ["Raja yang dikaitkan dengan awal pembangunan Prambanan. Ia diduga menikah dengan Pramodawardhani dari lingkungan Syailendra.", "Menurut pembacaan umum Prasasti Siwagrha, ia turun takhta dan menjalani hidup keagamaan."],
    sorotan: ["Dikaitkan dengan Prambanan", "Menyerahkan takhta kepada Dyah Lokapala"],
  },
  "medang|Rakai Kayuwangi": {
    gelar: "Dyah Lokapala",
    tentang: ["Penerus Rakai Pikatan yang meresmikan Siwagrha pada 856 dan mengeluarkan cukup banyak prasasti. Setelah masanya, takhta berganti dengan cepat."],
    sorotan: ["Prasasti Siwagrha (856)"],
  },
  "medang|Rakai Watuhumalang": {
    tentang: ["Raja yang disebut tepat sebelum Balitung dalam Prasasti Mantyasih. Keterangan tentang pemerintahannya sangat terbatas."],
    sorotan: ["Pendahulu Balitung"],
  },
  "medang|Dyah Balitung": {
    gelar: "Rakai Watukura",
    tentang: ["Raja dengan prasasti di Jawa Tengah dan Jawa Timur. Ia mencantumkan daftar raja pendahulu dalam Prasasti Mantyasih (907), dan diduga naik takhta lewat perkawinan."],
    sorotan: ["Prasasti Mantyasih (907)", "Prasasti Wanua Tengah III (908)"],
  },
  "medang|Mpu Daksa": {
    tentang: ["Menjabat Rakai Hino pada masa Balitung sebelum menjadi raja. Cara ia naik takhta tidak dijelaskan dalam prasasti."],
    sorotan: ["Mantan Rakai Hino"],
  },
  "medang|Dyah Tulodong": {
    gelar: "Rakai Layang",
    tentang: ["Raja yang menegaskan kembali hak istimewa keturunan pembuat saluran Harinjing di Kediri pada 921."],
    sorotan: ["Menegaskan hak Harinjing (921)"],
  },
  "medang|Dyah Wawa": {
    tentang: ["Raja terakhir yang memerintah dari Jawa Tengah. Pada masanya Mpu Sindok menjabat sebagai pejabat tinggi."],
    sorotan: ["Raja terakhir di Jawa Tengah"],
  },
  "medang|Mpu Sindok": {
    gelar: "Sri Isanawikrama Dharmottunggadewa",
    tentang: ["Raja pertama yang memerintah dari Jawa Timur. Keturunannya dikenal sebagai Wangsa Isana.", "Alasan perpindahan pusat kerajaan tidak dijelaskan dalam prasastinya."],
    sorotan: ["Memindahkan pusat kerajaan (929)", "Prasasti Anjuk Ladang"],
  },
  "medang|Sri Isanatunggawijaya": {
    tentang: ["Putri Mpu Sindok yang menurut Prasasti Pucangan menikah dengan Lokapala. Tahun pemerintahannya hanya perkiraan karena prasastinya hampir tidak ada."],
    sorotan: ["Putri dan penerus Mpu Sindok"],
  },
  "medang|Makutawangsawardhana": {
    tentang: ["Putra Isanatunggawijaya menurut Prasasti Pucangan, dan ayah atau kerabat dekat Mahendradatta yang menikah ke Bali."],
    sorotan: ["Leluhur Airlangga dari pihak ibu"],
  },
  "medang|Dharmawangsa Teguh": {
    tentang: ["Pelindung penyaduran Mahabharata ke bahasa Jawa Kuno. Pada masanya Jawa berperang dengan Sriwijaya.", "Ia gugur ketika istananya diserang Haji Wurawari."],
    sorotan: ["Wirataparwa (996)", "Gugur dalam pralaya (1016)"],
  },
  "kahuripan|Airlangga": {
    tentang: ["Putra Udayana dan Mahendradatta dari Bali. Ia lolos dari pralaya, dinobatkan pada 1019, dan menyatukan kembali sebagian besar Jawa Timur sampai 1037.", "Ia membangun bendungan di Waringin Sapta, melindungi Mpu Kanwa, dan turun takhta pada 1042 untuk hidup sebagai petapa."],
    sorotan: ["Dinobatkan pada 1019", "Prasasti Kamalagyan (1037)", "Arjunawiwaha digubah pada masanya"],
    foto: {
      src: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f3/Airlangga.jpg/330px-Airlangga.jpg",
      halaman: "https://commons.wikimedia.org/wiki/File:Airlangga.jpg",
      keterangan: "Arca Wisnu di atas Garuda dari Belahan. Dianggap perwujudan Airlangga, tetapi tidak ada tulisan yang memastikannya.",
      jenis: "patung",
      lisensi: "CC BY-SA 3.0",
      penulis: "Gunawan Kartapranata",
    },
  },
  "janggala|Mapanji Garasakan": {
    tentang: ["Raja Janggala pertama yang dikenal. Prasastinya menyebut peperangan melawan Panjalu dan hadiah bagi desa yang membantunya."],
    sorotan: ["Prasasti Turun Hyang II dan Malenga"],
  },
  "janggala|Alanjung Ahyes": {
    tentang: ["Raja Janggala yang namanya tercatat dalam daftar penguasa Janggala. Keterangan tentang pemerintahannya sangat terbatas."],
    sorotan: ["Tercantum dalam daftar penguasa Janggala"],
  },
  "janggala|Samarotsaha": {
    tentang: ["Raja Janggala yang namanya tercatat dalam daftar penguasa Janggala. Masa pemerintahannya perlu dicek ulang dengan sumber."],
    sorotan: ["Tercantum dalam daftar penguasa Janggala"],
  },
  "kadiri|Samarawijaya": {
    tentang: ["Penguasa Panjalu setelah kerajaan Airlangga terbagi. Hubungannya dengan Airlangga dan Dharmawangsa Teguh masih diperdebatkan."],
    sorotan: ["Penguasa awal Panjalu"],
  },
  "kadiri|Bameswara": {
    tentang: ["Raja Kadiri yang prasastinya muncul pada awal abad ke-12, setelah masa panjang tanpa banyak sumber. Ia mendahului Jayabhaya."],
    sorotan: ["Pendahulu Jayabhaya"],
  },
  "sunda-kuno|Sri Jayabhupati": {
    tentang: ["Raja Sunda yang mengeluarkan Prasasti Sanghyang Tapak pada 1030 dan melarang penangkapan ikan di bagian Sungai Cicatih yang disucikan."],
    sorotan: ["Prasasti Sanghyang Tapak (1030)"],
  },
  "bali-kuno|Sri Kesari Warmadewa": {
    tentang: ["Salah satu raja Bali tertua yang namanya diketahui. Ia mendirikan tugu Blanjong di Sanur untuk memperingati kemenangan."],
    sorotan: ["Prasasti Blanjong"],
  },
  "bali-kuno|Ugrasena": {
    tentang: ["Raja Bali yang mengeluarkan sejumlah prasasti tentang pajak, desa, dan tempat persinggahan. Namanya tidak memakai unsur Warmadewa."],
    sorotan: ["Memerintah sekitar 915–942"],
  },
  "bali-kuno|Tabanendra Warmadewa": {
    tentang: ["Raja Bali dari pertengahan abad ke-10 yang dikenal dari beberapa prasasti bersama permaisurinya, Subhadrika Dharmadewi."],
    sorotan: ["Memerintah bersama permaisuri"],
  },
  "bali-kuno|Udayana dan Mahendradatta": {
    tentang: ["Pasangan penguasa yang menghubungkan istana Bali dan Jawa Timur. Nama Mahendradatta, yang bergelar Gunapriya Dharmapatni, ditulis lebih dahulu dalam prasasti awal.", "Putra mereka ialah Airlangga, Marakata, dan Anak Wungsu."],
    sorotan: ["Orang tua Airlangga", "Bahasa Jawa Kuno makin dipakai dalam prasasti Bali"],
  },
  "bali-kuno|Marakata": {
    gelar: "Dharmawangsawardhana Marakatapangkaja",
    tentang: ["Putra Udayana yang memerintah Bali ketika Airlangga membangun kekuasaan di Jawa."],
    sorotan: ["Saudara Airlangga"],
  },
  "bali-kuno|Anak Wungsu": {
    tentang: ["Putra bungsu Udayana yang memerintah hampir tiga puluh tahun dan meninggalkan banyak prasasti. Candi tebing Gunung Kawi sering dikaitkan dengan keluarganya."],
    sorotan: ["Dikaitkan dengan Gunung Kawi"],
  },
  "bali-kuno|Jayasakti": {
    tentang: ["Raja Bali dari abad ke-12 yang prasastinya menyebut kitab hukum sebagai pedoman memerintah."],
    sorotan: ["Memerintah sekitar 1133–1150"],
  },
  "bali-kuno|Jayapangus": {
    tentang: ["Raja Bali yang mengeluarkan puluhan prasasti pada tahun 1181. Dalam cerita rakyat ia dikaitkan dengan putri Tionghoa, Kang Cing Wie, tetapi kisah itu berasal dari tradisi kemudian."],
    sorotan: ["Banyak prasasti bertahun 1181"],
  },
  "sriwijaya-awal|Balaputradewa": {
    tentang: ["Maharaja Suwarnadwipa yang membiayai wihara di Nalanda sekitar 860. Ia cucu raja Syailendra dari Jawa dan putra Tara, putri Raja Dharmasetu.", "Apakah ia datang ke Sumatra karena kalah perang di Jawa masih diperdebatkan."],
    sorotan: ["Lempeng tembaga Nalanda"],
  },
  "sriwijaya-awal|Sri Cudamani Warmadewa": {
    tentang: ["Raja Sriwijaya yang menghadapi serangan Jawa, lalu mengirim utusan ke Tiongkok pada 1003. Pada masanya dimulai pembangunan wihara di Nagapattinam."],
    sorotan: ["Utusan ke Tiongkok (1003)", "Wihara di Nagapattinam"],
  },
  "sriwijaya-awal|Marawijayottunggawarman": {
    tentang: ["Putra Sri Cudamani Warmadewa yang menyelesaikan wihara di Nagapattinam dan mengirim utusan ke Tiongkok pada 1008."],
    sorotan: ["Utusan ke Tiongkok (1008)"],
  },
  "sriwijaya-awal|Sanggramawijayottunggawarman": {
    tentang: ["Raja Sriwijaya yang menurut prasasti Tanjore ditawan armada Chola pada 1025. Nasibnya setelah itu tidak diketahui."],
    sorotan: ["Ditawan armada Chola (1025)"],
  },
  "malayu-kuno|Trailokyaraja": {
    gelar: "Srimat Trailokyaraja Maulibhusana Warmadewa",
    tentang: ["Raja yang disebut pada arca Buddha dari Grahi, Thailand selatan. Tahun 1183 pada arca itu diperdebatkan, dan sebagian ahli menempatkannya satu abad lebih muda."],
    sorotan: ["Arca Buddha Grahi"],
  },
};
