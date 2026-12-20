import type { Pertempuran } from "./profilSatuan";
import { PERTEMPURAN_PASIFIK } from "./profilPasifik";
import { PERTEMPURAN_TIMOR } from "./profilTimor";
import { PERTEMPURAN_SOLOMON } from "./pasukanSolomon";

/**
 * Pertempuran era kemerdekaan: bentrok-bentrok di peta dikelompokkan per pertempuran/kampanye.
 * Angka korban adalah perkiraan dari sumber yang berbeda-beda; rentang ditulis [terendah, tertinggi].
 * Angka yang tidak tercatat dibiarkan kosong.
 */
export const PERTEMPURAN_MERDEKA: Pertempuran[] = [
  { id: "p-zeven", nama: "Pemberontakan De Zeven Provinciën", bentrok: ["b-zeven"],
    tentang: "Awak Indonesia dan Belanda mengambil alih kapal perang De Zeven Provinciën di lepas Aceh pada 4 Februari 1933 sebagai protes pemotongan gaji. Enam hari kemudian pesawat Belanda menjatuhkan bom ke geladak kapal di Selat Sunda.",
    hasil: "Pemberontak menyerah; para pemimpinnya dihukum penjara.",
    sisi: [
      { nama: "Pemerintah Hindia Belanda", pihak: "belanda", satuan: [], korban: { tewas: 0 } },
      { nama: "Awak kapal yang memberontak", pihak: "pemberontak", satuan: ["nl-zevenprovincien"], korban: { tewas: 23 } },
    ],
    catatan: "Ratusan awak ditahan setelah kapal menyerah; jumlah pastinya berbeda-beda menurut sumber." },

  { id: "p-kuantan", nama: "Tenggelamnya Prince of Wales dan Repulse", bentrok: ["b-kuantan"],
    tentang: "Force Z berlayar tanpa pengawalan pesawat untuk mencegat pendaratan Jepang. Pesawat-pesawat torpedo Jepang dari Indocina menenggelamkan kedua kapal besar itu dalam dua jam.",
    hasil: "Kemenangan Jepang. Untuk pertama kalinya kapal tempur yang sedang berlayar ditenggelamkan oleh pesawat saja.",
    sisi: [
      { nama: "Jepang", pihak: "jepang", satuan: ["jp-genzan"], korban: { tewas: 18 } },
      { nama: "Inggris", pihak: "inggris", satuan: ["uk-forcez"], korban: { tewas: 840 } },
    ] },

  { id: "p-malaya", nama: "Kampanye Malaya dan Jatuhnya Singapura", bentrok: ["b-kotabharu", "b-jitra", "b-kampar", "b-slim", "b-kl", "b-gemas", "b-muar", "b-johor", "b-singapura"],
    tentang: "Dalam 70 hari Tentara ke-25 Jepang bergerak sejauh 1.100 km dari Kota Bharu ke Singapura. Pasukan Jepang memakai tank, sepeda, dan pendaratan di belakang garis musuh untuk terus melambung pasukan Persemakmuran yang lebih besar jumlahnya.",
    hasil: "Kemenangan Jepang. Singapura menyerah pada 15 Februari 1942, penyerahan terbesar dalam sejarah militer Inggris.",
    sisi: [
      { nama: "Jepang (Tentara ke-25)", pihak: "jepang", satuan: ["jp-div5", "jp-div18", "jp-konoe", "jp-ozawa"], korban: { tewas: [3400, 3500] } },
      { nama: "Persemakmuran (Komando Malaya)", pihak: "inggris", satuan: ["uk-div11", "uk-div9", "au-div8", "uk-div18"], korban: { tewas: [7000, 9000], tertawan: [120000, 130000] } },
    ],
    catatan: "Angka korban Persemakmuran mencakup Malaya dan Singapura; korban tewas dan luka sering digabung dalam sumber." },

  { id: "p-borneo-barat", nama: "Pendudukan Kalimantan Utara dan Barat", bentrok: ["b-miri", "b-kuching", "b-pontianak"],
    tentang: "Detasemen Kawaguchi merebut ladang minyak Miri dan Seria, lalu Kuching dan lapangan terbang Singkawang. Pasukan Inggris dan KNIL yang kecil mundur ke pedalaman.",
    hasil: "Kemenangan Jepang.",
    sisi: [
      { nama: "Jepang", pihak: "jepang", satuan: ["jp-kawaguchi"], korban: {} },
      { nama: "Inggris dan KNIL", pihak: "belanda", satuan: ["nl-kalbar"], korban: {} },
    ] },

  { id: "p-sagiri", nama: "K XVI dan Sagiri", bentrok: ["b-sagiri"],
    tentang: "Kapal selam Belanda K XVI menorpedo kapal perusak Jepang Sagiri di dekat Kuching. Keesokan harinya K XVI sendiri tenggelam ditorpedo kapal selam Jepang I-66.",
    hasil: "Kedua kapal tenggelam.",
    sisi: [
      { nama: "Belanda", pihak: "belanda", satuan: ["nl-kxvi"], korban: { tewas: 36 } },
      { nama: "Jepang", pihak: "jepang", satuan: [], korban: { tewas: 121 } },
    ] },

  { id: "p-tarakan42", nama: "Pertempuran Tarakan 1942", bentrok: ["b-tarakan42"],
    tentang: "Jepang mendarat di Tarakan pada 11 Januari 1942 untuk merebut ladang minyaknya. Garnisun KNIL meledakkan sumur-sumur minyak lalu menyerah keesokan harinya.",
    hasil: "Kemenangan Jepang. Awak artileri pantai yang menenggelamkan kapal penyapu ranjau Jepang kemudian dieksekusi.",
    sisi: [
      { nama: "Jepang", pihak: "jepang", satuan: ["jp-sakaguchi", "jp-sasebo"], korban: { tewas: 255 } },
      { nama: "KNIL", pihak: "belanda", satuan: ["nl-tarakan"], korban: { tertawan: [870, 1300] } },
    ] },

  { id: "p-minahasa", nama: "Pertempuran Manado", bentrok: ["b-kema", "b-langoan"],
    tentang: "Pasukan pendarat AL Jepang mendarat di Kema dan Manado bersamaan dengan penerjunan payung di lapangan terbang Langoan.",
    hasil: "Kemenangan Jepang dalam beberapa hari.",
    sisi: [
      { nama: "Jepang", pihak: "jepang", satuan: ["jp-sasebo", "jp-yokosuka1"], korban: {} },
      { nama: "KNIL Minahasa", pihak: "belanda", satuan: ["nl-manado"], korban: {} },
    ] },

  { id: "p-gorontalo", nama: "Peristiwa 23 Januari Gorontalo", bentrok: ["b-gorontalo"],
    tentang: "Nani Wartabone dan pemuda Gorontalo menangkap pejabat Belanda yang hendak lari, lalu mengibarkan Merah Putih pada 23 Januari 1942, sebelum Jepang tiba.",
    hasil: "Gorontalo sempat diperintah sendiri oleh orang Indonesia sampai Jepang datang.",
    sisi: [
      { nama: "Pemuda Gorontalo", pihak: "indonesia", satuan: [], korban: {} },
      { nama: "Pejabat Hindia Belanda", pihak: "belanda", satuan: [], korban: {} },
    ] },

  { id: "p-balikpapan42", nama: "Pertempuran Balikpapan 1942", bentrok: ["b-balikpapan42", "b-balikpapan-laut"],
    tentang: "Detasemen Sakaguchi merebut Balikpapan. Pada malam pendaratan, empat kapal perusak tua AS menyelinap ke konvoi Jepang dan menenggelamkan beberapa kapal angkut.",
    hasil: "Jepang merebut kota, tetapi kilangnya sudah dihancurkan para pembela.",
    sisi: [
      { nama: "Jepang", pihak: "jepang", satuan: ["jp-sakaguchi"], korban: {} },
      { nama: "KNIL dan AS", pihak: "belanda", satuan: ["nl-balikpapan", "us-desdiv59", "ml-knil", "us-19bg"], korban: {} },
    ],
    catatan: "Jepang kehilangan empat kapal angkut dan satu kapal patroli dalam serangan kapal perusak AS." },

  { id: "p-kendari-makassar", nama: "Pendudukan Kendari dan Makassar", bentrok: ["b-kendari", "b-makassar"],
    tentang: "Pasukan pendarat AL Jepang merebut lapangan terbang Kendari II, salah satu yang terbaik di Hindia Belanda, lalu Makassar.",
    hasil: "Kemenangan Jepang; pesawat Jepang dari Kendari kemudian menyerang Jawa dan Darwin.",
    sisi: [
      { nama: "Jepang", pihak: "jepang", satuan: ["jp-sasebo"], korban: {} },
      { nama: "KNIL", pihak: "belanda", satuan: [], korban: {} },
    ] },

  { id: "p-banjarmasin", nama: "Jatuhnya Banjarmasin", bentrok: ["b-banjarmasin"],
    tentang: "Batalion Kanai berjalan kaki menembus hutan dari Balikpapan dan merebut Banjarmasin.",
    hasil: "Kemenangan Jepang.",
    sisi: [
      { nama: "Jepang", pihak: "jepang", satuan: ["jp-kanai"], korban: {} },
      { nama: "KNIL", pihak: "belanda", satuan: [], korban: {} },
    ] },

  { id: "p-ambon42", nama: "Pertempuran Ambon", bentrok: ["b-ambon", "b-laha"],
    tentang: "Detasemen Ito mendarat di Ambon pada 30 Januari 1942. Gull Force dan KNIL bertahan beberapa hari sebelum menyerah. Lebih dari 300 tawanan Australia kemudian dibunuh di Laha.",
    hasil: "Kemenangan Jepang.",
    sisi: [
      { nama: "Jepang", pihak: "jepang", satuan: ["jp-ito", "jp-sasebo"], korban: {} },
      { nama: "Australia dan KNIL", pihak: "australia", satuan: ["au-gull", "nl-ambon"], korban: {} },
    ],
    catatan: "Dari sekitar 1.100 anggota Gull Force, lebih dari 300 dibunuh di Laha dan ratusan lainnya meninggal di kamp tawanan." },

  { id: "p-palembang42", nama: "Pertempuran Palembang 1942", bentrok: ["b-palembang", "b-musi"],
    tentang: "Pasukan payung Jepang diterjunkan di lapangan terbang Pangkalan Benteng dan kilang Pladju, lalu Divisi 38 menyusuri Sungai Musi.",
    hasil: "Kemenangan Jepang. Kilang Pladju sebagian besar jatuh utuh, sumber minyak penting bagi Jepang.",
    sisi: [
      { nama: "Jepang", pihak: "jepang", satuan: ["jp-payung", "jp-div38", "jp-air-palembang"], korban: {} },
      { nama: "KNIL dan Inggris", pihak: "belanda", satuan: ["nl-palembang"], korban: {} },
    ] },

  { id: "p-bali42", nama: "Pendaratan di Bali dan Pertempuran Selat Badung", bentrok: ["b-sanur", "b-badung"],
    tentang: "Jepang mendarat di Sanur. Pada malam berikutnya kapal-kapal Sekutu menyerang konvoi di Selat Badung tetapi dipukul mundur.",
    hasil: "Kemenangan Jepang. Sekutu kehilangan kapal perusak Belanda Piet Hein.",
    sisi: [
      { nama: "Jepang", pihak: "jepang", satuan: ["jp-kanemura"], korban: {} },
      { nama: "Sekutu", pihak: "belanda", satuan: ["nl-doorman", "us-19bg"], korban: {} },
    ] },

  { id: "p-timor42", nama: "Pertempuran Timor", bentrok: ["b-kupang", "b-dili", "b-usapa"],
    tentang: "Jepang mendarat di Kupang dan Dili serta menerjunkan pasukan payung di Usapa Besar. Sparrow Force menyerah, tetapi Kompi Independen 2/2 bergerilya hampir setahun.",
    hasil: "Kemenangan Jepang di Timor Barat; gerilya berlanjut di Timor Portugis.",
    sisi: [
      { nama: "Jepang", pihak: "jepang", satuan: ["jp-ito", "jp-dili", "jp-yokosuka3"], korban: {} },
      { nama: "Australia dan KNIL", pihak: "australia", satuan: ["au-sparrow", "au-kompi22"], korban: {} },
    ],
    catatan: "Dalam pertempuran Usapa Besar, sebagian besar dari sekitar 600 prajurit payung Jepang tewas." },

  { id: "p-seulimeum", nama: "Perlawanan PUSA di Aceh", bentrok: ["b-seulimeum"],
    tentang: "Pemuda PUSA bangkit melawan Belanda di Seulimeum menjelang kedatangan Jepang, membunuh pejabat Belanda dan merusak jalan dan jembatan.",
    hasil: "Belanda kehilangan kendali atas Aceh sebelum Jepang mendarat.",
    sisi: [
      { nama: "Pemuda PUSA", pihak: "indonesia", satuan: [], korban: {} },
      { nama: "KNIL", pihak: "belanda", satuan: [], korban: {} },
    ] },

  { id: "p-kangean", nama: "Serangan Udara di Selat Madura", bentrok: ["b-kangean"],
    tentang: "Pesawat Jepang menyerang armada Doorman di dekat Pulau Kangean. USS Houston kehilangan menara meriam belakangnya dan USS Marblehead rusak berat.",
    hasil: "Armada Sekutu mundur ke Cilacap.",
    sisi: [
      { nama: "Sekutu", pihak: "belanda", satuan: ["nl-doorman"], korban: { tewas: [60, 70] } },
      { nama: "Jepang", pihak: "jepang", satuan: ["jp-air-kendari"], korban: {} },
    ] },

  { id: "p-lautjawa", nama: "Pertempuran Laut Jawa", bentrok: ["b-lautjawa", "b-selatsunda", "b-lautjawa2"],
    tentang: "Armada gabungan Sekutu di bawah Doorman mencegat konvoi penyerbu Jawa Timur pada 27 Februari 1942. Torpedo jarak jauh Jepang menenggelamkan De Ruyter dan Java. Dalam dua hari berikutnya, kapal-kapal yang selamat ditenggelamkan di Selat Sunda dan di laut Jawa sebelah barat.",
    hasil: "Kemenangan besar Jepang; kekuatan laut Sekutu di Hindia Belanda musnah dan jalan ke Jawa terbuka.",
    sisi: [
      { nama: "Sekutu (ABDA)", pihak: "belanda", satuan: ["nl-doorman", "ab-houston-perth", "uk-exeter"], korban: { tewas: [3000, 3500], tertawan: [1500, 2000] } },
      { nama: "Jepang", pihak: "jepang", satuan: ["jp-takagi", "jp-kurita"], korban: { tewas: [50, 150] } },
    ],
    catatan: "Houston kehilangan sekitar 700 dari 1.061 awak dan Perth sekitar 375 dari 681; yang selamat ditawan dan banyak yang meninggal di Jalur Kereta Burma." },

  { id: "p-darwin-cilacap", nama: "Serangan Kido Butai ke Darwin dan Cilacap", bentrok: ["b-darwin", "b-cilacap-udara"],
    tentang: "Pesawat dari empat kapal induk Nagumo membom pelabuhan Darwin pada 19 Februari 1942 dan Cilacap pada 5 Maret, menenggelamkan kapal-kapal yang hendak mengungsi dari Jawa.",
    hasil: "Kemenangan Jepang; jalur bantuan ke Jawa terputus.",
    sisi: [
      { nama: "Jepang", pihak: "jepang", satuan: ["jp-kidobutai"], korban: {} },
      { nama: "Sekutu", pihak: "australia", satuan: [], korban: { tewas: [236, 250] } },
    ],
    catatan: "Angka korban Sekutu adalah korban serangan Darwin; korban di Cilacap tidak tercatat lengkap." },

  { id: "p-jawa42", nama: "Penyerbuan Jawa", bentrok: ["b-merak", "b-eretan", "b-kragan", "b-kalijati", "b-kalijati-balas", "b-leuwiliang", "b-batavia", "b-solo", "b-ciater", "b-lembang", "b-surabaya42", "b-cilacap", "b-kalijati-menyerah"],
    tentang: "Tentara ke-16 Jepang mendarat di tiga tempat pada 1 Maret 1942. Dalam delapan hari mereka merebut Batavia, Surabaya, dan Cilacap, lalu mengancam Bandung. Hindia Belanda menyerah tanpa syarat di Kalijati.",
    hasil: "Kemenangan Jepang; berakhirnya kekuasaan Belanda yang berlangsung lebih dari tiga abad.",
    sisi: [
      { nama: "Jepang (Tentara ke-16)", pihak: "jepang", satuan: ["jp-div2", "jp-div2-batavia", "jp-shoji", "jp-div48", "jp-div48-malang", "jp-sakaguchi"], korban: { tewas: [250, 700] } },
      { nama: "KNIL dan Sekutu", pihak: "belanda", satuan: ["nl-div1", "nl-bandung", "nl-div2", "nl-div3", "au-blackforce", "us-131", "ml-knil"], korban: { tewas: [1000, 2000], tertawan: [80000, 93000] } },
    ],
    catatan: "Angka tawanan mencakup sekitar 66.000–80.000 prajurit KNIL dan sekitar 5.000 prajurit Inggris, Australia, dan AS di Jawa. Banyak prajurit KNIL pribumi dibebaskan Jepang tidak lama kemudian." },

  { id: "p-sumatra42", nama: "Pendudukan Sumatra Utara", bentrok: ["b-tanjungtiram", "b-kutaraja", "b-medan", "b-padang", "b-kutacane"],
    tentang: "Divisi Konoe mendarat di pantai timur Sumatra dan Aceh pada 12 Maret 1942. KNIL mundur ke pedalaman Aceh dan menyerah di Kutacane.",
    hasil: "Kemenangan Jepang.",
    sisi: [
      { nama: "Jepang", pihak: "jepang", satuan: ["jp-konoe", "jp-konoe-aceh"], korban: {} },
      { nama: "KNIL", pihak: "belanda", satuan: ["nl-sumut"], korban: {} },
    ] },

  { id: "p-sabang", nama: "Operasi Cockpit dan Transom", bentrok: ["b-sabang", "b-transom"],
    tentang: "Armada Timur Inggris yang diperkuat kapal induk AS Saratoga menyerang pelabuhan Sabang pada April 1944 dan kilang Wonokromo di Surabaya pada Mei 1944.",
    hasil: "Pelabuhan dan kilang rusak; perhatian Jepang teralih dari Nugini.",
    sisi: [
      { nama: "Sekutu", pihak: "inggris", satuan: ["uk-cockpit", "uk-transom"], korban: {} },
      { nama: "Jepang", pihak: "jepang", satuan: [], korban: {} },
    ] },

  { id: "p-pladju", nama: "Operasi Meridian", bentrok: ["b-pladju"],
    tentang: "Empat kapal induk Inggris menyerang kilang Pladju dan Sungai Gerong pada 24 dan 29 Januari 1945. Produksi bahan bakar pesawat Jepang turun drastis.",
    hasil: "Kilang rusak berat; Inggris kehilangan puluhan pesawat. Sebagian awak yang ditawan kemudian dieksekusi di Singapura.",
    sisi: [
      { nama: "Inggris", pihak: "inggris", satuan: ["uk-meridian"], korban: { tewas: [30, 50], tertawan: 9 } },
      { nama: "Jepang", pihak: "jepang", satuan: [], korban: {} },
    ] },

  { id: "p-hollandia", nama: "Pertempuran Hollandia", bentrok: ["b-tanahmerah", "b-humboldt", "b-sentani", "b-hollandia-udara"],
    tentang: "Operasi Reckless: dua divisi AS mendarat di Teluk Tanahmerah dan Teluk Humboldt pada 22 April 1944, melewati pangkalan Jepang di Wewak. Garnisun Hollandia yang kebanyakan pasukan pendukung tidak siap bertempur.",
    hasil: "Kemenangan Sekutu; Hollandia menjadi pangkalan besar MacArthur.",
    sisi: [
      { nama: "Amerika Serikat", pihak: "amerika", satuan: ["us-div24", "us-div41", "us-tf58", "us-armada7", "us-5af"], korban: { tewas: [124, 160] } },
      { nama: "Jepang", pihak: "jepang", satuan: ["jp-hollandia", "jp-air6"], korban: { tewas: [3300, 5000], tertawan: [600, 650] } },
    ],
    catatan: "Ribuan prajurit Jepang lain tewas kelaparan dan sakit saat mundur melalui hutan ke Sarmi." },

  { id: "p-wakde-sarmi", nama: "Pertempuran Wakde dan Sarmi", bentrok: ["b-wakde", "b-lonetree"],
    tentang: "Pasukan AS mendarat di Arare dan Pulau Wakde untuk merebut lapangan terbangnya, lalu bertempur sengit dengan Divisi 36 Jepang di Lone Tree Hill.",
    hasil: "Kemenangan Sekutu.",
    sisi: [
      { nama: "Amerika Serikat", pihak: "amerika", satuan: ["us-163", "us-div6"], korban: { tewas: [400, 415] } },
      { nama: "Jepang", pihak: "jepang", satuan: ["jp-div36"], korban: { tewas: [3800, 3900], tertawan: 51 } },
    ] },

  { id: "p-biak", nama: "Pertempuran Biak", bentrok: ["b-biak", "b-parai", "b-mokmer", "b-kon", "b-guabarat", "b-binsari", "b-ibdi"],
    tentang: "Divisi 41 AS mendarat di Bosnek pada 27 Mei 1944 untuk merebut tiga lapangan terbang. Kolonel Kuzume tidak mempertahankan pantai, tetapi menunggu di gua-gua karang di atas jalan pantai. Pertempuran yang diperkirakan singkat berlangsung lebih dari dua bulan.",
    hasil: "Kemenangan Sekutu, tetapi jauh lebih lambat dan mahal dari rencana. Taktik gua Biak kemudian diterapkan Jepang di Peleliu dan Iwo Jima.",
    sisi: [
      { nama: "Amerika Serikat", pihak: "amerika", satuan: ["us-162", "us-186", "us-163", "us-armada7", "us-5af"], korban: { tewas: [400, 475] } },
      { nama: "Jepang", pihak: "jepang", satuan: ["jp-biak", "jp-biak-tank", "jp-ibdi", "jp-kon"], korban: { tewas: [6100, 6200], tertawan: 460 } },
    ],
    catatan: "Lebih dari 2.000 prajurit AS terluka dan ribuan lainnya sakit. Sekitar 360 pekerja Formosa juga ditawan." },

  { id: "p-noemfoor", nama: "Pertempuran Noemfoor", bentrok: ["b-noemfoor", "b-noemfoor-payung"],
    tentang: "RCT 158 mendarat di Kamiri pada 2 Juli 1944, lalu Resimen Payung 503 diterjunkan di landasan yang sempit sehingga banyak prajurit terluka saat mendarat.",
    hasil: "Kemenangan Sekutu.",
    sisi: [
      { nama: "Amerika Serikat", pihak: "amerika", satuan: ["us-158", "us-503"], korban: { tewas: [63, 66] } },
      { nama: "Jepang", pihak: "jepang", satuan: [], korban: { tewas: [1700, 1715], tertawan: 186 } },
    ] },

  { id: "p-sansapor", nama: "Pendaratan Sansapor", bentrok: ["b-sansapor"],
    tentang: "Divisi 6 AS mendarat di Sansapor, ujung barat Kepala Burung, hampir tanpa perlawanan dan membangun lapangan terbang.",
    hasil: "Kemenangan Sekutu; kampanye Nugini berakhir.",
    sisi: [
      { nama: "Amerika Serikat", pihak: "amerika", satuan: ["us-div6"], korban: { tewas: 14 } },
      { nama: "Jepang", pihak: "jepang", satuan: [], korban: { tewas: [385, 400], tertawan: [200, 215] } },
    ] },

  { id: "p-morotai", nama: "Pertempuran Morotai", bentrok: ["b-morotai"],
    tentang: "Sekutu mendarat di Morotai yang dijaga lemah dan melewati Halmahera yang dipertahankan sebuah divisi Jepang.",
    hasil: "Kemenangan Sekutu; Morotai menjadi pangkalan untuk menyerang Filipina dan Kalimantan.",
    sisi: [
      { nama: "Amerika Serikat", pihak: "amerika", satuan: ["us-morotai"], korban: { tewas: [30, 45] } },
      { nama: "Jepang", pihak: "jepang", satuan: ["jp-div32"], korban: { tewas: [300, 900] } },
    ],
    catatan: "Pertempuran kecil berlanjut sampai 1945 ketika Jepang mendaratkan bala bantuan dari Halmahera." },

  { id: "p-tarakan45", nama: "Pertempuran Tarakan 1945", bentrok: ["b-tarakan45"],
    tentang: "Brigade 26 Australia mendarat di Lingkas pada 1 Mei 1945 dan bertempur di bukit-bukit Tarakan selama tujuh minggu.",
    hasil: "Kemenangan Sekutu, tetapi lapangan terbangnya rusak terlalu parah untuk dipakai sebelum perang berakhir.",
    sisi: [
      { nama: "Australia", pihak: "australia", satuan: ["au-tarakan"], korban: { tewas: 225 } },
      { nama: "Jepang", pihak: "jepang", satuan: ["jp-tarakan"], korban: { tewas: 1540, tertawan: 252 } },
    ] },

  { id: "p-balikpapan45", nama: "Pertempuran Balikpapan 1945", bentrok: ["b-balikpapan45", "b-manggar"],
    tentang: "Divisi 7 Australia mendarat di Klandasan pada 1 Juli 1945, pendaratan amfibi besar terakhir Perang Dunia II, setelah pengeboman laut dan udara selama berminggu-minggu.",
    hasil: "Kemenangan Sekutu.",
    sisi: [
      { nama: "Australia", pihak: "australia", satuan: ["au-b18", "au-b21", "au-b25"], korban: { tewas: 229 } },
      { nama: "Jepang", pihak: "jepang", satuan: ["jp-balikpapan"], korban: { tewas: 2032, tertawan: 63 } },
    ] },

  { id: "p-semarang45", nama: "Pertempuran Lima Hari di Semarang", bentrok: ["b-semarang45", "b-kariadi", "b-jatingaleh", "b-lawangsewu", "b-smg-gencatan"],
    tentang: "Pemuda Semarang menahan orang-orang Jepang dan berusaha merebut senjata. Ketika dr. Kariadi tewas dalam perjalanan memeriksa tandon air Siranda yang dikabarkan diracun, batalion Kido menyerbu kota. Pertempuran berlangsung dari 15 sampai 19 Oktober 1945.",
    hasil: "Gencatan senjata setelah pasukan Sekutu tiba; Jepang dilucuti Sekutu. Tugu Muda dibangun untuk mengenang pertempuran ini.",
    sisi: [
      { nama: "Indonesia", pihak: "indonesia", satuan: ["smg-tkr", "smg-amri", "smg-polisi"], korban: { tewas: 2000 } },
      { nama: "Jepang", pihak: "jepang", satuan: ["smg-kido", "smg-jepang-kota"], korban: { tewas: 850 } },
    ],
    catatan: "Angka korban berbeda-beda; sumber Indonesia biasanya menyebut sekitar 2.000 pejuang gugur dan 850 orang Jepang tewas, termasuk tahanan sipil yang dibunuh di penjara Bulu." },

  { id: "p-surabaya45", nama: "Pertempuran Surabaya", bentrok: ["b-surabaya-darat", "b-sby-28okt", "b-sby-internatio", "b-mallaby", "b-surabaya45", "b-sby-pasarturi", "b-sby-wonokromo", "b-sby-gunungsari"],
    tentang: "Brigade 49 India mendarat pada 25 Oktober 1945 dan nyaris dihancurkan pejuang dalam pertempuran 28–29 Oktober. Brigadir Mallaby tewas pada 30 Oktober. Inggris mendatangkan Divisi 5 India dan menyerang kota dari darat, laut, dan udara mulai 10 November. Pertempuran berlangsung tiga minggu.",
    hasil: "Inggris menguasai kota, tetapi perlawanan sengit meyakinkan Inggris bahwa Republik didukung rakyat. Tanggal 10 November diperingati sebagai Hari Pahlawan.",
    sisi: [
      { nama: "Indonesia", pihak: "indonesia", satuan: ["sby-tkr", "sby-pri", "sby-bpri", "sby-polisi", "sby-trip", "sby-hizbullah", "sby-tkrlaut"], korban: { tewas: [6300, 15000] } },
      { nama: "Inggris-India", pihak: "inggris", satuan: ["sby-6mahratta", "sby-4mahratta", "sby-rajputana", "sby-brigade9", "sby-brigade123", "sby-tank", "sby-kapal", "raf-jawa"], korban: { tewas: 295 } },
    ],
    catatan: "Sekitar 200.000 warga mengungsi. Korban Inggris-India dari sumber yang berbeda berkisar 600–2.000 orang (tewas, luka, dan hilang)." },

  { id: "p-ambarawa", nama: "Palagan Ambarawa", bentrok: ["b-magelang45", "b-magelang-mundur", "b-jambu", "b-ambarawa", "b-ambarawa-mundur"],
    tentang: "Pasukan Sekutu yang datang untuk membebaskan tawanan di Magelang dan Ambarawa membawa NICA dan mempersenjatai bekas tawanan Belanda. TKR mengepung mereka di Magelang, menghadang saat mundur, lalu di bawah Kolonel Soedirman menjepit Ambarawa dengan siasat supit urang selama empat hari, 12–15 Desember 1945.",
    hasil: "Kemenangan Indonesia: Sekutu mundur ke Semarang pada 15 Desember. Tanggal ini diperingati sebagai Hari Juang Kartika.",
    sisi: [
      { nama: "Indonesia (TKR)", pihak: "indonesia", satuan: ["amb-kedu", "amb-banyumas", "amb-isdiman", "amb-yogya", "amb-salatiga"], korban: {} },
      { nama: "Sekutu dan NICA", pihak: "inggris", satuan: ["amb-310gr", "amb-sekutu", "raf-jawa"], korban: {} },
    ],
    catatan: "Jumlah korban kedua pihak tidak tercatat dengan baik. Letkol Isdiman gugur di Jambu pada 26 November 1945." },

  { id: "p-medan", nama: "Pertempuran Medan Area", bentrok: ["b-medan-bali", "b-medan-des", "b-medan-apr"],
    tentang: "Insiden di Jalan Bali pada 13 Oktober 1945, ketika lencana Merah Putih diinjak tentara NICA, memicu pertempuran yang berlanjut berbulan-bulan. Inggris memasang batas Medan Area dan menyerbu kantong-kantong Republik.",
    hasil: "Pejuang Republik terdesak keluar dari kota pada April 1946 dan bertahan di pinggiran sampai Agresi Militer I.",
    sisi: [
      { nama: "Indonesia", pihak: "indonesia", satuan: ["mdn-tkr", "mdn-laskar"], korban: {} },
      { nama: "Inggris-India dan NICA", pihak: "inggris", satuan: ["mdn-26div"], korban: {} },
    ],
    catatan: "Korban kedua pihak tidak tercatat lengkap." },

  { id: "p-bandung", nama: "Bandung Lautan Api", bentrok: ["b-bandung-api", "b-dayeuhkolot"],
    tentang: "Inggris memberi ultimatum agar pejuang mundur 11 km dari pusat Bandung. Pada malam 23–24 Maret 1946 sekitar 200.000 warga mengungsi dan pejuang membakar Bandung selatan. Pada Juli, Mohammad Toha meledakkan gudang mesiu Sekutu di Dayeuhkolot.",
    hasil: "Bandung selatan dikosongkan; Sekutu dan NICA menguasai kota yang hangus.",
    sisi: [
      { nama: "Indonesia", pihak: "indonesia", satuan: ["bdg-tri", "bdg-mp3", "bdg-toha"], korban: {} },
      { nama: "Inggris-India dan NICA", pihak: "inggris", satuan: ["bdg-inggris"], korban: {} },
    ],
    catatan: "Peristiwa ini lebih berupa pengosongan dan pembakaran kota daripada pertempuran besar; korbannya tidak tercatat lengkap." },

  { id: "p-selatbali", nama: "Pertempuran Laut Selat Bali", bentrok: ["b-selatbali"],
    tentang: "Perahu-perahu ALRI menyeberangkan pasukan dari Banyuwangi ke Bali pada April 1946 dan bertempur dengan kapal patroli Belanda.",
    hasil: "Sebagian pasukan berhasil mendarat dan memperkuat gerilya Ngurah Rai.",
    sisi: [
      { nama: "Indonesia (ALRI)", pihak: "indonesia", satuan: ["alri-banyuwangi"], korban: {} },
      { nama: "Belanda", pihak: "belanda", satuan: [], korban: {} },
    ] },

  { id: "p-margarana", nama: "Puputan Margarana", bentrok: ["b-margarana"],
    tentang: "Pasukan Belanda mengepung pasukan Ciung Wanara di Desa Marga, Tabanan, pada 20 November 1946 dengan dukungan pesawat. Ngurah Rai menolak menyerah dan memimpin puputan, bertempur sampai titik darah penghabisan.",
    hasil: "Seluruh pasukan Ciung Wanara gugur.",
    sisi: [
      { nama: "Indonesia (Ciung Wanara)", pihak: "indonesia", satuan: ["bali-ciungwanara"], korban: { tewas: 96 } },
      { nama: "Belanda", pihak: "belanda", satuan: ["bali-knil"], korban: {} },
    ],
    catatan: "Sumber Indonesia menyebut sekitar 400 prajurit Belanda tewas, tetapi angka ini tidak dikonfirmasi sumber Belanda." },

  { id: "p-palembang47", nama: "Pertempuran Lima Hari Lima Malam di Palembang", bentrok: ["b-plg-charitas", "b-plg-kutobesak", "b-plg-ulu", "b-plg-gencatan"],
    tentang: "Setelah serangkaian insiden, pertempuran pecah di sekitar rumah sakit Charitas pada 1 Januari 1947 dan menyebar ke seluruh kota. Kapal Belanda di Sungai Musi menembaki Seberang Ulu.",
    hasil: "Gencatan senjata pada 6 Januari 1947; TRI dan laskar mundur 20 km dari kota.",
    sisi: [
      { nama: "Indonesia", pihak: "indonesia", satuan: ["plg-tri", "plg-laskar"], korban: {} },
      { nama: "Belanda", pihak: "belanda", satuan: ["plg-nl", "plg-kapal"], korban: {} },
    ],
    catatan: "Korban kedua pihak tidak tercatat dengan pasti; sumber Indonesia menyebut ratusan sampai ribuan pejuang dan warga gugur." },

  { id: "p-cirebon47", nama: "Pertempuran Laut Cirebon", bentrok: ["b-cirebon47"],
    tentang: "RI Gadjah Mada, kapal kecil ALRI, mencegat kapal perusak Belanda Kortenaer di Teluk Cirebon. Kapal Indonesia itu kalah persenjataan dan tenggelam.",
    hasil: "Kemenangan Belanda; Letnan Kolonel Samadikun gugur.",
    sisi: [
      { nama: "Indonesia (ALRI)", pihak: "indonesia", satuan: ["alri-gadjahmada"], korban: {} },
      { nama: "Belanda", pihak: "belanda", satuan: ["nl-km-jawa"], korban: {} },
    ] },

  { id: "p-sibolga47", nama: "Pertempuran Laut Sibolga", bentrok: ["b-sibolga47"],
    tentang: "Kapal perusak Belanda Banckert menembaki Sibolga dan bertempur dengan kapal-kapal kecil dan meriam pantai ALRI di Teluk Tapian Nauli.",
    hasil: "Banckert menarik diri; ALRI mempertahankan Sibolga.",
    sisi: [
      { nama: "Indonesia (ALRI)", pihak: "indonesia", satuan: ["alri-sibolga"], korban: {} },
      { nama: "Belanda", pihak: "belanda", satuan: ["nl-banckert"], korban: {} },
    ] },

  { id: "p-29juli47", nama: "Serangan Udara 29 Juli 1947", bentrok: ["b-29juli47", "b-vtcla"],
    tentang: "Sebelum subuh 29 Juli 1947, tiga pesawat tua AURI dari Maguwo membom tangsi Belanda di Semarang, Salatiga, dan Ambarawa sebagai balasan atas Agresi Militer I. Sore harinya, pesawat pemburu Belanda menembak jatuh Dakota VT-CLA yang membawa obat-obatan Palang Merah di Ngoto, Bantul.",
    hasil: "Serangan udara pertama AURI berhasil dan semua pesawat kembali. Gugurnya Adisutjipto, Abdulrahman Saleh, dan Adisumarmo dalam VT-CLA diperingati sebagai Hari Bakti TNI AU.",
    sisi: [
      { nama: "Indonesia (AURI)", pihak: "indonesia", satuan: ["auri-29juli", "vt-cla"], korban: { tewas: 8 } },
      { nama: "Belanda (ML-KNIL)", pihak: "belanda", satuan: ["ml-knil-47"], korban: {} },
    ],
    catatan: "Delapan orang tewas di VT-CLA, termasuk pilot Australia Alexander Noel Constantine dan istrinya; satu penumpang selamat. Kerusakan akibat bom AURI tidak tercatat pasti." },

  { id: "p-product", nama: "Agresi Militer I (Operatie Product)", bentrok: ["b-product"],
    tentang: "Belanda menyerang wilayah Republik pada 21 Juli 1947 untuk merebut perkebunan, tambang, dan pelabuhan di Jawa dan Sumatra.",
    hasil: "Belanda menguasai daerah-daerah ekonomi penting, tetapi tekanan PBB memaksa gencatan senjata pada 4 Agustus 1947.",
    sisi: [
      { nama: "Belanda", pihak: "belanda", satuan: ["nl-agresi1-barat", "nl-agresi1-timur", "nl-agresi1-sumatra"], korban: {} },
      { nama: "Indonesia", pihak: "indonesia", satuan: ["id-siliwangi"], korban: {} },
    ] },

  { id: "p-kraai", nama: "Agresi Militer II (Operatie Kraai)", bentrok: ["b-maguwo"],
    tentang: "Pasukan payung KST merebut lapangan terbang Maguwo pada pagi 19 Desember 1948, lalu Brigade T diterbangkan untuk menduduki Yogyakarta. Soekarno, Hatta, dan para menteri ditawan.",
    hasil: "Belanda menduduki ibu kota Republik, tetapi Soedirman memimpin gerilya dan PDRI dibentuk di Sumatra.",
    sisi: [
      { nama: "Belanda", pihak: "belanda", satuan: ["nl-kraai", "nl-dakota-kraai", "ml-knil-47"], korban: {} },
      { nama: "Indonesia", pihak: "indonesia", satuan: ["id-soedirman"], korban: {} },
    ] },

  { id: "p-su1maret", nama: "Serangan Umum 1 Maret 1949", bentrok: ["b-su1maret", "b-su-mundur"],
    tentang: "Pukul 06.00 tanggal 1 Maret 1949, ketika sirene jam malam berakhir, pasukan TNI menyerbu Yogyakarta dari empat sektor dan menduduki kota selama enam jam. Berita serangan disiarkan lewat radio ke Bukittinggi, India, dan PBB.",
    hasil: "TNI mundur sesuai rencana ketika bantuan Belanda tiba dari Magelang. Serangan ini membuktikan kepada dunia bahwa Republik dan TNI masih ada, memperkuat posisi Indonesia di PBB.",
    sisi: [
      { nama: "Indonesia (Wehrkreise III)", pihak: "indonesia", satuan: ["id-su1maret", "su-barat", "su-selatan", "su-utara", "su-kota"], korban: { tewas: 300 } },
      { nama: "Belanda", pihak: "belanda", satuan: ["su-magelang", "ml-knil-47"], korban: { tewas: 6 } },
    ],
    catatan: "Angka dari sumber Belanda. Selain itu sekitar 53 polisi Indonesia gugur; sumber Indonesia menyebut korban Belanda jauh lebih besar." },

  { id: "p-solo49", nama: "Serangan Umum Empat Hari di Surakarta", bentrok: ["b-solo49", "b-solo-gencatan"],
    tentang: "Brigade Slamet Riyadi dan Tentara Pelajar menyerbu Surakarta dari empat penjuru pada 7 Agustus 1949 dan bertempur di dalam kota selama empat hari, menjelang gencatan senjata.",
    hasil: "TNI menguasai sebagian besar kota saat gencatan senjata berlaku pada 11 Agustus 1949, memperkuat posisi Indonesia menjelang Konferensi Meja Bundar.",
    sisi: [
      { nama: "Indonesia", pihak: "indonesia", satuan: ["slo-riyadi", "slo-tp"], korban: { tewas: 6 } },
      { nama: "Belanda", pihak: "belanda", satuan: ["slo-nl"], korban: { tewas: 109, tertawan: 3 } },
    ],
    catatan: "Angka dari sumber Indonesia; sumber Belanda mencatat korban yang jauh lebih sedikit di pihaknya." },

  { id: "p-apra", nama: "Kudeta APRA di Bandung", bentrok: ["b-apra"],
    tentang: "Pasukan APRA pimpinan Westerling menyerbu Bandung pada 23 Januari 1950 dan menembaki prajurit APRIS yang mereka temui, termasuk Letkol Lembong. Rencana menyerang sidang kabinet di Jakarta gagal.",
    hasil: "APRA bubar; Westerling melarikan diri ke Singapura.",
    sisi: [
      { nama: "APRA", pihak: "pemberontak", satuan: ["apra"], korban: {} },
      { nama: "APRIS", pihak: "indonesia", satuan: [], korban: { tewas: [79, 94] } },
    ] },

  { id: "p-makassar50", nama: "Pemberontakan Andi Azis", bentrok: ["b-andiazis", "b-makassar50"],
    tentang: "Pasukan Andi Azis menduduki Makassar pada 5 April 1950 untuk mencegah pendaratan APRIS. Setelah Andi Azis menyerah, bekas KNIL di Makassar bertempur melawan APRIS pada Mei dan Agustus 1950.",
    hasil: "Kemenangan APRIS; Negara Indonesia Timur bubar dan bergabung dengan RI.",
    sisi: [
      { nama: "APRIS", pihak: "indonesia", satuan: ["apris-worang"], korban: {} },
      { nama: "Pasukan Andi Azis dan KNIL", pihak: "pemberontak", satuan: ["andi-azis"], korban: {} },
    ] },

  { id: "p-rms", nama: "Penumpasan RMS", bentrok: ["b-buru", "b-hitu", "b-ambon50"],
    tentang: "Operasi Senopati: APRIS mendarat di Buru, Seram, dan pantai Hitu, lalu merebut kota Ambon yang dipertahankan bekas KNIL dengan sengit pada November 1950.",
    hasil: "Kemenangan APRIS; sisa pasukan RMS bergerilya di Seram sampai 1963.",
    sisi: [
      { nama: "APRIS", pihak: "indonesia", satuan: ["apris-senopati", "alri-senopati"], korban: {} },
      { nama: "RMS", pihak: "pemberontak", satuan: ["rms-pasukan"], korban: {} },
    ],
    catatan: "Letkol Slamet Riyadi dan Letkol Sudiarto gugur dalam pertempuran merebut Ambon." },

  { id: "p-prri", nama: "Penumpasan PRRI", bentrok: ["b-simpangtiga", "b-tabing", "b-tarutung", "b-bukittinggi"],
    tentang: "Pemerintah pusat melancarkan operasi gabungan yang cepat: Operasi Tegas di Pekanbaru, Operasi 17 Agustus di Padang dan Bukittinggi, dan Operasi Sapta Marga di Tapanuli. Kota-kota PRRI jatuh dalam beberapa pekan.",
    hasil: "Kemenangan pemerintah pusat; PRRI bergerilya sampai menyerah pada 1961.",
    sisi: [
      { nama: "Pemerintah pusat (APRI)", pihak: "indonesia", satuan: ["op-tegas", "op-17agustus", "op-17agustus-payung", "op-17agustus-kko", "op-saptamarga", "alri-17agustus", "auri-barat", "auri-tegas"], korban: {} },
      { nama: "PRRI", pihak: "pemberontak", satuan: ["prri-banteng", "prri-tapanuli"], korban: {} },
    ],
    catatan: "Korban operasi PRRI dan Permesta sering dihitung bersama; ribuan prajurit dan warga sipil tewas sampai 1961." },

  { id: "p-permesta", nama: "Penumpasan Permesta", bentrok: ["b-manado-bom", "b-donggala", "b-allenpope", "b-morotai58", "b-manado58"],
    tentang: "AURI membom Manado, lalu pasukan pusat merebut Donggala, Palu, Gorontalo, Morotai, dan Manado. Penembakan jatuh pesawat B-26 Allen Pope di Ambon membuktikan keterlibatan CIA dan membuat AS menghentikan bantuannya.",
    hasil: "Kemenangan pemerintah pusat; Permesta bergerilya di Minahasa sampai 1961.",
    sisi: [
      { nama: "Pemerintah pusat (APRI)", pihak: "indonesia", satuan: ["op-merdeka", "op-mena", "alri-merdeka", "auri-timur"], korban: {} },
      { nama: "Permesta", pihak: "pemberontak", satuan: ["permesta", "permesta-morotai", "aurev", "pope-b26"], korban: { tertawan: 1 } },
    ],
    catatan: "Tawanan yang tercatat adalah pilot AS Allen Pope, yang kemudian dibebaskan pada 1962." },

  { id: "p-aru", nama: "Pertempuran Laut Aru", bentrok: ["b-aru"],
    tentang: "Tiga kapal cepat torpedo ALRI yang membawa pasukan infiltrasi dipergoki kapal perusak dan pesawat Belanda pada malam 15 Januari 1962. RI Macan Tutul menarik tembakan agar kapal lain lolos dan tenggelam bersama Komodor Yos Sudarso.",
    hasil: "Kemenangan Belanda, tetapi peristiwa ini mendorong Indonesia meningkatkan operasi Trikora.",
    sisi: [
      { nama: "Indonesia", pihak: "indonesia", satuan: ["kri-macantutul", "kri-mtb"], korban: { tewas: 25, tertawan: [51, 55] } },
      { nama: "Belanda", pihak: "belanda", satuan: ["nl-kapal-ng", "nl-neptune"], korban: { tewas: 0 } },
    ] },

  { id: "p-trikora", nama: "Infiltrasi Trikora", bentrok: ["b-fakfak", "b-sorong", "b-kaimana", "b-merauke", "b-tjakra", "b-gencatan62", "b-untea", "b-irianri"],
    tentang: "Komando Mandala menerjunkan dan mendaratkan ratusan prajurit di Irian Barat untuk membuka front gerilya, sambil menyiapkan serbuan besar Jayawijaya. Tekanan militer dan diplomatik AS mendorong Belanda menandatangani Persetujuan New York pada 15 Agustus 1962.",
    hasil: "Irian Barat diserahkan kepada UNTEA pada 1 Oktober 1962 lalu kepada Indonesia pada 1 Mei 1963.",
    sisi: [
      { nama: "Indonesia (Komando Mandala)", pihak: "indonesia", satuan: ["mandala", "op-banteng-fakfak", "op-banteng-kaimana", "op-serigala", "op-naga", "alri-tjakra", "jayawijaya", "id-untea", "auri-naga", "auri-tu16"], korban: { tewas: [94, 216], tertawan: [296, 300] } },
      { nama: "Belanda", pihak: "belanda", satuan: ["nl-marinir-ng", "nl-pvk", "nl-kapal-ng", "nl-hunter"], korban: { tewas: [9, 10] } },
    ],
    catatan: "Angka korban Indonesia mencakup pasukan infiltrasi yang gugur di hutan; sumber berbeda-beda." },

  { id: "p-brunei", nama: "Pemberontakan Brunei", bentrok: ["b-brunei", "b-seria", "b-limbang"],
    tentang: "TNKU merebut Seria, Limbang, dan beberapa kota pada 8 Desember 1962. Inggris menerbangkan pasukan Gurkha, Highlanders, dan marinir dari Singapura dan menumpas pemberontakan dalam beberapa hari.",
    hasil: "Kemenangan Inggris. Pemberontakan ini menjadi awal Konfrontasi Indonesia–Malaysia.",
    sisi: [
      { nama: "Inggris", pihak: "inggris", satuan: ["uk-1-2gr", "uk-qoh", "uk-42cdo"], korban: { tewas: 7 } },
      { nama: "TNKU", pihak: "pemberontak", satuan: ["tnku"], korban: { tewas: 40, tertawan: 3400 } },
    ] },

  { id: "p-konfrontasi-kalimantan", nama: "Konfrontasi di Kalimantan", bentrok: ["b-tebedu", "b-longjawi", "b-kalabakan", "b-plamanmapu", "b-koemba"],
    tentang: "Pasukan Indonesia dan sukarelawan menyerang pos-pos di Sarawak dan Sabah. Pasukan Persemakmuran menjawab dengan patroli dan operasi rahasia Claret yang menyeberang ke wilayah Indonesia.",
    hasil: "Tidak ada pihak yang menang secara militer; Konfrontasi berakhir dengan Persetujuan Jakarta 1966.",
    sisi: [
      { nama: "Indonesia", pihak: "indonesia", satuan: ["inf-tebedu", "inf-longjawi", "inf-kalabakan", "inf-plamanmapu", "id-kolaga-kalbar", "id-kko-sebatik"], korban: { tewas: 590, tertawan: 771 } },
      { nama: "Persemakmuran", pihak: "inggris", satuan: ["uk-1-2gr", "uk-1-10gr", "my-3rmr", "uk-2para", "au-3rar", "nz-1rnzir"], korban: { tewas: 114 } },
    ],
    catatan: "Angka korban adalah jumlah seluruh Konfrontasi 1963–1966 (termasuk penyusupan di Semenanjung), dari sumber Persemakmuran." },

  { id: "p-konfrontasi-semenanjung", nama: "Penyusupan ke Semenanjung Malaya", bentrok: ["b-pontian", "b-labis", "b-macdonald", "b-victorious"],
    tentang: "Indonesia mendaratkan pasukan di Pontian dan menerjunkan pasukan payung di Labis, Johor, pada Agustus–September 1964. Dua marinir KKO meledakkan MacDonald House di Singapura pada Maret 1965.",
    hasil: "Hampir semua penyusup tertangkap atau tewas. Malaysia membawa masalah ini ke Dewan Keamanan PBB.",
    sisi: [
      { nama: "Indonesia", pihak: "indonesia", satuan: ["inf-pontian", "inf-labis", "alri-riau", "auri-labis"], korban: {} },
      { nama: "Persemakmuran dan Malaysia", pihak: "malaysia", satuan: ["nz-1rnzir", "uk-selat-singapura", "uk-victorious", "raf-tengah", "raf-vbomber"], korban: {} },
    ],
    catatan: "Bom MacDonald House menewaskan 3 warga sipil. Dua pelakunya, Usman dan Harun, tertangkap dan dihukum mati di Singapura pada 1968." },

  { id: "p-bangkok", nama: "Akhir Konfrontasi", bentrok: ["b-bangkok"],
    tentang: "Setelah pergantian kekuasaan di Jakarta, Indonesia dan Malaysia berunding di Bangkok lalu menandatangani Persetujuan Jakarta pada 11 Agustus 1966.",
    hasil: "Konfrontasi berakhir dan hubungan diplomatik dipulihkan.",
    sisi: [
      { nama: "Indonesia", pihak: "indonesia", satuan: [], korban: {} },
      { nama: "Malaysia", pihak: "malaysia", satuan: [], korban: {} },
    ] },
  ...PERTEMPURAN_PASIFIK,
  ...PERTEMPURAN_TIMOR,
  ...PERTEMPURAN_SOLOMON,
];
