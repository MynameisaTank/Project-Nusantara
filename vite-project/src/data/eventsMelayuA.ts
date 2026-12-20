import type { SejarahEvent } from "../types";

/* Peristiwa di Semenanjung Melayu dan Kalimantan utara (Malaysia, Brunei, Patani) untuk era 400–1617. Belum ditinjau sejarawan; fakta yang diperdebatkan diberi catatan. */

/** Era Yupa Kutai ke Sriwijaya (400–800) */
export const EVENTS_MELAYU_KUNO: SejarahEvent[] = [
  {
    id: "my-k01", judul: "Utusan Sui tiba di Chi Tu, Negeri Tanah Merah", tahun: "607–610",
    mulai: 607, akhir: 610, lokasi: { nama: "Chi Tu, Semenanjung Melayu (letak diperdebatkan, mungkin Kelantan)", lat: 6.0, lng: 102.2, presisi: "kawasan" },
    kategori: "diplomasi", moda: "jong",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/8/85/ChiTu005.jpg", alt: "Ilustrasi tentang kerajaan Chi Tu di Semenanjung Melayu", sumber: "L joo via Wikimedia Commons · domain publik" },
    ringkas: "Kaisar Yang dari Dinasti Sui mengirim utusan ke negeri bernama Chi Tu di Semenanjung Melayu. Laporan mereka adalah gambaran tertulis tertua tentang sebuah istana di kawasan ini.",
    cerita: {
      L1: "Pada 607 Kaisar Yang dari Dinasti Sui mengutus Chang Jun dan Wang Junzheng berlayar ke selatan. Mereka tiba di Chi Tu, yang berarti Tanah Merah, sebuah kerajaan di Semenanjung Melayu. Raja Chi Tu menyambut mereka dengan upacara besar, lalu mengirim putranya ke Tiongkok membawa hadiah. Laporan utusan itu menjadi catatan rinci pertama tentang istana di kawasan ini.",
      L2: "Dinasti Sui baru menyatukan Tiongkok setelah hampir tiga abad terpecah, dan Kaisar Yang ingin negeri-negeri di seberang laut mengakui kebesarannya. Ia mencari orang yang berani berlayar jauh, dan Chang Jun, pejabat di bagian urusan pertanian, menawarkan diri. Rombongan berangkat dari Guangzhou pada 607, singgah di pesisir Champa, lalu menyusuri pantai sampai ke Chi Tu. Menurut Sui Shu, raja Chi Tu bernama Lifuduosai dan bermarga Qutan, bentuk Tionghoa dari nama Gautama. Ibu kotanya disebut Sengqi dan memiliki tiga gerbang yang masing-masing berjarak seratus langkah. Raja mengirim kapal untuk menjemput utusan, menyambut mereka dengan musik, lalu menjamu mereka dengan makanan yang disajikan di atas daun. Para utusan mencatat bahwa orang Chi Tu memuja Buddha tetapi lebih menghormati para brahmana. Ketika rombongan pulang pada 610, Pangeran Nayejia ikut ke Tiongkok membawa topi emas dan kapur barus sebagai hadiah. Kaisar senang dan memberi gelar kepada sang pangeran. Bagi Sui, kunjungan ini membuktikan bahwa kekuasaan kaisar dikenal sampai ke negeri-negeri di selatan laut.",
      L3: "Hampir semua yang kita ketahui tentang Chi Tu berasal dari satu bab dalam Sui Shu, sejarah resmi Dinasti Sui yang disusun pada 636. Bab itu disalin dari laporan Chang Jun sendiri, yang tentu ingin menunjukkan bahwa perjalanannya berhasil. Rincian tentang raja yang tunduk, hadiah yang mahal, dan pangeran yang datang menghadap sesuai dengan cara istana Tiongkok memandang negeri asing sebagai pembayar upeti. Karena itu sejarawan membaca laporan ini dengan hati-hati: penyambutan yang meriah bisa berarti raja Chi Tu menghormati Sui, tetapi bisa juga berarti ia sedang menjalin hubungan dagang yang menguntungkan. Letak Chi Tu masih diperdebatkan. Paul Wheatley dalam The Golden Khersonese mengusulkan pedalaman Kelantan atau sekitar Songkhla dan Pattani, berdasarkan arah pelayaran dan jarak yang disebut dalam laporan. Sebagian sarjana Malaysia menghubungkan nama Tanah Merah dengan sebuah kota di Kelantan yang masih bernama begitu, tetapi kesamaan nama tidak cukup sebagai bukti. Ada pula pendapat bahwa Chi Tu terletak di Sumatra. Sampai sekarang belum ada temuan arkeologi yang bisa dipastikan sebagai ibu kota Sengqi. Catatan tentang adat istana Chi Tu, seperti pakaian raja dan cara menghormati tamu, tetap berguna karena memberi gambaran tentang kerajaan pelabuhan di Semenanjung sebelum Sriwijaya berkuasa. Namun gambaran itu dibuat oleh orang luar yang hanya tinggal sebentar dan tidak memahami bahasa setempat.",
    },
    catatan: "Letak Chi Tu tidak diketahui pasti; titik di peta hanya salah satu usulan (Kelantan). Nama raja dan pangeran ditulis menurut lafal Tionghoa modern.",
    sumber: ["Sui Shu, bab 82 (Nanman), tentang Chi Tu", "Paul Wheatley, The Golden Khersonese", "O.W. Wolters, Early Indonesian Commerce", "Barbara Watson Andaya dan Leonard Y. Andaya, A History of Malaysia"],
    kuis: {
      tanya: "Apa arti nama Chi Tu yang dicatat utusan Dinasti Sui?",
      pilihan: ["Pelabuhan Emas", "Tanah Merah", "Negeri Gajah", "Sungai Besar"],
      benar: 1,
      penjelasan: "Chi Tu berarti Tanah Merah. Utusan Sui menyebut negeri itu demikian karena warna tanahnya.",
    },
    keputusan: {
      peran: "Raja Chi Tu, 608",
      situasi: "Kapal utusan dari Tiongkok yang baru bersatu berlabuh di negerimu. Mereka membawa ribuan helai kain sutra sebagai hadiah dan berharap kamu mengakui kaisar mereka.",
      pilihan: [
        { id: "a", teks: "Sambut mereka dengan upacara besar dan kirim putramu ke Tiongkok membawa hadiah.", konsekuensi: "Pilihan ini sesuai dengan catatan Sui Shu. Hubunganmu dengan istana Sui terjalin dan namamu tercatat dalam sejarah Tiongkok.", historis: true },
        { id: "b", teks: "Terima hadiah mereka tetapi tidak mengirim siapa pun ke Tiongkok.", konsekuensi: "Ini skenario alternatif. Kamu tetap bebas, tetapi kapal-kapal Tiongkok mungkin memilih pelabuhan lain yang lebih ramah." },
        { id: "c", teks: "Tolak mereka karena khawatir kaisar ingin menguasai negerimu.", konsekuensi: "Ini skenario alternatif. Negerimu aman dari tuntutan, tetapi kehilangan akses ke pasar terbesar di Asia." },
      ],
      hasilHistoris: "Raja Chi Tu menyambut utusan Sui dan mengirim Pangeran Nayejia ke Tiongkok pada 610. Setelah itu nama Chi Tu jarang muncul lagi dalam catatan Tiongkok.",
    },
  },
  {
    id: "my-k02", judul: "Prasasti Cherok Tokun di Bukit Mertajam", tahun: "abad ke-5–6",
    mulai: 450, akhir: 600, lokasi: { nama: "Cherok Tokun, Bukit Mertajam, Pulau Pinang", lat: 5.36, lng: 100.48, presisi: "situs" },
    kategori: "agama", moda: "perahu",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/11/View_of_Bukit_Mertajam_42.png/500px-View_of_Bukit_Mertajam_42.png", alt: "Pemandangan Bukit Mertajam, dekat situs prasasti Cherok Tokun", sumber: "Lay Tiong Khoo via Wikimedia Commons · CC BY 3.0" },
    ringkas: "Sebuah batu besar di kaki bukit dekat Bukit Mertajam dipahat dengan tulisan Sanskerta beraksara Pallawa, tanda bahwa pengikut Buddha dari India singgah atau tinggal di pesisir Kedah.",
    cerita: {
      L1: "Di Cherok Tokun, dekat Bukit Mertajam di daratan Pulau Pinang, ada batu granit besar yang dipahat dengan beberapa baris tulisan. Hurufnya Pallawa dan bahasanya Sanskerta, seperti tulisan di India selatan pada abad ke-5 atau ke-6. Isinya sebagian ajaran Buddha. Batu ini menunjukkan bahwa pesisir Kedah sudah menjadi tempat singgah pedagang dan pendeta dari India.",
      L2: "Pada abad ke-5 kapal yang berlayar dari India ke Tiongkok tidak selalu mengitari ujung Semenanjung. Sebagian berlabuh di pantai barat, lalu barangnya dibawa melalui darat atau sungai ke pantai timur. Pesisir antara Sungai Muda dan Sungai Perai menjadi salah satu tempat singgah itu, dan di sekitarnya kemudian tumbuh pemukiman Lembah Bujang. Batu Cherok Tokun berada di tepi jalur tersebut. Pemahatnya memilih batu alam yang besar dan mencolok, sehingga tulisan itu bisa dilihat orang yang lewat. Tulisan ini lebih panjang dari batu doa Buddhagupta yang ditemukan di daerah yang sama, tetapi banyak hurufnya sudah aus. Bagian yang terbaca memuat ungkapan ajaran Buddha tentang sebab-akibat dan kelahiran kembali. Ungkapan seperti ini sering dipahat di India dan Asia Tenggara sebagai tanda bakti. Tulisan ini menunjukkan bahwa pedagang dan biksu dari India tidak hanya lewat, tetapi juga tinggal cukup lama untuk meninggalkan tanda keagamaan mereka. Bagi para pelaut, batu itu mungkin juga menjadi penanda tempat yang aman untuk berlabuh dan beristirahat.",
      L3: "Batu ini dilaporkan oleh James Low, perwira Kompeni Hindia Timur Inggris yang menjelajahi daratan Pulau Pinang pada 1840-an. Sejak itu beberapa sarjana mencoba membacanya, dan hasilnya tidak selalu sama. Hurufnya mirip aksara Pallawa awal, sehingga banyak penulis menempatkannya pada abad ke-5 atau ke-6. Penanggalan semacam ini hanya didasarkan pada bentuk huruf, bukan pada angka tahun, sehingga bisa meleset beberapa puluh tahun. Sebagian bacaan menyebut ungkapan Buddha yang dikenal sebagai ye dharma, tetapi bacaan lain hanya berani menyatakan bahwa isinya bersifat keagamaan. Karena batu ini masih berada di alam terbuka, hujan dan lumut terus mengikis permukaannya. Sejarawan juga memperdebatkan siapa yang memahatnya. Pendapat lama menganggap penduduk setempat hanya penonton dan orang India sebagai pembawa peradaban. Penelitian di Lembah Bujang dan Sungai Batu menunjukkan bahwa pemukiman lokal sudah ramai sebelum pengaruh India menguat. Jadi prasasti ini lebih baik dibaca sebagai tanda pertemuan antara pendatang dan penduduk yang sudah lebih dulu berdagang, bukan bukti bahwa peradaban datang seluruhnya dari luar. Sebagian peneliti Malaysia mengusulkan agar batu ini dilindungi lebih baik, misalnya dengan atap dan pagar, supaya tulisannya tidak hilang. Upaya pelestarian semacam ini penting karena prasasti dari masa ini sangat sedikit di Semenanjung. Setiap huruf yang hilang mengurangi kesempatan sejarawan untuk membaca ulang isinya dengan cara yang lebih baik.",
    },
    catatan: "Bacaan isi dan penanggalan prasasti berbeda antar sarjana; tanggal abad ke-5–6 didasarkan pada bentuk huruf.",
    sumber: ["James Low, laporan tentang prasasti di Province Wellesley, Journal of the Indian Archipelago (1840-an)", "Nik Hassan Shuhaimi Nik Abdul Rahman, kajian arkeologi Lembah Bujang", "Paul Wheatley, The Golden Khersonese", "Barbara Watson Andaya dan Leonard Y. Andaya, A History of Malaysia"],
    kuis: {
      tanya: "Aksara apa yang dipakai pada prasasti Cherok Tokun?",
      pilihan: ["Jawi", "Kawi", "Pallawa", "Arab"],
      benar: 2,
      penjelasan: "Prasasti Cherok Tokun ditulis dengan aksara Pallawa dalam bahasa Sanskerta, seperti tulisan di India selatan pada abad ke-5 dan ke-6.",
    },
    keputusan: {
      peran: "Biksu yang baru turun dari kapal India, abad ke-5",
      situasi: "Kapalmu akan menunggu angin musim selama beberapa bulan di pesisir Kedah. Penduduk setempat ramah, dan di dekat pelabuhan ada batu granit besar yang terlihat dari jalan.",
      pilihan: [
        { id: "a", teks: "Pahat ajaran Buddha pada batu itu agar dibaca orang yang lewat.", konsekuensi: "Pilihan ini sesuai dengan temuan di Cherok Tokun. Tulisanmu bertahan lebih dari seribu lima ratus tahun.", historis: true },
        { id: "b", teks: "Mengajar langsung di desa tanpa meninggalkan tulisan.", konsekuensi: "Ini skenario alternatif. Ajaranmu mungkin diingat, tetapi tidak ada bukti yang tersisa untuk sejarawan." },
        { id: "c", teks: "Tinggal di kapal dan menunggu angin tanpa turun ke darat.", konsekuensi: "Ini skenario alternatif. Perjalananmu aman, tetapi kamu tidak mengenal penduduk setempat." },
      ],
      hasilHistoris: "Seseorang memahat ajaran Buddha pada batu di Cherok Tokun. Prasasti itu menjadi salah satu tulisan tertua di Semenanjung Melayu.",
    },
  },
];

/** Era Borobudur ke Kadiri (800–1200) */
export const EVENTS_MELAYU_0: SejarahEvent[] = [
  {
    id: "my-001", judul: "Kuala Selinsing, desa panggung di hutan bakau Perak", tahun: "abad ke-8–10",
    mulai: 800, akhir: 1000, lokasi: { nama: "Kuala Selinsing, Matang, Perak", lat: 4.88, lng: 100.53, presisi: "situs" },
    kategori: "perdagangan", moda: "perahu",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/Matang_Mangrove_Forest%2C_Malaysia_%28477879399%29.jpg/500px-Matang_Mangrove_Forest%2C_Malaysia_%28477879399%29.jpg", alt: "Hutan bakau Matang di pantai Perak, kawasan situs Kuala Selinsing", sumber: "pingnews.com via Wikimedia Commons · domain publik" },
    ringkas: "Di tengah hutan bakau pantai barat Perak berdiri pemukiman di atas tiang yang membuat manik-manik dan berdagang dengan kapal yang lewat. Di sana ditemukan cincin dan cap bertulisan Pallawa.",
    cerita: {
      L1: "Kuala Selinsing adalah pemukiman di atas tiang kayu di hutan bakau pantai Perak. Penduduknya menangkap ikan, membuat manik-manik kaca dan batu, dan berdagang dengan kapal yang singgah. Mereka menguburkan sebagian orang yang meninggal di dalam perahu. Para arkeolog menemukan cap batu akik bertulisan nama Sri Wisnuwarman, tanda bahwa desa kecil ini terhubung dengan dunia luas.",
      L2: "Pemukiman ini dihuni selama lebih dari seribu tahun, kira-kira dari abad ke-2 sebelum Masehi sampai sekitar abad ke-10. Rumah-rumahnya dibangun di atas tiang supaya tidak terendam ketika air pasang. Tanahnya berupa lumpur bakau yang menyimpan sisa-sisa kehidupan dengan baik: kulit kerang, tulang ikan, tembikar, dan ribuan manik-manik. Sebagian manik dibuat di tempat dari kaca dan batu akik, sementara sebagian lain dibawa dari India atau Timur Tengah. Itu berarti penduduk Kuala Selinsing bukan hanya membeli barang asing, tetapi juga mengolahnya untuk dijual lagi. Kubur perahu menunjukkan betapa pentingnya laut dalam keyakinan mereka. Temuan paling terkenal adalah cap dari batu akik dengan tulisan Pallawa yang dibaca Sri Wisnuwarman, dan sebuah cincin emas. Pada abad ke-8 sampai ke-10, ketika Sriwijaya menguasai Selat Melaka, desa-desa pantai seperti ini menyediakan hasil hutan, makanan, dan manik-manik bagi kapal-kapal yang lewat. Desa-desa seperti ini jarang tercatat dalam sumber tertulis, sehingga sisa benda di lumpur menjadi satu-satunya bukti kehidupan mereka.",
      L3: "Situs ini digali oleh Ivor H.N. Evans dari Museum Perak antara 1928 dan 1932. Cara penggalian pada masa itu belum mencatat lapisan tanah dengan teliti, sehingga sulit memastikan benda mana yang berasal dari masa yang sama. Penanggalan radiokarbon baru dilakukan beberapa puluh tahun kemudian dan memberikan rentang waktu yang panjang. Karena itu sebagian sejarawan melihat Kuala Selinsing sebagai pemukiman yang sudah ada sebelum pengaruh India, sementara yang lain lebih menekankan masa ketika cap dan cincin bertulisan Pallawa dipakai. Cap Sri Wisnuwarman memicu banyak tebakan. Ada yang menganggapnya milik seorang pedagang India, ada pula yang menduga pemiliknya adalah kepala setempat yang memakai nama Sanskerta, seperti raja-raja di Nusantara. Tidak ada bukti yang bisa memastikan salah satu tebakan itu. Sebagian peneliti juga menghubungkan Kuala Selinsing dengan kerajaan Gangga Negara di lembah Sungai Perak, yang hanya dikenal dari hikayat. Hubungan itu masih dugaan. Yang lebih pasti, situs ini menunjukkan bahwa perdagangan Selat Melaka tidak hanya berlangsung di pelabuhan besar, tetapi juga di banyak desa kecil yang hidup dari laut. Sekarang sebagian benda dari Kuala Selinsing disimpan di Muzium Taiping, museum tertua di Malaysia. Kawasan bakau tempat situs ini berada juga terancam oleh perubahan garis pantai dan pembukaan tambak, sehingga sisa pemukiman yang belum digali bisa rusak sebelum sempat diteliti.",
    },
    catatan: "Rentang waktu situs sangat panjang dan penanggalannya masih diperdebatkan; peta menampilkannya pada abad ke-8–10 sesuai rentang era.",
    sumber: ["I.H.N. Evans, laporan penggalian Kuala Selinsing, Journal of the Federated Malay States Museums (1928–1932)", "Alastair Lamb, kajian manik-manik Kuala Selinsing", "Nik Hassan Shuhaimi Nik Abdul Rahman, Arkeologi Semenanjung Malaysia", "Barbara Watson Andaya dan Leonard Y. Andaya, A History of Malaysia"],
    kuis: {
      tanya: "Barang apa yang dibuat sendiri oleh penduduk Kuala Selinsing untuk dijual?",
      pilihan: ["Keramik porselen", "Manik-manik kaca dan batu", "Kain sutra", "Senjata besi"],
      benar: 1,
      penjelasan: "Penduduk Kuala Selinsing membuat manik-manik dari kaca dan batu akik, selain membeli manik yang dibawa dari India dan Timur Tengah.",
    },
    keputusan: {
      peran: "Pengrajin manik di Kuala Selinsing, abad ke-9",
      situasi: "Sebuah kapal dari Sriwijaya singgah dan nakhodanya menawarkan kaca mentah dari India. Ia ingin membeli manik-manik jadi dalam jumlah besar untuk dibawa ke pelabuhan lain.",
      pilihan: [
        { id: "a", teks: "Membeli kaca mentah itu, mengolahnya menjadi manik, lalu menjualnya kepada kapal yang singgah.", konsekuensi: "Pilihan ini sesuai dengan temuan arkeologi. Desamu menjadi salah satu pusat pembuatan manik di pantai barat Semenanjung.", historis: true },
        { id: "b", teks: "Hanya menjual ikan dan hasil bakau.", konsekuensi: "Ini skenario alternatif. Hidupmu sederhana, tetapi desamu tidak banyak berperan dalam perdagangan." },
        { id: "c", teks: "Pindah ke pelabuhan besar Sriwijaya.", konsekuensi: "Ini skenario alternatif. Pasarmu lebih ramai, tetapi kamu meninggalkan kampung dan sumber bahan di bakau." },
      ],
      hasilHistoris: "Kuala Selinsing hidup dari laut dan pembuatan manik selama berabad-abad, lalu ditinggalkan sekitar abad ke-10 atau ke-11.",
    },
  },
  {
    id: "my-002", judul: "Santubong, pelabuhan besi di muara Sungai Sarawak", tahun: "abad ke-10–13",
    mulai: 1000, akhir: 1200, lokasi: { nama: "Santubong, muara Sungai Sarawak", lat: 1.72, lng: 110.33, presisi: "kawasan" },
    kategori: "perdagangan", moda: "jong",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/76/Santubong_Mountains_%2815732659845%29.jpg/500px-Santubong_Mountains_%2815732659845%29.jpg", alt: "Gunung Santubong di muara Sungai Sarawak", sumber: "Bernard DUPONT from FRANCE via Wikimedia Commons · CC BY-SA 2.0" },
    ringkas: "Di kaki Gunung Santubong tumbuh pelabuhan yang melebur bijih besi dalam jumlah besar dan menukarnya dengan keramik Tiongkok. Sisa terak besi di sana mencapai ribuan ton.",
    cerita: {
      L1: "Di muara Sungai Sarawak, di kaki Gunung Santubong, tumbuh pelabuhan dagang yang ramai sekitar abad ke-10 sampai ke-13. Penduduknya melebur bijih besi dan menjual besi kepada pedagang dari Tiongkok. Sebagai gantinya mereka mendapat keramik, uang tembaga, dan barang mewah. Di dekatnya ada batu bergambar manusia dan sisa bangunan keagamaan yang menyimpan benda-benda emas.",
      L2: "Kapal dari Tiongkok yang berlayar ke Laut Jawa dan Selat Melaka sering menyusuri pantai barat Kalimantan, dan muara Sungai Sarawak menjadi tempat yang baik untuk singgah. Di sekitar Santubong ada bijih besi dan kayu bakau yang bisa dijadikan arang. Penduduk membangun tungku untuk melebur bijih itu, dan terak sisa peleburannya menumpuk di beberapa tempat sampai ribuan ton. Besi yang dihasilkan dijual kepada pedagang yang membutuhkannya untuk perkakas dan senjata. Ribuan pecahan keramik dari masa Dinasti Tang akhir dan Song ditemukan di sana, bersama uang tembaga dan manik-manik. Di Sungai Jaong ada batu besar yang dipahat dengan gambar sosok manusia yang tangannya terentang. Di Bongkisam ditemukan sisa bangunan keagamaan dari bata, dan di bawahnya terdapat kotak berisi lembaran emas dan benda upacara Hindu-Buddha. Santubong menunjukkan bahwa pesisir Kalimantan utara ikut dalam perdagangan besar Asia jauh sebelum Kesultanan Brunei berdiri. Dari Santubong, besi dan hasil hutan seperti damar dan kayu harum dibawa ke pelabuhan-pelabuhan yang lebih besar.",
      L3: "Penggalian besar di Santubong dilakukan oleh Tom Harrisson, kurator Museum Sarawak, bersama Barbara Harrisson dan para pembantunya sejak akhir 1940-an sampai 1960-an. Mereka mengumpulkan ratusan ribu pecahan keramik dan berton-ton terak. Harrisson suka menulis dengan gaya bercerita, dan sebagian kesimpulannya, misalnya tentang jumlah besi yang dihasilkan, dianggap berlebihan oleh peneliti sesudahnya. Pencatatan lapisan tanah pada masa itu juga belum seteliti penggalian modern. Penelitian lanjutan oleh Museum Sarawak dan para arkeolog Malaysia menegaskan rentang waktu abad ke-10 sampai ke-13, tetapi masih bertanya siapa sebenarnya yang menguasai pelabuhan itu. Sebagian penulis menghubungkan Santubong dengan nama Vijayapura atau dengan negeri yang disebut dalam catatan Tiongkok, tetapi bukti untuk itu lemah. Batu bergambar di Sungai Jaong juga ditafsirkan berbeda-beda, dari lambang kesuburan sampai penanda makam. Kemunduran Santubong sekitar abad ke-14 diduga terkait perubahan jalur dagang dan kebijakan Dinasti Ming yang membatasi pelayaran swasta. Namun penjelasan ini juga belum didukung bukti langsung dari situsnya. Sebagian benda dari Santubong kini dipamerkan di Muzium Sarawak di Kuching. Situs batu bergambar di Sungai Jaong sudah diberi pelindung, tetapi banyak bagian kawasan arkeologi lainnya tertutup pembangunan tempat wisata dan perumahan. Arkeolog masih berharap penggalian baru dengan cara yang lebih teliti dapat menjawab pertanyaan tentang siapa yang membangun dan memerintah pelabuhan ini.",
    },
    catatan: "Nama kerajaan yang menguasai Santubong tidak diketahui. Perkiraan jumlah terak dan besi berasal dari laporan Harrisson yang dianggap berlebihan oleh sebagian peneliti.",
    sumber: ["Tom Harrisson dan Stanley J. O'Connor, Excavations of the Prehistoric Iron Industry in West Borneo", "Sarawak Museum Journal, laporan penggalian Santubong", "John N. Miksic, Singapore and the Silk Road of the Sea", "Barbara Watson Andaya dan Leonard Y. Andaya, A History of Malaysia"],
    kuis: {
      tanya: "Barang apa yang terutama dihasilkan Santubong untuk ditukar dengan keramik Tiongkok?",
      pilihan: ["Lada", "Besi", "Emas", "Kapur barus"],
      benar: 1,
      penjelasan: "Santubong melebur bijih besi dalam jumlah besar. Terak sisa peleburannya mencapai ribuan ton.",
    },
    keputusan: {
      peran: "Kepala pelabuhan Santubong, abad ke-11",
      situasi: "Jung dari Tiongkok makin sering datang dan ingin membeli besi lebih banyak. Untuk itu kamu harus membangun lebih banyak tungku dan menebang lebih banyak bakau untuk arang.",
      pilihan: [
        { id: "a", teks: "Memperbesar peleburan besi supaya bisa menjual lebih banyak kepada jung Tiongkok.", konsekuensi: "Pilihan ini sesuai dengan temuan arkeologi. Santubong menjadi pelabuhan besi yang ramai dan kaya keramik.", historis: true },
        { id: "b", teks: "Membatasi peleburan agar bakau dan hutan tetap terjaga.", konsekuensi: "Ini skenario alternatif. Lingkunganmu terjaga, tetapi pedagang mungkin mencari besi di tempat lain." },
        { id: "c", teks: "Menjual bijih mentah saja tanpa mengolahnya.", konsekuensi: "Ini skenario alternatif. Pekerjaanmu ringan, tetapi harga yang kamu dapat jauh lebih rendah." },
      ],
      hasilHistoris: "Santubong melebur besi dan berdagang dengan kapal Tiongkok selama sekitar tiga abad, lalu surut sekitar abad ke-14.",
    },
  },
];

/** Era Majapahit ke Awal Perdagangan Global (1200–1617) */
export const EVENTS_MELAYU_1: SejarahEvent[] = [
  {
    id: "my-101", judul: "Batu Bersurat Terengganu, hukum Islam tertua di Semenanjung", tahun: "1303",
    mulai: 1303, akhir: 1303, lokasi: { nama: "Kuala Berang, Hulu Terengganu", lat: 5.07, lng: 103.01, presisi: "situs" },
    kategori: "agama", moda: "perahu",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/7/7c/KlMuseumBatuBersurat.jpg", alt: "Batu Bersurat Terengganu (replika di museum)", sumber: "Earth via Wikimedia Commons · CC BY 2.5" },
    ringkas: "Sebuah batu di hulu Sungai Terengganu dipahat dengan huruf Jawi dan memuat perintah raja untuk menegakkan hukum Islam. Inilah bukti tertulis Islam tertua dalam bahasa Melayu di Semenanjung.",
    cerita: {
      L1: "Di Kuala Berang, di hulu Sungai Terengganu, ditemukan batu bertulis yang dipahat dengan huruf Jawi. Isinya perintah seorang penguasa agar rakyatnya menjalankan ajaran Islam dan hukuman bagi yang melanggar. Tulisan di batu menyebut hari Jumat bulan Rejab tahun 702 Hijriah, sekitar 1303 Masehi. Batu ini adalah bukti tertulis tertua tentang Islam dalam bahasa Melayu di Semenanjung.",
      L2: "Batu itu ditulis dalam bahasa Melayu dengan huruf Arab yang disesuaikan, yang kemudian dikenal sebagai huruf Jawi. Kalimat pembukanya menyebut Rasul Allah dan perintah untuk menegakkan agama Islam. Tetapi banyak kata yang dipakai masih berasal dari bahasa Sanskerta, misalnya Dewata Mulia Raya untuk menyebut Tuhan. Hal ini menunjukkan bahwa ajaran baru disampaikan dengan kata-kata yang sudah dikenal penduduk. Isi utamanya berupa aturan. Batu itu menyebut sepuluh macam hukum, antara lain tentang utang, kesaksian, dan zina. Hukumannya dibedakan menurut kedudukan orang: bangsawan, orang merdeka, dan orang yang lebih rendah. Penguasa yang mengeluarkan perintah disebut Seri Paduka Tuhan, tetapi namanya tidak tercatat. Terengganu pada masa itu berada di jalur kapal yang berlayar antara Tiongkok, Champa, dan Selat Melaka, sehingga para pedagang Muslim sudah lama singgah di sana. Batu ini membuktikan bahwa sebelum Melaka berdiri, sudah ada penguasa Melayu di pantai timur yang memakai hukum Islam. Aturan seperti ini memperlihatkan bahwa Islam diterima bukan hanya sebagai kepercayaan pribadi, tetapi juga sebagai dasar pemerintahan.",
      L3: "Batu ini ditemukan pada akhir abad ke-19 di tepi Sungai Tersat, dekat Kuala Berang, setelah banjir surut. Laporan biasanya menyebut tahun 1887 dan nama Sayyid Husin Ghulam al-Bukhari, seorang pedagang yang membawanya ke Kuala Terengganu, tetapi beberapa penulis memberi tahun 1899. Sebagian batu sudah patah, termasuk bagian yang memuat angka tahun. Karena itu tanggalnya menjadi bahan perdebatan. Sarjana Syed Muhammad Naquib al-Attas membaca tanggal Jumat 4 Rejab 702 H, yang sama dengan 22 Februari 1303. Sarjana lain menunjukkan bahwa kata untuk angka setelah tujuh ratus hilang, sehingga tahunnya bisa saja sampai 789 H atau sekitar 1387. Perbedaan ini penting, sebab tanggal yang lebih awal menjadikan Terengganu lebih tua daripada Melaka sebagai pusat Islam di Semenanjung. Asal-usul penguasa yang disebut juga tidak jelas. Ada yang menghubungkannya dengan pengaruh Pasai, ada pula yang menduga ia penguasa setempat di bawah pengaruh Majapahit atau Siam. Pada 2009 UNESCO memasukkan batu ini ke dalam daftar Memori Dunia. Sekarang batu aslinya disimpan di Muzium Negeri Terengganu. Isi batu juga memperlihatkan bahwa hukum Islam pada masa itu dijalankan bersama adat setempat. Perbedaan hukuman menurut kedudukan sosial, misalnya, lebih mirip aturan kerajaan Melayu daripada fikih yang berlaku di Timur Tengah. Bagi sejarawan, hal ini menunjukkan bahwa proses masuknya Islam ke Semenanjung berlangsung lewat penyesuaian, bukan pergantian mendadak.",
    },
    catatan: "Tahun pada batu rusak; bacaan 702 H (1303) paling sering dipakai, tetapi tahun hingga 789 H (1387) juga mungkin. Tahun penemuan disebut 1887 atau 1899.",
    sumber: ["Syed Muhammad Naquib al-Attas, The Correct Date of the Terengganu Inscription", "H.S. Paterson, An Early Malay Inscription from Trengganu, JMBRAS (1924)", "UNESCO Memory of the World Register, Batu Bersurat Terengganu (2009)", "Barbara Watson Andaya dan Leonard Y. Andaya, A History of Malaysia"],
    kuis: {
      tanya: "Mengapa Batu Bersurat Terengganu penting bagi sejarah Islam di Semenanjung?",
      pilihan: ["Batu itu memuat silsilah sultan Melaka", "Batu itu bukti tertulis tertua tentang Islam dalam bahasa Melayu di Semenanjung", "Batu itu ditulis dalam bahasa Arab murni", "Batu itu mencatat kedatangan Portugis"],
      benar: 1,
      penjelasan: "Batu Bersurat ditulis dalam bahasa Melayu berhuruf Jawi dan memuat hukum Islam. Itulah bukti tertulis tertua tentang Islam di Semenanjung.",
    },
    keputusan: {
      peran: "Penguasa di hulu Sungai Terengganu, sekitar 1303",
      situasi: "Kamu sudah memeluk Islam, dan para pedagang Muslim ramai singgah di negerimu. Kamu ingin rakyatmu tahu aturan baru yang berlaku, tetapi sebagian besar dari mereka belum mengenal istilah Arab.",
      pilihan: [
        { id: "a", teks: "Pahat aturan itu pada batu dalam bahasa Melayu dengan huruf Arab, dan gunakan kata-kata yang sudah dikenal rakyat.", konsekuensi: "Pilihan ini sesuai dengan Batu Bersurat. Aturanmu bisa dibaca dan dipahami, dan batunya bertahan sampai sekarang.", historis: true },
        { id: "b", teks: "Tulis aturan itu dalam bahasa Arab saja.", konsekuensi: "Ini skenario alternatif. Tulisanmu terlihat lebih sah bagi para ulama, tetapi rakyatmu tidak memahaminya." },
        { id: "c", teks: "Umumkan aturan itu secara lisan tanpa tulisan.", konsekuensi: "Ini skenario alternatif. Aturan cepat tersebar, tetapi mudah berubah dan tidak meninggalkan bukti." },
      ],
      hasilHistoris: "Penguasa Terengganu memahat aturan Islam pada batu dalam bahasa Melayu berhuruf Jawi. Batu itu ditemukan kembali pada akhir abad ke-19.",
    },
  },
  {
    id: "my-102", judul: "Sultan Bolkiah dan masa keemasan Brunei", tahun: "1485–1524",
    mulai: 1485, akhir: 1524, lokasi: { nama: "Kota Batu, Brunei", lat: 4.89, lng: 114.97, presisi: "kota" },
    kategori: "politik", moda: "jong",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d3/Bolkiah-tomb.jpg/500px-Bolkiah-tomb.jpg", alt: "Makam Sultan Bolkiah di Kota Batu, Brunei", sumber: "Bubbha at English Wikipedia via Wikimedia Commons · CC BY-SA 3.0" },
    ringkas: "Sultan Bolkiah, yang dikenang sebagai Nakhoda Ragam, memperluas pengaruh Brunei ke sepanjang pantai Kalimantan utara sampai Sulu dan Manila.",
    cerita: {
      L1: "Sultan Bolkiah memerintah Brunei kira-kira dari 1485 sampai 1524. Pada masanya pengaruh Brunei meluas ke sepanjang pantai utara Kalimantan, ke Kepulauan Sulu, dan sampai ke Manila di Luzon. Ia dikenang sebagai pelaut gagah dengan julukan Nakhoda Ragam. Makamnya di Kota Batu masih dikunjungi orang sampai sekarang. Pada masanya Brunei menjadi pelabuhan besar di Laut Tiongkok Selatan.",
      L2: "Setelah Melaka jatuh ke tangan Portugis pada 1511, banyak pedagang Muslim mencari pelabuhan lain. Brunei menjadi salah satu tujuan mereka, karena letaknya di jalur antara Selat Melaka, Tiongkok, dan Filipina. Sultan Bolkiah memanfaatkan keadaan ini. Ia menjalin hubungan dengan para penguasa Sulu melalui perkawinan, dan menurut tradisi ia menikahi seorang putri Sulu. Kerabat dan pengikutnya menetap di Manila, yang pada awal abad ke-16 diperintah raja-raja Muslim yang terkait dengan Brunei. Wilayah pengaruh Brunei terdiri dari pelabuhan dan muara sungai, bukan wilayah darat yang dijaga tentara. Para kepala setempat mengakui sultan dan mengirim hasil hutan, sedangkan sultan menjamin perlindungan dan perdagangan. Kisah-kisah tentang Nakhoda Ragam menggambarkannya berlayar ke banyak negeri, bermain musik, dan kembali membawa kekayaan. Syair Awang Semaun dan silsilah raja-raja Brunei menempatkannya sebagai sultan kelima. Masanya dianggap sebagai puncak kebesaran Brunei sebelum datangnya Spanyol. Hubungan ini bertahan sampai Spanyol datang ke Filipina pada paruh kedua abad ke-16. Pelabuhannya ramai oleh pedagang dari banyak negeri.",
      L3: "Hampir semua cerita tentang Bolkiah berasal dari silsilah raja dan tradisi lisan Brunei yang ditulis jauh kemudian. Batu Tarsilah, silsilah resmi kesultanan, baru dipahat pada abad ke-19. Karena itu tahun pemerintahannya hanya perkiraan, dan sebagian sejarawan memberi rentang yang berbeda. Kisah Nakhoda Ragam juga bercampur dengan legenda: ada versi yang menyebutnya berlayar sampai Jawa dan ada pula yang menceritakan kemampuan ajaibnya. Bukti dari luar Brunei lebih terbatas. Catatan Portugis dari awal abad ke-16 menyebut Brunei sebagai pelabuhan penting, dan Antonio Pigafetta mengunjunginya pada 1521, mungkin pada masa akhir Bolkiah. Sumber Spanyol tentang Manila pada 1570 menyebut hubungan kekerabatan raja-raja Manila dengan Brunei. Semua ini mendukung gambaran umum tentang pengaruh Brunei yang luas, tetapi tidak memastikan batas wilayahnya. Sejarawan modern seperti Robert Nicholl dan D.E. Brown mengingatkan bahwa kekuasaan Brunei lebih mirip jaringan hubungan dagang dan kekerabatan daripada kerajaan berbatas jelas. Gambaran wilayah luas di peta perlu dibaca dengan cara itu. Kenangan tentang Bolkiah juga dipakai pada masa modern sebagai lambang kebanggaan nasional. Sultan Brunei sekarang, Hassanal Bolkiah, memakai nama yang sama, dan kisah Nakhoda Ragam diajarkan di sekolah. Penggunaan sejarah seperti ini wajar bagi sebuah negara, tetapi membuat batas antara kisah lama dan fakta sejarah makin sulit dipisahkan. Pertanyaan seperti ini masih terbuka bagi penelitian baru.",
    },
    catatan: "Tahun pemerintahan Bolkiah hanya perkiraan dari silsilah. Luas wilayah pengaruh Brunei pada masanya berasal sebagian besar dari tradisi Brunei.",
    sumber: ["Batu Tarsilah (silsilah raja-raja Brunei)", "D.E. Brown, Brunei: The Structure and History of a Bornean Malay Sultanate", "Robert Nicholl (ed.), European Sources for the History of the Sultanate of Brunei in the Sixteenth Century", "Graham Saunders, A History of Brunei"],
    kuis: {
      tanya: "Dengan julukan apa Sultan Bolkiah dikenang dalam tradisi Brunei?",
      pilihan: ["Raja Laut", "Nakhoda Ragam", "Sultan Berdaulat", "Panglima Awang"],
      benar: 1,
      penjelasan: "Sultan Bolkiah dikenang sebagai Nakhoda Ragam, pelaut yang berlayar ke banyak negeri dan memperluas pengaruh Brunei.",
    },
    keputusan: {
      peran: "Sultan Bolkiah dari Brunei, sekitar 1512",
      situasi: "Melaka baru saja jatuh ke tangan Portugis, dan kapal-kapal pedagang Muslim mencari pelabuhan baru. Para penguasa Sulu dan Manila menawarkan persekutuan melalui perkawinan.",
      pilihan: [
        { id: "a", teks: "Menerima persekutuan itu dan membuka Brunei lebar-lebar bagi pedagang yang pindah dari Melaka.", konsekuensi: "Pilihan ini paling dekat dengan yang tercatat. Pengaruh Brunei meluas sampai Sulu dan Manila.", historis: true },
        { id: "b", teks: "Menyerang Portugis di Melaka untuk membantu sesama Muslim.", konsekuensi: "Ini skenario alternatif. Namamu harum, tetapi armadamu bisa hancur jauh dari rumah." },
        { id: "c", teks: "Menutup pelabuhan dari orang asing supaya tidak terseret konflik.", konsekuensi: "Ini skenario alternatif. Brunei aman, tetapi pedagang pindah ke pelabuhan saingan." },
      ],
      hasilHistoris: "Brunei menjadi tujuan pedagang Muslim setelah 1511. Pada masa Bolkiah pengaruhnya mencapai Sulu dan Manila melalui perkawinan dan perdagangan.",
    },
  },
  {
    id: "my-103", judul: "Pigafetta mengunjungi kota air Brunei", tahun: "1521",
    mulai: 1521, akhir: 1521, lokasi: { nama: "Brunei (kota di atas air)", lat: 4.89, lng: 114.94, presisi: "kota" },
    kategori: "diplomasi", moda: "kapal-eropa",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/94/Kampong_Ayer%2C_Brunei_in_January_2026_%28DSCF1416%29.jpg/500px-Kampong_Ayer%2C_Brunei_in_January_2026_%28DSCF1416%29.jpg", alt: "Kampong Ayer, permukiman di atas air di Brunei", sumber: "Yu Chu Chin via Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Sisa armada Magellan singgah di Brunei. Antonio Pigafetta menulis tentang gajah berhias sutra, kota di atas air, dan istana raja yang megah.",
    cerita: {
      L1: "Pada Juli 1521 dua kapal sisa armada Magellan berlabuh di Brunei. Magellan sendiri sudah tewas di Mactan. Antonio Pigafetta, penulis catatan pelayaran itu, diundang ke istana dengan menunggang gajah berhias sutra. Ia menggambarkan kota besar yang rumah-rumahnya berdiri di atas air dan raja yang dikelilingi pengawal. Catatannya menjadi gambaran Eropa pertama tentang Brunei.",
      L2: "Setelah Magellan terbunuh di Mactan pada April 1521, awak yang tersisa membakar satu kapal dan melanjutkan pelayaran dengan dua kapal, Trinidad dan Victoria. Mereka mencari Maluku dan singgah di Palawan, lalu di Brunei. Sultan mengirim perahu berhias untuk menjemput mereka. Pigafetta dan beberapa rekannya naik gajah ke istana, membawa hadiah berupa jubah beludru, kursi berlapis beludru, dan kain. Di istana mereka harus berbicara kepada raja melalui perantara dan sebuah lubang di dinding, sesuai adat. Pigafetta mencatat bahwa kota itu, kecuali rumah raja dan beberapa bangsawan, dibangun di atas air, dan ia menyebut jumlah dua puluh lima ribu rumah tangga. Ia juga menulis tentang uang tembaga Tiongkok, meriam perunggu, dan kapur barus. Kunjungan ini berakhir buruk. Orang Spanyol curiga ketika banyak perahu mendekat, lalu menyerang dan menyandera beberapa orang, termasuk putra raja Luzon. Mereka meninggalkan beberapa awak di darat dan berlayar pergi. Bagi Brunei, kejadian ini memberi pelajaran pertama tentang watak para pelaut Eropa.",
      L3: "Catatan Pigafetta, yang dikenal sebagai Relazione del primo viaggio intorno al mondo, adalah sumber yang sangat berharga tetapi harus dibaca dengan kritis. Ia menulisnya setelah kembali ke Eropa untuk dipersembahkan kepada para bangsawan, sehingga ia cenderung menonjolkan keajaiban dan kemegahan. Angka dua puluh lima ribu rumah tangga, misalnya, dianggap terlalu besar oleh banyak sejarawan. Mungkin ia salah paham, atau angka itu sudah berubah saat naskahnya disalin. Nama raja yang ia sebut, Siripada, kemungkinan besar adalah gelar Seri Paduka dan bukan nama pribadi. Karena itu tidak pasti apakah sultan yang ia temui adalah Bolkiah atau penggantinya. Catatan ini juga menunjukkan cara pandang orang Eropa terhadap Asia: kekaguman bercampur kecurigaan, dan kecurigaan itu cepat berubah menjadi kekerasan. Bagi Brunei, kunjungan ini adalah perkenalan pertama dengan kekuatan yang setengah abad kemudian akan menyerangnya. Robert Nicholl mengumpulkan catatan ini bersama sumber Portugis dan Spanyol lainnya, sehingga sejarawan bisa membandingkan berbagai kesaksian tentang Brunei abad ke-16. Pigafetta juga mencatat kata-kata dalam bahasa Melayu yang ia dengar selama pelayaran, dan daftar kata itu menjadi salah satu catatan tertulis awal tentang bahasa Melayu sebagai bahasa dagang. Daftar itu menunjukkan bahwa di pelabuhan-pelabuhan dari Filipina sampai Maluku, bahasa Melayu sudah dipakai untuk berkomunikasi antar bangsa. Daftar kata itu juga memperlihatkan pengaruh bahasa Arab dan Sanskerta dalam bahasa Melayu masa itu.",
    },
    catatan: "Angka 25.000 rumah tangga dari Pigafetta kemungkinan berlebihan. Identitas sultan yang ditemui tidak pasti.",
    sumber: ["Antonio Pigafetta, Relazione del primo viaggio intorno al mondo", "Robert Nicholl (ed.), European Sources for the History of the Sultanate of Brunei in the Sixteenth Century", "Laurence Bergreen, Over the Edge of the World", "Graham Saunders, A History of Brunei"],
    kuis: {
      tanya: "Apa yang paling mengesankan Pigafetta tentang kota Brunei?",
      pilihan: ["Tembok batunya yang tinggi", "Rumah-rumahnya yang dibangun di atas air", "Kuil-kuil Hindunya", "Benteng Portugisnya"],
      benar: 1,
      penjelasan: "Pigafetta mencatat bahwa hampir seluruh kota Brunei, kecuali rumah raja dan beberapa bangsawan, dibangun di atas air.",
    },
    keputusan: {
      peran: "Pembesar istana Brunei, Juli 1521",
      situasi: "Dua kapal asing berlabuh di muara. Awaknya mengaku utusan raja Spanyol, membawa hadiah, dan ingin membeli makanan serta mencari jalan ke Maluku. Kamu mendengar mereka baru bertempur di Mactan.",
      pilihan: [
        { id: "a", teks: "Menyambut mereka dengan upacara dan gajah, lalu mengamati gerak-gerik mereka dengan hati-hati.", konsekuensi: "Pilihan ini sesuai dengan catatan Pigafetta. Brunei menunjukkan kemegahannya, walaupun hubungan berakhir dengan ketegangan.", historis: true },
        { id: "b", teks: "Menolak mereka masuk ke kota.", konsekuensi: "Ini skenario alternatif. Brunei terhindar dari keributan, tetapi kehilangan kesempatan mengenal orang Eropa." },
        { id: "c", teks: "Menyerang kapal mereka selagi awaknya lemah.", konsekuensi: "Ini skenario alternatif. Kamu mungkin merebut kapal, tetapi bisa memancing balas dendam di kemudian hari." },
      ],
      hasilHistoris: "Brunei menyambut awak Magellan dengan upacara. Kunjungan berakhir dengan saling curiga dan penyanderaan oleh pihak Spanyol.",
    },
  },
  {
    id: "my-104", judul: "Putra-putra Sultan Mahmud mendirikan Johor dan Perak", tahun: "1528",
    mulai: 1528, akhir: 1528, lokasi: { nama: "Johor Lama dan lembah Sungai Perak", lat: 1.6, lng: 103.95, presisi: "kawasan" },
    kategori: "politik", moda: "perahu",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/The_Royal_Throne_of_Perak.jpg/500px-The_Royal_Throne_of_Perak.jpg", alt: "Singgahsana Kesultanan Perak", sumber: "Gryffindor via Wikimedia Commons · CC BY-SA 3.0" },
    ringkas: "Setelah sultan terakhir Melaka wafat di pengasingan, satu putranya mendirikan Kesultanan Johor dan putra lainnya menjadi sultan pertama Perak.",
    cerita: {
      L1: "Sultan Mahmud Syah, raja terakhir Melaka, wafat di Kampar pada 1528 setelah bertahun-tahun melawan Portugis. Putranya, Alauddin Riayat Syah II, membangun pusat baru di tepi Sungai Johor dan mendirikan Kesultanan Johor. Putranya yang lain, Muzaffar Syah, diundang penduduk Perak untuk menjadi raja mereka. Kedua kerajaan ini meneruskan tradisi Melaka. Keduanya berdiri pada tahun yang sama.",
      L2: "Ketika Portugis merebut Melaka pada 1511, Sultan Mahmud Syah lari ke pedalaman, lalu ke Pahang, dan akhirnya ke Bintan. Dari sana ia berulang kali menyerang Melaka. Pada 1526 Portugis menghancurkan Bintan, dan Mahmud menyingkir ke Kampar di Sumatra, tempat ia wafat dua tahun kemudian. Putranya yang menjadi ahli waris, Alauddin, membuka pemukiman di hulu Sungai Johor dan menjadikannya pusat kerajaan baru. Ia membawa alat kebesaran Melaka dan para pembesar istana, sehingga Johor menganggap dirinya penerus sah Melaka. Sementara itu orang-orang di lembah Sungai Perak, yang kaya timah tetapi tidak punya raja sendiri, meminta keturunan Melaka untuk memerintah mereka. Muzaffar, putra sulung Mahmud dari istri yang lain, menerima undangan itu dan menjadi sultan pertama Perak. Dengan begitu darah Melaka tersebar ke dua kerajaan. Pahang juga sudah diperintah kerabat raja Melaka sejak abad ke-15. Hubungan kekerabatan ini membuat ketiganya saling membantu, tetapi juga sering berebut pengaruh. Keturunan Muzaffar masih memerintah Perak sampai sekarang.",
      L3: "Kisah ini diceritakan dalam Sejarah Melayu dan Hikayat Misa Melayu, dua karya yang disusun untuk memuliakan raja-raja keturunan Melaka. Sejarah Melayu versi yang sering dipakai disunting di Johor pada 1612, sehingga cenderung menekankan bahwa Johor adalah pewaris utama. Menurut beberapa versi, Muzaffar sebenarnya putra sulung, tetapi tidak dipilih menjadi ahli waris karena ibunya berasal dari keluarga yang kurang berpengaruh. Hal ini menunjukkan bahwa perebutan takhta di istana ikut menentukan siapa yang pergi ke Perak. Tahun berdirinya kedua kerajaan juga tidak pasti. Tahun 1528 biasanya dipakai karena sama dengan wafatnya Mahmud, tetapi sumber lain menyebut Johor didirikan beberapa tahun sebelumnya, dan pusatnya berpindah-pindah, antara lain di Pekan Tua, Johor Lama, dan Batu Sawar. Tome Pires dan catatan Portugis lain memberi gambaran tentang perlawanan Mahmud dari sudut pandang musuhnya. Sejarawan seperti Leonard Andaya dan Richard Winstedt menggabungkan sumber-sumber ini, tetapi masih berbeda pendapat tentang urutan kejadiannya. Yang jelas, dari 1528 dunia Melayu di Semenanjung tidak lagi berpusat di satu kota. Kisah 1528 juga penting bagi Malaysia modern, sebab beberapa keluarga sultan di Semenanjung menelusuri silsilah mereka sampai ke Melaka. Silsilah itu memberi dasar bagi kedudukan para sultan sebagai pemimpin adat dan agama. Karena itu cara menceritakan peristiwa ini tidak pernah sepenuhnya lepas dari kepentingan istana yang masih ada hingga hari ini.",
    },
    catatan: "Tahun 1528 adalah tahun wafatnya Sultan Mahmud; tahun berdirinya Johor dan Perak berbeda di beberapa sumber. Titik di peta berada di Johor Lama.",
    sumber: ["Sejarah Melayu (Sulalatus Salatin), suntingan A. Samad Ahmad", "Hikayat Misa Melayu", "Leonard Y. Andaya, The Kingdom of Johor 1641–1728", "R.O. Winstedt, A History of Johore"],
    kuis: {
      tanya: "Siapa sultan pertama Perak?",
      pilihan: ["Alauddin Riayat Syah II", "Muzaffar Syah", "Iskandar Muda", "Raja Lumu"],
      benar: 1,
      penjelasan: "Muzaffar Syah, putra Sultan Mahmud Syah dari Melaka, diundang penduduk Perak menjadi sultan pertama mereka.",
    },
    keputusan: {
      peran: "Muzaffar, putra Sultan Mahmud Syah, 1528",
      situasi: "Ayahmu baru wafat di pengasingan dan adikmu dipilih menjadi ahli waris. Utusan dari lembah Sungai Perak datang dan meminta kamu menjadi raja mereka.",
      pilihan: [
        { id: "a", teks: "Menerima undangan itu dan berangkat ke Perak.", konsekuensi: "Pilihan ini sesuai dengan yang tercatat. Kamu menjadi sultan pertama Perak dan keturunanmu memerintah sampai sekarang.", historis: true },
        { id: "b", teks: "Tinggal dan menuntut takhta Johor.", konsekuensi: "Ini skenario alternatif. Istana bisa terpecah, dan Portugis memanfaatkan perpecahan itu." },
        { id: "c", teks: "Pergi ke Aceh untuk meminta bantuan merebut Melaka kembali.", konsekuensi: "Ini skenario alternatif. Kamu mungkin mendapat sekutu kuat, tetapi kehilangan kesempatan memiliki kerajaan sendiri." },
      ],
      hasilHistoris: "Muzaffar menjadi sultan pertama Perak dan adiknya Alauddin mendirikan Johor. Keduanya meneruskan adat dan alat kebesaran Melaka.",
    },
  },
  {
    id: "my-105", judul: "Perang Kastila: Spanyol menyerang Brunei", tahun: "1578",
    mulai: 1578, akhir: 1578, lokasi: { nama: "Kota Batu, Brunei", lat: 4.89, lng: 114.97, presisi: "kota" },
    kategori: "perang", moda: "kapal-eropa",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5b/Boats_Beside_the_Brunei_river.jpg/500px-Boats_Beside_the_Brunei_river.jpg", alt: "Perahu di Sungai Brunei", sumber: "Kurun via Wikimedia Commons · CC BY-SA 3.0" },
    ringkas: "Gubernur Spanyol di Manila, Francisco de Sande, menyerang dan menduduki ibu kota Brunei, tetapi wabah memaksa pasukannya mundur setelah sekitar tujuh puluh hari.",
    cerita: {
      L1: "Pada April 1578 armada Spanyol dari Manila di bawah Gubernur Francisco de Sande menyerang Brunei. Dua bangsawan Brunei yang berselisih dengan sultan memihak Spanyol. Pasukan Spanyol merebut ibu kota dan membakar masjid besar, sementara Sultan Saiful Rijal mundur ke pedalaman. Setelah sekitar tujuh puluh hari, wabah penyakit menyerang orang Spanyol dan mereka pulang ke Manila.",
      L2: "Sejak Spanyol merebut Manila pada 1571, Brunei kehilangan pengaruhnya di Luzon. Spanyol memandang Brunei sebagai pusat Islam yang menyebarkan agama ke Filipina dan mendukung perlawanan terhadap mereka. Francisco de Sande menulis surat kepada Sultan Saiful Rijal dan menuntut agar Brunei menghentikan dakwah, mengizinkan misionaris Katolik, dan tunduk kepada raja Spanyol. Sultan menolak. Pada saat yang sama, dua bangsawan Brunei, Pengiran Seri Lela dan Pengiran Seri Ratna, sedang berselisih dengan saudara sultan tentang takhta. Mereka pergi ke Manila dan menawarkan bantuan. Armada Spanyol, yang terdiri dari puluhan kapal dengan ratusan prajurit Spanyol dan ribuan prajurit Filipina, tiba di Brunei pada April 1578. Setelah pertempuran di laut dan di muara, mereka masuk ke kota. Pasukan Brunei mundur ke Jerudong dan pedalaman, sementara Spanyol menjarah dan membakar masjid. Namun pada Juni wabah kolera atau disentri menyerang pasukan pendudukan, dan De Sande memutuskan pulang. Sebelum pergi, Spanyol mengangkat Pengiran Seri Lela sebagai penguasa, tetapi kedudukannya tidak bertahan setelah pasukan asing itu pergi.",
      L3: "Perang ini dicatat dari dua sudut pandang yang sangat berbeda. Sumber Spanyol, terutama surat dan laporan De Sande kepada raja Felipe II, menggambarkan perang sebagai kemenangan besar dan menjelaskan mundurnya pasukan sebagai keputusan karena penyakit. Sumber Brunei, yang sebagian besar berupa tradisi lisan dan Syair Awang Semaun, memberi tempat penting kepada Pengiran Bendahara Sakam, yang memimpin perlawanan dan memaksa Spanyol pergi. Dalam ingatan Brunei, Spanyol diusir, bukan sekadar mundur. Sejarawan modern seperti Robert Nicholl menekankan bahwa kedua penjelasan bisa sama-sama benar: wabah melemahkan Spanyol, dan perlawanan Brunei membuat pendudukan tidak mungkin dipertahankan. Peran Pengiran Seri Lela juga dinilai berbeda. Bagi sebagian orang ia pengkhianat, tetapi bagi yang lain ia contoh bagaimana perselisihan istana dimanfaatkan kekuatan asing, seperti yang terjadi di banyak kerajaan Nusantara. Perang ini membuat Brunei kehilangan sebagian wilayahnya di Filipina dan menandai batas antara wilayah Spanyol yang Katolik di utara dan wilayah Muslim di selatan, batas yang masih terasa sampai sekarang di Mindanao dan Sulu. Di Brunei sekarang, perang ini dikenang sebagai bukti bahwa kerajaan kecil mampu bertahan menghadapi kekuatan besar. Penulis Spanyol pada masa yang sama justru melihatnya sebagai bagian dari perang suci melawan Islam. Dua cara mengenang itu menunjukkan betapa berbedanya arti satu peristiwa bagi pihak-pihak yang terlibat.",
    },
    catatan: "Jumlah pasukan dan kapal berbeda antar sumber. Peran Pengiran Bendahara Sakam terutama berasal dari tradisi Brunei.",
    sumber: ["Surat-surat Francisco de Sande kepada Felipe II, dalam Blair dan Robertson, The Philippine Islands 1493–1898, jilid 4", "Robert Nicholl (ed.), European Sources for the History of the Sultanate of Brunei in the Sixteenth Century", "Graham Saunders, A History of Brunei", "Syair Awang Semaun"],
    kuis: {
      tanya: "Mengapa pasukan Spanyol meninggalkan Brunei setelah sekitar tujuh puluh hari pada 1578?",
      pilihan: ["Sultan Brunei membayar tebusan besar", "Wabah penyakit menyerang pasukan mereka", "Armada Portugis datang membantu Brunei", "Raja Spanyol memerintahkan mereka pulang"],
      benar: 1,
      penjelasan: "Wabah penyakit, mungkin kolera atau disentri, menyerang pasukan Spanyol. Perlawanan Brunei juga membuat pendudukan sulit dipertahankan.",
    },
    keputusan: {
      peran: "Sultan Saiful Rijal dari Brunei, awal 1578",
      situasi: "Gubernur Spanyol di Manila menuntut agar kamu menghentikan dakwah Islam di Filipina dan tunduk kepada raja Spanyol. Dua bangsawanmu sudah lari ke Manila dan memihak musuh.",
      pilihan: [
        { id: "a", teks: "Menolak tuntutan itu dan bersiap mempertahankan negeri.", konsekuensi: "Pilihan ini sesuai dengan yang terjadi. Ibu kotamu sempat diduduki, tetapi Spanyol tidak mampu bertahan dan pergi.", historis: true },
        { id: "b", teks: "Menerima tuntutan Spanyol supaya kota tidak diserang.", konsekuensi: "Ini skenario alternatif. Kota selamat, tetapi Brunei kehilangan kedaulatan dan dukungan rakyat." },
        { id: "c", teks: "Mengirim utusan ke Manila untuk menawarkan perdagangan bebas sebagai ganti perdamaian.", konsekuensi: "Ini skenario alternatif. Mungkin perang tertunda, tetapi Spanyol tetap ingin menghentikan dakwah." },
      ],
      hasilHistoris: "Sultan menolak tuntutan Spanyol. Ibu kota Brunei diduduki dan masjid dibakar, tetapi pasukan Spanyol mundur pada Juni 1578.",
    },
  },
  {
    id: "my-106", judul: "Ratu Hijau dan masa makmur Patani", tahun: "1584–1616",
    mulai: 1584, akhir: 1616, lokasi: { nama: "Patani, pantai timur Semenanjung", lat: 6.87, lng: 101.25, presisi: "kota" },
    kategori: "perdagangan", moda: "jong",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Raja_Hijau%2C_Optocht_van_de_koningin_van_Pattani%2C_1602_Afteeckeninghe_hoe_de_Coninginne_van_Patana_uyt_rijdt%2C_haer_te_vermaecken%2C_RP-P-OB-75.416.jpg/500px-Raja_Hijau%2C_Optocht_van_de_koningin_van_Pattani%2C_1602_Afteeckeninghe_hoe_de_Coninginne_van_Patana_uyt_rijdt%2C_haer_te_vermaecken%2C_RP-P-OB-75.416.jpg", alt: "Arak-arakan Ratu Patani dalam gambar Belanda tahun 1602", sumber: "Rijksmuseum via Wikimedia Commons · CC0" },
    ringkas: "Patani diperintah empat ratu berturut-turut. Pada masa ratu pertama, Ratu Hijau, pelabuhannya ramai disinggahi kapal Tiongkok, Jepang, Belanda, dan Inggris.",
    cerita: {
      L1: "Pada 1584 seorang perempuan naik takhta di Patani dan dikenal sebagai Ratu Hijau. Ia adalah yang pertama dari empat ratu yang memerintah Patani selama lebih dari seratus tahun. Pada masanya Patani menjadi pelabuhan yang ramai disinggahi kapal dari Tiongkok, Jepang, Siam, Belanda, dan Inggris. Patani juga dikenal dengan meriam-meriam besarnya.",
      L2: "Setelah beberapa raja Patani tewas dalam perebutan takhta, para pembesar istana mengangkat putri sulung sultan sebagai penguasa. Ratu Hijau memerintah bersama para menteri, dan keadaan ini justru membuat Patani lebih tenang. Letaknya di pantai timur Semenanjung, di antara Siam, Tiongkok, dan Selat Melaka, menjadikannya tempat bertemunya banyak pedagang. Jung Tiongkok membawa sutra dan porselen, kapal Jepang membawa perak, dan pedagang Melayu membawa lada dan hasil hutan. Pada 1602 VOC membuka kantor dagang di Patani, dan sepuluh tahun kemudian Kompeni Inggris juga datang. Ratu menjaga hubungan baik dengan Siam dengan mengirim bunga emas, tanda hormat yang lazim di antara kerajaan Melayu di utara. Untuk menjaga keamanan, Patani memiliki meriam besar yang konon dituang oleh pengrajin Tionghoa. Setelah Ratu Hijau wafat pada 1616, adiknya Ratu Biru naik takhta, kemudian Ratu Ungu dan Ratu Kuning. Masa keempat ratu ini dikenang sebagai zaman keemasan Patani. Hasil pajak dari kapal-kapal itu membuat istana kaya dan mampu membangun pertahanan.",
      L3: "Sumber utama tentang masa ini adalah Hikayat Patani, yang disusun beberapa generasi kemudian, dan catatan para pedagang Belanda dan Inggris yang tinggal di sana. Peter Floris dari Kompeni Inggris, misalnya, menulis tentang upacara istana dan tentang ratu yang sudah tua tetapi dihormati. Catatan Eropa cenderung menekankan perdagangan dan sering mengeluhkan pajak dan hadiah yang harus dibayar. Hikayat Patani lebih menekankan silsilah dan peristiwa istana. Kedua jenis sumber ini saling melengkapi, tetapi sama-sama tidak lengkap. Nama keempat ratu, Hijau, Biru, Ungu, dan Kuning, adalah nama julukan, dan tahun pemerintahan mereka berbeda sedikit antar sumber. Kisah tentang meriam Patani, termasuk nama pengrajinnya, juga bercampur dengan legenda. Sejarawan seperti Anthony Reid menjadikan Patani sebagai contoh bahwa pada abad ke-16 dan ke-17 beberapa kerajaan Asia Tenggara dipimpin perempuan, seperti Aceh pada abad ke-17. Ia berpendapat bahwa ratu kadang dipilih karena para pedagang dan pembesar lebih menyukai penguasa yang tidak terlalu suka berperang. Pendapat ini menarik, tetapi masih diperdebatkan. Patani pada masa ini juga menjadi pusat pembelajaran Islam di pantai timur, dan tradisi itu bertahan sampai abad ke-19 ketika ulama Patani seperti Daud al-Fatani menulis kitab-kitab yang dibaca di seluruh dunia Melayu. Akar tradisi ilmu itu sering ditelusuri sampai ke masa makmur di bawah para ratu.",
    },
    catatan: "Tahun pemerintahan keempat ratu sedikit berbeda antar sumber. Kisah pengrajin meriam Patani bercampur dengan legenda.",
    sumber: ["Hikayat Patani, suntingan A. Teeuw dan D.K. Wyatt", "Peter Floris, His Voyage to the East Indies in the Globe 1611–1615", "Anthony Reid, Southeast Asia in the Age of Commerce 1450–1680", "Francis R. Bradley, Forging Islamic Power and Place"],
    kuis: {
      tanya: "Siapa yang membuka kantor dagang di Patani pada 1602?",
      pilihan: ["Portugis", "VOC (Belanda)", "Spanyol", "Prancis"],
      benar: 1,
      penjelasan: "VOC membuka kantor dagang di Patani pada 1602, dan Kompeni Inggris menyusul pada 1612.",
    },
    keputusan: {
      peran: "Ratu Hijau dari Patani, 1602",
      situasi: "Kapal-kapal VOC tiba dan meminta izin membuka kantor dagang. Pedagang Portugis dan Jepang yang sudah lama berdagang di Patani khawatir kehilangan keuntungan.",
      pilihan: [
        { id: "a", teks: "Mengizinkan VOC membuka kantor dagang dengan pajak dan hadiah yang ditentukan istana.", konsekuensi: "Pilihan ini sesuai dengan yang tercatat. Patani makin ramai dan istana mendapat pemasukan dari banyak pihak.", historis: true },
        { id: "b", teks: "Menolak VOC demi menjaga pedagang lama.", konsekuensi: "Ini skenario alternatif. Pedagang lama tenang, tetapi VOC bisa memilih pelabuhan saingan." },
        { id: "c", teks: "Memberi VOC hak dagang tunggal.", konsekuensi: "Ini skenario alternatif. Kamu mendapat sekutu kuat, tetapi pedagang lain pergi dan VOC makin berkuasa." },
      ],
      hasilHistoris: "Ratu Hijau mengizinkan VOC dan kemudian Kompeni Inggris berdagang di Patani. Pelabuhannya terbuka bagi banyak bangsa.",
    },
  },
  {
    id: "my-107", judul: "Portugis menghancurkan Johor Lama", tahun: "1587",
    mulai: 1587, akhir: 1587, lokasi: { nama: "Johor Lama (Kota Batu), Sungai Johor", lat: 1.55, lng: 104.03, presisi: "situs" },
    kategori: "perang", moda: "kapal-eropa",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Johor_Lama.JPG/500px-Johor_Lama.JPG", alt: "Situs Johor Lama di tepi Sungai Johor", sumber: "Chongkian via Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Setelah Johor mengepung Melaka, armada Portugis di bawah Paulo de Lima Pereira menyerang balik dan menghancurkan ibu kota Johor Lama.",
    cerita: {
      L1: "Pada 1586 Johor mengepung Melaka yang dikuasai Portugis. Portugis membalas. Pada Agustus 1587 armada di bawah Paulo de Lima Pereira berlayar ke Sungai Johor, menembus pertahanan, dan merebut Johor Lama. Kota itu dijarah dan dibakar, dan ratusan meriam dirampas. Sultan Johor menyingkir ke hulu dan kemudian membangun ibu kota baru di Batu Sawar.",
      L2: "Selama abad ke-16 Johor, Aceh, dan Portugis saling berperang dalam persaingan tiga pihak. Johor dan Aceh sama-sama ingin menguasai Selat Melaka, tetapi juga saling bermusuhan. Pada 1586 Sultan Ali Jalla Abdul Jalil Syah II merasa cukup kuat untuk mengepung Melaka. Pasukannya memotong jalur makanan ke kota, sehingga Portugis kelaparan. Portugis meminta bantuan Goa, dan pada pertengahan 1587 datang armada yang dipimpin Paulo de Lima Pereira. Johor Lama terletak di tebing Sungai Johor dan dilindungi kubu tanah, pagar kayu, serta banyak meriam. Pasukan Portugis memasuki sungai, membongkar rintangan, dan menyerang kubu pada 15 Agustus. Setelah pertempuran sengit, pertahanan Johor runtuh. Portugis membakar kota, merampas meriam, dan merusak kapal-kapal di tepi sungai. Sultan dan rakyatnya mundur ke hulu. Kehancuran ini mengakhiri ancaman Johor terhadap Melaka untuk sementara, tetapi Johor bangkit lagi dengan ibu kota baru di Batu Sawar. Bagi Portugis, kemenangan ini dirayakan di Goa sebagai bukti bahwa Melaka masih bisa dipertahankan.",
      L3: "Peristiwa ini terutama diketahui dari kronik Portugis, seperti karya Diogo do Couto, yang menulis dengan nada memuji kemenangan bangsanya. Kronik itu memberi angka-angka besar, misalnya jumlah meriam yang dirampas dan jumlah korban di pihak Johor, yang sulit diperiksa. Sumber Melayu hampir tidak membicarakan peristiwa ini secara rinci, sehingga sejarawan tidak tahu banyak tentang bagaimana orang Johor sendiri mengingatnya. Situs Johor Lama sekarang berada di Kota Tinggi dan menjadi tempat penggalian arkeologi. Para arkeolog menemukan sisa kubu tanah, pecahan keramik Tiongkok, dan makam, yang menunjukkan bahwa kota itu pernah ramai. Penggalian ini membantu menguji cerita Portugis. Sejarawan seperti Leonard Andaya dan Peter Borschberg menekankan bahwa peristiwa 1587 harus dilihat dalam persaingan Johor, Aceh, dan Portugis. Kekalahan Johor tidak menghentikan perannya. Johor kemudian bersekutu dengan Belanda dan ikut menaklukkan Melaka pada 1641. Peristiwa 1587 juga memperlihatkan bahwa kota-kota Melayu yang terbuat dari kayu sangat rentan terhadap serangan meriam Eropa. Kini kawasan Johor Lama dirawat sebagai situs sejarah, dengan museum kecil dan sisa kubu yang bisa dikunjungi. Penggalian yang lebih lengkap masih diperlukan untuk mengetahui seberapa besar kota itu sebelum dihancurkan, dan bagaimana penduduknya membangun kembali kehidupan di tempat-tempat baru di sepanjang Sungai Johor. Temuan dari penggalian itu juga bisa menunjukkan apakah kota dibangun kembali setelah 1587 atau benar-benar ditinggalkan.",
    },
    catatan: "Jumlah meriam yang dirampas dan korban berasal dari kronik Portugis yang cenderung membesar-besarkan.",
    sumber: ["Diogo do Couto, Da Asia, Decada X", "Leonard Y. Andaya, The Kingdom of Johor 1641–1728", "Peter Borschberg, The Singapore and Melaka Straits", "R.O. Winstedt, A History of Johore"],
    kuis: {
      tanya: "Apa yang mendorong Portugis menyerang Johor Lama pada 1587?",
      pilihan: ["Johor menolak menjual lada", "Johor sebelumnya mengepung Melaka", "Johor bersekutu dengan Spanyol", "Sultan Johor menawan pedagang Portugis"],
      benar: 1,
      penjelasan: "Pada 1586 Johor mengepung Melaka dan memotong jalur makanannya. Portugis membalas dengan menyerang ibu kota Johor.",
    },
    keputusan: {
      peran: "Sultan Ali Jalla Abdul Jalil Syah II dari Johor, Agustus 1587",
      situasi: "Armada Portugis sudah masuk ke Sungai Johor dan membongkar rintangan. Kubu Johor Lama penuh meriam, tetapi musuh membawa pasukan yang berpengalaman.",
      pilihan: [
        { id: "a", teks: "Bertahan di kubu dan melawan sekuat tenaga.", konsekuensi: "Pilihan ini sesuai dengan yang terjadi. Pertahanan runtuh, tetapi kamu dan rakyatmu bisa mundur ke hulu dan membangun lagi.", historis: true },
        { id: "b", teks: "Mengosongkan kota sebelum musuh tiba.", konsekuensi: "Ini skenario alternatif. Banyak nyawa selamat, tetapi meriam dan harta jatuh ke tangan Portugis tanpa perlawanan." },
        { id: "c", teks: "Meminta damai dan menyerahkan meriam.", konsekuensi: "Ini skenario alternatif. Kota selamat, tetapi Johor kehilangan kekuatan dan kehormatan." },
      ],
      hasilHistoris: "Johor Lama jatuh pada Agustus 1587. Sultan menyingkir ke hulu dan kemudian membangun ibu kota baru di Batu Sawar.",
    },
  },
  {
    id: "my-108", judul: "Aceh menghancurkan Batu Sawar dan menawan sultan Johor", tahun: "1613",
    mulai: 1613, akhir: 1613, lokasi: { nama: "Batu Sawar, Sungai Johor", lat: 1.72, lng: 103.93, presisi: "situs" },
    kategori: "perang", moda: "jong",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e4/Letter_to_James_I_from_Sultan_Iskandar_Muda_of_Aceh_in_1615.jpg/500px-Letter_to_James_I_from_Sultan_Iskandar_Muda_of_Aceh_in_1615.jpg", alt: "Surat Sultan Iskandar Muda kepada Raja James I dari Inggris, 1615", sumber: "Bodleian Libraries, University of Oxford via Wikimedia Commons · CC BY 4.0" },
    ringkas: "Armada Sultan Iskandar Muda dari Aceh menyerang Batu Sawar, membakar kota, dan membawa Sultan Alauddin Riayat Syah III beserta keluarganya ke Aceh.",
    cerita: {
      L1: "Pada 1613 armada Aceh di bawah perintah Sultan Iskandar Muda menyerang Batu Sawar, ibu kota Johor. Setelah pengepungan, kota itu jatuh dan dibakar. Sultan Alauddin Riayat Syah III, adiknya Raja Bongsu, dan para pembesar istana dibawa ke Aceh sebagai tawanan. Para pedagang Belanda di Batu Sawar juga ikut ditawan. Johor untuk sementara menjadi bawahan Aceh.",
      L2: "Iskandar Muda naik takhta di Aceh pada 1607 dan ingin menguasai seluruh perdagangan lada di Selat Melaka. Johor adalah saingan utamanya, apalagi Johor sudah bersekutu dengan VOC sejak 1606 untuk melawan Portugis. Pada pertengahan 1613 armada Aceh yang besar tiba di Sungai Johor. Batu Sawar dikepung selama hampir sebulan sebelum jatuh. Pasukan Aceh membakar kota dan membawa banyak orang ke Aceh, termasuk sultan dan kerabatnya. Raja Bongsu, adik sultan, diperlakukan dengan baik. Ia dinikahkan dengan saudara perempuan Iskandar Muda dan dikembalikan ke Johor sebagai sultan dengan gelar Abdullah Maayat Syah, dengan harapan ia akan setia kepada Aceh. Namun tidak lama kemudian Abdullah berdamai dengan Portugis dan memutuskan hubungan dengan Aceh. Iskandar Muda marah dan pada 1615 kembali menyerang. Abdullah terpaksa menyingkir ke Lingga dan kemudian ke pulau-pulau di selatan. Serangan ini menunjukkan betapa rapuhnya kerajaan-kerajaan Melayu di tengah persaingan antara Aceh, Johor, dan Portugis. Bagi para pedagang di Selat Melaka, serangan ini menunjukkan bahwa Aceh kini menjadi kekuatan laut yang harus diperhitungkan.",
      L3: "Peristiwa 1613 dicatat dalam Hikayat Aceh dan Bustanus Salatin, karya yang disusun untuk memuliakan Iskandar Muda, serta dalam laporan VOC yang mengkhawatirkan nasib pedagangnya. Kedua jenis sumber ini punya kepentingan berbeda: sumber Aceh menonjolkan kebesaran sultan, sementara sumber Belanda mencatat kerugian dan perubahan sekutu. Sumber Johor sendiri hampir tidak membicarakannya. Menariknya, Sejarah Melayu versi yang terkenal disebutkan dalam pendahuluannya disusun di Johor pada 1612, tepat setahun sebelum Batu Sawar jatuh. Sebagian sejarawan menduga naskah itu atau penyusunnya, Tun Seri Lanang, ikut dibawa ke Aceh, dan Tun Seri Lanang memang kemudian menjadi pembesar di Aceh. Dugaan ini menarik tetapi belum pasti. Sejarawan seperti Denys Lombard dan Leonard Andaya menempatkan serangan ini dalam rangkaian ekspedisi Iskandar Muda ke Pahang, Kedah, dan Perak. Mereka melihatnya sebagai usaha membangun kekuasaan laut, tetapi juga sebagai cara memindahkan penduduk dan pengrajin ke Aceh. Kekuasaan Aceh atas Johor tidak bertahan lama, tetapi meninggalkan luka dalam hubungan kedua kerajaan. Bagi sejarah Johor, masa sesudah 1613 adalah masa berpindah-pindah, dengan sultan yang hidup di pulau-pulau Riau dan Lingga. Keadaan ini baru berubah setelah kekuatan Aceh melemah sesudah wafatnya Iskandar Muda pada 1636, dan Johor bersekutu dengan VOC untuk merebut Melaka dari Portugis. Persekutuan baru itu mengubah peta kekuasaan di Selat Melaka untuk seabad berikutnya.",
    },
    catatan: "Jumlah kapal dan tawanan berbeda antar sumber. Hubungan antara jatuhnya Batu Sawar dan nasib naskah Sejarah Melayu masih dugaan.",
    sumber: ["Hikayat Aceh", "Nuruddin ar-Raniri, Bustanus Salatin", "Denys Lombard, Kerajaan Aceh Zaman Sultan Iskandar Muda (1607–1636)", "Leonard Y. Andaya, The Kingdom of Johor 1641–1728"],
    kuis: {
      tanya: "Apa yang dilakukan Iskandar Muda terhadap Raja Bongsu, adik sultan Johor, setelah 1613?",
      pilihan: ["Menghukum matinya", "Menikahkannya dengan saudara perempuannya dan mengembalikannya sebagai sultan Johor", "Menjadikannya laksamana Aceh", "Mengasingkannya ke Pahang"],
      benar: 1,
      penjelasan: "Raja Bongsu dinikahkan dengan saudara perempuan Iskandar Muda dan dikembalikan ke Johor sebagai Sultan Abdullah Maayat Syah.",
    },
    keputusan: {
      peran: "Raja Bongsu di istana Aceh, 1614",
      situasi: "Kamu tawanan di Aceh, tetapi Iskandar Muda menawarkan pernikahan dengan saudara perempuannya dan takhta Johor, asalkan kamu setia kepadanya.",
      pilihan: [
        { id: "a", teks: "Menerima tawaran itu dan kembali ke Johor sebagai sultan.", konsekuensi: "Pilihan ini sesuai dengan yang tercatat. Kamu menjadi sultan, tetapi tekanan untuk memilih antara Aceh dan Portugis segera datang.", historis: true },
        { id: "b", teks: "Menolak dan tetap menjadi tawanan.", konsekuensi: "Ini skenario alternatif. Kehormatanmu terjaga, tetapi Johor dipimpin orang lain pilihan Aceh." },
        { id: "c", teks: "Pura-pura setuju lalu meminta bantuan VOC untuk melawan Aceh.", konsekuensi: "Ini skenario alternatif. VOC belum cukup kuat di Selat Melaka, dan Aceh bisa menyerang lagi." },
      ],
      hasilHistoris: "Raja Bongsu kembali ke Johor sebagai Sultan Abdullah Maayat Syah. Ia kemudian berdamai dengan Portugis, dan Aceh menyerangnya lagi pada 1615.",
    },
  },
];
