import type { Era, SejarahEvent } from "../types";

/* Peristiwa era awal (800–1200), sebelum era 1. Isi belum ditinjau sejarawan; periksa sumber sebelum dipakai mengajar.
   Banyak tahun berasal dari pembacaan prasasti yang masih diperdebatkan. mulai/akhir adalah rentang tampil di peta. */
export const ERA0: Era = { id: "era-0", nama: "Dari Borobudur ke Kadiri", mulai: 800, akhir: 1200, tahunAwal: 860 };

export const EVENTS0: SejarahEvent[] = [
  {
    id: "evt0-001",
    judul: "Borobudur dirampungkan pada masa Wangsa Syailendra",
    tahun: "sekitar 825",
    mulai: 800,
    akhir: 850,
    lokasi: { nama: "Magelang, Jawa Tengah", lat: -7.608, lng: 110.204, presisi: "situs" },
    kategori: "budaya",
    penting: true,
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Borobudur-Nothwest-view.jpg/960px-Borobudur-Nothwest-view.jpg", alt: "Candi Borobudur dilihat dari arah barat laut", sumber: "Wikimedia Commons · Public domain" },
    ringkas: "Candi Buddha terbesar di dunia berdiri di Dataran Kedu setelah dibangun bertahap selama puluhan tahun.",
    cerita: {
      L1: "Di Dataran Kedu, Jawa Tengah, para penguasa Wangsa Syailendra membangun candi Buddha yang sangat besar, yaitu Borobudur. Pembangunannya berlangsung puluhan tahun dan diperkirakan rampung sekitar tahun 825. Dindingnya penuh pahatan cerita, dan di bagian atas terdapat 72 stupa berlubang yang mengelilingi satu stupa besar. Peziarah berjalan mengitari candi sambil membaca ajaran Buddha lewat gambar batu.",
      L2: "Borobudur dibangun di atas bukit alami yang dipotong, diurug, lalu dilapisi batu andesit dari sungai-sungai di sekitarnya. Para ahli memperkirakan pekerjaan dimulai sekitar tahun 780 dan berlangsung dalam beberapa tahap sampai sekitar 830. Rancangannya sempat berubah di tengah jalan. Kaki candi yang sudah dihiasi 160 panel relief ditutup kembali dengan susunan batu tebal, kemungkinan besar supaya bangunan di atas bukit itu tidak melorot. Relief yang tertutup itu menggambarkan Karmawibhangga, yaitu hukum sebab dan akibat dari perbuatan manusia. Di atasnya terdapat lorong-lorong bertingkat yang memuat kisah hidup Buddha, cerita kelahiran-kelahirannya yang terdahulu, dan perjalanan Sudhana mencari kebijaksanaan. Semakin ke atas, hiasannya semakin sederhana. Tiga teras melingkar di puncak hanya berisi stupa berlubang dengan arca Buddha di dalamnya. Susunan ini sering dibaca sebagai perjalanan dari dunia yang penuh keinginan menuju ketenangan tanpa bentuk. Pekerjaan sebesar ini membutuhkan pemahat, pengangkut batu, juru hitung, pendeta, dan petani yang menyediakan makanan. Kesuburan tanah Kedu, yang diapit Gunung Merapi, Sumbing, dan Sindoro, membuat surplus beras memungkinkan. Tidak ada bukti bahwa pekerjanya budak. Bentuk kerja bakti untuk penguasa dan bangunan suci lebih sering dikemukakan, meskipun rinciannya tidak tercatat. Nama raja yang memulai pembangunan juga tidak ditulis di candi itu. Prasasti Karangtengah dari tahun 824 menyebut Raja Samaratungga dan putrinya, Pramodawardhani, yang meresmikan sebuah bangunan suci. Banyak penulis mengaitkannya dengan Borobudur atau candi di dekatnya. Dua candi lain, Pawon dan Mendut, terletak hampir segaris dengan Borobudur, sehingga ketiganya diduga dipakai dalam satu rangkaian upacara. Relief Borobudur juga menyimpan gambaran kehidupan sehari-hari pada masanya, mulai dari rumah panggung, pasar, alat musik, sampai kapal bercadik. Karena itu candi ini menjadi sumber penting bagi pengetahuan tentang masyarakat Jawa abad ke-8 dan ke-9. Para pemahat diperkirakan bekerja dari bagian bawah ke atas, sehingga setiap tingkat harus selesai sebelum tingkat di atasnya dapat dibuat. Pengerjaan seperti itu membutuhkan perencanaan rapi tentang jumlah batu, urutan pemasangan, dan pembuangan air hujan yang mengalir dari teras-teras.",
      L3: "Borobudur tidak memiliki prasasti pendirian yang menyebut namanya dengan jelas, sehingga hampir semua keterangan tentang pendirinya merupakan hasil penafsiran. Penanggalan terutama bertumpu pada bentuk huruf tulisan pendek di kaki candi yang tertutup, pada gaya pahatan, dan pada perbandingan dengan prasasti bertanggal. Arsitek Prancis Jacques Dumarçay, yang meneliti susunan batunya, membagi pembangunan menjadi lima tahap antara sekitar 780 dan 830-an. Pembagian itu banyak diikuti, tetapi batas tahunnya tetap perkiraan. J.G. de Casparis mengajukan bahwa Borobudur sama dengan bangunan bernama Bhumisambhara yang disebut dalam Prasasti Sri Kahulunan dari tahun 842. Pendapat ini menarik karena cocok dengan bentuk candi yang bertingkat, tetapi tidak semua ahli menerimanya, sebab prasasti itu tidak menyebut lokasi secara pasti. Makna keseluruhan bangunan juga diperdebatkan. Sebagian peneliti melihat Borobudur sebagai stupa, sebagian sebagai mandala, dan sebagian lagi sebagai gambaran Gunung Meru. Pembagian tiga dunia, yaitu Kamadhatu, Rupadhatu, dan Arupadhatu, sangat populer dalam buku pelajaran, padahal penerapannya pada Borobudur merupakan usulan sarjana abad ke-20 dan tidak tertulis di candi. Hubungan antara pendukung Buddha dan Hindu pada masa itu pun ditafsirkan berbeda. Teori lama menggambarkan dua wangsa yang bersaing, Syailendra yang Buddha dan Sanjaya yang Hindu. Penelitian yang lebih baru, terutama setelah ditemukannya Prasasti Wanua Tengah III, cenderung melihat satu lingkungan penguasa dengan pilihan keagamaan yang dapat berganti dari satu raja ke raja berikutnya. Sebab Borobudur ditinggalkan juga belum pasti. Letusan Merapi, perpindahan pusat kekuasaan ke timur, dan perubahan agama sering disebut, tetapi tidak satu pun terbukti sebagai penyebab tunggal. Candi itu juga tidak sepenuhnya dilupakan, karena naskah Jawa dari abad ke-18 masih menyebut tempat tersebut. Perhatian dunia muncul setelah Thomas Stamford Raffles memerintahkan pembersihannya pada 1814. Kaki candi yang tersembunyi baru diketahui pada 1885 oleh J.W. IJzerman, difoto, lalu ditutup lagi. Pemugaran besar bersama UNESCO pada 1973 sampai 1983 memberi banyak data teknis, sekaligus menunjukkan betapa rumitnya pengaturan air di dalam bangunan. Pertanyaan tentang jumlah pekerja, biaya, dan organisasi pembangunannya tetap terbuka karena tidak ada catatan tertulis. Borobudur dengan demikian menjadi contoh baik bahwa bangunan yang sangat terkenal pun dapat menyisakan banyak hal yang belum diketahui. Perbedaan antara pembacaan lama dan baru juga memengaruhi cara buku pelajaran menjelaskan urutan raja. Sebagian buku menyebut Borobudur sebagai karya satu raja, sedangkan penelitian arkeologi cenderung melihatnya sebagai hasil beberapa generasi. Candi Mendut dan Pawon, yang dibangun dengan batu andesit dan dihias relief, sering dibandingkan dengan Borobudur, tetapi sumber tertulis tentang keduanya jauh lebih sedikit. Dengan membandingkan ketiganya, para peneliti dapat menduga bahwa tradisi pembangunan candi di Dataran Kedu sudah berkembang sebelum Borobudur dimulai."
    },
    catatan: "Tahun 825 adalah perkiraan. Tidak ada prasasti yang dengan tegas menyebut kapan dan oleh siapa Borobudur diselesaikan.",
    sumber: ["John Miksic, Borobudur: Golden Tales of the Buddhas", "Jacques Dumarçay, Borobudur", "J.G. de Casparis, Prasasti Indonesia I (1950)", "Sejarah Nasional Indonesia II"],
    kuis: {
      tanya: "Mengapa pendiri Borobudur hanya dapat diperkirakan?",
      pilihan: ["Karena candi itu dibangun oleh pendatang dari Eropa", "Karena tidak ada prasasti yang dengan tegas menyebut pendirinya", "Karena semua reliefnya sudah hilang"],
      benar: 1,
      penjelasan: "Penanggalan Borobudur disusun dari bentuk huruf, gaya pahatan, dan prasasti lain seperti Karangtengah (824), bukan dari prasasti pendirian candi itu sendiri."
    },
    keputusan: {
      peran: "Kepala juru bangun Borobudur",
      situasi: "Lereng bukit tempat candi berdiri mulai bergeser karena beban batu. Kaki candi sudah dipahat dengan 160 panel relief yang indah.",
      pilihan: [
        { id: "a", teks: "Tutup kaki candi dengan lapisan batu tebal supaya bangunan kokoh.", konsekuensi: "Bangunan menjadi lebih stabil, tetapi relief Karmawibhangga tersembunyi selama lebih dari seribu tahun.", historis: true },
        { id: "b", teks: "Biarkan relief terlihat dan lanjutkan bangunan ke atas.", konsekuensi: "Skenario alternatif: pahatan tetap terlihat, tetapi lereng bisa runtuh sebelum candi selesai." },
        { id: "c", teks: "Hentikan pekerjaan dan pindah ke bukit lain.", konsekuensi: "Skenario alternatif: kerja puluhan tahun terbuang dan dukungan istana dapat hilang." }
      ],
      hasilHistoris: "Kaki candi yang sudah berhias ditutup dengan susunan batu. Alasan teknis paling banyak diterima, walaupun ada pula yang mengusulkan alasan keagamaan."
    }
  },
  {
    id: "evt0-002",
    judul: "Prasasti Siwagrha dan peresmian candi Siwa Prambanan",
    tahun: "856",
    mulai: 845,
    akhir: 900,
    lokasi: { nama: "Prambanan, perbatasan Yogyakarta dan Jawa Tengah", lat: -7.752, lng: 110.491, presisi: "situs" },
    kategori: "agama",
    penting: true,
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Yogyakarta_Indonesia_Prambanan-temple-complex-02.jpg/960px-Yogyakarta_Indonesia_Prambanan-temple-complex-02.jpg", alt: "Kompleks Candi Prambanan", sumber: "Wikimedia Commons · CC BY-SA 3.0" },
    ringkas: "Kompleks candi Hindu terbesar di Indonesia dikaitkan dengan peresmian rumah Siwa pada tahun 856.",
    cerita: {
      L1: "Pada tahun 856 sebuah prasasti mencatat peresmian Siwagrha, yang berarti rumah Siwa. Banyak ahli mengaitkannya dengan kompleks Prambanan. Candi ini dibangun untuk Siwa, Wisnu, dan Brahma, dengan ratusan candi kecil di sekelilingnya. Nama yang sering dihubungkan dengan awal pembangunannya adalah Rakai Pikatan, raja Medang. Candi utamanya setinggi sekitar 47 meter dan dihiasi relief cerita Ramayana.",
      L2: "Prasasti Siwagrha ditulis dalam bentuk puisi berbahasa Jawa Kuno dan bertahun 856. Isinya menyebut seorang raja yang menyelesaikan perang, menyerahkan takhta kepada penerusnya, dan mendirikan kompleks suci dengan candi utama, pagar, gapura, serta deretan candi kecil. Gambaran itu sangat cocok dengan Prambanan. Prasasti juga menceritakan aliran sungai yang dipindahkan karena menyusuri halaman candi. Sebagian peneliti menduga Sungai Opak di dekat Prambanan pernah dialihkan. Raja yang turun takhta itu umumnya dikenali sebagai Rakai Pikatan, sedangkan penggantinya adalah Rakai Kayuwangi Dyah Lokapala. Pikatan diduga menikah dengan Pramodawardhani, putri dari lingkungan Syailendra yang beragama Buddha. Perkawinan itu sering dipakai untuk menjelaskan mengapa candi Hindu dan Buddha dapat berdiri berdekatan. Tidak jauh dari Prambanan terdapat Candi Sewu yang bercorak Buddha dan lebih tua, serta Candi Plaosan yang memuat nama-nama penyumbang dari kalangan pejabat dan bangsawan. Kompleks Prambanan sendiri mempunyai tiga candi utama di halaman tengah, tiga candi kendaraan dewa di hadapannya, dan 224 candi kecil yang disusun berderet di halaman kedua. Di lorong candi Siwa dan Brahma terpahat kisah Ramayana, sedangkan di candi Wisnu terpahat cerita Kresna. Di ruang utara candi Siwa berdiri arca Durga, yang oleh penduduk setempat dikenal sebagai Rara Jonggrang. Legenda seribu candi yang gagal diselesaikan dalam semalam berasal dari cerita rakyat yang jauh lebih muda. Pembangunan kompleks tidak berhenti pada tahun 856. Raja-raja sesudahnya, termasuk Balitung, diperkirakan menambah dan memperluasnya. Pusat upacara sebesar ini memperkuat kedudukan raja, karena bangunan suci memperlihatkan kemampuan istana mengatur tenaga, tanah, dan dukungan desa. Desa-desa tertentu ditetapkan sebagai sima, yaitu tanah dengan hak istimewa pajak, supaya hasilnya dapat dipakai merawat candi. Candi-candi Hindu yang dibangun di Jawa Timur pada masa Singhasari, seperti Candi Kidal dan Candi Jago, memperlihatkan gaya yang berbeda sehingga sering dibandingkan dengan Prambanan. Perbandingan ini membantu peneliti melihat bagaimana gaya candi berubah ketika pusat kekuasaan bergeser ke timur. Lokasi di dataran dekat sungai diduga memudahkan pengangkutan batu dari kawasan sekitarnya.",
      L3: "Hubungan antara Prasasti Siwagrha dan Prambanan diusulkan oleh J.G. de Casparis pada 1956 dan kini diterima luas, walaupun prasasti itu ditemukan tanpa catatan asal yang jelas. Kecocokan terletak pada gambaran candi berderet dan sungai yang dialihkan. Namun prasasti berbentuk puisi sering memakai kiasan, sehingga setiap barisnya dapat dibaca dengan lebih dari satu cara. Bagian yang paling ramai diperdebatkan adalah kisah perang. De Casparis menafsirkan sebuah kata sebagai Walaputra, lalu menghubungkannya dengan Balaputradewa, tokoh yang kemudian muncul sebagai raja di Suwarnadwipa. Menurut gambaran itu, Pikatan mengalahkan iparnya yang bertahan di benteng batu di Bukit Ratu Boko, dan pihak yang kalah pergi ke Sumatra. Cerita ini masuk ke banyak buku pelajaran. Belakangan sejumlah peneliti mengkritiknya. Kata yang sama dapat berarti putra bungsu, dan tidak ada keterangan langsung bahwa lawan raja adalah Balaputradewa. Penelitian di Ratu Boko menunjukkan bahwa tempat itu mula-mula berfungsi sebagai wihara bernama Abhayagiri, kemudian dipakai oleh seorang penguasa bernama Kumbhayoni, sehingga fungsinya sebagai benteng juga tidak sesederhana dugaan lama. Teori persaingan Wangsa Sanjaya dan Syailendra ikut dipertanyakan. Istilah Wangsa Sanjaya tidak pernah muncul dalam prasasti, dan hanya Wangsa Syailendra yang benar-benar disebut. R.M. Poerbatjaraka dan kemudian Boechari cenderung melihat satu wangsa dengan anggota yang berbeda agama. Pandangan lain tetap mempertahankan adanya dua kelompok penguasa. Tahun 856 juga tidak boleh dibaca sebagai tahun selesainya seluruh kompleks. Ada kemungkinan yang diresmikan hanyalah bagian inti, sedangkan candi-candi kecil dikerjakan bertahap atas sumbangan para penguasa daerah. Setelah pusat kerajaan pindah ke Jawa Timur, kompleks ini terlantar dan kemudian rusak akibat gempa. Pemugaran candi Siwa baru selesai pada 1953, dan gempa tahun 2006 kembali merusak sebagian bangunan. Pemugaran hanya mungkin dilakukan jika cukup banyak batu asli ditemukan, sehingga sebagian besar candi kecil dibiarkan sebagai tumpukan batu. Perjalanan panjang ini mengingatkan bahwa bentuk Prambanan yang terlihat sekarang merupakan hasil abad ke-9 sekaligus hasil keputusan para pemugar abad ke-20. Pemugaran Prambanan dilakukan berulang kali sejak masa kolonial, dan pemugaran besar setelah gempa 2006 dibantu lembaga internasional. Relief Ramayana di lorong candi Siwa menjadi bahan penelitian tentang cara pemahat Jawa mengadaptasi teks India, karena versi yang dipahat tidak selalu sama dengan naskah yang kini dikenal. Nama Rara Jonggrang berasal dari cerita rakyat dan tidak dipakai dalam prasasti, sehingga harus dibedakan dari catatan sejarah. Pembagian tugas antara pendeta, pemahat, dan pekerja juga tidak tercatat, dan karena itu hanya bisa diperkirakan dari bentuk bangunan. Penanggalan kompleks ini juga bergantung pada bentuk aksara prasasti dan gaya arsitektur, sehingga pembacaan prasasti yang berbeda dapat menggeser perkiraan tahun pembangunan. Karena itu para ahli sering menyebut tahun 856 sebagai titik acuan, bukan tanggal penyelesaian yang pasti."
    },
    catatan: "Kaitan Siwagrha dengan Prambanan diterima luas, tetapi kisah perang Pikatan melawan Balaputradewa masih diperdebatkan.",
    sumber: ["J.G. de Casparis, Prasasti Indonesia II (1956)", "Roy Jordaan (ed.), In Praise of Prambanan", "Boechari, Melacak Sejarah Kuno Indonesia Lewat Prasasti", "Sejarah Nasional Indonesia II"],
    kuis: {
      tanya: "Apa arti nama Siwagrha dalam prasasti tahun 856?",
      pilihan: ["Rumah Siwa", "Gunung Buddha", "Istana raja"],
      benar: 0,
      penjelasan: "Siwagrha berarti rumah Siwa. Gambaran kompleks candi dan sungai yang dialihkan dalam prasasti itu cocok dengan Prambanan."
    },
    keputusan: {
      peran: "Rakai Pikatan, raja Medang",
      situasi: "Perang telah selesai dan kompleks suci baru siap diresmikan. Kamu sudah lama memerintah, dan Lokapala dianggap siap memimpin.",
      pilihan: [
        { id: "a", teks: "Pertahankan takhta sampai akhir hayat.", konsekuensi: "Skenario alternatif: kekuasaan tetap di tanganmu, tetapi pergantian raja bisa memicu perebutan." },
        { id: "b", teks: "Bagi kerajaan kepada beberapa penguasa daerah.", konsekuensi: "Skenario alternatif: para rakai senang, tetapi kemampuan istana mengatur proyek besar melemah." },
        { id: "c", teks: "Serahkan takhta kepada Lokapala dan jalani hidup keagamaan.", konsekuensi: "Pergantian berlangsung selagi raja lama masih hidup, dan pembangunan candi dapat diteruskan.", historis: true }
      ],
      hasilHistoris: "Menurut pembacaan umum Prasasti Siwagrha, raja tua menyerahkan takhta kepada Dyah Lokapala, yang memerintah sebagai Rakai Kayuwangi."
    }
  },
  {
    id: "evt0-003",
    judul: "Balaputradewa, raja Suwarnadwipa, mendirikan wihara di Nalanda",
    tahun: "sekitar 860",
    mulai: 850,
    akhir: 915,
    lokasi: { nama: "Palembang, pusat Sriwijaya", lat: -2.99, lng: 104.76, presisi: "kota" },
    rute: [{ nama: "Hubungan Sriwijaya dengan Nalanda (arah perkiraan)", kepastian: "perkiraan", titik: [[-2.99, 104.76], [-2.2, 105.0], [1.2, 103.5], [3.2, 100.6], [5.9, 95.6], [10.5, 92.0], [13.5, 89.5]] }],
    kategori: "diplomasi",
    moda: "jong",
    penting: true,
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Nalanda_Inscription_of_Devap%C4%81la_Obverse.jpg/960px-Nalanda_Inscription_of_Devap%C4%81la_Obverse.jpg", alt: "Lempeng tembaga Nalanda dari masa Raja Devapala", sumber: "Wikimedia Commons · Public domain" },
    ringkas: "Raja Sriwijaya membiayai wihara di pusat belajar Buddha di India dan memperoleh hasil lima desa untuk merawatnya.",
    cerita: {
      L1: "Sriwijaya adalah kerajaan maritim yang berpusat di Palembang. Sekitar tahun 860 rajanya, Balaputradewa, membangun wihara di Nalanda, India. Nalanda adalah tempat belajar agama Buddha yang sangat terkenal. Raja Devapala dari Kerajaan Pala memberikan hasil lima desa untuk merawat wihara itu. Peristiwa ini tercatat pada lempeng tembaga dan memperlihatkan persahabatan dua kerajaan yang terpisah lautan.",
      L2: "Lempeng tembaga Nalanda dikeluarkan oleh Raja Devapala, penguasa Kerajaan Pala di Benggala dan Bihar. Isinya menyatakan bahwa Balaputradewa, maharaja Suwarnadwipa, meminta izin mendirikan wihara bagi para biksu dari berbagai penjuru. Devapala menyetujuinya dan menyerahkan pendapatan lima desa untuk makanan, obat-obatan, tempat tidur, penyalinan kitab, serta perbaikan bangunan. Prasasti itu juga memuat silsilah Balaputradewa. Ia disebut cucu seorang raja Jawa dari Wangsa Syailendra, dan putra Samaragrawira dengan Tara, putri Raja Dharmasetu. Keterangan ini penting karena menunjukkan bahwa keluarga penguasa Jawa dan Sumatra terikat oleh perkawinan. Bagi Sriwijaya, hubungan dengan Nalanda membawa beberapa keuntungan. Para biksu dan pelajar dari kepulauan memperoleh tempat tinggal di pusat belajar ternama. Nama raja dikenal di kalangan Buddha Asia, dan pelabuhannya semakin dipercaya sebagai persinggahan para peziarah. Sejak abad ke-7 biksu Tiongkok Yijing sudah menganjurkan orang yang hendak ke India untuk belajar bahasa Sanskerta lebih dahulu di Sriwijaya. Kekayaan untuk membiayai wihara datang dari perdagangan. Sriwijaya terletak dekat Selat Malaka dan Selat Bangka, jalur yang dilalui banyak kapal antara Tiongkok, Jawa, dan India. Kapal singgah untuk menunggu pergantian angin muson, membeli perbekalan, serta menukar kain, keramik, kemenyan, kapur barus, dan emas. Penguasa memungut bea dan menjaga hubungan dengan kelompok pelaut di muara-muara sungai. Kekuasaan seperti ini berbeda dari kerajaan agraris di Jawa yang bertumpu pada sawah. Pusat Sriwijaya mengikat pelabuhan-pelabuhan bawahan lewat hadiah, sumpah setia, perkawinan, dan ancaman armada. Wihara di Nalanda dengan demikian berfungsi sebagai tindakan keagamaan sekaligus diplomasi. Melalui sumbangan itu, Balaputradewa menempatkan dirinya sejajar dengan raja-raja besar di seberang lautan. Pola yang sama kelak diulang oleh penerusnya di Nagapattinam. Sriwijaya juga menerima kunjungan biksu dari Tiongkok yang singgah lama untuk belajar dan menyalin naskah. Mereka mencatat banyaknya biksu yang belajar di sana, sehingga Palembang dipandang sebagai tempat belajar penting di jalur pelayaran. Dalam beberapa abad berikutnya, sebagian besar pengetahuan tentang Sriwijaya datang dari sumber asing, karena prasasti dari dalam negeri jauh lebih sedikit dibanding di Jawa.",
      L3: "Lempeng Nalanda ditemukan dalam penggalian pada 1921 dan diterbitkan oleh Hirananda Shastri. Tanggalnya dihitung dari tahun pemerintahan Devapala, yang dibaca sebagai tahun ke-35 atau ke-39. Karena awal pemerintahan Devapala sendiri tidak pasti, tahun 860 hanyalah perkiraan yang umum dipakai, dan beberapa penulis mengajukan tahun yang sedikit lebih awal. Persoalan berikutnya ialah silsilah. Sebagian sarjana menyamakan Samaragrawira dengan Samaratungga, raja Jawa yang disebut dalam Prasasti Karangtengah. Jika benar, Balaputradewa adalah kerabat dekat Pramodawardhani, dan ia mungkin meninggalkan Jawa setelah kalah dalam perebutan kekuasaan. Sebagian lain menolak penyamaan itu karena kedua nama tidak pernah muncul bersama dalam satu prasasti. Mereka berpendapat bahwa Samaragrawira dapat saja memperoleh kedudukan di Sumatra lewat perkawinan, sehingga putranya mewarisi takhta tanpa harus melarikan diri. Perbedaan ini berpengaruh besar terhadap cara menulis hubungan Jawa dan Sriwijaya. Cerita pelarian menekankan permusuhan, sedangkan cerita perkawinan menekankan jaringan keluarga. Istilah Suwarnadwipa juga tidak sepenuhnya jelas. Dalam sumber India kata itu dapat menunjuk Pulau Sumatra, Semenanjung Melayu, atau kawasan yang lebih luas. Namun kebanyakan ahli menerima bahwa dalam lempeng ini yang dimaksud adalah kerajaan yang berpusat di Sumatra. Letak ibu kota Sriwijaya di Palembang pun pernah diragukan, sebab arkeolog lama hanya menemukan sedikit sisa bangunan. Penelitian Pierre-Yves Manguin dan rekan-rekannya sejak 1980-an menemukan keramik, sisa permukiman, dan bahan bangunan kuno di tepi Sungai Musi, sehingga pendapat George Coedès dari tahun 1918 mendapat dukungan baru. Rumah kayu di atas air memang jarang meninggalkan sisa, dan kota modern yang tumbuh di atasnya mempersulit penggalian. Hal lain yang patut diperhatikan adalah sudut pandang sumber. Lempeng Nalanda ditulis oleh istana Pala, dan pujian di dalamnya mengikuti kebiasaan sastra Sanskerta. Balaputradewa dipuji karena kesalehannya, tetapi kita tidak memperoleh keterangan tentang keadaan rakyatnya, besarnya armada, atau perselisihan di pelabuhannya. Di Sumatra sendiri tidak ditemukan prasasti yang dibuat atas namanya. Kesunyian itu kontras dengan abad ke-7, ketika penguasa Sriwijaya meninggalkan sejumlah prasasti sumpah. Beberapa peneliti menduga bentuk kekuasaan telah berubah menjadi gabungan pelabuhan yang lebih longgar, sementara yang lain menganggapnya akibat kebetulan penemuan. Karena itu, lempeng ini sangat berharga sebagai bukti hubungan antarkerajaan, tetapi tidak cukup untuk menyusun riwayat lengkap seorang raja. Temuan baru di masa mendatang masih mungkin mengubah gambaran tersebut. Kajian tentang hubungan Sriwijaya dan Nalanda juga memanfaatkan catatan Yijing, yang menjadi sumber penting tentang kehidupan biksu di Asia Tenggara. Namun catatan itu ditulis dari sudut pandang peziarah, sehingga kehidupan rakyat dan urusan pemerintahan tidak banyak tercatat. Para peneliti juga membandingkan catatan Yijing dengan sumber India, sehingga gambaran tentang jaringan biksu dari Asia Timur hingga India dapat disusun dengan lebih hati-hati."
    },
    catatan: "Tahun 860 dihitung dari masa pemerintahan Devapala yang belum pasti. Hubungan Balaputradewa dengan Samaratungga di Jawa masih diperdebatkan.",
    sumber: ["Hirananda Shastri, The Nalanda Copper-Plate of Devapaladeva (Epigraphia Indica XVII)", "George Coedès, The Indianized States of Southeast Asia", "Pierre-Yves Manguin, penelitian arkeologi Sriwijaya di Palembang", "Sejarah Nasional Indonesia II"],
    kuis: {
      tanya: "Untuk apa pendapatan lima desa diberikan kepada wihara Balaputradewa di Nalanda?",
      pilihan: ["Membiayai armada perang Sriwijaya", "Membayar upeti kepada Tiongkok", "Merawat wihara dan memenuhi kebutuhan para biksu"],
      benar: 2,
      penjelasan: "Lempeng tembaga Nalanda menyebut hasil desa dipakai untuk makanan, obat, tempat tidur, penyalinan kitab, dan perbaikan bangunan."
    },
    keputusan: {
      peran: "Balaputradewa, maharaja Suwarnadwipa",
      situasi: "Pelabuhanmu ramai dan kas istana penuh. Kamu ingin namamu dihormati di seluruh Asia, dan para biksu dari negerimu membutuhkan tempat belajar di India.",
      pilihan: [
        { id: "a", teks: "Kirim armada untuk menaklukkan pelabuhan di Benggala.", konsekuensi: "Skenario alternatif: biayanya sangat besar dan jalur dagang dengan India dapat terputus." },
        { id: "b", teks: "Bangun wihara di Nalanda dengan persetujuan Raja Devapala.", konsekuensi: "Para biksu mendapat tempat tinggal, dan Sriwijaya dikenal sebagai pelindung agama Buddha.", historis: true },
        { id: "c", teks: "Simpan kekayaan untuk istana di Palembang saja.", konsekuensi: "Skenario alternatif: istana semakin megah, tetapi hubungan dengan pusat belajar Buddha tidak berkembang." }
      ],
      hasilHistoris: "Balaputradewa membiayai wihara di Nalanda, dan Devapala menyerahkan hasil lima desa untuk merawatnya."
    }
  },
  {
    id: "evt0-004",
    judul: "Mpu Sindok memindahkan pusat Medang ke Jawa Timur",
    tahun: "929",
    mulai: 925,
    akhir: 985,
    lokasi: { nama: "Tembelang, Jombang, Jawa Timur", lat: -7.47, lng: 112.23, presisi: "kawasan" },
    rute: [{ nama: "Perpindahan pusat Medang ke Lembah Brantas", kepastian: "perkiraan", titik: [[-7.75, 110.49], [-7.57, 110.82], [-7.4, 111.45], [-7.6, 111.9], [-7.47, 112.23]] }],
    kategori: "politik",
    moda: "kuda",
    penting: true,
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Anjuk_Ladang_Inscription.jpg/330px-Anjuk_Ladang_Inscription.jpg", alt: "Prasasti Anjuk Ladang dari masa Mpu Sindok", sumber: "Wikimedia Commons · CC BY-SA 3.0" },
    ringkas: "Pusat kerajaan berpindah dari Jawa Tengah ke Lembah Brantas, dan alasannya masih menjadi teka-teki.",
    cerita: {
      L1: "Selama sekitar dua abad pusat Kerajaan Medang berada di Jawa Tengah. Pada tahun 929 prasasti-prasasti kerajaan mulai muncul di Jawa Timur atas nama raja baru, yaitu Mpu Sindok. Ia memerintah dari daerah Jombang, di lembah Sungai Brantas yang subur. Sejak itu pembangunan candi besar di Jawa Tengah terhenti selama berabad-abad. Para ahli masih berbeda pendapat tentang alasan perpindahan ini.",
      L2: "Mpu Sindok bukan orang baru di istana. Pada masa Raja Tulodong dan Wawa ia sudah tercatat sebagai pejabat tinggi, antara lain dengan jabatan Rakai Hino dan Rakai Halu yang biasanya dipegang kerabat dekat raja. Setelah Wawa tidak lagi disebut, Sindok naik takhta dengan gelar Sri Isanawikrama Dharmottunggadewa. Prasasti Turyan dari tahun 929, yang ditemukan di daerah Malang, menyebut istana di Tamwlang. Nama itu sering dihubungkan dengan Tembelang di Jombang. Tidak lama kemudian istana dipindahkan lagi ke Watugaluh yang letaknya berdekatan. Lembah Brantas sebenarnya sudah lama berada dalam lingkungan Medang. Pada masa Balitung, sekitar dua puluh tahun sebelumnya, pejabat kerajaan sudah mengeluarkan keputusan bagi desa-desa di Jawa Timur. Dengan demikian raja tidak masuk ke tanah yang sama sekali asing. Daerah ini menawarkan beberapa kelebihan. Sungai Brantas dapat dilayari perahu dari pedalaman sampai pesisir, sehingga beras, garam, dan barang kerajinan mudah diangkut. Pelabuhan di muaranya terbuka ke jalur menuju Maluku, Bali, dan Selat Malaka. Tanah di antara Gunung Kelud, Arjuno, dan Kawi juga subur untuk persawahan. Sindok mengeluarkan lebih dari dua puluh prasasti, banyak di antaranya menetapkan desa sebagai sima atau tanah dengan hak istimewa pajak. Prasasti Anjuk Ladang di Nganjuk, misalnya, memberi hak semacam itu kepada penduduk setempat. Nama Nganjuk sendiri dipercaya berasal dari nama itu. Pemberian hak seperti ini membantu raja memperoleh dukungan desa dan pemuka agama di pusat kekuasaan yang baru. Sindok memerintah sampai sekitar 947. Penerusnya dikenal sebagai Wangsa Isana, yang namanya diambil dari gelarnya. Menurut Prasasti Pucangan, putrinya bernama Sri Isanatunggawijaya dan menikah dengan Lokapala. Dari garis inilah kemudian muncul Makutawangsawardhana, Mahendradatta yang menikah ke Bali, dan akhirnya Airlangga. Perpindahan itu mengubah peta kekuasaan Jawa untuk waktu yang sangat panjang. Pergeseran ini juga berkaitan dengan jaringan perdagangan. Kapal dari Tiongkok dan India diduga dapat berlayar ke muara Brantas, lalu barang diangkut ke pedalaman melalui sungai. Di sisi lain, pusat lama di Jawa Tengah tetap dihormati sebagai asal leluhur raja, sehingga perpindahan itu tidak sepenuhnya memutus ikatan budaya.",
      L3: "Tidak ada satu pun prasasti yang menjelaskan mengapa pusat kerajaan berpindah, sehingga para peneliti menyusun berbagai dugaan. Ahli geologi R.W. van Bemmelen mengemukakan letusan besar Gunung Merapi yang menutup Dataran Kedu dan Prambanan dengan abu. Ia menghubungkannya dengan tahun 1006, tetapi tahun itu tidak cocok dengan prasasti Sindok yang sudah muncul di Jawa Timur sejak 929. Boechari kemudian mempertahankan gagasan letusan dengan waktu yang lebih awal. Menurutnya, bencana dapat dipahami sebagai pralaya, yaitu akhir suatu zaman, sehingga istana harus didirikan kembali di tempat lain. Penelitian gunung api menemukan banyak lapisan abu dari abad-abad itu, tetapi belum ada bukti satu letusan raksasa yang melumpuhkan seluruh wilayah sekaligus. Candi Sambisari dan Kedulan memang terkubur beberapa meter, namun penguburannya diduga terjadi dalam beberapa peristiwa yang terpisah. Dugaan kedua ialah ancaman dari Sriwijaya. De Casparis membaca Prasasti Anjuk Ladang sebagai tanda terima kasih kepada penduduk yang membantu raja menghadapi serangan dari Melayu. Pembacaan itu bergantung pada bagian batu yang aus, sehingga tidak semua ahli menyetujuinya. B. Schrieke mengajukan dugaan ketiga, yaitu bahwa rakyat Jawa Tengah kelelahan karena pembangunan candi terus-menerus lalu meninggalkan daerah itu. Gagasan tersebut terkenal, tetapi sukar dibuktikan karena tidak ada catatan tentang keluhan penduduk. Dugaan keempat menekankan ekonomi. Jan Wisseman Christie dan beberapa peneliti lain menunjuk pertumbuhan perdagangan laut sejak abad ke-10, ketika hubungan dengan Tiongkok dan kepulauan rempah meningkat. Jawa Tengah bagian selatan terpisah dari pelabuhan utara oleh pegunungan, sedangkan Brantas langsung menghubungkan sawah dengan laut. Banyak sejarawan sekarang cenderung menggabungkan beberapa sebab, bukan memilih satu saja. Kata perpindahan juga perlu dipakai dengan hati-hati. Yang dapat dipastikan hanyalah bahwa prasasti kerajaan berhenti di Jawa Tengah dan muncul di Jawa Timur. Penduduk desa kemungkinan besar tidak ikut pindah seluruhnya. Nama Medang pun tetap dipakai, sehingga Sindok tampaknya ingin menunjukkan kesinambungan. Hubungan keluarganya dengan raja terdahulu belum terang. Sebagian peneliti menganggapnya menantu Wawa, sebagian lagi menganggapnya cucu Daksa, dan keduanya bertumpu pada petunjuk tidak langsung. Dalam pelajaran sekolah, letusan Merapi sering disajikan sebagai kepastian. Kasus Mpu Sindok justru berguna untuk belajar membedakan bukti, yaitu letak dan tanggal prasasti, dari penjelasan yang dibangun di atasnya. Pertanyaan tentang alasan perpindahan akan tetap terbuka selama belum ditemukan sumber yang berbicara langsung. Dugaan letusan Merapi juga harus diuji dengan membandingkan data geologi, sejarah, dan arkeologi. Peneliti yang menelusuri endapan abu di Jawa Tengah perlu memastikan bahwa lapisan yang ditemukan berasal dari peristiwa yang sama dengan pergantian pusat kerajaan. Tanpa kepastian itu, hubungan sebab-akibat hanya menjadi cerita yang tampak masuk akal."
    },
    catatan: "Letusan Merapi, ancaman Sriwijaya, beban pembangunan candi, dan daya tarik perdagangan semuanya adalah dugaan. Tidak ada prasasti yang menyebut alasan perpindahan.",
    sumber: ["Boechari, Melacak Sejarah Kuno Indonesia Lewat Prasasti", "Jan Wisseman Christie, Javanese Markets and the Asian Sea Trade Boom (JESHO, 1998)", "J.G. de Casparis, Prasasti Indonesia II (1956)", "Sejarah Nasional Indonesia II"],
    kuis: {
      tanya: "Apa bukti langsung perpindahan pusat Medang ke Jawa Timur?",
      pilihan: ["Surat Mpu Sindok yang menceritakan letusan Merapi", "Prasasti kerajaan mulai muncul di Jawa Timur sejak 929", "Peta kerajaan buatan pedagang Arab"],
      benar: 1,
      penjelasan: "Yang dapat dipastikan adalah letak dan tanggal prasasti. Alasan perpindahannya, termasuk letusan Merapi, masih berupa dugaan."
    },
    keputusan: {
      peran: "Mpu Sindok, raja baru Medang",
      situasi: "Pusat lama di Jawa Tengah tidak lagi menguntungkan. Di timur ada Lembah Brantas yang subur, dengan sungai yang langsung menuju laut.",
      pilihan: [
        { id: "a", teks: "Dirikan istana di Lembah Brantas dan beri hak istimewa kepada desa-desa.", konsekuensi: "Kerajaan memperoleh pusat baru yang dekat dengan sawah dan pelabuhan, dan dukungan desa dikukuhkan lewat sima.", historis: true },
        { id: "b", teks: "Bertahan di Dataran Prambanan dan bangun kembali istana lama.", konsekuensi: "Skenario alternatif: kesinambungan terjaga, tetapi akses ke perdagangan laut tetap sulit." },
        { id: "c", teks: "Pindah ke pesisir utara dan jadikan kerajaan sepenuhnya maritim.", konsekuensi: "Skenario alternatif: perdagangan dekat, tetapi pasokan beras dan keamanan istana lebih rapuh." }
      ],
      hasilHistoris: "Sindok memerintah dari Tamwlang lalu Watugaluh di Lembah Brantas, dan keturunannya dikenal sebagai Wangsa Isana."
    }
  },
  {
    id: "evt0-005",
    judul: "Pralaya: istana Dharmawangsa Teguh dihancurkan",
    tahun: "1016",
    mulai: 1006,
    akhir: 1024,
    lokasi: { nama: "Wwatan, sekitar Maospati, Magetan, Jawa Timur", lat: -7.6, lng: 111.42, presisi: "kawasan" },
    rute: [{ nama: "Serangan dari Lwaram ke Wwatan", kepastian: "perkiraan", titik: [[-7.15, 111.55], [-7.35, 111.5], [-7.6, 111.42]] }],
    kategori: "perang",
    moda: "kuda",
    penting: true,
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/62/Candi_jolotundo_2017.jpg/960px-Candi_jolotundo_2017.jpg", alt: "Patirtan Jalatunda di lereng Gunung Penanggungan, peninggalan abad ke-10 dari masa kerajaan di Jawa Timur", sumber: "Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Haji Wurawari menyerbu istana. Raja Dharmawangsa Teguh gugur, dan menantunya yang masih muda lolos ke hutan.",
    cerita: {
      L1: "Dharmawangsa Teguh adalah raja Medang di Jawa Timur. Menurut Prasasti Pucangan, istananya diserang secara mendadak oleh Haji Wurawari dari Lwaram pada tahun 1016. Raja dan banyak pembesar gugur. Prasasti menyebut bencana ini pralaya, yang berarti kehancuran besar. Airlangga, pangeran dari Bali yang baru berusia enam belas tahun, berhasil lolos ke hutan bersama pengikut setianya, Narottama.",
      L2: "Dharmawangsa Teguh memerintah sejak akhir abad ke-10. Ia melindungi para pujangga yang menyadur kisah Mahabharata ke dalam bahasa Jawa Kuno, dan pasukan Jawa pada masanya menyerang Sriwijaya sekitar tahun 990. Mahendradatta, putri dari keluarga istana yang sama, menikah dengan Raja Udayana dari Bali. Putra mereka, Airlangga, datang ke Jawa untuk dinikahkan dengan putri raja. Menurut cerita yang sering diulang, serangan terjadi tidak lama setelah pesta pernikahan itu. Prasasti Pucangan sendiri hanya menyebut bahwa Haji Wurawari keluar dari Lwaram dan seluruh Jawa menjadi laksana lautan api. Banyak orang terkemuka gugur, dan raja dimakamkan di tempat suci bernama Wwatan. Haji adalah gelar bagi penguasa daerah yang berada di bawah raja besar. Dengan demikian, penyerangnya kemungkinan seorang raja bawahan yang memberontak. Lwaram biasanya dihubungkan dengan Desa Ngloram di dekat Cepu, Blora, di tepi Bengawan Solo. Letak itu memungkinkan pasukan bergerak cepat ke selatan menuju istana. Airlangga dan Narottama bersembunyi di Wonogiri, sebuah hutan pegunungan yang tidak harus sama dengan kabupaten yang kini bernama Wonogiri. Di sana ia hidup bersama para pertapa dan mengenakan pakaian kulit kayu. Setelah istana hancur, kerajaan terpecah. Para penguasa daerah yang dahulu tunduk menjadi merdeka, dan tidak ada pihak yang segera tampil sebagai pengganti. Haji Wurawari sendiri rupanya tidak mendirikan pemerintahan yang mampu menyatukan Jawa, karena namanya baru muncul kembali ketika Airlangga menyerangnya bertahun-tahun kemudian. Tiga tahun setelah bencana, para pendeta dan pemuka masyarakat mendatangi Airlangga dan memintanya menjadi raja. Dalam ingatan istana, pralaya bukan hanya kekalahan perang, melainkan berakhirnya satu zaman. Gambaran ini membuat kebangkitan Airlangga terlihat sebagai penciptaan kembali tatanan dunia. Pusat kekuasaan berikutnya pun tidak dibangun kembali di tempat lama, melainkan lebih ke timur, di dekat Gunung Penanggungan. Istana yang hancur itu diduga dikelilingi kompleks pertapaan dan tempat suci, sehingga ketika pralaya terjadi, para pendeta dan pejabat ikut mengungsi. Pengalaman kehilangan itu kemudian menjadi alasan para pendeta mencari raja yang mampu memulihkan tatanan.",
      L3: "Sumber utama peristiwa ini adalah Prasasti Pucangan, yang juga disebut Batu Kalkuta karena dibawa ke India pada masa Raffles dan sampai kini tersimpan di Kolkata. Prasasti itu memuat bagian berbahasa Sanskerta dan Jawa Kuno, dan dikeluarkan Airlangga sekitar 1041. Dengan demikian ceritanya ditulis seperempat abad setelah kejadian, oleh pihak yang akhirnya menang. Hal itu menjelaskan mengapa kehancuran digambarkan begitu menyeluruh dan mengapa Airlangga tampil sebagai penyelamat. Tahun kejadian tidak sepenuhnya disepakati. Dalam pembacaan lama, angka tahunnya dibaca 928 Saka atau 1006 Masehi. Pembacaan yang sekarang lebih banyak dipakai ialah 938 Saka atau 1016 Masehi, karena lebih cocok dengan penobatan Airlangga pada 1019. Buku pelajaran yang berbeda dapat memuat tahun yang berbeda akibat perubahan pembacaan ini. Perdebatan yang lebih besar berkaitan dengan penyebab. N.J. Krom dan George Coedès menduga Sriwijaya berada di belakang Haji Wurawari sebagai balasan atas serangan Jawa sekitar 990. Dugaan itu masuk akal jika dilihat dari urutan waktu, dan Sriwijaya memang sedang kuat pada awal abad ke-11. Namun prasasti sama sekali tidak menyebut Sriwijaya. Sumber Tiongkok dan India juga tidak mencatat campur tangan semacam itu. Karena itu sebagian peneliti lebih suka membaca peristiwa ini sebagai persoalan dalam negeri. Ada dugaan bahwa Wurawari kecewa karena lamarannya kepada putri raja ditolak dan Airlangga yang dipilih. Kisah lamaran itu berasal dari penafsiran modern dan tidak tertulis dalam prasasti, sehingga sebaiknya tidak diajarkan sebagai fakta. Persoalan lain ialah letak istana. Wwatan sering dikaitkan dengan sebuah desa bernama Wotan di daerah Maospati, tetapi nama serupa dipakai oleh banyak desa di Jawa Timur. Belum ada temuan yang dapat memastikan letak istana Dharmawangsa. Ngloram sebagai letak Lwaram mendapat dukungan lebih kuat karena kemiripan nama dan adanya temuan struktur bata, meskipun tetap belum mutlak. Nama raja pun menuntut kehati-hatian. Hubungan Dharmawangsa Teguh dengan Makutawangsawardhana disusun dari beberapa petunjuk, dan sebagian sarjana mempertanyakan apakah ia putra atau menantu raja sebelumnya. Istilah pralaya layak diperhatikan sebagai konsep. Dalam pemikiran Hindu, pralaya adalah peleburan dunia pada akhir suatu masa sebelum penciptaan baru. Dengan memilih kata itu, penyusun prasasti memberi makna keagamaan pada kekerasan politik. Pembaca masa kini dapat mengakui bahwa serangan itu sungguh terjadi, sambil menyadari bahwa gambaran lautan api dan kehancuran seluruh Jawa adalah bahasa sastra. Kehidupan desa kemungkinan besar berlanjut di banyak tempat, walaupun istana dan keluarga raja binasa. Sawah tetap harus digarap, dan pasar desa tetap dibutuhkan, meskipun tidak ada prasasti yang merekam keadaan itu. Nama-nama pejabat lain dalam prasasti sebelumnya dapat dibandingkan dengan yang disebut dalam Pucangan, tetapi perbandingan itu tidak selalu meyakinkan karena banyak nama memiliki gelar yang sama."
    },
    catatan: "Tahun 1016 adalah pembacaan yang kini umum; buku lama menulis 1006. Keterlibatan Sriwijaya hanya dugaan dan tidak disebut dalam prasasti.",
    sumber: ["Prasasti Pucangan (Batu Kalkuta), sekitar 1041", "Boechari, Melacak Sejarah Kuno Indonesia Lewat Prasasti", "George Coedès, The Indianized States of Southeast Asia", "Sejarah Nasional Indonesia II"],
    kuis: {
      tanya: "Siapa yang menurut Prasasti Pucangan menyerang istana Dharmawangsa Teguh?",
      pilihan: ["Haji Wurawari dari Lwaram", "Rajendra Chola dari India", "Ken Arok dari Tumapel"],
      benar: 0,
      penjelasan: "Prasasti menyebut Haji Wurawari dari Lwaram. Dugaan bahwa Sriwijaya berada di belakangnya tidak tertulis dalam prasasti."
    },
    keputusan: {
      peran: "Airlangga, pangeran berusia enam belas tahun",
      situasi: "Istana terbakar, raja gugur, dan pasukan musuh menguasai jalan. Narottama menunggu perintahmu.",
      pilihan: [
        { id: "a", teks: "Pulang ke Bali dan tinggalkan Jawa.", konsekuensi: "Skenario alternatif: kamu selamat, tetapi hakmu atas takhta Jawa mungkin hilang." },
        { id: "b", teks: "Kumpulkan sisa pengawal dan serang balik malam itu juga.", konsekuensi: "Skenario alternatif: pasukan yang tercerai-berai hampir pasti kalah." },
        { id: "c", teks: "Bersembunyi di hutan bersama para pertapa sambil menunggu waktu.", konsekuensi: "Kamu selamat dan memperoleh dukungan kaum pendeta yang kelak memintamu menjadi raja.", historis: true }
      ],
      hasilHistoris: "Airlangga bersembunyi di Wonogiri bersama Narottama, lalu dinobatkan menjadi raja pada 1019."
    }
  },
  {
    id: "evt0-006",
    judul: "Armada Chola menyerang Sriwijaya",
    tahun: "1025",
    mulai: 1017,
    akhir: 1070,
    lokasi: { nama: "Palembang dan Selat Malaka", lat: -2.7, lng: 104.95, presisi: "kawasan" },
    rute: [{ nama: "Serangan armada Chola (urutan perkiraan)", kepastian: "perkiraan", titik: [[9.2, 88.5], [6.6, 93.8], [5.9, 95.3], [4.2, 98.6], [1.3, 103.4], [-1.6, 105.0], [-2.7, 104.95]] }],
    kategori: "perang",
    moda: "jong",
    penting: true,
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/Gangaikonda_Cholapuram_view.jpg/960px-Gangaikonda_Cholapuram_view.jpg", alt: "Candi Gangaikonda Cholapuram di India Selatan, dibangun Rajendra Chola I", sumber: "Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Rajendra Chola I dari India Selatan menyerbu pelabuhan-pelabuhan Sriwijaya dan menawan rajanya.",
    cerita: {
      L1: "Pada tahun 1025 armada besar dari Kerajaan Chola di India Selatan menyeberangi Teluk Benggala. Pasukan Raja Rajendra Chola I menyerang Sriwijaya dan sejumlah pelabuhan di sekitar Selat Malaka. Raja Sriwijaya, Sanggramawijayottunggawarman, ditawan dan harta istananya dirampas. Pasukan Chola tidak menetap lama, tetapi kewibawaan Sriwijaya sebagai penguasa selat sangat terguncang.",
      L2: "Sebelum perang, hubungan Chola dan Sriwijaya sebenarnya baik. Sekitar tahun 1006 raja Sriwijaya membangun wihara di Nagapattinam, pelabuhan utama Chola, dan Raja Rajaraja I memberikan hasil sebuah desa untuk merawatnya. Keadaan berubah pada masa Rajendra I. Kedua kerajaan sama-sama berkepentingan pada perdagangan antara India dan Tiongkok yang tumbuh pesat di bawah Dinasti Song. Sriwijaya mengawasi jalur sempit yang dilewati banyak kapal. Para pedagang Tamil kemungkinan mengeluhkan bea, paksaan singgah, atau hambatan untuk berdagang langsung dengan Tiongkok. Serangan tahun 1025 dicatat pada dinding candi di Tanjore. Prasasti itu menyebut raja mengirim banyak kapal ke tengah laut yang bergelombang, menawan raja Kadaram, dan merebut gerbang permata serta tumpukan harta. Kemudian disebutkan daftar tempat yang diserang. Di antaranya terdapat Sriwijaya, Pannai di pantai timur Sumatra, Malaiyur atau Melayu di daerah Jambi, Ilamuridesam di ujung utara Sumatra, Kadaram atau Kedah, Langkasuka dan Tambralingga di semenanjung, serta Kepulauan Nikobar. Luasnya daftar memperlihatkan bahwa sasarannya bukan satu kota, melainkan jaringan pelabuhan. Sriwijaya memang tersusun dari banyak pelabuhan yang terikat pada satu pusat, sehingga pukulan beruntun membuat ikatan itu longgar. Chola tidak mendirikan pemerintahan tetap di Sumatra. Setelah penyerangan, seorang raja baru muncul di Sriwijaya, dan utusan masih dikirim ke Tiongkok pada 1028. Akan tetapi, pelabuhan bawahan mendapat kesempatan untuk bertindak sendiri. Jambi perlahan menjadi lebih penting daripada Palembang, dan pedagang Tamil makin leluasa di Sumatra, misalnya di Barus. Di Jawa, Airlangga yang sedang menyatukan kembali kerajaannya tidak lagi menghadapi saingan laut yang kuat. Beberapa penulis melihat hal ini sebagai salah satu alasan mengapa pelabuhan Jawa berkembang pada abad ke-11. Sumber Chola juga menyebut pengiriman pasukan ke Kadaram beberapa puluh tahun kemudian untuk membantu seorang raja setempat, sehingga pengaruhnya di kawasan itu tidak berhenti pada satu serangan. Para pedagang dari Gujarat dan Persia kemungkinan ikut dalam jaringan ini, meskipun peran mereka dalam serangan tidak tercatat. Bagi para pedagang, serangan itu diduga membuat jalur laut terasa berbahaya selama beberapa tahun, sehingga sebagian kapal memilih singgah di pelabuhan lain.",
      L3: "Pengetahuan tentang serangan ini terutama berasal dari prasasti Tanjore yang dikeluarkan sekitar 1030. Teksnya merupakan puji-pujian kepada raja atau meykkirtti, yang selalu menonjolkan kemenangan. Daftar tempat yang ditaklukkan karena itu tidak boleh langsung dibaca sebagai catatan militer yang lengkap. Dari pihak Sriwijaya tidak ada prasasti yang menceritakan penyerangan, sedangkan sumber Tiongkok hanya memperlihatkan bahwa pengiriman utusan berlanjut. Ketimpangan ini membuat besarnya kerusakan sukar diukur. Penempatan nama-nama tempat juga merupakan hasil kerja panjang. George Coedès dan K.A. Nilakanta Sastri mencocokkan ejaan Tamil dengan nama dalam sumber Melayu, Arab, dan Tiongkok. Sebagian besar kini diterima, tetapi beberapa tempat, seperti Mappappalam dan Mewilimbangam, masih diperdebatkan. Alasan penyerangan ditafsirkan dengan beberapa cara. Pandangan pertama menekankan keinginan raja memperluas kejayaan setelah berperang di Sri Lanka dan mencapai Sungai Gangga. Pandangan kedua menekankan perdagangan dan menempatkan serikat pedagang Tamil sebagai pendorong utama. George W. Spencer mengajukan pandangan ketiga, yakni bahwa perampasan harta menjadi bagian penting dari cara raja Chola membiayai pengikutnya. Hermann Kulke dan Tansen Sen kemudian memberi perhatian pada diplomasi di istana Song. Sumber Tiongkok memberi kesan bahwa Chola pernah dianggap sebagai bawahan Sriwijaya, sehingga kedudukan utusannya direndahkan. Kesalahpahaman atau siasat itu mungkin ikut menimbulkan permusuhan. Semua pandangan tersebut tidak saling meniadakan, dan kemungkinan besar beberapa alasan bekerja bersamaan. Dampak jangka panjangnya juga diperdebatkan. Buku lama sering menyebut tahun 1025 sebagai awal keruntuhan Sriwijaya. Sejarawan yang lebih baru mengingatkan bahwa Sanfoqi, nama yang dipakai orang Tiongkok untuk kerajaan di selat itu, terus mengirim utusan sampai abad ke-12. Yang berubah tampaknya adalah susunan kekuasaan di dalamnya, dengan Jambi mengambil peran lebih besar sejak sekitar 1079. Hubungan dengan Chola pun tidak selamanya bermusuhan. Pada 1090 raja Chola memperbarui hak istimewa wihara Sriwijaya di Nagapattinam. Rangkaian ini memperlihatkan hubungan yang bergerak dari persahabatan, perang, lalu kerja sama kembali. Serangan tahun 1025 juga istimewa karena merupakan contoh langka kerajaan India yang mengirim armada perang sejauh itu ke Asia Tenggara. Karena itu ia tidak dapat dipakai untuk menyimpulkan bahwa pengaruh India di Nusantara disebarkan lewat penaklukan. Sebagian besar pertukaran agama, bahasa, dan kesenian berlangsung berabad-abad sebelumnya melalui pedagang, pendeta, dan pelajar dari kedua arah. Memisahkan perang singkat ini dari pertukaran budaya yang panjang membantu pembaca menghindari kesimpulan yang terlalu sederhana. Perbedaan pendapat tentang tahun 1025 juga muncul dari cara menafsirkan kemenangan. Sebagian penulis mengira serangan itu menghancurkan istana Sriwijaya, sedangkan prasasti Chola hanya mencatat kemenangan militer dan perampasan harta. Dengan membaca kedua jenis sumber itu secara terpisah, kita dapat menghindari kesimpulan yang melebih-lebihkan akibat serangan."
    },
    catatan: "Kisah serangan hanya berasal dari pihak Chola. Alasan penyerangan dan besarnya kerusakan tidak dapat dipastikan.",
    sumber: ["Kulke, Kesavapany, dan Sakhuja (ed.), Nagapattinam to Suvarnadwipa (2009)", "K.A. Nilakanta Sastri, The Colas", "George W. Spencer, The Politics of Expansion", "George Coedès, The Indianized States of Southeast Asia"],
    kuis: {
      tanya: "Apa akibat utama serangan Chola tahun 1025 bagi Sriwijaya?",
      pilihan: ["Sriwijaya langsung menjadi provinsi Chola yang diperintah gubernur", "Ikatan dengan pelabuhan-pelabuhan bawahannya melemah", "Sriwijaya memindahkan ibu kotanya ke Jawa"],
      benar: 1,
      penjelasan: "Chola tidak menetap, tetapi serangan beruntun melonggarkan jaringan pelabuhan Sriwijaya dan memberi ruang bagi pusat lain seperti Jambi."
    },
    keputusan: {
      peran: "Penguasa pelabuhan bawahan di Sumatra",
      situasi: "Raja di Palembang ditawan armada Chola. Kapal-kapal musuh sudah pergi, dan para pedagang bertanya kepada siapa mereka harus membayar bea.",
      pilihan: [
        { id: "a", teks: "Berdagang lebih mandiri sambil tetap memakai nama besar kerajaan lama.", konsekuensi: "Pelabuhanmu memperoleh pendapatan sendiri, dan pusat kekuasaan di Sumatra perlahan bergeser.", historis: true },
        { id: "b", teks: "Tutup pelabuhan sampai raja dibebaskan.", konsekuensi: "Skenario alternatif: kesetiaan terjaga, tetapi pedagang pindah ke tempat lain." },
        { id: "c", teks: "Minta Chola menempatkan gubernur tetap di pelabuhanmu.", konsekuensi: "Skenario alternatif: ada perlindungan, tetapi kemerdekaanmu hilang. Tidak ada bukti Chola melakukannya." }
      ],
      hasilHistoris: "Pelabuhan di Sumatra tetap berdagang, pengiriman utusan ke Tiongkok berlanjut, dan daerah Jambi makin menonjol pada paruh kedua abad ke-11."
    }
  },
  {
    id: "evt0-007",
    judul: "Airlangga menyatukan kembali kerajaan di Jawa Timur",
    tahun: "1019–1037",
    mulai: 1019,
    akhir: 1045,
    lokasi: { nama: "Kahuripan, sekitar Sidoarjo dan Mojokerto, Jawa Timur", lat: -7.52, lng: 112.6, presisi: "kawasan" },
    kategori: "politik",
    moda: "kuda",
    penting: true,
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/f/f3/Airlangga.jpg", alt: "Arca Wisnu di atas Garuda dari Belahan yang dikaitkan dengan Airlangga", sumber: "Wikimedia Commons · CC BY-SA 3.0" },
    ringkas: "Pangeran yang selamat dari pralaya dinobatkan menjadi raja dan menundukkan lawan-lawannya selama hampir dua puluh tahun.",
    cerita: {
      L1: "Tiga tahun setelah istana Dharmawangsa hancur, para pendeta meminta Airlangga menjadi raja. Ia dinobatkan pada tahun 1019 dan mula-mula hanya menguasai daerah kecil di dekat Gunung Penanggungan. Selama bertahun-tahun ia mengalahkan para penguasa daerah satu per satu. Pada 1037 hampir seluruh lawannya sudah tunduk. Airlangga juga membangun bendungan, menghidupkan pelabuhan, dan melindungi para pujangga.",
      L2: "Airlangga lahir di Bali sekitar tahun 1000 sebagai putra Raja Udayana dan Mahendradatta. Hubungannya dengan Wangsa Isana melalui ibu dan istrinya memberi dasar bagi haknya atas takhta Jawa. Penobatannya pada 1019 disahkan oleh pendeta Siwa, Buddha, dan kaum Mahabrahmana. Gelarnya panjang, dan bagian Dharmawangsa di dalamnya menegaskan kesinambungan dengan raja yang gugur. Pada tahun-tahun awal ia lebih banyak memperkuat kedudukan. Setelah Sriwijaya dipukul Chola pada 1025, ancaman dari laut berkurang. Sejak sekitar 1029 ia mulai menyerang penguasa di Wuratan, Wengker, dan Lewa. Istananya sendiri pernah direbut, menurut prasasti oleh seorang perempuan yang sangat kuat seperti raksasa, dan Airlangga terpaksa menyingkir ke Patakan. Ia segera membalas. Pada tahun 1032 Haji Wurawari, penyebab pralaya, akhirnya dikalahkan. Penguasa Wengker bertahan paling lama dan baru jatuh sekitar 1035, konon dibunuh oleh orangnya sendiri akibat siasat yang dipelajari dari kitab ketatanegaraan. Kemenangan itu diikuti pekerjaan membangun. Prasasti Kamalagyan dari tahun 1037 menceritakan sungai Brantas yang sering menjebol tanggul di Waringin Sapta sehingga sawah rusak dan pajak berkurang. Raja memerintahkan pembuatan bendungan bersama penduduk, lalu aliran air dibagi. Para pedagang dan pelaut bergembira karena perahu dapat kembali menuju Hujung Galuh. Pelabuhan lain, Kambang Putih di Tuban, memperoleh hak istimewa. Prasasti masa ini menyebut pedagang dari Keling, Srilanka, Campa, Khmer, dan Mon. Di bidang sastra, Mpu Kanwa menulis Arjunawiwaha, kisah pertapaan Arjuna yang sering dibaca sebagai cermin kehidupan raja. Airlangga juga mendirikan pertapaan di Pucangan sebagai pemenuhan janji dari masa pelariannya. Pada 1042 ia turun takhta dan menjalani hidup sebagai petapa. Ia wafat sekitar 1049 dan, menurut pendapat yang banyak diikuti, dikenang di sebuah patirtan di lereng Penanggungan. Dukungan para pendeta membuat kedudukannya kuat. Namun sebagian bangsawan yang merasa tersisih kemungkinan tetap menyimpan dendam, dan hal ini ikut menentukan pembagian kerajaan kelak. Pada masa itu pula ia memperbaiki hubungan dengan para penguasa daerah yang sebelumnya menentang, sehingga sebagian dari mereka kembali mengakui kewibawaannya.",
      L3: "Riwayat Airlangga tergolong yang paling kaya sumber di antara raja Jawa Kuno, karena puluhan prasasti dikeluarkan pada masanya. Walaupun begitu, hampir semua sumber berasal dari istananya sendiri. Prasasti Pucangan menyusun hidup raja sebagai cerita yang rapi, mulai dari kehancuran, pengasingan, penobatan, peperangan, sampai kedamaian. Susunan itu mengikuti pola kepahlawanan yang juga dikenal dalam sastra India. Pembaca perlu bertanya bagian mana yang merupakan kejadian dan bagian mana yang merupakan cara memuliakan raja. Umur Airlangga menjadi contoh kecil. Prasasti menyebutnya berusia enam belas tahun saat pralaya. Jika pralaya terjadi pada 1016, ia lahir sekitar 1000, sedangkan jika pralaya dibaca 1006, kelahirannya mundur ke sekitar 991. Kedua tahun itu masih ditemukan dalam buku yang berbeda. Letak istananya juga berpindah-pindah. Nama Wwatan Mas, Patakan, Kahuripan, dan Dahana muncul pada masa yang berlainan. Karena itu menyebut kerajaannya sebagai Kahuripan adalah kebiasaan modern yang memilih salah satu nama. Arca Wisnu di atas Garuda dari Belahan, yang kini tersimpan di Trowulan, lama dianggap sebagai perwujudan Airlangga. Anggapan ini berawal dari dugaan para peneliti masa kolonial, sebab tidak ada tulisan pada arca yang menyebut nama raja. Angka tahun yang dikaitkan dengan patirtan Belahan pun dibaca berbeda, dan sebagian ahli menduga bangunan itu lebih tua. Dengan demikian, wajah Airlangga yang terkenal dalam buku sebenarnya adalah tafsiran. Hubungannya dengan Sriwijaya juga ditinjau ulang. Pandangan lama menyebut Airlangga menikahi putri Sriwijaya karena adanya nama Sanggramawijaya Tunggadewi di istananya, yang mirip dengan nama raja Sriwijaya. Pembacaan kemudian menunjukkan bahwa tokoh itu adalah putrinya dan pernah menjadi putri mahkota, sehingga teori perkawinan politik tersebut kehilangan dasar utamanya. Dalam sejarah ekonomi, masa Airlangga dipandang sangat penting. Jan Wisseman Christie memperlihatkan bahwa prasasti dari abad ke-10 dan ke-11 makin sering menyebut pedagang asing, jenis barang, dan pajak usaha. Pembangunan bendungan di Kamalagyan memperlihatkan bahwa pertanian, pajak, dan pelayaran dilihat sebagai satu persoalan. Meski begitu, jangkauan kekuasaannya jangan dibayangkan seperti negara modern. Penguasa daerah yang kalah kerap tetap memimpin selama mengakui raja. Keretakan yang muncul setelah ia turun takhta memperlihatkan bahwa persatuan itu bertumpu pada pribadi raja. Dalam ingatan kemudian, Airlangga dikenang sebagai raja yang membelah kerajaannya dan sebagai tokoh cerita Calon Arang. Kisah Calon Arang ditulis jauh sesudah masanya, sehingga lebih berguna untuk memahami kepercayaan masyarakat belakangan daripada menyusun riwayat raja. Sumber tertulis yang lebih lengkap tentang Airlangga sebagian besar baru muncul dalam bentuk salinan dan terjemahan. Peneliti harus memeriksa setiap salinan dan membandingkannya dengan prasasti asli, karena satu kata yang salah dibaca dapat mengubah tahun atau nama tempat."
    },
    catatan: "Riwayat Airlangga terutama berasal dari prasastinya sendiri. Arca Belahan sebagai potret Airlangga adalah tafsiran, bukan keterangan tertulis.",
    sumber: ["Prasasti Pucangan dan Prasasti Kamalagyan", "Boechari, Melacak Sejarah Kuno Indonesia Lewat Prasasti", "Jan Wisseman Christie, Javanese Markets and the Asian Sea Trade Boom (JESHO, 1998)", "Sejarah Nasional Indonesia II"],
    kuis: {
      tanya: "Mengapa Airlangga membangun bendungan di Waringin Sapta?",
      pilihan: ["Untuk menahan serangan armada Chola", "Untuk membuat kolam pemandian istana", "Karena luapan Brantas merusak sawah dan mengganggu pelayaran"],
      benar: 2,
      penjelasan: "Prasasti Kamalagyan (1037) menyebut luapan sungai merusak sawah dan mengurangi pajak. Setelah dibendung, perahu kembali dapat berlayar ke Hujung Galuh."
    },
    keputusan: {
      peran: "Airlangga, raja yang baru menang perang",
      situasi: "Musuh terakhir telah tunduk, tetapi sungai Brantas terus menjebol tanggul. Sawah rusak dan para pedagang mengeluh.",
      pilihan: [
        { id: "a", teks: "Naikkan pajak untuk mengganti pendapatan yang hilang.", konsekuensi: "Skenario alternatif: kas terisi sebentar, tetapi desa yang kebanjiran makin menderita." },
        { id: "b", teks: "Bangun bendungan besar bersama penduduk desa.", konsekuensi: "Sawah terlindungi dan jalur perahu ke Hujung Galuh kembali lancar.", historis: true },
        { id: "c", teks: "Pindahkan semua desa ke dataran tinggi.", konsekuensi: "Skenario alternatif: banjir terhindar, tetapi sawah subur ditinggalkan." }
      ],
      hasilHistoris: "Prasasti Kamalagyan mencatat pembangunan bendungan Waringin Sapta, dan desa setempat ditugasi menjaganya."
    }
  },
  {
    id: "evt0-008",
    judul: "Jayabhaya memenangkan Panjalu dan Bharatayuddha digubah",
    tahun: "1135–1157",
    mulai: 1117,
    akhir: 1180,
    lokasi: { nama: "Daha, Kediri, Jawa Timur", lat: -7.82, lng: 112.02, presisi: "kota" },
    kategori: "budaya",
    penting: true,
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Bharatayuddha-Gunning.png/960px-Bharatayuddha-Gunning.png", alt: "Halaman pertama Kakawin Bharatayuddha terbitan Gunning tahun 1903", sumber: "Wikimedia Commons · Public domain" },
    ringkas: "Kerajaan Kadiri menang dalam perselisihan lama, dan dua pujangga menulis kisah perang saudara di bawah perlindungan raja.",
    cerita: {
      L1: "Setelah kerajaan Airlangga terbelah, Panjalu dan Janggala lama berselisih. Pada masa Raja Jayabhaya, Panjalu yang berpusat di Kadiri menjadi pemenang. Prasasti Hantang dari tahun 1135 memuat semboyan Panjalu Jayati, artinya Panjalu menang. Pada tahun 1157 Mpu Sedah dan Mpu Panuluh menulis Kakawin Bharatayuddha, kisah perang antara Pandawa dan Korawa yang masih bersaudara.",
      L2: "Jayabhaya memerintah Kadiri sekitar 1135 sampai 1157. Prasasti Hantang, yang ditemukan di Ngantang, daerah Malang, memperingati kesetiaan penduduk Hantang yang berpihak kepada raja ketika terjadi perselisihan. Semboyan Panjalu Jayati ditulis dengan huruf besar berbentuk segi empat, sehingga mudah terlihat. Penduduk memperoleh berbagai hak istimewa sebagai hadiah. Dari sini para ahli menyimpulkan bahwa Janggala berhasil ditundukkan dan wilayah bekas kerajaan Airlangga kembali disatukan. Pada masa yang sama istana menjadi pusat kesusastraan. Kakawin Bharatayuddha dimulai oleh Mpu Sedah dan diselesaikan oleh Mpu Panuluh pada tahun 1157. Karya itu menceritakan bagian puncak Mahabharata, yaitu perang delapan belas hari di Kurusetra. Para pujangga tidak sekadar menerjemahkan. Mereka memakai puisi berirama, menambahkan gambaran alam Jawa, dan memberi ruang bagi perasaan tokoh, terutama perpisahan Salya dan istrinya, Satyawati. Pembukaannya memuji Jayabhaya sebagai penjelmaan Wisnu. Panuluh juga menulis Hariwangsa tentang pernikahan Kresna dan Rukmini. Kisah perang antarsaudara tampaknya sangat dekat dengan pengalaman Panjalu dan Janggala, yang rajanya berasal dari satu leluhur. Kadiri juga makmur. Catatan Tiongkok dari abad ke-12 menggambarkan Jawa sebagai negeri kaya dengan beras, kain, lada, dan rempah. Dikatakan bahwa rumah penduduknya bersih dan rapi, pemerintahnya memperhatikan pertanian, dan hukuman sering berupa denda emas. Barang dari Maluku dan Nusa Tenggara singgah di pelabuhan Jawa sebelum dibawa ke barat. Berbeda dari Medang di Jawa Tengah, Kadiri tidak meninggalkan banyak candi besar, sehingga kemegahannya lebih dikenal melalui prasasti dan karya sastra. Para penerus Jayabhaya, seperti Sarweswara, Aryeswara, Gandra, dan Kameswara, meneruskan kerajaan yang sama. Mpu Dharmaja menggubah Smaradahana pada masa Kameswara. Dengan lingkungan budaya inilah cerita Panji sering dihubungkan. Cerita itu mengisahkan cinta pangeran Janggala dan putri Kadiri, lalu menyebar ke berbagai negeri di Asia Tenggara. Setelah Jayabhaya, kerajaan Kadiri tetap mengeluarkan prasasti yang memberi hak kepada desa dan pendeta. Hal ini menunjukkan bahwa kekuasaan istana bertumpu pada hubungan dengan desa, bukan hanya pada tentara. Pujangga istana menulis dalam bahasa Jawa Kuno, sehingga karya mereka dibaca di lingkungan bangsawan dan pendeta.",
      L3: "Masa antara turunnya Airlangga pada 1042 dan munculnya Jayabhaya pada 1135 termasuk bagian paling gelap dalam sejarah Jawa Kuno. Prasasti yang tersisa sedikit, dan nama raja di antaranya tidak selalu dapat disusun berurutan. Karena itu, kemenangan Panjalu pada 1135 lebih merupakan kesimpulan dari satu semboyan dan beberapa petunjuk daripada cerita lengkap tentang perang. Siapa lawan raja dalam perselisihan itu tidak dijelaskan secara terang. Sebagian peneliti membacanya sebagai perang melawan Janggala, sebagian lagi sebagai perebutan takhta di dalam istana sendiri. Hubungan kerabat Jayabhaya dengan Airlangga disebut dengan rasa hormat, tetapi tanpa silsilah yang jelas. Kakawin Bharatayuddha menyimpan teka-teki lain. Angka tahunnya dinyatakan dengan sandi kata sanga kuda suddha candrama, yang dibaca 1079 Saka atau 1157 Masehi. Mengapa Sedah berhenti dan Panuluh meneruskan tidak dijelaskan dengan pasti. Cerita tradisi menyebut Sedah jatuh cinta kepada permaisuri raja, yang ia jadikan contoh dalam menggambarkan kecantikan Satyawati, lalu dihukum mati. Kisah itu tidak didukung sumber sezaman dan umumnya diperlakukan sebagai legenda. Perbedaan gaya di antara kedua bagian memang terasa, tetapi batas tepatnya masih didiskusikan. Pertanyaan lain menyangkut maksud politik kakawin. C.C. Berg berpendapat bahwa puisi istana bekerja seperti mantra yang memperkuat kesaktian raja. Pandangannya berpengaruh, namun banyak dikritik karena mengabaikan nilai sastra dan kenikmatan bercerita. P.J. Zoetmulder menekankan bahwa penyair sendiri menganggap penulisan sebagai semacam yoga, yakni jalan menyatu dengan dewa keindahan. Keduanya membantu kita memahami mengapa raja rela mendukung puisi panjang. Nama Jayabhaya dikenal masyarakat luas bukan karena prasasti, melainkan karena Jangka Jayabaya, kumpulan ramalan tentang masa depan Jawa. Teks ramalan itu tidak berasal dari abad ke-12. Naskah yang dikenal sekarang disusun berabad-abad kemudian, dan beberapa bagiannya berubah mengikuti keadaan. Pada masa pendudukan Jepang dan revolusi, ramalan itu ramai dibicarakan karena dianggap menyebut kedatangan bangsa asing yang hanya berkuasa sebentar. Ini contoh bagaimana nama seorang raja dapat dipakai untuk memberi wibawa kepada pesan zaman lain. Sumber Tiongkok yang memuji kemakmuran Jawa pun perlu dibaca dengan teliti. Zhou Qufei menulis pada 1178 dan Zhao Rugua pada 1225, keduanya berdasarkan keterangan orang lain, bukan kunjungan sendiri. Zhou menempatkan Jawa sebagai negeri terkaya kedua setelah dunia Arab, di atas Sanfoqi. Penilaian itu mencerminkan minat pedagang terhadap barang, tetapi tetap berguna untuk melihat bahwa pusat perdagangan telah bergeser. Arkeologi di Kediri baru memberikan sedikit tambahan dan belum menemukan bangunan istana. Letak istana Daha sendiri belum ditemukan. Penelitian lanjutan dapat mengubah pandangan bahwa Kadiri hanyalah kerajaan sastra tanpa bangunan besar. Perbandingan dengan Bharatayuddha versi Bali yang disalin berabad-abad kemudian juga membantu peneliti menentukan bagian yang paling tua. Salinan lontar Bali sering memiliki perbedaan kecil, sehingga pembacaan teks harus dilakukan hati-hati."
    },
    catatan: "Ramalan Jangka Jayabaya disusun berabad-abad setelah Raja Jayabhaya dan bukan sumber untuk abad ke-12.",
    sumber: ["P.J. Zoetmulder, Kalangwan: Sastra Jawa Kuno Selayang Pandang", "Prasasti Hantang (1135)", "S. Supomo, Bharatayuddha: An Old Javanese Poem and Its Indian Sources", "Sejarah Nasional Indonesia II"],
    kuis: {
      tanya: "Siapa yang menulis Kakawin Bharatayuddha?",
      pilihan: ["Mpu Sedah dan Mpu Panuluh", "Mpu Kanwa dan Mpu Bharada", "Mpu Prapanca dan Mpu Tantular"],
      benar: 0,
      penjelasan: "Mpu Sedah memulainya dan Mpu Panuluh menyelesaikannya pada 1157, masa Raja Jayabhaya. Mpu Kanwa menulis Arjunawiwaha."
    },
    keputusan: {
      peran: "Jayabhaya, raja Kadiri",
      situasi: "Perselisihan dengan kerabat sendiri telah dimenangkan. Kamu ingin kemenangan itu diingat, tetapi luka lama masih terasa di banyak desa.",
      pilihan: [
        { id: "a", teks: "Hukum semua desa yang pernah ragu memihak.", konsekuensi: "Skenario alternatif: ketakutan menyebar dan perlawanan baru mudah muncul." },
        { id: "b", teks: "Lupakan perang dan larang orang membicarakannya.", konsekuensi: "Skenario alternatif: suasana tenang, tetapi kemenanganmu tidak menguatkan kewibawaan istana." },
        { id: "c", teks: "Beri hak istimewa kepada desa yang setia dan dukung para pujangga istana.", konsekuensi: "Kesetiaan desa terikat, dan kisah Bharatayuddha memberi makna pada perang saudara.", historis: true }
      ],
      hasilHistoris: "Penduduk Hantang menerima hak istimewa pada 1135, dan Bharatayuddha selesai digubah pada 1157 pada masa raja."
    }
  },
  {
    id: "evt0-009",
    judul: "Saluran air Harinjing dibangun di Kediri",
    tahun: "804",
    mulai: 800,
    akhir: 880,
    lokasi: { nama: "Siman, Kepung, Kediri, Jawa Timur", lat: -7.83, lng: 112.25, presisi: "kawasan" },
    kategori: "perdagangan",
    moda: "kafilah",
    penting: false,
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/A_paddy_field_in_Gunung_Kawi.jpg/960px-A_paddy_field_in_Gunung_Kawi.jpg", alt: "Sawah berteras di Gunung Kawi, Bali, sebagai ilustrasi pertanian beririgasi", sumber: "Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Prasasti dari tahun 804 mencatat tanggul dan saluran air yang dibuat para pendeta Culanggi.",
    cerita: {
      L1: "Sawah membutuhkan air yang teratur. Pada tahun 804 para pendeta di Culanggi, dekat Kediri, dicatat telah membuat tanggul dan saluran di Sungai Harinjing. Pemimpinnya bernama Bhagawanta Bari. Karena jasanya, keturunan para pembuat saluran menerima hak istimewa dari kerajaan. Tanggal prasasti ini, 25 Maret 804, kini dipakai sebagai hari jadi Kabupaten Kediri.",
      L2: "Prasasti Harinjing, yang sering juga disebut Prasasti Sukabumi, ditemukan di kebun daerah Siman di sebelah timur Kota Kediri. Batu itu memuat tiga bagian dari waktu yang berbeda. Bagian tertua bertanggal 804, sedangkan dua bagian berikutnya berasal dari tahun 921 dan 927. Keterangan awal menyebut Bhagawanta Bari bersama kerabatnya membuat saluran dengan tanggul pada anak sungai yang berhulu di sekitar Gunung Kelud. Daerah ini kerap dialiri lahar dan banjir, sehingga pengaturan air sangat penting bagi petani. Lebih dari seratus tahun kemudian, pada masa Rakai Layang Dyah Tulodong, keturunan mereka meminta agar hak lama ditegaskan kembali. Raja mengabulkannya karena saluran tetap dirawat dan bermanfaat bagi banyak desa. Hak itu antara lain berupa keringanan pajak. Kisah ini memperlihatkan bahwa pekerjaan irigasi tidak selalu diperintahkan dari istana. Kelompok keagamaan dan masyarakat desa mampu merencanakan, mengerjakan, serta merawatnya dari generasi ke generasi. Istana masuk untuk memberi pengesahan dan perlindungan. Sawah yang terairi menghasilkan beras berlebih, dan kelebihan itu menopang pasar, upacara, dan kerajaan.",
      L3: "Pentingnya Harinjing terletak pada letak dan usianya. Pada tahun 804 pusat kerajaan berada di Jawa Tengah, tetapi Lembah Brantas ternyata sudah memiliki pertanian yang tertata. Hal ini melemahkan gambaran lama bahwa Jawa Timur baru dibuka ketika Mpu Sindok pindah pada abad ke-10. P.V. van Stein Callenfels menerbitkan pembacaan prasasti ini pada 1934, dan terjemahannya menjadi dasar banyak tulisan sesudahnya. Meskipun begitu, ada hal yang perlu diperhatikan. Teks dari tahun 804 yang ada sekarang tampaknya disalin ulang ketika bagian abad ke-10 dipahat, sehingga beberapa kata mungkin mengikuti kebiasaan zaman penyalinan. Letak sungai Harinjing juga dicari lewat kecocokan nama dengan Kali Serinjing yang mengalir di daerah itu. Saluran yang terlihat sekarang sudah berkali-kali diubah, termasuk pada masa kolonial, sehingga tidak dapat disebut sebagai bangunan asli abad ke-9. Peneliti irigasi memakai kasus ini untuk menguji teori Karl Wittfogel, yang menyatakan bahwa pengairan besar melahirkan pemerintahan yang sangat terpusat. Bukti dari Jawa Kuno cenderung menunjukkan hal sebaliknya, yakni banyak jaringan air dikelola masyarakat setempat. Jan Wisseman Christie menekankan bahwa raja Jawa lebih sering bertindak sebagai pelindung dan penengah daripada pengelola langsung. Contoh yang berbeda muncul pada abad ke-11, ketika Airlangga memimpin pembangunan bendungan yang jauh lebih besar di hilir Brantas. Perbandingan kedua kasus membantu kita melihat bahwa peran istana dapat berubah sesuai dengan ukuran pekerjaan dan kekuatan rajanya. Penetapan tanggal prasasti sebagai hari jadi daerah merupakan keputusan modern, sehingga tahun 804 tidak berarti Kediri telah menjadi kerajaan."
    },
    catatan: "Teks tahun 804 diketahui dari batu yang juga memuat bagian tahun 921 dan 927. Tahun itu bukan awal berdirinya Kerajaan Kadiri.",
    sumber: ["P.V. van Stein Callenfels, De inscriptie van Soekaboemi (1934)", "Jan Wisseman Christie, tulisan tentang irigasi Jawa Kuno", "Sejarah Nasional Indonesia II"],
    kuis: { tanya: "Apa yang dicatat Prasasti Harinjing dari tahun 804?", pilihan: ["Pembuatan tanggul dan saluran air", "Penaklukan Kediri oleh Sriwijaya", "Pembangunan candi Buddha di tepi laut"], benar: 0, penjelasan: "Para pendeta Culanggi yang dipimpin Bhagawanta Bari membuat tanggul dan saluran di Sungai Harinjing, lalu keturunannya mendapat hak istimewa." },
    keputusan: { peran: "Bhagawanta Bari, pendeta di Culanggi", situasi: "Sungai dari lereng Kelud meluap setiap musim hujan, tetapi sawah kering saat kemarau. Istana sangat jauh di Jawa Tengah.", pilihan: [
      { id: "a", teks: "Tunggu raja mengirim pekerja dari istana.", konsekuensi: "Skenario alternatif: bantuan mungkin datang terlambat atau tidak datang sama sekali." },
      { id: "b", teks: "Ajak kerabat dan warga membangun tanggul serta saluran.", konsekuensi: "Air dapat diatur, dan jasa keluargamu dikenang lebih dari seratus tahun.", historis: true },
      { id: "c", teks: "Pindahkan desa ke lereng yang lebih tinggi.", konsekuensi: "Skenario alternatif: banjir dihindari, tetapi lahan sawah yang subur hilang." }
    ], hasilHistoris: "Saluran Harinjing dibangun oleh kelompok setempat, dan hak istimewa keturunannya ditegaskan kembali pada 921 dan 927." }
  },
  {
    id: "evt0-010",
    judul: "Kapal karam Belitung membawa puluhan ribu keramik Tang",
    tahun: "sekitar 830",
    mulai: 826,
    akhir: 900,
    lokasi: { nama: "Perairan Batu Hitam, Pulau Belitung", lat: -2.72, lng: 107.6, presisi: "kawasan" },
    rute: [{ nama: "Dugaan jalur kapal dari Tiongkok selatan", kepastian: "perkiraan", titik: [[13.0, 111.5], [8.0, 108.5], [3.0, 106.5], [-0.5, 107.0], [-2.72, 107.6]] }],
    kategori: "perdagangan",
    moda: "jong",
    penting: false,
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8c/Changsha_bowls_from_the_Belitung_shipwreck%2C_ArtScience_Museum%2C_Singapore_-_20110618-01.jpg/960px-Changsha_bowls_from_the_Belitung_shipwreck%2C_ArtScience_Museum%2C_Singapore_-_20110618-01.jpg", alt: "Mangkuk Changsha dari kapal karam Belitung, ArtScience Museum Singapura", sumber: "Wikimedia Commons · CC BY-SA 3.0" },
    ringkas: "Sebuah kapal dari barat Samudra Hindia tenggelam bersama sekitar 60.000 barang dari Tiongkok.",
    cerita: {
      L1: "Sekitar tahun 830 sebuah kapal dagang tenggelam di dekat Pulau Belitung. Muatannya sekitar 60.000 barang, kebanyakan mangkuk keramik dari Tiongkok masa Dinasti Tang. Kapalnya bukan buatan Tiongkok, melainkan jenis yang dikenal di Arab dan Samudra Hindia. Papan-papannya dijahit dengan tali, bukan dipaku. Nelayan setempat menemukan bangkainya pada tahun 1998.",
      L2: "Sebagian besar muatan berasal dari tungku Changsha di Hunan. Mangkuknya dihias dengan bunga, burung, ikan, tulisan Tionghoa, dan coretan yang menyerupai huruf Arab. Salah satu mangkuk memuat tanggal yang sama dengan 16 Juli 826, sehingga pelayaran diperkirakan terjadi tidak lama sesudahnya. Ribuan mangkuk disusun melingkar di dalam tempayan besar supaya aman dari guncangan. Selain barang massal terdapat pula benda mewah, seperti cawan emas, bejana perak, cermin perunggu, dan keramik lain. Ukuran muatan menunjukkan bahwa tungku di pedalaman Tiongkok sudah bekerja untuk pasar luar negeri. Tujuan akhirnya mungkin pelabuhan di Teluk Persia, tempat pecahan mangkuk serupa banyak ditemukan. Letak tenggelamnya di Belitung menarik perhatian karena berada di luar jalur terpendek melalui Selat Malaka. Ada dugaan kapal hendak singgah di Jawa atau pelabuhan Sriwijaya untuk menjual sebagian barang dan mengambil rempah. Temuan ini membuktikan bahwa perairan Nusantara pada abad ke-9 merupakan simpul pertemuan pedagang dari ujung barat sampai timur Asia. Penemuan itu juga menjadi contoh penting bagi arkeolog tentang pentingnya mencatat konteks temuan di dasar laut.",
      L3: "Jenis kapal ditentukan dari cara papan disambung dan dari kayunya. Michael Flecker, yang memimpin sebagian pengangkatan, menyimpulkan bahwa kapal itu berasal dari Arab atau India. Perbandingan dengan kapal lain dari wilayah itu membantu para peneliti memahami jalur yang mungkin ditempuh kapal. Namun awak kapalnya dapat berasal dari berbagai bangsa, dan beberapa benda kecil memberi petunjuk adanya orang dari Asia Tenggara di atas kapal. Tujuan pelayaran tetap diperdebatkan. Sebagian peneliti membayangkan kapal tersesat akibat cuaca, sedangkan yang lain melihat persinggahan di Jawa sebagai bagian rencana. Persoalan terbesar justru menyangkut cara penggalian. Pengangkatan dilakukan perusahaan Seabed Explorations milik Tilman Walterfang dengan izin pemerintah Indonesia, tetapi berlangsung cepat dan bersifat komersial. Pada 2005 sebagian besar koleksi dibeli pihak Singapura dengan harga sekitar 32 juta dolar Amerika. Rencana pameran di Lembaga Smithsonian pada 2011 dibatalkan setelah para arkeolog memprotes, karena memamerkan hasil pengangkatan komersial dikhawatirkan mendorong perburuan harta. Pihak yang mendukung menjawab bahwa tanpa tindakan cepat, situs itu akan habis dijarah. Indonesia memperoleh pembagian, tetapi koleksi utamanya kini berada di luar negeri. Perdebatan itu membuat kapal Belitung penting dalam dua hal, yaitu sebagai bukti perdagangan abad ke-9 dan sebagai pelajaran tentang perlindungan warisan bawah air. Data yang hilang, seperti letak tepat setiap benda di dasar laut, tidak dapat dikembalikan. Karena itu, sebagian pertanyaan tentang kehidupan awak dan pembagian muatan mungkin tidak pernah terjawab. Ahli perkapalan membandingkan bentuk kapal itu dengan kapal lain dari wilayah Samudra Hindia."
    },
    catatan: "Tahun 830 diperkirakan dari mangkuk bertanggal 826. Pelabuhan asal dan tujuan kapal tidak diketahui dengan pasti.",
    sumber: ["Regina Krahl dkk. (ed.), Shipwrecked: Tang Treasures and Monsoon Winds (2010)", "Michael Flecker, A Ninth-Century AD Arab or Indian Shipwreck in Indonesia (2001)", "Koleksi Tang Shipwreck, Asian Civilisations Museum"],
    kuis: { tanya: "Apa petunjuk utama untuk memperkirakan waktu tenggelamnya kapal Belitung?", pilihan: ["Catatan harian nakhoda kapal", "Prasasti Raja Sriwijaya di Belitung", "Mangkuk bertanggal yang sama dengan tahun 826"], benar: 2, penjelasan: "Salah satu mangkuk Changsha memuat tanggal yang sama dengan 16 Juli 826, jadi kapal tenggelam tidak lama sesudah itu." },
    keputusan: { peran: "Nakhoda kapal dagang di Laut Tiongkok Selatan", situasi: "Palka penuh mangkuk Changsha. Jalur langsung lewat Selat Malaka lebih pendek, tetapi pasar di Jawa dan Sumatra menawarkan rempah.", pilihan: [
      { id: "a", teks: "Berlayar lewat perairan Belitung menuju pelabuhan di selatan.", konsekuensi: "Kapal mendekati pasar rempah, tetapi karang di Batu Hitam membuatnya karam.", historis: true },
      { id: "b", teks: "Langsung masuk Selat Malaka tanpa singgah.", konsekuensi: "Skenario alternatif: perjalanan lebih singkat, tetapi kesempatan membeli rempah berkurang." },
      { id: "c", teks: "Jual semua barang di Tiongkok selatan dan batalkan pelayaran.", konsekuensi: "Skenario alternatif: aman, tetapi keuntungan besar di barat hilang." }
    ], hasilHistoris: "Bangkai kapal ditemukan di perairan Belitung. Alasan kapal melewati jalur itu tidak tercatat dan hanya dapat diduga." }
  },
  {
    id: "evt0-011",
    judul: "Balitung mengeluarkan Prasasti Mantyasih",
    tahun: "907",
    mulai: 898,
    akhir: 928,
    lokasi: { nama: "Mantyasih (Meteseh), Magelang, Jawa Tengah", lat: -7.47, lng: 110.21, presisi: "kota" },
    kategori: "politik",
    moda: "kuda",
    penting: false,
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/7/7d/Prasasti_Mantyasih.jpg", alt: "Prasasti Mantyasih, dikeluarkan Balitung pada 907", sumber: "Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Raja Balitung memberi hadiah kepada lima patih penjaga jalan dan mencantumkan daftar raja-raja sebelumnya.",
    cerita: {
      L1: "Rakai Watukura Dyah Balitung memerintah Medang sekitar tahun 898 sampai 910. Pada 11 April 907 ia mengeluarkan Prasasti Mantyasih pada lempeng tembaga. Isinya memberi hadiah tanah kepada lima patih yang berjasa menjaga keamanan jalan. Prasasti itu juga memuat daftar raja sejak Sanjaya. Daftar ini sangat membantu ahli sejarah menyusun urutan raja Medang.",
      L2: "Balitung adalah raja Medang pertama yang prasastinya banyak ditemukan di Jawa Tengah dan Jawa Timur sekaligus. Hal itu menandakan bahwa pengaruh istana sudah menjangkau dua lembah sungai yang subur. Prasasti Mantyasih menceritakan lima patih yang dipilih bergantian untuk menjalankan tugas. Mereka berjasa ketika raja menikah dan menjaga penduduk Desa Kuning yang ketakutan karena gangguan di jalan. Sebagai balasan, tanah di Mantyasih dan sekitarnya dijadikan sima, sehingga hasilnya dipakai oleh mereka dan untuk tempat suci. Upacara penetapan digambarkan dengan rinci. Ada pembagian kain dan emas, makan bersama, pertunjukan, pemecahan telur, dan kutukan bagi siapa saja yang melanggar ketetapan. Dalam bagian kutukan itulah para raja pendahulu dipanggil sebagai pelindung, dimulai dari Rakai Mataram Sang Ratu Sanjaya. Sesudahnya disebut Panangkaran, Panunggalan, Warak, Garung, Pikatan, Kayuwangi, Watuhumalang, dan akhirnya Balitung. Temuan emas di Wonoboyo, Klaten, yang umumnya ditempatkan pada sekitar masa yang sama, memperlihatkan kekayaan kalangan atas kerajaan. Sima ini diwariskan dan diatur dengan ketentuan yang ditulis rinci dalam prasasti.",
      L3: "Daftar raja di Mantyasih lama dianggap sebagai silsilah lengkap Wangsa Sanjaya. Anggapan itu berubah setelah Prasasti Wanua Tengah III ditemukan di Temanggung pada 1983. Prasasti bertahun 908 ini juga dikeluarkan Balitung, tetapi memuat lebih banyak nama beserta tanggal penobatannya. Beberapa raja yang memerintah sangat singkat atau terusir muncul di sana dan tidak disebut di Mantyasih. Perbedaannya masuk akal jika tujuan keduanya dibandingkan. Mantyasih memanggil raja yang dianggap berhasil sebagai pelindung, sedangkan Wanua Tengah III menjelaskan riwayat sebidang sawah yang statusnya berubah dari satu raja ke raja lain. Jadi daftar leluhur bukan catatan netral. Urutan itu disusun untuk memperkuat kedudukan orang yang mengeluarkannya. Kedudukan Balitung sendiri menimbulkan pertanyaan. Banyak ahli menduga ia naik takhta karena perkawinan, sebab prasasti memberi tempat khusus pada pernikahannya. Menyebut deretan raja sejak Sanjaya dapat dibaca sebagai usaha menutup kelemahan haknya. Istilah Wangsa Sanjaya yang sering dipakai buku pelajaran pun tidak terdapat dalam kedua prasasti. Masa Balitung berakhir dengan tidak jelas. Prasasti terakhirnya berasal dari sekitar 910, lalu muncul Daksa yang sebelumnya menjabat Rakai Hino. Sebagian peneliti menduga terjadi perebutan kekuasaan, tetapi bukti langsungnya tidak ada. Perlu dicatat pula bahwa tanggal 11 April 907 sekarang diperingati sebagai hari jadi Kota Magelang. Keputusan itu bermakna bagi identitas kota, walaupun prasasti sendiri hanya membicarakan penetapan tanah, bukan pendirian sebuah kota."
    },
    catatan: "Daftar raja di Mantyasih (907) berbeda dari Wanua Tengah III (908), jadi urutan raja Medang masih dapat berubah.",
    sumber: ["Boechari, Melacak Sejarah Kuno Indonesia Lewat Prasasti", "Kusen, Raja-raja Mataram Kuna dari Sanjaya sampai Balitung (1994)", "Sejarah Nasional Indonesia II"],
    kuis: { tanya: "Mengapa Prasasti Mantyasih penting bagi ahli sejarah?", pilihan: ["Karena memuat peta Pulau Jawa", "Karena memuat daftar raja Medang sejak Sanjaya", "Karena menceritakan perang melawan Chola"], benar: 1, penjelasan: "Daftar raja di dalamnya dibandingkan dengan Prasasti Wanua Tengah III untuk menyusun urutan raja Medang." },
    keputusan: { peran: "Dyah Balitung, raja Medang", situasi: "Jalan di sekitar Gunung Sumbing dan Sindoro tidak aman, dan penduduk desa ketakutan. Lima patih berhasil menjaga mereka.", pilihan: [
      { id: "a", teks: "Ganti para patih dengan pasukan istana.", konsekuensi: "Skenario alternatif: istana lebih berkuasa, tetapi dukungan pemuka setempat hilang." },
      { id: "b", teks: "Ucapkan terima kasih tanpa hadiah apa pun.", konsekuensi: "Skenario alternatif: kas tetap utuh, tetapi semangat para patih menurun." },
      { id: "c", teks: "Tetapkan tanah Mantyasih sebagai sima untuk mereka.", konsekuensi: "Para patih terikat pada raja, dan keamanan jalan terjaga.", historis: true }
    ], hasilHistoris: "Balitung menetapkan sima bagi lima patih di Mantyasih pada 907 dan mencantumkan nama raja-raja terdahulu." }
  },
  {
    id: "evt0-012",
    judul: "Prasasti Keping Tembaga Laguna menyebut pemimpin Medang",
    tahun: "900",
    mulai: 890,
    akhir: 940,
    lokasi: { nama: "Laguna de Bay, Luzon, Filipina", lat: 14.3, lng: 121.46, presisi: "kawasan" },
    kategori: "diplomasi",
    moda: "perahu",
    penting: false,
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/02/Laguna_Copperplate_Inscription_in_the_National_Museum_of_Anthropology.jpg/960px-Laguna_Copperplate_Inscription_in_the_National_Museum_of_Anthropology.jpg", alt: "Prasasti Keping Tembaga Laguna di Museum Nasional Antropologi, Manila", sumber: "Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Surat pembebasan utang berbahasa Melayu Kuno ditemukan di Luzon dan memperlihatkan jaringan yang sangat luas.",
    cerita: {
      L1: "Di dekat danau Laguna de Bay, Filipina, ditemukan lempeng tembaga bertanggal tahun 900. Tulisannya memakai aksara yang mirip aksara Jawa Kuno dan bahasa Melayu Kuno. Isinya menyatakan seorang bernama Namwaran beserta keluarganya bebas dari utang emas. Di dalamnya disebut beberapa pemimpin daerah, termasuk yang berasal dari Medang. Artinya, Luzon sudah terhubung dengan Nusantara bagian barat.",
      L2: "Lempeng itu ditemukan pada akhir 1980-an oleh pengeruk pasir di muara Sungai Lumbang. Antoon Postma, ahli tulisan Mangyan yang tinggal di Filipina, membaca isinya dan menerbitkannya pada awal 1990-an. Tanggal yang tertulis adalah tahun 822 Saka, sama dengan tahun 900 Masehi. Menurut teks, utang Namwaran sebesar satu kati dan delapan suwarna emas dinyatakan lunas di hadapan pemimpin Tundun, yang biasanya dikenali sebagai Tondo di Manila. Anak-anaknya, di antaranya Angkatan dan Bukah, ikut dibebaskan. Bahasa yang dipakai terutama Melayu Kuno dengan banyak kata Sanskerta serta beberapa kata yang dekat dengan Jawa Kuno dan Tagalog Kuno. Pada masa itu bahasa Melayu memang berfungsi sebagai bahasa pergaulan di pelabuhan. Penyebutan pemimpin di Medang menarik karena nama itu sama dengan kerajaan Balitung di Jawa. Utang yang dihitung dengan ukuran emas memperlihatkan adanya aturan hukum, jabatan, dan satuan berat yang dikenal bersama di berbagai pulau. Barang dan orang bergerak, dan bersama mereka ikut pula cara menulis surat resmi.",
      L3: "Keaslian lempeng sempat diragukan karena ditemukan di luar penggalian resmi dan dibeli dari pedagang barang antik. Pemeriksaan bahan, bentuk huruf, serta perhitungan kalender membuat kebanyakan ahli menerimanya sebagai benda asli. Arti beberapa bagian tetap diperdebatkan. Postma membaca Medang sebagai kerajaan di Jawa, sedangkan sebagian penulis Filipina mencari tempat bernama serupa di Luzon atau Mindanao. Letak Pailah, Puliran, dan Binwangan juga bergantung pada kecocokan bunyi, yang dapat menyesatkan apabila tidak didukung temuan lain. Hubungan politik menjadi pertanyaan berikutnya. Lempeng ini tidak membuktikan bahwa Jawa atau Sriwijaya memerintah Filipina. Penyebutan beberapa pemimpin dapat berarti persekutuan, hubungan keluarga, penghormatan, atau sekadar kesaksian dalam perkara utang. Para peneliti yang meninjau ulang prasasti ini menekankan kedekatannya dengan kebiasaan dokumen resmi di Jawa dan Sumatra, sekaligus mengingatkan bahwa sebagian kalimatnya memiliki ciri tersendiri. Bagi sejarah Filipina, temuan ini menggeser catatan tertulis tertua hampir enam abad sebelum kedatangan Spanyol. Bagi sejarah Nusantara, artinya tidak kalah besar. Peta modern dengan garis batas negara membuat Luzon tampak terpisah, padahal laut pada abad ke-10 justru menghubungkan daerah tersebut dengan Kalimantan, Sulawesi, dan Jawa. Karena hanya ada satu dokumen semacam ini, para peneliti berhati-hati untuk tidak membangun cerita terlalu besar di atasnya. Penemuan prasasti serupa akan sangat membantu menguji apakah surat Namwaran merupakan kejadian khusus atau kebiasaan yang umum. Lempeng ini juga menunjukkan bahwa pembuatan dokumen resmi dengan ketentuan tertulis dikenal luas di pelabuhan Asia Tenggara."
    },
    catatan: "Medang dalam lempeng ini sering dihubungkan dengan kerajaan di Jawa, tetapi sebagian peneliti mengusulkan tempat lain di Filipina.",
    sumber: ["Antoon Postma, kajian tentang Laguna Copper-Plate Inscription", "National Museum of the Philippines"],
    kuis: { tanya: "Apa isi utama Prasasti Keping Tembaga Laguna?", pilihan: ["Pengumuman perang antara Luzon dan Jawa", "Pernyataan bebas utang bagi keluarga Namwaran", "Daftar harga rempah Maluku"], benar: 1, penjelasan: "Lempeng bertahun 900 itu menyatakan Namwaran dan keluarganya bebas dari utang emas." },
    keputusan: { peran: "Pemimpin Tundun", situasi: "Keluarga Namwaran meminta utang emasnya dinyatakan lunas. Tanpa bukti tertulis, keturunannya kelak bisa ditagih lagi.", pilihan: [
      { id: "a", teks: "Buat surat resmi pada lempeng tembaga di hadapan para saksi.", konsekuensi: "Keluarga itu terlindungi, dan keputusannya masih terbaca lebih dari seribu tahun kemudian.", historis: true },
      { id: "b", teks: "Cukup umumkan secara lisan di pasar.", konsekuensi: "Skenario alternatif: cepat dan murah, tetapi mudah disangkal oleh generasi berikutnya." },
      { id: "c", teks: "Tolak permintaan dan jadikan mereka pelayan.", konsekuensi: "Skenario alternatif: kamu mendapat tenaga kerja, tetapi kehilangan kepercayaan sekutu." }
    ], hasilHistoris: "Pembebasan utang ditulis pada lempeng tembaga dan disaksikan beberapa pemimpin daerah." }
  },
  {
    id: "evt0-013",
    judul: "Sri Kesari Warmadewa mendirikan tugu Blanjong di Bali",
    tahun: "914",
    mulai: 905,
    akhir: 988,
    lokasi: { nama: "Blanjong, Sanur, Bali", lat: -8.705, lng: 115.255, presisi: "situs" },
    kategori: "politik",
    moda: "perahu",
    penting: false,
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Sanur_Belankong_Pillar.jpg/960px-Sanur_Belankong_Pillar.jpg", alt: "Tugu Prasasti Blanjong di Sanur", sumber: "Wikimedia Commons · CC BY-SA 3.0" },
    ringkas: "Tugu kemenangan dua bahasa di Sanur mencatat raja Bali yang namanya tertua diketahui.",
    cerita: {
      L1: "Di Sanur, Bali, berdiri tugu batu yang penuh tulisan kuno. Tugu ini dibuat sekitar tahun 914 oleh raja bernama Sri Kesari Warmadewa. Isinya menceritakan kemenangan atas musuh di Gurun dan Suwal. Tulisannya memakai dua bahasa, yaitu Bali Kuno dan Sanskerta. Sri Kesari adalah salah satu raja Bali tertua yang namanya kita ketahui.",
      L2: "Prasasti Blanjong mempunyai susunan yang tidak biasa. Bagian berbahasa Bali Kuno ditulis dengan aksara dari India utara, sedangkan bagian berbahasa Sanskerta ditulis dengan aksara Bali Kuno. Pertukaran itu menunjukkan bahwa penulisnya menguasai dua tradisi sekaligus dan ingin dibaca oleh kalangan yang berbeda. Nama Warmadewa juga dipakai oleh raja-raja Sriwijaya dan beberapa kerajaan lain di Asia Tenggara. Sebelum Sri Kesari, prasasti di Bali sudah ada sejak 882, tetapi tidak menyebut nama raja. Yang tercantum hanyalah istana di Singhamandawa beserta pejabatnya. Sesudah Blanjong, muncul raja-raja seperti Ugrasena dan kemudian Tabanendra Warmadewa. Mereka mengatur desa, pajak, perdagangan, serta tempat suci. Letak tugu di dekat pantai Sanur memberi kesan bahwa kemenangan yang dicatat berkaitan dengan pelayaran. Gurun sering dihubungkan dengan Nusa Penida atau Lombok, dan Suwal diduga berada di pesisir. Bali pada abad ke-10 dengan demikian bukan pulau terpencil. Penguasanya mengenal bahasa suci India, memiliki hubungan laut dengan tetangga, dan membangun pemerintahan yang mandiri dari Jawa.",
      L3: "Tugu ini mulai dikenal dunia ilmiah pada 1932 dan dibaca antara lain oleh W.F. Stutterheim serta Roelof Goris. Permukaannya aus oleh udara laut, sehingga pembacaan tanggal dan nama tempat tidak seragam. Sebagian menulis 913, sebagian 914 atau 917, bergantung pada penafsiran angka tahun Saka yang dinyatakan dengan kata-kata kiasan. Asal Sri Kesari menjadi perdebatan lama. Karena memakai nama Warmadewa dan beragama Buddha menurut dugaan sebagian ahli, ia pernah dianggap sebagai bangsawan Sriwijaya atau keturunan Syailendra yang datang dari luar. Pendapat itu tidak dapat dibuktikan, sebab gelar yang sama dipakai luas tanpa harus menandakan hubungan darah. Pandangan lain melihatnya sebagai penguasa setempat yang mengambil gelar bergengsi untuk menguatkan kedudukan. Cerita tradisi Bali kemudian mengaitkan Sri Kesari dengan pendirian tempat suci di Besakih, namun kisah itu tercatat jauh lebih belakangan. Hubungan antara Singhamandawa dan Sri Kesari juga belum jelas. Keduanya mungkin satu garis kekuasaan, mungkin pula dua pusat yang bersaing. Bentuk prasasti dua bahasa mengundang tafsir tentang pembacanya. Bahasa Sanskerta biasanya menunjuk kepada para dewa dan kalangan terpelajar antarbangsa, sedangkan bahasa Bali Kuno lebih dekat dengan pejabat dan penduduk. Dengan memakai keduanya, raja menyatakan diri sebagai bagian dari dunia yang luas tanpa meninggalkan bahasa sendiri. Karena jumlah sumber dari masa ini sangat sedikit, daftar raja Bali awal masih mengandung celah panjang, dan temuan baru dapat mengubah kedudukan Sri Kesari sebagai raja tertua yang bernama."
    },
    catatan: "Tahun 913, 914, dan 917 sama-sama ditemukan dalam buku karena permukaan tugu aus. Asal-usul Sri Kesari belum pasti.",
    sumber: ["Roelof Goris, Prasasti Bali (1954)", "W.F. Stutterheim, tulisan tentang tugu Sanur", "Sejarah Nasional Indonesia II"],
    kuis: { tanya: "Apa keistimewaan Prasasti Blanjong?", pilihan: ["Ditulis di atas daun lontar", "Memakai bahasa Bali Kuno dan Sanskerta", "Dibuat oleh raja dari Maluku"], benar: 1, penjelasan: "Prasasti itu memakai dua bahasa dan dua aksara yang dipertukarkan, dan menyebut Raja Sri Kesari Warmadewa." },
    keputusan: { peran: "Sri Kesari Warmadewa, raja di Bali", situasi: "Pasukanmu menang di Gurun dan Suwal. Kamu ingin kemenangan itu dikenang oleh rakyat dan juga tamu dari seberang laut.", pilihan: [
      { id: "a", teks: "Adakan pesta besar tanpa membuat catatan.", konsekuensi: "Skenario alternatif: rakyat senang, tetapi namamu mungkin dilupakan setelah beberapa generasi." },
      { id: "b", teks: "Dirikan tugu dengan dua bahasa di dekat pantai.", konsekuensi: "Namamu tercatat sampai sekarang dan dapat dibaca oleh dua kalangan.", historis: true },
      { id: "c", teks: "Kirim laporan kemenangan kepada raja di Jawa saja.", konsekuensi: "Skenario alternatif: hubungan dengan Jawa erat, tetapi kedudukanmu tampak seperti bawahan." }
    ], hasilHistoris: "Sri Kesari mendirikan tugu kemenangan di Blanjong, dan namanya kini termasuk raja Bali tertua yang diketahui." }
  },
  {
    id: "evt0-014",
    judul: "Udayana dan Mahendradatta memerintah Bali bersama",
    tahun: "989–1011",
    mulai: 989,
    akhir: 1078,
    lokasi: { nama: "Pejeng dan Tampaksiring, Gianyar, Bali", lat: -8.46, lng: 115.31, presisi: "kawasan" },
    kategori: "politik",
    moda: "perahu",
    penting: false,
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f8/Gunung_Kawi_Bali.jpg/960px-Gunung_Kawi_Bali.jpg", alt: "Candi tebing Gunung Kawi di Tampaksiring, dari masa putra Udayana", sumber: "Wikimedia Commons · CC BY 4.0" },
    ringkas: "Pernikahan raja Bali dengan putri Jawa mempererat dua istana dan mengubah bahasa prasasti di Bali.",
    cerita: {
      L1: "Pada akhir abad ke-10 Raja Udayana memerintah Bali bersama permaisurinya, Mahendradatta, putri dari istana Jawa Timur. Nama keduanya tertulis berdampingan dalam prasasti. Pengaruh Jawa makin terasa, misalnya dalam bahasa surat resmi. Putra mereka, Airlangga, kelak menjadi raja besar di Jawa. Putra yang lain, Marakata dan Anak Wungsu, memerintah di Bali.",
      L2: "Mahendradatta bergelar Gunapriya Dharmapatni. Dalam prasasti pada awal pemerintahan, namanya justru ditulis lebih dahulu daripada nama Udayana. Hal ini menunjukkan kedudukannya yang tinggi, kemungkinan karena ia berasal dari Wangsa Isana yang berkuasa di Jawa. Sejak masa itu bahasa Jawa Kuno makin sering dipakai dalam prasasti Bali, menggantikan bahasa Bali Kuno yang lazim sebelumnya. Susunan jabatan istana juga memperlihatkan kemiripan dengan Jawa. Setelah sekitar 1001 nama permaisuri tidak lagi muncul, sehingga diduga ia telah wafat. Arca Durga di Bukit Dharma, Kutri, sering dianggap sebagai perwujudannya. Udayana sendiri disebut sampai sekitar 1011. Marakata kemudian memimpin, disusul Anak Wungsu yang memerintah lama, kira-kira 1049 sampai 1077. Pada masa Anak Wungsu kegiatan pertanian, peternakan, dan perdagangan diatur dalam banyak prasasti. Candi tebing Gunung Kawi di Tampaksiring, dengan deretan candi setinggi sekitar tujuh meter yang dipahat pada dinding batu, biasanya dikaitkan dengan keluarga ini. Salah satu candinya memuat tulisan singkat tentang raja yang didharmakan di Jalu.",
      L3: "Pernikahan Udayana dan Mahendradatta kerap digambarkan sebagai tanda Jawa menguasai Bali. Prasasti tidak mendukung kesimpulan sejauh itu. Keputusan tetap dikeluarkan atas nama raja Bali, dan pajak tidak terlihat dikirim ke Jawa. Yang lebih tepat ialah hubungan kerabat yang membawa pengaruh budaya ke dua arah, sebab Airlangga dari Bali akhirnya justru memerintah di Jawa. Perubahan bahasa prasasti juga berlangsung bertahap, dan sebagian keputusan sesudahnya masih memuat istilah Bali Kuno. Asal Udayana turut menjadi bahan dugaan. Ada peneliti yang menghubungkannya dengan pangeran Kamboja bernama serupa, tetapi pendapat ini hanya bertumpu pada kesamaan nama dan sedikit petunjuk waktu. Mahendradatta memiliki kehidupan kedua dalam cerita rakyat. Ia sering disamakan dengan Calon Arang, janda sakti dari Girah yang menyebarkan wabah, dan kemudian dengan tokoh Rangda. Penyamaan tersebut muncul pada tulisan modern dan sulit dipertahankan, karena naskah Calon Arang tertua yang dikenal berasal dari abad ke-16. Sejumlah peneliti mengingatkan bahaya mengubah tokoh perempuan berkuasa menjadi gambaran penyihir. Gunung Kawi pun tidak sepenuhnya terjelaskan. Stutterheim menduga candi-candinya dibuat untuk Anak Wungsu beserta para istrinya, sedangkan Damais membaca tulisan di sana sebagai petunjuk kepada Udayana dan putra-putranya. Kedua tafsir sama-sama bergantung pada beberapa kata pendek. Ceruk di sekitar candi dipakai sebagai tempat bertapa, sehingga situs itu lebih tepat dilihat sebagai kompleks keagamaan daripada makam. Dari sini tampak bahwa keluarga Udayana dikenal melalui tiga jenis jejak yang berlainan, yaitu prasasti resmi, bangunan suci, dan cerita yang tumbuh berabad-abad sesudahnya. Masing-masing harus dibaca menurut waktunya."
    },
    catatan: "Tahun wafat Mahendradatta dan Udayana hanya disimpulkan dari hilangnya nama mereka dalam prasasti. Kaitan dengan Calon Arang adalah tradisi kemudian.",
    sumber: ["Roelof Goris, Prasasti Bali (1954)", "A.J. Bernet Kempers, Monumental Bali", "Sejarah Nasional Indonesia II"],
    kuis: { tanya: "Siapa putra Udayana dan Mahendradatta yang menjadi raja di Jawa?", pilihan: ["Anak Wungsu", "Jayabhaya", "Airlangga"], benar: 2, penjelasan: "Airlangga menikah dengan putri Dharmawangsa Teguh, lolos dari pralaya, lalu dinobatkan di Jawa pada 1019. Anak Wungsu memerintah di Bali." },
    keputusan: { peran: "Raja Udayana", situasi: "Istana Jawa Timur mengundang putramu, Airlangga, untuk dinikahkan dengan putri raja. Perjalanannya jauh dan politik di Jawa tidak selalu tenang.", pilihan: [
      { id: "a", teks: "Izinkan Airlangga berangkat ke Jawa.", konsekuensi: "Hubungan dua istana makin erat, walaupun putramu kelak menghadapi bahaya besar.", historis: true },
      { id: "b", teks: "Tahan Airlangga supaya kelak memerintah Bali.", konsekuensi: "Skenario alternatif: ia aman di rumah, tetapi kesempatan di Jawa hilang." },
      { id: "c", teks: "Minta putri Jawa datang ke Bali.", konsekuensi: "Skenario alternatif: istanamu bertambah megah, tetapi raja Jawa bisa merasa direndahkan." }
    ], hasilHistoris: "Airlangga pergi ke Jawa, selamat dari penyerangan 1016, dan menjadi raja tiga tahun kemudian." }
  },
  {
    id: "evt0-015",
    judul: "Pasukan Jawa menyerang Sriwijaya",
    tahun: "990–992",
    mulai: 986,
    akhir: 1005,
    lokasi: { nama: "Palembang, Sumatra Selatan", lat: -3.05, lng: 104.6, presisi: "kota" },
    rute: [{ nama: "Serangan dari Jawa Timur ke Sriwijaya", kepastian: "perkiraan", titik: [[-6.9, 112.6], [-5.9, 110.5], [-5.2, 108.0], [-3.8, 106.3], [-2.4, 105.4], [-2.99, 104.76]] }],
    kategori: "perang",
    moda: "jong",
    penting: false,
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a3/Candi_Muara_Takus_%282%29.jpg/960px-Candi_Muara_Takus_%282%29.jpg", alt: "Candi Muara Takus di Riau, peninggalan Buddha dari masa Sriwijaya dan sesudahnya", sumber: "Wikimedia Commons · CC BY 4.0" },
    ringkas: "Utusan Sriwijaya di Tiongkok tertahan bertahun-tahun karena negerinya diserbu pasukan Jawa.",
    cerita: {
      L1: "Menjelang tahun 1000 Jawa dan Sriwijaya bersaing di laut. Catatan Dinasti Song menyebut utusan Sriwijaya yang hendak pulang dari Tiongkok mendengar bahwa negerinya diserang pasukan Jawa. Ia terpaksa menunggu di Tiongkok selatan dan meminta perlindungan kaisar. Utusan dari Jawa juga mengakui bahwa kedua negeri terus berperang. Serangan itu terjadi sekitar tahun 990.",
      L2: "Menurut sejarah resmi Song, utusan Sanfoqi tiba di ibu kota Tiongkok pada 988. Ketika hendak kembali, ia mendengar kabar penyerbuan oleh Shepo, nama Tiongkok untuk Jawa, lalu tinggal di Guangzhou. Pada tahun 992 ia mencoba berlayar sampai Campa, tetapi berita yang diterimanya masih buruk. Ia kembali dan memohon agar kaisar mengumumkan bahwa Sanfoqi berada dalam perlindungan Tiongkok. Pada tahun yang sama utusan Jawa datang membawa mutiara, gading, kayu cendana, dan kain. Jawa pada masa itu diperintah oleh Dharmawangsa Teguh atau pendahulunya. Alasan serangan kemungkinan berhubungan dengan persaingan perdagangan. Setelah Song membuka kembali pelabuhan bagi pedagang asing, keuntungan dari jalur laut meningkat tajam. Istana di Lembah Brantas ingin berdagang langsung tanpa terhambat Sriwijaya. Serangan tidak menghasilkan penaklukan tetap. Pada 1003 raja Sriwijaya, Sri Cudamani Warmadewa, kembali mengirim utusan dan meminta nama serta lonceng bagi kuil Buddha yang dibangunnya untuk mendoakan kaisar. Hubungan baik dengan Tiongkok dan Chola pada tahun-tahun berikutnya menunjukkan bahwa Sriwijaya cepat pulih.",
      L3: "Peristiwa ini hampir seluruhnya diketahui dari arsip Tiongkok. Di Jawa tidak ada prasasti yang membanggakan kemenangan, dan di Sumatra tidak ada yang mengeluhkan kerusakan. Keadaan tersebut mengingatkan kita bahwa kabar disampaikan oleh seorang utusan yang sedang meminta bantuan. Ia memiliki alasan untuk membesarkan bahaya. Pengakuan utusan Jawa tentang permusuhan memang memperkuat cerita, tetapi tidak menjelaskan siapa yang menyerang lebih dahulu. Nama rajanya pun merupakan kesimpulan. Sumber Song menyebut raja Jawa dengan sebutan yang sulit dicocokkan dengan nama dalam prasasti, sehingga hubungan dengan Dharmawangsa Teguh terutama didasarkan pada perkiraan masa pemerintahannya. O.W. Wolters menafsirkan pertikaian itu sebagai bagian dari perebutan kedudukan istimewa dalam perdagangan upeti. Siapa yang diakui kaisar dapat menguasai arus barang mewah. Peneliti lain, seperti Kenneth R. Hall, menempatkannya dalam perubahan yang lebih luas ketika Jawa mengembangkan pelabuhan sendiri dan menjadi penghubung rempah dari timur. Dugaan bahwa Sriwijaya membalas lewat Haji Wurawari pada 1016 juga berawal dari kejadian ini. Hubungan sebab dan akibat tersebut menarik, tetapi terdapat jarak sekitar seperempat abad tanpa bukti penghubung. Buku pelajaran sebaiknya menuliskannya sebagai kemungkinan. Nama Sanfoqi pun memerlukan catatan. Kata itu lama dianggap salinan langsung dari Sriwijaya, padahal sejumlah peneliti menduga sebutan tersebut menunjuk suatu gabungan pelabuhan di sekitar Selat Malaka. Jika demikian, kita tidak dapat memastikan pelabuhan mana yang sebenarnya terkena serangan. Pelajaran yang dapat diambil adalah pentingnya membandingkan sumber asing dengan bukti setempat, dan keberanian mengakui ketika bukti setempat belum ditemukan."
    },
    catatan: "Serangan ini diketahui dari catatan Dinasti Song. Nama raja Jawa yang memerintahkannya tidak disebut dengan jelas.",
    sumber: ["Song Shi (Sejarah Dinasti Song), bagian Sanfoqi dan Shepo", "O.W. Wolters, The Fall of Srivijaya in Malay History", "Kenneth R. Hall, Maritime Trade and State Development in Early Southeast Asia"],
    kuis: { tanya: "Dari mana serangan Jawa terhadap Sriwijaya sekitar tahun 990 terutama diketahui?", pilihan: ["Catatan Dinasti Song di Tiongkok", "Relief Candi Prambanan", "Surat pedagang Portugis"], benar: 0, penjelasan: "Sejarah resmi Song mencatat utusan Sriwijaya yang tertahan di Tiongkok karena negerinya diserang Jawa." },
    keputusan: { peran: "Utusan Sriwijaya di Guangzhou", situasi: "Kabar datang bahwa pasukan Jawa menyerbu negerimu. Kapalmu siap, tetapi jalur pulang berbahaya.", pilihan: [
      { id: "a", teks: "Pulang secepatnya dan ikut bertempur.", konsekuensi: "Skenario alternatif: kamu membela negeri, tetapi kapalmu bisa dicegat di tengah laut." },
      { id: "b", teks: "Menetap di Tiongkok sebagai pedagang.", konsekuensi: "Skenario alternatif: kamu aman, tetapi tugas dari raja terbengkalai." },
      { id: "c", teks: "Tunggu di Tiongkok dan minta perlindungan kaisar bagi Sriwijaya.", konsekuensi: "Negerimu memperoleh dukungan diplomatik walaupun bantuan pasukan tidak dikirim.", historis: true }
    ], hasilHistoris: "Utusan itu menunggu, sempat mencoba pulang lewat Campa pada 992, lalu memohon pengumuman perlindungan dari kaisar." }
  },
  {
    id: "evt0-016",
    judul: "Wirataparwa disadur ke dalam bahasa Jawa Kuno",
    tahun: "996",
    mulai: 991,
    akhir: 1018,
    lokasi: { nama: "Istana Medang di Jawa Timur", lat: -7.45, lng: 111.85, presisi: "kawasan" },
    kategori: "budaya",
    moda: "kafilah",
    penting: false,
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/37/Bali-lontar-Sawan-Adiparwa_%28A%29.jpg/960px-Bali-lontar-Sawan-Adiparwa_%28A%29.jpg", alt: "Lontar Adiparwa koleksi Desa Sawan, Bali", sumber: "Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Kisah Mahabharata mulai diceritakan dalam prosa Jawa Kuno atas dukungan Dharmawangsa Teguh.",
    cerita: {
      L1: "Pada tahun 996 kitab Wirataparwa dibacakan di hadapan Raja Dharmawangsa Teguh. Kitab ini adalah bagian dari Mahabharata yang disadur dari bahasa Sanskerta ke bahasa Jawa Kuno. Ceritanya tentang para Pandawa yang menyamar di Kerajaan Wirata. Berkat saduran seperti ini, kisah India dapat dinikmati orang Jawa dan kemudian hidup dalam wayang.",
      L2: "Pembacaan Wirataparwa dimulai pada 14 Oktober dan berakhir pada 12 November 996. Keterangan tanggal yang sangat rinci ini terdapat di dalam kitabnya sendiri. Bagian lain dari Mahabharata, seperti Adiparwa dan Bhismaparwa, disusun dalam lingkungan yang sama. Tujuannya dinyatakan sebagai membahasajawakan ajaran Wyasa. Penyadur tidak menerjemahkan setiap baris. Mereka meringkas cerita dalam bentuk prosa, lalu menyelipkan kutipan pendek berbahasa Sanskerta sebagai penanda dan penguat. Cara ini membantu pembaca yang belajar bahasa suci sekaligus memudahkan pendengar memahami jalan cerita. Bahasa Jawa Kuno pun tumbuh menjadi bahasa sastra yang mampu menyampaikan pemikiran rumit. Pengaruhnya sangat panjang. Pada masa berikutnya para pujangga mengambil bahan dari kitab parwa untuk menulis kakawin, antara lain Arjunawiwaha dan Bharatayuddha. Setelah kerajaan Hindu-Buddha di Jawa berakhir, naskah-naskah itu terutama terpelihara di Bali. Para penulis Bali menyalinnya berulang kali pada daun lontar, yang mudah rusak di udara lembap, sehingga teks abad ke-10 masih dapat dibaca sampai sekarang. Naskah ini kemudian menjadi contoh penting bagi pujangga yang menulis kakawin pada abad-abad berikutnya.",
      L3: "Naskah yang kita miliki bukan naskah dari tahun 996. Yang tersisa adalah salinan jauh lebih muda, kebanyakan dari Bali, yang telah melalui banyak tangan. Para ahli filologi membandingkan berbagai salinan untuk memperkirakan bunyi teks awal. P.J. Zoetmulder menempatkan kitab parwa sebagai awal perkembangan prosa Jawa Kuno, meskipun Ramayana Kakawin kemungkinan lebih tua. Penelitian kutipan Sanskerta di dalamnya memberi hasil menarik. Beberapa baris dekat dengan versi Mahabharata dari India bagian tertentu, sehingga membantu peneliti menelusuri jalur kedatangan naskah. Akan tetapi, kitab parwa juga memuat kesalahan tata bahasa pada kutipan, entah karena penyadur, entah karena penyalin sesudahnya. Pertanyaan lain menyangkut alasan raja mendukung pekerjaan itu. Sebagian peneliti melihat tujuan keagamaan, sebab mendengarkan kisah suci dianggap membawa pahala. Sebagian lain menekankan tujuan politik. Dengan menyamakan raja Jawa dan para pahlawan Bharata, istana menempatkan dirinya dalam sejarah dunia yang agung. Kedua alasan dapat berjalan bersamaan. Gagasan bahwa budaya Jawa hanya meniru India juga perlu ditinggalkan. Sheldon Pollock memakai contoh Jawa untuk menunjukkan peralihan besar, ketika bahasa setempat mulai dipakai bagi karya sastra yang sebelumnya hanya ditulis dalam bahasa Sanskerta. Dalam proses itu cerita dipilih, dipendekkan, dan diberi makna baru. Tokoh punakawan seperti Semar, misalnya, tidak berasal dari Mahabharata India dan baru muncul dalam perkembangan sastra serta pertunjukan Jawa pada masa kemudian. Membaca Wirataparwa dengan demikian berarti melihat pertemuan dua dunia bahasa, bukan sekadar pemindahan cerita. Siapa nama penyadurnya tidak diketahui, dan hal itu mengingatkan bahwa banyak karya besar lahir dari kerja orang yang tidak tercatat."
    },
    catatan: "Teks yang ada sekarang berasal dari salinan yang jauh lebih muda. Nama penyadurnya tidak diketahui.",
    sumber: ["P.J. Zoetmulder, Kalangwan: Sastra Jawa Kuno Selayang Pandang", "Sheldon Pollock, The Language of the Gods in the World of Men", "Sejarah Nasional Indonesia II"],
    kuis: { tanya: "Apa yang dilakukan para pujangga dengan Mahabharata pada masa Dharmawangsa Teguh?", pilihan: ["Melarang ceritanya dibacakan", "Menerjemahkannya ke bahasa Tionghoa", "Menyadurnya ke dalam prosa Jawa Kuno"], benar: 2, penjelasan: "Kitab parwa seperti Wirataparwa (996) meringkas kisah Sanskerta dalam prosa Jawa Kuno dengan beberapa kutipan aslinya." },
    keputusan: { peran: "Pujangga istana Dharmawangsa Teguh", situasi: "Raja ingin kisah Mahabharata dipahami lebih banyak orang, tetapi naskahnya panjang dan berbahasa Sanskerta.", pilihan: [
      { id: "a", teks: "Salin naskah Sanskerta apa adanya.", konsekuensi: "Skenario alternatif: kesucian bahasa terjaga, tetapi hanya sedikit orang yang mengerti." },
      { id: "b", teks: "Ringkas ceritanya dalam bahasa Jawa Kuno dengan kutipan Sanskerta.", konsekuensi: "Cerita mudah dipahami, dan bahasa Jawa Kuno berkembang sebagai bahasa sastra.", historis: true },
      { id: "c", teks: "Ganti semua tokoh dengan nama raja Jawa.", konsekuensi: "Skenario alternatif: terasa dekat, tetapi hubungan dengan kisah aslinya terputus." }
    ], hasilHistoris: "Para pujangga menyusun kitab parwa dalam prosa Jawa Kuno dan mempertahankan kutipan Sanskerta sebagai penanda." }
  },
  {
    id: "evt0-017",
    judul: "Atisa belajar agama Buddha di Sriwijaya",
    tahun: "sekitar 1012",
    mulai: 1006,
    akhir: 1026,
    lokasi: { nama: "Sumatra bagian timur (Sriwijaya dan Melayu)", lat: -1.95, lng: 103.9, presisi: "kawasan" },
    kategori: "agama",
    moda: "jong",
    penting: false,
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Atisha.jpg/960px-Atisha.jpg", alt: "Lukisan Tibet yang menggambarkan Atisa", sumber: "Wikimedia Commons · Public domain" },
    ringkas: "Biksu ternama dari Benggala berlayar ke Suwarnadwipa dan berguru kepada Dharmakirti selama dua belas tahun.",
    cerita: {
      L1: "Atisa Dipankara adalah biksu cendekia dari Benggala. Sekitar tahun 1012 ia berlayar berbulan-bulan menuju Suwarnadwipa atau Sumatra. Di sana ia berguru kepada Dharmakirti, guru Buddha yang sangat dihormati. Atisa belajar sekitar dua belas tahun sebelum kembali ke India. Kelak ia pergi ke Tibet dan menyebarkan ajaran yang dipelajarinya di Sriwijaya.",
      L2: "Kisah Atisa memperlihatkan bahwa Sriwijaya bukan hanya pelabuhan, melainkan juga pusat ilmu. Gurunya dikenal dalam sumber Tibet sebagai Serlingpa, yang berarti orang dari Pulau Emas. Ajaran pokoknya adalah bodhicitta, yaitu tekad mencapai pencerahan demi menolong semua makhluk. Menurut cerita para murid, pelayaran Atisa berlangsung lebih dari setahun dan diganggu badai. Ia tiba ketika Sriwijaya diperintah oleh Cudamani Warmadewa atau penerusnya, Marawijayottunggawarman. Pada masa itulah wihara Cudamani dibangun di Nagapattinam dengan izin raja Chola. Sebuah kitab ulasan karya Dharmakirti masih tersimpan dalam terjemahan Tibet, dan catatan penutupnya menyebut kitab itu ditulis di Sriwijaya pada masa Raja Cudamani. Atisa kembali ke India sekitar 1025 dan mengajar di Wihara Wikramasila. Pada 1042 ia tiba di Tibet atas undangan penguasa setempat dan wafat di sana pada 1054. Tradisi Tibet terus mengenang guru dari Sumatra itu. Ajaran latihan batin yang dihubungkan dengan Serlingpa masih dipelajari umat Buddha di berbagai negeri sampai hari ini. Catatan itu juga menyebutkan bahwa ajaran dipelajari secara bertahap oleh murid yang bersungguh-sungguh.",
      L3: "Sumber mengenai Atisa kebanyakan berupa riwayat suci berbahasa Tibet yang ditulis setelah ia wafat. Riwayat semacam itu bertujuan memberi teladan. Karena itu badai yang ditenangkan dengan doa, jumlah tahun belajar yang bulat, dan perjumpaan ajaib perlu dibaca menurut kebiasaan sastranya. Meski begitu, inti ceritanya diperkuat oleh catatan penutup kitab Dharmakirti. Alaka Chattopadhyaya membandingkan berbagai riwayat dan menyimpulkan bahwa perjalanan ke Suwarnadwipa dapat diterima sebagai kejadian nyata. Tempat belajarnya belum pasti. Catatan kitab menyebut wihara di Malayagiri di Sriwijaya. Sebagian penulis menghubungkannya dengan Muaro Jambi, kompleks candi bata yang sangat luas di tepi Batanghari, karena nama Malayu dan banyaknya sisa wihara. Dugaan ini makin populer dan dipakai dalam promosi wisata. Para arkeolog lebih berhati-hati, sebab belum ditemukan prasasti yang menyebut Dharmakirti ataupun Atisa di sana. Palembang dan tempat lain juga masih mungkin. Waktunya menarik untuk diperhatikan. Jika Atisa pulang sekitar 1025, keberangkatannya hampir bersamaan dengan serangan Chola. Tidak ada riwayat yang menjelaskan apakah perang memengaruhi keputusannya. Kebisuan itu dapat berarti ia sudah pergi sebelum serangan, atau para penulis Tibet memang tidak tertarik pada urusan politik. Nilai terbesar kisah ini terletak pada arah perpindahan ilmu. Banyak cerita lama menggambarkan India sebagai pemberi dan Nusantara sebagai penerima. Dalam kasus Atisa, seorang cendekia India justru datang untuk berguru di Sumatra, lalu membawa hasilnya ke pegunungan Himalaya. Jaringan Buddha abad ke-11 karena itu lebih tepat dipahami sebagai hubungan timbal balik antara beberapa pusat yang saling menghormati."
    },
    catatan: "Riwayat Atisa ditulis di Tibet setelah ia wafat. Letak wihara tempat ia belajar belum dapat dipastikan.",
    sumber: ["Alaka Chattopadhyaya, Atisa and Tibet", "Peter Skilling, Dharmakirti's Durbodhaloka and the Literature of Srivijaya (Journal of the Siam Society, 1997)", "George Coedès, The Indianized States of Southeast Asia"],
    kuis: { tanya: "Siapa guru Atisa di Suwarnadwipa?", pilihan: ["Dharmakirti (Serlingpa)", "Mpu Bharada", "Yijing"], benar: 0, penjelasan: "Dharmakirti dikenal di Tibet sebagai Serlingpa, orang dari Pulau Emas. Yijing adalah biksu Tiongkok dari abad ke-7." },
    keputusan: { peran: "Atisa, biksu cendekia dari Benggala", situasi: "Kamu sudah dihormati di India, tetapi guru yang paling menguasai ajaran bodhicitta tinggal jauh di Suwarnadwipa.", pilihan: [
      { id: "a", teks: "Tetap mengajar di India dan mempelajari kitab sendiri.", konsekuensi: "Skenario alternatif: kamu aman, tetapi tidak mendapat bimbingan langsung." },
      { id: "b", teks: "Ikut kapal pedagang dan berguru di Sumatra.", konsekuensi: "Kamu belajar bertahun-tahun dan membawa ajaran itu pulang, lalu ke Tibet.", historis: true },
      { id: "c", teks: "Kirim surat dan minta guru itu datang.", konsekuensi: "Skenario alternatif: jarak dan usia sang guru membuat permintaan sulit dipenuhi." }
    ], hasilHistoris: "Atisa berlayar ke Suwarnadwipa, berguru sekitar dua belas tahun menurut tradisi, dan tiba di Tibet pada 1042." }
  },
  {
    id: "evt0-018",
    judul: "Sri Jayabhupati melindungi sungai suci di Kerajaan Sunda",
    tahun: "1030",
    mulai: 1020,
    akhir: 1110,
    lokasi: { nama: "Cibadak, Sukabumi, Jawa Barat", lat: -6.89, lng: 106.78, presisi: "kawasan" },
    kategori: "agama",
    moda: "kafilah",
    penting: false,
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0e/Sanghyang_Tapak_inscription.jpg/960px-Sanghyang_Tapak_inscription.jpg", alt: "Prasasti Sanghyang Tapak di Museum Nasional", sumber: "Wikimedia Commons · CC BY-SA 3.0" },
    ringkas: "Raja Sunda melarang orang menangkap ikan di bagian sungai yang disucikan.",
    cerita: {
      L1: "Pada tahun 1030 Raja Sunda bernama Sri Jayabhupati mengeluarkan Prasasti Sanghyang Tapak di tepi Sungai Cicatih, Sukabumi. Ia menetapkan sebagian sungai sebagai daerah suci. Siapa pun dilarang menangkap ikan di sana, dan pelanggar diancam kutukan yang mengerikan. Prasasti ini adalah salah satu bukti tertua yang jelas menyebut nama Kerajaan Sunda.",
      L2: "Prasasti Sanghyang Tapak terdiri atas beberapa batu yang ditemukan di sekitar Cibadak. Bahasanya Jawa Kuno dan tanggalnya sama dengan 11 Oktober 1030. Raja memakai gelar panjang yang memuat unsur Wisnumurti, Samarawijaya, dan Wikramottunggadewa. Susunan gelarnya mengingatkan pada gelar Airlangga yang memerintah pada masa yang sama di Jawa Timur. Jayabhupati menyebut dirinya penguasa Prahajyan Sunda. Daerah larangan ditandai batas di hulu dan hilir. Di dalamnya ikan tidak boleh diambil karena tempat itu berkaitan dengan Sanghyang Tapak, yaitu pertapaan atau jejak suci. Kutukan bagi pelanggar disebut dengan rinci, dan para dewa serta roh penjaga dipanggil sebagai saksi. Sebelum prasasti ini, nama Sunda sudah muncul dalam Prasasti Kebon Kopi II dari Bogor yang sering diberi tahun 932. Dengan demikian, kerajaan di bagian barat Jawa telah berdiri cukup lama. Wilayahnya meliputi pegunungan, ladang, sungai, dan beberapa pelabuhan di pantai utara. Catatan Tiongkok dari awal abad ke-13 kemudian menyebut Sunda memiliki pelabuhan yang dalam dan menghasilkan lada bermutu tinggi.",
      L3: "Pemakaian bahasa Jawa Kuno oleh raja Sunda menimbulkan beberapa penafsiran. Ada yang menganggapnya sebagai tanda bahwa Sunda berada di bawah pengaruh politik Jawa Timur. Ada pula yang mengusulkan Jayabhupati berkerabat dengan Dharmawangsa Teguh lewat pernikahan, gagasan yang diperkuat naskah Wangsakerta. Naskah itu sendiri sangat diragukan keasliannya oleh banyak ahli, karena bahasanya dan isinya memperlihatkan pengetahuan sarjana abad ke-20. Oleh sebab itu keterangan dari sumber tersebut sebaiknya tidak dipakai tanpa bukti lain. Penjelasan yang lebih sederhana ialah bahwa bahasa Jawa Kuno dipandang bergengsi untuk keputusan resmi, seperti yang juga terjadi di Bali. Raja menyebut Sunda dengan bangga dan tidak menyatakan tunduk kepada siapa pun. Tahun 932 untuk Kebon Kopi II juga bermasalah. Angka itu ditulis dengan sandi kata yang dibaca berbeda, dan beberapa peneliti menempatkannya pada abad ke-7 atau justru lebih muda. Karena itu Sanghyang Tapak dengan tanggal yang jelas menjadi pegangan lebih kuat. Tujuan larangan menangkap ikan juga menarik. Pembaca sekarang mudah menyebutnya pelestarian lingkungan. Penyebutan itu dapat membantu diskusi, tetapi alasan yang tertulis bersifat keagamaan. Akibatnya mungkin memang melindungi ikan, walaupun maksudnya menjaga kesucian tempat. Perbandingan dengan lubuk larangan dan hutan keramat di berbagai daerah Indonesia memperlihatkan kebiasaan serupa yang masih hidup. Setelah Jayabhupati, sejarah Sunda kembali sepi dari prasasti selama waktu yang panjang. Keterangan berikutnya banyak bergantung pada naskah Carita Parahyangan dari abad ke-16. Jarak lima abad di antara keduanya membuat penyusunan urutan raja Sunda tetap menjadi pekerjaan yang sulit."
    },
    catatan: "Hubungan keluarga Jayabhupati dengan istana Jawa Timur tidak terbukti. Naskah Wangsakerta yang menyebutnya diragukan keasliannya.",
    sumber: ["Prasasti Sanghyang Tapak (952 Saka)", "Saleh Danasasmita, tulisan tentang prasasti Sunda", "Sejarah Nasional Indonesia II"],
    kuis: { tanya: "Apa yang dilarang dalam Prasasti Sanghyang Tapak?", pilihan: ["Berdagang dengan Tiongkok", "Menangkap ikan di bagian sungai yang disucikan", "Menanam padi di lereng gunung"], benar: 1, penjelasan: "Raja Sri Jayabhupati menetapkan sebagian Sungai Cicatih sebagai daerah suci dan melarang orang menangkap ikan di sana." },
    keputusan: { peran: "Sri Jayabhupati, raja Sunda", situasi: "Bagian sungai di dekat pertapaan suci mulai ramai didatangi penangkap ikan. Para pertapa merasa terganggu.", pilihan: [
      { id: "a", teks: "Izinkan semua orang asalkan membayar pajak.", konsekuensi: "Skenario alternatif: pendapatan bertambah, tetapi kesucian tempat hilang." },
      { id: "b", teks: "Pindahkan pertapaan ke gunung yang jauh.", konsekuensi: "Skenario alternatif: para pertapa tenang, tetapi hubungan istana dengan tempat suci merenggang." },
      { id: "c", teks: "Tetapkan daerah larangan dan pahatkan kutukan pada batu.", konsekuensi: "Tempat suci terlindungi, dan nama Kerajaan Sunda tercatat.", historis: true }
    ], hasilHistoris: "Pada 1030 Jayabhupati menetapkan daerah larangan menangkap ikan di Sungai Cicatih." }
  },
  {
    id: "evt0-019",
    judul: "Kerajaan Airlangga terbagi menjadi Janggala dan Panjalu",
    tahun: "1042",
    mulai: 1042,
    akhir: 1120,
    lokasi: { nama: "Lembah Brantas, Jawa Timur", lat: -7.7, lng: 112.45, presisi: "kawasan" },
    kategori: "politik",
    moda: "kuda",
    penting: false,
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/71/Candi_Sumber_Tetek.jpg/960px-Candi_Sumber_Tetek.jpg", alt: "Patirtan Belahan atau Sumber Tetek di lereng Gunung Penanggungan", sumber: "Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Persatuan yang dibangun Airlangga pecah menjadi dua kerajaan yang lama berselisih.",
    cerita: {
      L1: "Airlangga turun takhta pada tahun 1042 dan menjadi petapa. Kerajaannya terbagi menjadi dua, yaitu Janggala di timur dan Panjalu di barat. Pembagian ini diduga untuk mencegah perebutan takhta di antara anak-anaknya. Namun kedua kerajaan justru berperang selama puluhan tahun. Panjalu, yang kemudian dikenal sebagai Kadiri, akhirnya lebih unggul.",
      L2: "Putri Airlangga, Sanggramawijaya Tunggadewi, mula-mula menduduki jabatan Rakai Hino yang biasa dipegang calon pengganti raja. Beberapa tahun sebelum 1042 namanya menghilang dari jabatan itu. Banyak ahli menduga ia memilih hidup sebagai petapa dan dikenang dalam cerita rakyat sebagai Dewi Kilisuci. Dua pangeran lalu berhadapan sebagai calon raja. Samarawijaya memperoleh bagian barat dengan pusat di Daha, sedangkan Mapanji Garasakan memimpin bagian timur yang disebut Janggala. Batasnya sering dihubungkan dengan daerah sekitar Gunung Kawi dan Sungai Brantas. Prasasti yang dikeluarkan Garasakan, di antaranya Turun Hyang II dan Malenga, menyebut peperangan melawan Panjalu dan memberi hadiah kepada desa yang membantu. Ini menunjukkan bahwa pembagian tidak membawa ketenangan. Setelah sekitar 1060 berita tentang kedua pihak sangat jarang. Pada awal abad ke-12 prasasti Panjalu mulai muncul lagi, sementara nama raja Janggala makin sulit ditemukan. Kemenangan Panjalu pada masa Jayabhaya sering dianggap sebagai akhir perselisihan panjang tersebut. Nama Janggala tetap hidup dalam cerita Panji sebagai negeri asal sang pangeran.",
      L3: "Kisah pembagian yang paling terkenal berasal dari sumber yang lebih muda. Nagarakretagama dari tahun 1365 menceritakan Mpu Bharada terbang sambil menuangkan air kendi untuk membuat garis batas. Jubahnya tersangkut pohon asam, sehingga pohon itu dikutuk menjadi kerdil. Prasasti Wurare dari tahun 1289 sudah menyebut pendeta yang sama membagi tanah Jawa. Kedua sumber ditulis lebih dari dua abad setelah Airlangga, jadi cerita ajaibnya tidak dapat dipakai sebagai laporan kejadian. Prasasti sezaman memberi gambaran yang lebih samar. Nama Dahana sebagai pusat pemerintahan sudah muncul dalam Prasasti Pamwatan dari tahun 1042, sebelum Airlangga turun takhta. Berdasarkan petunjuk ini sebagian ahli berpendapat bahwa yang pindah dan mewarisi istana lama ialah Panjalu, sedangkan Janggala memisahkan diri kemudian. Tafsir tersebut mengubah cerita pembagian damai menjadi perpecahan. Alasan Airlangga juga hanya dapat diduga. Ada yang membayangkan ia menuruti permintaan dua putra dari ibu yang berbeda. Ada pula yang mengusulkan salah satu pihak merupakan keturunan Dharmawangsa Teguh yang menuntut kembali haknya. Nama Samarawijaya memuat unsur Teguh, dan hal itu dipakai sebagai alasan, tetapi belum menentukan. Letak ibu kota Janggala pun belum ditemukan. Dalam tulisan modern, peristiwa ini kerap dijadikan pelajaran tentang bahaya perpecahan. Penulis Majapahit memiliki kepentingan serupa, karena mereka ingin menunjukkan bahwa raja merekalah yang menyatukan kembali Jawa. Dengan mengetahui kepentingan itu, kita dapat memahami mengapa pembagian Airlangga terus diceritakan dengan penekanan kuat pada penyesalan dan penyatuan. Bukti baru dari prasasti abad ke-11 akan sangat berharga untuk menerangi masa yang masih gelap ini."
    },
    catatan: "Kisah Mpu Bharada membagi kerajaan dari udara berasal dari sumber abad ke-13 dan ke-14. Jalannya pembagian yang sebenarnya belum jelas.",
    sumber: ["Nagarakretagama (1365)", "Prasasti Wurare (1289)", "Boechari, Melacak Sejarah Kuno Indonesia Lewat Prasasti", "Ninie Susanti, Airlangga: Biografi Raja Pembaru Jawa Abad XI"],
    kuis: { tanya: "Menjadi dua kerajaan apakah wilayah Airlangga terbagi?", pilihan: ["Singhasari dan Majapahit", "Sunda dan Galuh", "Janggala dan Panjalu"], benar: 2, penjelasan: "Wilayahnya terbagi menjadi Janggala di timur dan Panjalu (Kadiri) di barat, yang kemudian saling berperang." },
    keputusan: { peran: "Airlangga, raja yang akan turun takhta", situasi: "Putrimu memilih hidup sebagai petapa. Dua pangeran sama-sama merasa berhak menjadi raja, dan para pejabat mulai berpihak.", pilihan: [
      { id: "a", teks: "Bagi kerajaan menjadi dua untuk kedua pangeran.", konsekuensi: "Perebutan takhta tertunda, tetapi dua kerajaan itu kemudian berperang.", historis: true },
      { id: "b", teks: "Pilih satu pangeran dan usir yang lain.", konsekuensi: "Skenario alternatif: kerajaan tetap utuh, tetapi pihak yang diusir dapat memberontak." },
      { id: "c", teks: "Tetap memerintah sampai mati tanpa menunjuk pengganti.", konsekuensi: "Skenario alternatif: perselisihan hanya ditunda dan bisa meledak lebih hebat." }
    ], hasilHistoris: "Menurut tradisi, Airlangga membagi kerajaannya. Prasasti sesudah 1042 memperlihatkan Janggala dan Panjalu saling berperang." }
  },
  {
    id: "evt0-020",
    judul: "Nisan Fatimah binti Maimun di Leran",
    tahun: "1082",
    mulai: 1075,
    akhir: 1160,
    lokasi: { nama: "Leran, Gresik, Jawa Timur", lat: -7.11, lng: 112.59, presisi: "situs" },
    kategori: "agama",
    moda: "jong",
    penting: false,
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/82/Nisan_Fatimah_binti_Maimun_di_Museum_Trowulan.jpg/960px-Nisan_Fatimah_binti_Maimun_di_Museum_Trowulan.jpg", alt: "Nisan Fatimah binti Maimun di Museum Trowulan", sumber: "Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Batu nisan bertulisan Arab di pesisir Gresik menjadi salah satu jejak Islam tertua di Jawa.",
    cerita: {
      L1: "Di Desa Leran, Gresik, terdapat makam seorang perempuan bernama Fatimah binti Maimun. Nisannya bertulisan Arab dan menyebut tahun 475 Hijriah, yang sama dengan 1082 Masehi. Nisan ini termasuk bukti tertua kehadiran orang Islam di Jawa. Pada masa itu Jawa Timur masih diperintah kerajaan Hindu-Buddha. Pedagang dari berbagai negeri tinggal di kota pelabuhan.",
      L2: "Nisan Leran ditulis dengan huruf Kufi, gaya huruf Arab yang bersudut tegas. Tulisannya memuat ayat Al-Qur'an, nama almarhumah, dan tanggal wafat pada bulan Rajab. Batu aslinya kini disimpan di museum di Trowulan, sedangkan makamnya berada dalam bangunan bata beratap tinggi yang dikunjungi peziarah. Pada abad ke-11 pesisir Jawa Timur semakin ramai. Airlangga telah memperbaiki jalur Brantas, dan pelabuhan di sekitar Gresik serta Tuban didatangi pedagang dari India, Campa, dan tempat lain. Di antara mereka kemungkinan terdapat keluarga Muslim yang menetap untuk menunggu angin atau mengurus perdagangan. Kehadiran nama perempuan penting diperhatikan. Hal ini memberi petunjuk bahwa yang datang bukan hanya pelaut laki-laki, melainkan mungkin pula keluarga yang telah lama tinggal. Walaupun demikian, satu nisan tidak menunjukkan bahwa penduduk setempat telah memeluk Islam. Penyebaran yang lebih luas di Jawa baru tampak berabad-abad kemudian, melalui makam di Troloyo dan Gresik, lalu kerajaan Demak. Cerita rakyat menyebut Fatimah sebagai Putri Suwari yang hendak dinikahkan dengan raja Majapahit, tetapi tahun dalam nisannya jauh mendahului Majapahit.",
      L3: "Nisan ini pertama kali dibaca secara ilmiah oleh J.P. Moquette, kemudian diperiksa kembali oleh Paul Ravaisse. Perbedaan kecil dalam pembacaan angka menghasilkan dua tahun, yaitu 475 atau 495 Hijriah. Yang pertama sama dengan 1082 dan lebih banyak dipakai, sedangkan yang kedua sama dengan 1102. Persoalan yang lebih mendasar menyangkut asal batu. Gaya tulisannya mirip dengan nisan dari Phan Rang di bekas Kerajaan Campa, sehingga sebagian peneliti melihat hubungan dengan komunitas Muslim di sana. Ada juga yang membandingkannya dengan seni Timur Tengah. Ludvik Kalus dan Claude Guillot mengajukan keraguan yang lebih tajam. Menurut mereka, batu itu mungkin dibawa dari tempat lain, misalnya sebagai pemberat kapal, lalu dipakai sebagai nisan di Leran pada waktu yang tidak diketahui. Bila dugaan itu benar, nisan tersebut membuktikan hubungan laut dengan dunia Islam, tetapi tidak membuktikan Fatimah wafat di Jawa. Peneliti yang mempertahankan pandangan lama menunjuk temuan pecahan keramik di sekitar Leran, yang memperlihatkan permukiman pelabuhan dari masa yang hampir sama. Kedua pendapat masih hidup. Nama Maimun juga tidak memberi kepastian tentang asal keluarga, karena nama Arab dipakai oleh Muslim dari banyak bangsa. Dalam pelajaran, nisan Leran sering disebut sebagai awal Islam di Indonesia. Pernyataan itu terlalu luas. Kehadiran pedagang Muslim di jalur laut Asia Tenggara sudah disebut sumber Arab dan Tiongkok sejak abad-abad sebelumnya, sementara kerajaan Islam baru muncul pada akhir abad ke-13 di Sumatra utara. Nisan ini lebih tepat ditempatkan di antara keduanya, yaitu sebagai jejak perorangan yang sangat berharga. Membedakan antara kehadiran, permukiman, dan perpindahan agama penduduk membantu kita memahami bahwa proses tersebut berlangsung panjang."
    },
    catatan: "Tahun 1082 bergantung pada pembacaan 475 Hijriah; pembacaan lain menghasilkan 1102. Asal batunya juga masih diperdebatkan.",
    sumber: ["J.P. Moquette, De oudste Mohammedaansche inscriptie op Java (1921)", "Ludvik Kalus dan Claude Guillot, tulisan tentang nisan Leran", "M.C. Ricklefs, Sejarah Indonesia Modern", "Sejarah Nasional Indonesia III"],
    kuis: { tanya: "Apa kesimpulan yang paling hati-hati dari nisan Leran?", pilihan: ["Ada hubungan pesisir Jawa dengan dunia Islam sekitar abad ke-11", "Seluruh penduduk Jawa sudah memeluk Islam pada 1082", "Kerajaan Demak berdiri pada abad ke-11"], benar: 0, penjelasan: "Satu nisan menunjukkan hubungan dengan dunia Islam, tetapi tidak membuktikan penduduk setempat sudah memeluk Islam secara luas." },
    keputusan: { peran: "Kepala pelabuhan di pesisir Gresik", situasi: "Sebuah keluarga pedagang Muslim berduka dan meminta izin memakamkan kerabatnya menurut agama mereka.", pilihan: [
      { id: "a", teks: "Tolak dan suruh mereka membawanya berlayar.", konsekuensi: "Skenario alternatif: pedagang tersinggung dan mencari pelabuhan lain." },
      { id: "b", teks: "Izinkan pemakaman dengan nisan bertulisan Arab.", konsekuensi: "Pedagang asing merasa diterima, dan pelabuhan tetap ramai.", historis: true },
      { id: "c", teks: "Izinkan hanya jika mengikuti upacara setempat.", konsekuensi: "Skenario alternatif: kebiasaan setempat dijaga, tetapi keluarga itu merasa dipaksa." }
    ], hasilHistoris: "Nisan bertulisan Arab itu ada di Leran. Percakapan dengan kepala pelabuhan hanyalah gambaran, karena tidak ada catatan tentang izin pemakamannya." }
  },
  {
    id: "evt0-021",
    judul: "Serikat pedagang Tamil mencatat aturan di Barus",
    tahun: "1088",
    mulai: 1060,
    akhir: 1150,
    lokasi: { nama: "Lobu Tua, Barus, Tapanuli Tengah, Sumatra Utara", lat: 2.02, lng: 98.38, presisi: "situs" },
    rute: [{ nama: "Pelayaran pedagang Tamil ke Barus", kepastian: "perkiraan", titik: [[9.5, 88.5], [7.0, 93.0], [5.4, 94.8], [3.6, 96.4], [2.02, 98.38]] }],
    kategori: "perdagangan",
    moda: "jong",
    penting: false,
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/05/Pantai_Kecamatan_Barus_Tapanuli_Tengah.jpg/960px-Pantai_Kecamatan_Barus_Tapanuli_Tengah.jpg", alt: "Pantai di Kecamatan Barus, Tapanuli Tengah", sumber: "Wikimedia Commons · CC BY 4.0" },
    ringkas: "Prasasti berbahasa Tamil memperlihatkan pedagang India Selatan yang terorganisasi di kota penghasil kapur barus.",
    cerita: {
      L1: "Barus di pantai barat Sumatra terkenal karena kapur barus, getah pohon yang harum dan sangat mahal. Di Lobu Tua ditemukan prasasti berbahasa Tamil dari tahun 1088. Isinya menyebut serikat pedagang Tamil yang dikenal sebagai Lima Ratus. Mereka menetapkan pembayaran emas bagi kapal yang datang. Barus ternyata sudah menjadi kota dagang antarbangsa.",
      L2: "Kapur barus dihasilkan pohon Dryobalanops yang tumbuh di hutan Sumatra dan Kalimantan. Getah kristalnya dipakai untuk obat, wewangian, dan upacara di India, Tiongkok, serta dunia Islam. Penduduk pedalaman yang mengenal hutan mengumpulkannya, lalu menukarnya di pesisir dengan kain, garam, besi, dan barang mewah. Lobu Tua berkembang dari sekitar pertengahan abad ke-9 sampai akhir abad ke-11. Penggalian menemukan banyak keramik Tiongkok, kaca dari Timur Tengah, manik-manik, serta tembikar dari India. Prasasti Tamil di sana bertahun 1010 Saka. Serikat Lima Ratus dari Seribu Arah merupakan jaringan pedagang India Selatan yang beroperasi di banyak negeri. Mereka mempunyai aturan, penjaga, dan tempat berkumpul sendiri. Di Barus, nakhoda dan awak kapal diwajibkan menyerahkan sejumlah emas yang dihitung menurut harga kesturi sebelum masuk ke permukiman. Aturan ini memperlihatkan bahwa pedagang asing dapat mengurus keperluannya sendiri dalam batas yang disepakati. Tidak lama setelah prasasti dibuat, Lobu Tua tampaknya ditinggalkan, dan kegiatan berpindah ke tempat lain di sekitar Barus.",
      L3: "Batu prasasti ditemukan pada masa kolonial dan sebagian tulisannya aus. Penduduk setempat pada abad ke-19 menganggap pecahan itu bertuah. K.A. Nilakanta Sastri menerbitkan pembacaan pada 1932, kemudian Y. Subbarayalu memperbaikinya bersama tim Prancis dan Indonesia. Pembacaan baru mengubah beberapa rincian tentang siapa yang membayar dan untuk apa emas dikumpulkan. Claude Guillot memimpin penggalian di Lobu Tua pada 1990-an. Hasilnya menentang cerita populer bahwa Barus sudah ramai sejak zaman Mesir Kuno. Nama Barousai memang muncul dalam karya Ptolemaeus, dan kapur barus disebut dalam berbagai sumber lama, tetapi lapisan arkeologi di Lobu Tua tidak lebih tua daripada abad ke-9. Dugaan bahwa kapur dari Barus dipakai membalsem firaun belum memiliki bukti yang dapat diterima. Klaim Barus sebagai titik nol Islam di Nusantara juga diperdebatkan, karena makam tua di sana kebanyakan bertanggal abad ke-14 atau sesudahnya. Hubungan dengan serangan Chola tahun 1025 menarik untuk dibahas. Sebagian sejarawan menduga perang membuka jalan bagi serikat Tamil. Akan tetapi, temuan tembikar India dari lapisan yang lebih tua memperlihatkan bahwa pedagang sudah datang sebelum penyerangan. Serikat itu pun bukan alat kerajaan Chola, walaupun kepentingan keduanya kadang sejalan. Peran penduduk setempat sering luput karena prasasti ditulis oleh pendatang. Tanpa pengetahuan orang pedalaman, yang kemudian dikenal sebagai masyarakat Batak, kapur tidak akan sampai ke pantai. Mengapa Lobu Tua ditinggalkan belum diketahui. Perampokan, perubahan garis pantai, dan persaingan pelabuhan sama-sama disebut."
    },
    catatan: "Anggapan bahwa kapur Barus dipakai membalsem firaun belum terbukti. Temuan di Lobu Tua paling tua berasal dari abad ke-9.",
    sumber: ["Claude Guillot (ed.), Lobu Tua: Sejarah Awal Barus", "Y. Subbarayalu, The Tamil Merchant-Guild Inscription at Barus: A Rediscovery", "K.A. Nilakanta Sastri, A Tamil Merchant Guild in Sumatra (1932)"],
    kuis: { tanya: "Barang apa yang membuat Barus terkenal di antara pedagang Asia?", pilihan: ["Timah", "Kapur barus", "Gandum"], benar: 1, penjelasan: "Getah harum dari pohon Dryobalanops di hutan Sumatra dicari untuk obat, wewangian, dan upacara di banyak negeri." },
    keputusan: { peran: "Pemuka penduduk di Barus", situasi: "Serikat pedagang Tamil ingin menetap dan membuat aturan bagi kapal mereka sendiri. Mereka membayar dengan emas dan kain.", pilihan: [
      { id: "a", teks: "Beri tempat khusus dan biarkan mereka mengatur urusan serikatnya.", konsekuensi: "Perdagangan kapur barus lancar, dan pendatang terikat pada kesepakatan setempat.", historis: true },
      { id: "b", teks: "Larang orang asing tinggal lebih dari satu musim.", konsekuensi: "Skenario alternatif: kendali tetap di tanganmu, tetapi pedagang memilih pelabuhan lain." },
      { id: "c", teks: "Serahkan seluruh perdagangan kepada serikat itu.", konsekuensi: "Skenario alternatif: urusan lebih mudah, tetapi penduduk kehilangan daya tawar." }
    ], hasilHistoris: "Serikat Lima Ratus menetapkan aturannya sendiri di Barus. Bentuk kesepakatan dengan penduduk setempat tidak tercatat, jadi pilihan ini merupakan gambaran." }
  },
  {
    id: "evt0-022",
    judul: "Malayu di Jambi tampil menggantikan Sriwijaya",
    tahun: "1183",
    mulai: 1079,
    akhir: 1200,
    lokasi: { nama: "Muaro Jambi, tepi Sungai Batanghari, Jambi", lat: -1.478, lng: 103.667, presisi: "situs" },
    kategori: "politik",
    moda: "jong",
    penting: false,
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/020_Candi_Gumpung_and_Platform%2C_Candi_Gumpung_%2824266825577%29.jpg/960px-020_Candi_Gumpung_and_Platform%2C_Candi_Gumpung_%2824266825577%29.jpg", alt: "Candi Gumpung di kompleks Muaro Jambi", sumber: "Wikimedia Commons · CC BY 2.0" },
    ringkas: "Pusat kekuasaan di Sumatra bergeser dari Palembang ke Batanghari, dan rajanya memerintah sampai semenanjung.",
    cerita: {
      L1: "Setelah serangan Chola, Palembang tidak lagi menjadi satu-satunya pusat di Sumatra. Daerah Jambi di tepi Sungai Batanghari makin penting. Di Muaro Jambi berdiri banyak candi bata dan wihara. Pada tahun 1183 sebuah arca Buddha dari Grahi, di Thailand selatan, menyebut raja bernama Trailokyaraja. Gelarnya mirip dengan raja Malayu di Sumatra.",
      L2: "Sungai Batanghari adalah jalan raya alami yang menghubungkan pegunungan Minangkabau dengan Selat Malaka. Emas, lada, gading, kemenyan, dan hasil hutan diangkut dengan perahu ke hilir. Sejak sekitar 1079 utusan yang menyebut diri dari Jambi mulai dicatat di Tiongkok. Beberapa ahli melihatnya sebagai tanda bahwa pusat gabungan pelabuhan yang disebut Sanfoqi telah berpindah. Kompleks Muaro Jambi membentang beberapa kilometer di tepi sungai. Di antara pepohonan terdapat puluhan gundukan bata, kanal, dan kolam. Candi Gumpung, Candi Tinggi, dan Candi Kedaton termasuk yang sudah dipugar. Arca Prajnaparamita pernah ditemukan di Gumpung, yang menunjukkan pengaruh ajaran Buddha Mahayana. Pada 1183 raja bergelar Srimat Trailokyaraja Maulibhusana Warmadewa memerintahkan pembuatan arca perunggu melalui pejabatnya di Grahi. Wilayah itu berada di sekitar Chaiya sekarang. Nama Mauli kelak dipakai lagi oleh raja Malayu di Dharmasraya pada abad ke-13. Dengan demikian, jaringan laut lama tidak hilang, tetapi dipimpin oleh pusat yang berbeda dan lebih dekat dengan sumber emas di pedalaman.",
      L3: "Penggantian Sriwijaya oleh Malayu disusun dari potongan bukti yang tersebar. Arca Grahi berbahasa Khmer dan ditemukan di Thailand, sehingga hubungannya dengan Sumatra bergantung pada kesamaan gelar. George Coedès membaca tahunnya sebagai 1105 Saka atau 1183 Masehi. J.G. de Casparis dan peneliti lain kemudian mempertanyakan bacaan itu dan mengusulkan tahun sekitar akhir abad ke-13, karena kecocokan unsur kalender serta gaya arca. Bila usulan tersebut benar, Trailokyaraja hidup hampir seabad lebih muda dan gambaran abad ke-12 harus disusun ulang. Letak Muaro Jambi sebagai ibu kota juga belum pasti. Kompleks itu jelas merupakan pusat keagamaan yang sangat besar. Namun istana belum ditemukan, dan sebagian arkeolog menduga kegiatan pemerintahan berlangsung di tempat lain di tepi sungai yang sama. Waktu pembangunannya juga panjang. Pecahan keramik menunjukkan pemakaian sejak abad ke-9 sampai abad ke-14, dengan puncak pada abad ke-11 dan ke-12. Oleh sebab itu Muaro Jambi tidak boleh dianggap muncul tiba-tiba setelah 1025. Buku lama menggambarkan Sriwijaya sebagai kekaisaran yang runtuh lalu digantikan kerajaan baru. Pandangan sekarang lebih sering memakai gambaran jaringan pelabuhan yang pemimpinnya dapat berganti. Pierre-Yves Manguin menyebut susunan itu sebagai lingkaran kekuasaan yang longgar, berbeda dari negara dengan batas tetap. Perubahan juga dirasakan di luar Sumatra. Di Semenanjung Melayu, Tambralingga menjadi lebih mandiri, dan di Jawa pelabuhan tumbuh pesat. Perlindungan situs menjadi persoalan masa kini. Pemugaran dan penelitian yang terus berjalan diharapkan menjelaskan hubungan antara wihara, permukiman, dan istana yang sampai sekarang masih terpisah-pisah."
    },
    catatan: "Tahun 1183 pada arca Grahi diperdebatkan; sebagian ahli menempatkannya pada akhir abad ke-13. Letak ibu kota Malayu belum pasti.",
    sumber: ["George Coedès, The Indianized States of Southeast Asia", "J.G. de Casparis, tulisan tentang arca Grahi", "Balai Pelestarian Kebudayaan Jambi, kajian Muaro Jambi", "Sejarah Nasional Indonesia II"],
    kuis: { tanya: "Di tepi sungai apakah kompleks Muaro Jambi berada?", pilihan: ["Sungai Musi", "Sungai Brantas", "Sungai Batanghari"], benar: 2, penjelasan: "Muaro Jambi berada di tepi Batanghari, yang menghubungkan pegunungan penghasil emas dengan Selat Malaka." },
    keputusan: { peran: "Penguasa Malayu di Batanghari", situasi: "Wibawa Palembang melemah. Pedagang Tiongkok mencari mitra baru, dan emas dari pedalaman mengalir lewat sungaimu.", pilihan: [
      { id: "a", teks: "Tetap tunduk kepada Palembang dan menunggu perintah.", konsekuensi: "Skenario alternatif: hubungan lama terjaga, tetapi kesempatan diambil pelabuhan lain." },
      { id: "b", teks: "Kirim utusan sendiri dan jadikan sungaimu pusat perdagangan.", konsekuensi: "Jambi dikenal di Tiongkok dan tumbuh menjadi pusat penting di Sumatra.", historis: true },
      { id: "c", teks: "Tutup sungai dan simpan emas di pedalaman.", konsekuensi: "Skenario alternatif: emas aman, tetapi hubungan laut dan dukungan bagi wihara berkurang." }
    ], hasilHistoris: "Utusan dari Jambi tercatat di Tiongkok sejak sekitar 1079, dan kompleks Muaro Jambi mencapai masa ramainya pada abad ke-11 dan ke-12." }
  },
  {
    id: "evt0-023",
    judul: "Kertajaya dan Prasasti Palah di lereng Kelud",
    tahun: "1197",
    mulai: 1181,
    akhir: 1200,
    lokasi: { nama: "Penataran, Nglegok, Blitar, Jawa Timur", lat: -8.016, lng: 112.209, presisi: "situs" },
    kategori: "politik",
    moda: "kuda",
    penting: false,
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/8d/Bangunan_Utama_Candi_Penataran_di_Blitar.jpg/960px-Bangunan_Utama_Candi_Penataran_di_Blitar.jpg", alt: "Candi utama di kompleks Penataran, Blitar", sumber: "Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Raja terakhir Kadiri pulih dari serangan musuh dan memberi tanah bagi tempat suci Palah.",
    cerita: {
      L1: "Kertajaya adalah raja terakhir Kadiri. Pada tahun 1194 prasasti mencatat ia sempat meninggalkan istana karena serangan musuh, lalu kembali berkuasa berkat bantuan penduduk. Pada 1197 ia menetapkan tanah untuk pemujaan Batara di Palah, tempat yang kini dikenal sebagai Penataran. Dua puluh lima tahun kemudian kekuasaannya dijatuhkan Ken Arok.",
      L2: "Prasasti Kamulan dari Trenggalek, bertahun 1194, memuji para samya di daerah Katandan Sakapat yang setia ketika raja terusir dari istana di Katang-katang. Musuhnya datang dari arah timur. Siapa penyerang itu tidak disebut dengan jelas, tetapi kejadian tersebut menunjukkan bahwa wilayah timur Kadiri sudah bergolak jauh sebelum Ken Arok tampil. Penduduk yang setia memperoleh hak istimewa. Tiga tahun kemudian Prasasti Palah dikeluarkan. Raja, yang di situ memakai nama Srengga, merasa gembira karena daerahnya terhindar dari bahaya, lalu memberikan tanah sima kepada Mpu Iswara Mapanji Jagwata, pendeta yang setiap hari melakukan pemujaan di Palah. Tempat suci di lereng Gunung Kelud ini berkembang selama berabad-abad. Bangunan yang terlihat sekarang sebagian besar dibuat pada masa Singhasari dan Majapahit, dengan relief Ramayana dan Kresnayana pada candi utamanya. Kadiri pada akhir abad ke-12 dengan demikian masih mampu mengatur desa dan mendukung agama, walaupun tanda kelemahan mulai kelihatan. Bangunan ini juga menunjukkan bahwa pemujaan di lereng gunung tetap berjalan selama masa kerajaan berpindah-pindah.",
      L3: "Gambaran umum tentang Kertajaya berasal dari Pararaton, yang ditulis beberapa abad setelah ia wafat. Di sana ia disebut Dandhang Gendis dan digambarkan sombong karena meminta para pendeta menyembahnya. Ia bahkan dikisahkan duduk di atas tombak dan memperlihatkan diri sebagai Batara Guru. Para brahmana lalu lari ke Tumapel dan mendukung Ken Arok. Prasasti dari masa Kertajaya memberi kesan berbeda. Ia memberi tanah kepada pendeta dan merawat tempat pemujaan. Perbedaan itu tidak harus berarti salah satu sumber bohong. Hubungan raja dan kaum agama mungkin baik pada 1197, lalu memburuk sesudahnya. Namun perlu diingat bahwa Pararaton membela garis keturunan Ken Arok dan memiliki alasan untuk merendahkan raja yang dikalahkan. Identitas penyerang pada 1194 juga diperdebatkan. Sebagian ahli menduga sisa kekuatan Janggala, sebagian lagi menduga penguasa daerah di timur Gunung Kawi. Jika dugaan terakhir benar, pemberontakan Tumapel pada 1222 merupakan lanjutan dari ketegangan lama. Membaca peristiwa dengan cara ini mengurangi kesan bahwa kerajaan jatuh semata-mata karena satu tokoh luar biasa. Bentuk awal tempat suci Palah tidak lagi diketahui, sebab pembangunan kemudian menutupinya. Beberapa peneliti menghubungkan pemujaan di sana dengan usaha menenangkan Gunung Kelud yang sering meletus. Dugaan tersebut sesuai dengan letaknya, tetapi prasasti sendiri tidak menyebut gunung itu secara langsung. Di ujung periode ini, catatan Tiongkok masih menggambarkan Jawa sebagai negeri yang makmur dan kuat. Kejatuhan Kadiri karena itu tidak boleh dibaca mundur seolah-olah sudah pasti. Bagi orang yang hidup pada 1197, raja baru saja menang, tanah suci diberkati, dan tidak ada yang tahu bahwa keadaan akan berubah dalam satu generasi."
    },
    catatan: "Kisah kesombongan Kertajaya berasal dari Pararaton, yang ditulis jauh kemudian dan memihak Ken Arok. Penyerang pada 1194 tidak diketahui pasti.",
    sumber: ["Prasasti Kamulan (1194) dan Prasasti Palah (1197)", "Pararaton", "Boechari, Melacak Sejarah Kuno Indonesia Lewat Prasasti", "Sejarah Nasional Indonesia II"],
    kuis: { tanya: "Apa yang diberikan Kertajaya menurut Prasasti Palah tahun 1197?", pilihan: ["Tanah sima untuk tempat pemujaan", "Armada kapal untuk menyerang Sumatra", "Takhta kepada Ken Arok"], benar: 0, penjelasan: "Raja menetapkan tanah sima bagi pemujaan di Palah, yang kini dikenal sebagai kompleks Penataran di Blitar." },
    keputusan: { peran: "Kertajaya, raja Kadiri", situasi: "Kamu baru kembali ke istana setelah diserang musuh dari timur. Desa-desa yang setia menunggu balasan, dan para pendeta mendoakan keselamatanmu.", pilihan: [
      { id: "a", teks: "Pusatkan semua harta untuk pasukan dan abaikan permintaan desa.", konsekuensi: "Skenario alternatif: pertahanan lebih kuat, tetapi kesetiaan desa luntur." },
      { id: "b", teks: "Serang seluruh daerah timur sebagai balas dendam.", konsekuensi: "Skenario alternatif: musuh mungkin takut, tetapi perang panjang menguras kerajaan." },
      { id: "c", teks: "Beri hak istimewa kepada desa setia dan tanah bagi tempat suci.", konsekuensi: "Dukungan desa dan pendeta dikukuhkan, walaupun ketegangan di timur belum hilang.", historis: true }
    ], hasilHistoris: "Kertajaya mengeluarkan Prasasti Kamulan (1194) dan Prasasti Palah (1197). Pada 1222 ia dikalahkan Ken Arok di Ganter." }
  },
  {
    id: "evt0-024",
    judul: "Harta emas dan perak Wonoboyo ditemukan di sawah Klaten",
    tahun: "abad ke-9",
    mulai: 860,
    akhir: 910,
    lokasi: { nama: "Wonoboyo, Klaten, Jawa Tengah", lat: -7.7, lng: 110.6, presisi: "kawasan" },
    kategori: "budaya",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Wonoboyo_Hoard.jpg/960px-Wonoboyo_Hoard.jpg", alt: "Replika harta karun Wonoboyo di Museum Prambanan", sumber: "Wikimedia Commons · CC BY-SA 3.0" },
    ringkas: "Pada 1990 pekerja proyek irigasi menemukan tiga tempayan berisi emas, perak, dan ribuan koin dari masa Medang.",
    cerita: {
      L1: "Pada 17 Oktober 1990 pekerja yang menggali sawah untuk proyek irigasi di Dusun Plosokuning, Desa Wonoboyo, Klaten, menemukan tiga tempayan tanah liat. Di dalamnya tersimpan emas, perak, dan lebih dari enam ribu koin. Harta ini diperkirakan disimpan pada abad ke-9, ketika Medang masih berpusat di Jawa Tengah.  Harta itu kini dikenal sebagai salah satu temuan terpenting dari masa Medang.",
      L2: "Isi tempayan itu sangat beragam. Ada mangkuk emas dengan adegan Ramayana, tutup emas, gayung air, gelang, cincin, anting, dan sebuah tas tangan dari emas. Benda-benda seperti ini biasanya hanya dimiliki kalangan atas, sehingga para ahli menduga pemiliknya adalah bangsawan atau anggota keluarga istana. Salah satu benda diduga memuat nama pemiliknya, yaitu Saragi Diah Bunga, meskipun pembacaannya masih perlu dipastikan. Adegan Ramayana pada mangkuk itu menarik perhatian karena kisah yang sama dipahatkan di relief Prambanan. Dengan demikian, harta ini memperlihatkan bahwa cerita India sudah sangat akrab di lingkungan istana Jawa pada abad ke-9. Koin-koin yang ditemukan bersama emas menunjukkan bahwa pemilik harta mengumpulkan kekayaan dalam bentuk yang mudah dibawa dan ditukar. Penemuan ini kini menjadi salah satu koleksi penting Museum Nasional Indonesia di Jakarta, sementara replikanya dipamerkan di Museum Prambanan.  Tidak semua benda dalam tempayan itu bernilai sama, sehingga para peneliti menduga pemiliknya menyimpan barang upacara sekaligus barang berharga untuk dipakai atau ditukar. Fungsi setiap benda itu masih terus diteliti.",
      L3: "Angka-angka tentang harta ini belum sepenuhnya disepakati. Sumber yang berbeda menyebutkan berat yang berlainan, sehingga angka pastinya perlu diperiksa dari laporan penemuan asli. Penanggalan abad ke-9 juga bergantung pada gaya tulisan dan bentuk benda, bukan pada tanggal tertulis di dalam tempayan. Sebagian peneliti menghubungkan penyimpanan harta dengan masa Balitung, sekitar awal abad ke-10, tetapi hubungan itu belum terbukti. Pertanyaan yang lebih sulit adalah mengapa harta sebesar ini disembunyikan di sawah. Dugaan yang sering diajukan adalah perang, bencana, atau pemilik yang meninggal sebelum sempat mengambilnya. Dugaan-dugaan itu wajar, tetapi tidak ada bukti yang dapat memastikan salah satunya. Ada pula pertanyaan tentang kepemilikan. Harta yang ditemukan di wilayah Klaten dapat berasal dari pusat Medang di sekitarnya, tetapi juga bisa dibawa dari tempat lain sebagai hadiah atau barang dagangan. Karena penemuan itu berasal dari proyek irigasi, banyak informasi tentang posisi awal tempayan dan lapisan tanah tidak tercatat dengan lengkap. Keadaan ini menjadi pelajaran tentang pentingnya pencatatan penggalian yang rapi. Tanpa data lapisan tanah, para peneliti kehilangan petunjuk tentang kapan harta itu dikubur dan siapa yang menguburnya.  Pembacaan tulisan pada benda, termasuk nama yang diduga pemiliknya, sebaiknya diperiksa ulang oleh ahli epigrafi sebelum dijadikan dasar kesimpulan. Pemeriksaan semacam itu sering mengubah pembacaan awal yang tampak meyakinkan."
    },
    catatan: "Tanggal abad ke-9 dan kaitannya dengan Medang masih perkiraan. Berat harta berbeda antarsumber.",
    sumber: ["Laporan penemuan harta Wonoboyo (1990)", "Timbul Haryono, Berkala Arkeologi (1993)", "Koleksi Museum Nasional Indonesia"],
    kuis: {
      tanya: "Di mana harta Wonoboyo ditemukan pada 1990?",
      pilihan: ["Di lereng Gunung Merapi", "Di sawah Desa Wonoboyo, Klaten", "Di pelabuhan Palembang"],
      benar: 1,
      penjelasan: "Pekerja yang menggali sawah untuk proyek irigasi menemukan tiga tempayan berisi emas, perak, dan koin di Desa Wonoboyo, Klaten."
    },
    keputusan: {
      peran: "Pemilik sawah tempat harta ditemukan",
      situasi: "Pekerja menemukan tiga tempayan berisi emas dan koin di sawahmu. Harta itu bernilai besar, dan kamu harus memutuskan apa yang dilakukan selanjutnya.",
      pilihan: [
        { id: "a", teks: "Simpan diam-diam dan jual sedikit demi sedikit.", konsekuensi: "Skenario alternatif: kamu memperoleh keuntungan, tetapi harta sejarah itu hilang dan tidak dapat diteliti." },
        { id: "b", teks: "Laporkan kepada pihak berwenang agar harta dicatat dan diamankan.", konsekuensi: "Harta itu terselamatkan dan dapat diteliti, meskipun kamu tidak memperoleh kekayaan darinya.", historis: true },
        { id: "c", teks: "Bagikan kepada para pekerja tanpa mencatat apa pun.", konsekuensi: "Skenario alternatif: pekerja senang, tetapi asal-usul dan konteks harta tidak tercatat." }
      ],
      hasilHistoris: "Harta itu dilaporkan dan kini sebagian besar tersimpan di Museum Nasional Indonesia di Jakarta, sementara replikanya dipamerkan di Museum Prambanan."
    }
  },
  {
    id: "evt0-025",
    judul: "Candi Sewu, kompleks Buddha raksasa di utara Prambanan",
    tahun: "abad ke-8–9",
    mulai: 800,
    akhir: 880,
    lokasi: { nama: "Bugisan, Prambanan, Klaten, Jawa Tengah", lat: -7.7055, lng: 110.4976, presisi: "situs" },
    kategori: "agama",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/26/Candi_Sewu_viewed_from_the_south%2C_23_November_2013.jpg/960px-Candi_Sewu_viewed_from_the_south%2C_23_November_2013.jpg", alt: "Candi Sewu dilihat dari selatan", sumber: "Wikimedia Commons · CC BY-SA 3.0" },
    ringkas: "Kompleks candi Buddha yang diperkirakan dibangun pada abad ke-8 dan ke-9, sekitar 800 meter dari Prambanan.",
    cerita: {
      L1: "Sekitar 800 meter di utara Prambanan berdiri Candi Sewu, kompleks candi Buddha yang sangat besar. Namanya berarti seribu, tetapi jumlah bangunannya sekitar 249. Para ahli menduga nama asli kompleks ini adalah Manjusrigrha, dan pembangunannya diperkirakan didukung penguasa yang kuat.  Kompleks ini kini menjadi bagian penting dari kawasan candi di Klaten dan Sleman dan sering dikunjungi wisatawan.",
      L2: "Candi utama berdiri di tengah kompleks dan dikelilingi deretan candi kecil yang tersusun dalam beberapa lingkaran. Susunan ini membuat kompleks Sewu terlihat seperti kota kecil dari sisi bangunan suci. Pintu-pintu masuknya dijaga arca dvarapala, dan dindingnya dihiasi relief. Ciri-ciri itu menunjukkan bahwa kompleks ini mengikuti tradisi Buddha Mahayana. Para ahli sering menyebut Sewu sebagai kompleks Buddha terbesar di Indonesia setelah Borobudur. Pada masa Mataram Kuno, daerah Prambanan memang menjadi tempat berdirinya banyak candi, baik Buddha maupun Hindu. Sewu menjadi bukti bahwa kedua agama dapat berkembang berdampingan di lingkungan yang sama. Kerusakan terjadi kemudian. Gempa merobohkan sebagian bangunan, dan penjarahan membuatnya semakin rusak. Selama Perang Jawa (1825–1830), batu-batu candi juga diambil untuk membangun benteng. Gambar-gambar Sewu yang dibuat pada awal abad ke-19 menjadi catatan penting tentang keadaan candi sebelum banyak bagiannya hilang.  Batu-batunya disusun dengan presisi, dan pekerjaan sebesar ini tentu membutuhkan waktu bertahun-tahun serta banyak tenaga.  Kompleks ini juga menunjukkan bahwa penguasa pada masa itu mampu mengerahkan sumber daya dalam jumlah besar.",
      L3: "Tanggal pembangunan Candi Sewu tidak tercatat dalam prasasti pendiri yang jelas. Karena itu, penanggalan abad ke-8 sampai ke-9 bergantung pada gaya arsitektur, perbandingan dengan candi lain, dan kesamaan bentuk relief. Setiap perbandingan ini memiliki batas, sehingga tahun pastinya tetap menjadi perkiraan. Nama Manjusrigrha diusulkan oleh para peneliti berdasarkan petunjuk dalam sumber yang tersedia, tetapi belum ada kepastian bahwa nama itulah yang digunakan pada masa pembangunannya. Sebagian peneliti menghubungkan Sewu dengan keluarga Syailendra yang dikenal sebagai pelindung agama Buddha. Hubungan ini masuk akal karena pengaruh Syailendra juga tampak pada Borobudur, tetapi bukti langsung yang menyebut Sewu sebagai karya mereka belum ditemukan. Sewu juga menimbulkan pertanyaan tentang organisasi kerja. Kompleks sebesar ini membutuhkan batu, tenaga pemahat, dan perencanaan panjang. Sumber tidak menjelaskan bagaimana semua itu diatur. Catatan kolonial dari awal abad ke-19 membantu para peneliti mengetahui bentuk Sewu sebelum rusak, tetapi gambar tersebut juga dibuat oleh orang luar yang tidak selalu memahami tradisi setempat. Karena itu, perbandingan antara gambar lama dan keadaan sekarang perlu dilakukan dengan hati-hati, dan keputusan pemugaran sering diperdebatkan oleh para arkeolog.  Gambar-gambar lama tidak selalu sama dengan keadaan sebenarnya, sehingga peneliti sering membandingkannya dengan denah dan bekas pondasi yang masih ada di lapangan.  Kesimpulan tentang pembangunan bertahap perlu ditinjau ulang setiap kali ditemukan bukti baru di lapangan."
    },
    catatan: "Tahun pembangunan abad ke-8 sampai ke-9 masih perkiraan. Nama Manjusrigrha adalah usulan para peneliti.",
    sumber: ["Raffles, The History of Java (1817)", "Catatan penelitian Candi Sewu dan Prambanan", "Sejarah Nasional Indonesia II"],
    kuis: {
      tanya: "Apa arti nama Candi Sewu?",
      pilihan: ["Seribu", "Gunung suci", "Rumah Siwa"],
      benar: 0,
      penjelasan: "Sewu berarti seribu, meskipun jumlah bangunan di kompleks itu sekitar 249."
    },
    keputusan: {
      peran: "Pemimpin proyek pembangunan Candi Sewu",
      situasi: "Batu dan tenaga kerja sudah dikumpulkan dari beberapa desa. Sebagian pejabat menginginkan satu candi besar saja, tetapi pengikut Buddha ingin kompleks yang lebih luas.",
      pilihan: [
        { id: "a", teks: "Bangun satu candi besar saja agar lebih cepat selesai.", konsekuensi: "Skenario alternatif: pekerjaan lebih cepat, tetapi kompleks yang luas dan ramai tidak terwujud." },
        { id: "b", teks: "Bangun candi utama di tengah dikelilingi banyak candi kecil.", konsekuensi: "Kompleks yang besar tercipta, dan Sewu tercatat sebagai salah satu kompleks Buddha terbesar di Jawa.", historis: true },
        { id: "c", teks: "Hentikan pembangunan dan pindah ke Jawa Timur.", konsekuensi: "Skenario alternatif: tenaga kerja tidak terbuang, tetapi kompleks ini tidak pernah selesai." }
      ],
      hasilHistoris: "Kompleks Sewu dibangun dengan candi utama dan banyak candi kecil, dan kini menjadi kompleks Buddha terbesar kedua di Indonesia setelah Borobudur."
    }
  },
  {
    id: "evt0-026",
    judul: "Candi Plaosan dan para penyumbang prasasti pendek",
    tahun: "825–850",
    mulai: 825,
    akhir: 860,
    lokasi: { nama: "Bugisan, Prambanan, Klaten, Jawa Tengah", lat: -7.715, lng: 110.496, presisi: "kawasan" },
    kategori: "agama",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Plaosan_temple.jpg/960px-Plaosan_temple.jpg", alt: "Candi Plaosan, Klaten", sumber: "Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Dua candi Buddha bersaudara yang prasastinya memuat nama para penyumbang, termasuk Rakai Pikatan.",
    cerita: {
      L1: "Candi Plaosan terdiri atas dua bangunan utama, yaitu Plaosan Lor di utara dan Plaosan Kidul di selatan. Keduanya dipisahkan oleh jalan. Prasasti pendek dari sekitar tahun 825 sampai 850 mencatat para penyumbang yang membiayai pembangunannya. Rakai Pikatan disebut sebagai salah satu donatur.  Kedua candi itu dibangun dengan batu andesit, bahan yang umum dipakai pada candi-candi Jawa Tengah.",
      L2: "Plaosan adalah candi Buddha, dan letaknya berdekatan dengan Prambanan dan Sewu. Pada abad ke-9 kawasan ini tampaknya menjadi tempat berdirinya beberapa bangunan suci. Prasasti pendek di Plaosan Lor memuat nama para penyumbang, dan menurut para peneliti sebagian sumbangan berasal dari kalangan pejabat dan bangsawan. Dengan demikian, pembangunan candi tidak hanya bergantung pada istana, tetapi juga pada jaringan orang-orang yang ikut berderma. Dalam beberapa prasasti, Pikatan disebut sebagai donatur. Hal ini menarik karena Prasasti Shivagrha menggambarkan Pikatan sebagai pemuja Siwa, sementara Pramodawardhani dikenal sebagai pemeluk Buddha. Kedua pasangan itu tampaknya dapat mendukung rumah ibadah yang berbeda dalam kawasan yang sama. Plaosan juga menunjukkan bahwa pembangunan candi berlangsung bertahap. Tidak semua bagian selesai dalam satu masa pemerintahan. Setiap sumbangan dan tambahan bangunan dicatat dengan cara yang berbeda, sehingga prasasti-prasasti kecil di candi ini menjadi sumber yang berharga untuk melihat siapa saja yang terlibat.  Bentuk kedua candi yang berpasangan juga menjadi bahan diskusi tentang tata letak kompleks Buddha di kawasan ini.",
      L3: "Tahun 842 sering dikaitkan dengan Plaosan, tetapi tahun itu berasal dari Prasasti Tri Tepusan yang ditemukan di Dataran Kedu. Prasasti itu mencatat tanah bebas pajak yang diberikan Pramodawardhani untuk menopang sebuah lembaga Buddha. Perbedaan ini penting agar pembaca tidak keliru mengira Plaosan memiliki prasasti tahun 842. Hubungan Plaosan dengan Pramodawardhani juga bersifat penafsiran. Tidak ada satu prasasti pun yang menyatakan secara langsung bahwa dialah pendiri Plaosan. Penafsiran itu bergantung pada gabungan beberapa sumber, termasuk prasasti pendek yang dianalisis J.G. de Casparis dalam penelitian tahun 1958. Sumber-sumber modern juga berbeda dalam menentukan masa pemerintahan Pikatan. Sebagian mencantumkan tahun 838 sampai 850, sementara yang lain menempatkannya hingga setelah 856. Perbedaan itu membuat urutan peristiwa di sekitar Prambanan sulit dipastikan. Karena itu, Plaosan sebaiknya dibaca sebagai kompleks yang didukung banyak pihak dan dibangun dalam beberapa tahap. Pertanyaan tentang mengapa pasangan dengan agama berbeda mendukung candi di kawasan yang sama masih terbuka. Sebagian ahli melihatnya sebagai bentuk kerukunan, sedangkan yang lain menganggapnya hasil dari kepentingan politik. Keduanya masih mungkin, dan bukti yang tersedia belum cukup untuk memilih salah satu.  Pembacaan prasasti pendek memerlukan perbandingan dengan naskah lain yang sezaman, karena huruf pada batu kecil sering aus dan sulit dibaca utuh.  Setiap pembacaan baru juga perlu dicatat dengan jelas agar pembaca dapat membedakan bacaan lama dan bacaan yang sudah diperbaiki."
    },
    catatan: "Rentang tahun 825–850 berasal dari prasasti pendek di Plaosan. Kaitan dengan Pramodawardhani berdasarkan penafsiran.",
    sumber: ["J.G. de Casparis, Short Inscriptions from Tjandi Plaosan-Lor (1958)", "Prasasti Shivagrha (856)", "Prasasti Tri Tepusan (842)"],
    kuis: {
      tanya: "Siapa yang sering dikaitkan dengan pendirian Candi Plaosan?",
      pilihan: ["Rakai Pikatan dan Pramodawardhani", "Mpu Sindok dan Airlangga", "Dharmawangsa dan Sanggramawijaya"],
      benar: 0,
      penjelasan: "Rakai Pikatan disebut sebagai donatur dalam prasasti Plaosan, dan Pramodawardhani dikaitkan dengan candi itu lewat penafsiran."
    },
    keputusan: {
      peran: "Pramodawardhani, pemeluk Buddha dari lingkungan istana",
      situasi: "Suamimu memuja Siwa dan kamu ingin rumah ibadah Buddha tetap berdiri di kawasan istana. Para pejabat bertanya apakah pembangunan candi Buddha perlu dihentikan.",
      pilihan: [
        { id: "a", teks: "Hentikan pembangunan candi Buddha demi menjaga kedamaian istana.", konsekuensi: "Skenario alternatif: istana tetap tenang, tetapi kelompok Buddha kehilangan tempat ibadah." },
        { id: "b", teks: "Teruskan pembangunan Plaosan dan terima sumbangan dari berbagai pihak.", konsekuensi: "Candi berdiri dengan banyak penyumbang yang tercatat dalam prasasti pendek.", historis: true },
        { id: "c", teks: "Pindah ke Sumatra bersama para pengikut Buddha.", konsekuensi: "Skenario alternatif: kamu bebas beribadah, tetapi candi di Jawa tidak selesai." }
      ],
      hasilHistoris: "Pembangunan Plaosan berlanjut, dan prasasti pendek di candi itu mencatat para penyumbangnya."
    }
  },
  {
    id: "evt0-027",
    judul: "Candi Sambisari, candi Siwa yang tertimbun abu Merapi",
    tahun: "sekitar 812–838",
    mulai: 812,
    akhir: 900,
    lokasi: { nama: "Sambisari, Sleman, Yogyakarta", lat: -7.7226, lng: 110.4808, presisi: "situs" },
    kategori: "agama",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d9/Candi_Sambisari%2C_Hindu_Temple_of_Java_Indonesia_2013_e.jpg/960px-Candi_Sambisari%2C_Hindu_Temple_of_Java_Indonesia_2013_e.jpg", alt: "Candi Sambisari, candi Siwa di Sleman", sumber: "Wikimedia Commons · CC BY-SA 3.0" },
    ringkas: "Candi Siwa dari awal abad ke-9 yang tertimbun endapan Merapi hingga ditemukan kembali pada 1966.",
    cerita: {
      L1: "Candi Sambisari berdiri di Sleman untuk memuja Siwa, diperkirakan dibangun sekitar tahun 812 sampai 838. Selama berabad-abad candi ini tertimbun endapan vulkanik. Seorang petani tidak sengaja menemukannya pada Juli 1966, dan pemugaran selesai pada 1987.  Candi ini berada di desa pertanian, sehingga keberadaannya tidak banyak diketahui selama beberapa generasi.",
      L2: "Candi Sambisari berukuran kecil, tetapi bentuknya lengkap dan tersusun dengan rapi. Candi utama berdiri di tengah halamannya, dengan bangunan-bangunan pendamping di sekitarnya. Ketika ditemukan, bagian bawah candi masih terpendam dalam endapan pasir dan abu. Estimasi kedalaman penimbunan berbeda antarsumber, sehingga para peneliti belum sepakat tentang tebal lapisan tersebut. Penemuan kebetulan ini membuat pemerintah melakukan penggalian. Batu-batu candi yang sebelumnya tercerai-berai kemudian disusun kembali. Sambisari menjadi contoh penting bahwa pada abad ke-9 di Jawa Tengah tidak hanya candi besar seperti Prambanan yang dibangun. Candi kecil juga berdiri di lingkungan pedesaan dan sawah. Kisah ini juga menunjukkan bagaimana bencana alam dapat menyembunyikan sebuah bangunan sampai berabad-abad. Keberadaannya membantu memahami kehidupan di kawasan kaki Merapi, tempat banyak desa bergantung pada tanah subur dan air sungai yang berasal dari gunung itu.  Para ahli menduga candi-candi kecil seperti Sambisari dibangun oleh kalangan yang lebih luas daripada raja, sehingga peta candi Jawa Tengah menjadi lebih lengkap.",
      L3: "Tahun pembangunan Sambisari didasarkan pada gaya arsitektur dan perbandingan dengan candi-candi di sekitarnya. Karena tidak ada prasasti pendiri yang jelas, tanggal awal abad ke-9 tetap bersifat perkiraan. Pertanyaan yang lebih rumit adalah kapan candi itu tertimbun. Banyak tulisan populer menyebut abad ke-9 sebagai masa penimbunan, tetapi itu sebenarnya tanggal pembangunan. Sebuah studi tentang letusan Merapi menempatkan endapan abu di Sambisari dan Kedulan dalam rentang abad ke-12 sampai ke-14, tetapi penulisnya sendiri menyatakan hubungan itu masih dugaan. Dengan kata lain, candi bisa saja dipakai cukup lama sebelum tertimbun. Hal ini juga membuka kemungkinan bahwa candi ditinggalkan karena sebab lain, dan bencana datang kemudian. Ada juga perbedaan pendapat tentang apakah bencana tertentu harus dikaitkan dengan perpindahan pusat Medang. Pertanyaan itu sudah dibahas pada peristiwa Mpu Sindok, dan Sambisari tidak memberikan jawaban yang pasti. Sambisari juga memperlihatkan bahaya membaca sejarah dari bukti yang sedikit. Penemuan lapisan abu dapat menjadi petunjuk, tetapi harus dibandingkan dengan data geologi dan arkeologi lain agar tidak menghasilkan kesimpulan yang terlalu cepat.  Dalam menafsirkan lapisan abu, peneliti perlu membedakan endapan yang terjadi dalam satu peristiwa dari endapan yang terbentuk berulang kali selama beberapa abad. Perbedaan itu menentukan apakah candi tertimbun mendadak atau perlahan.  Perbandingan dengan candi lain yang juga tertimbun dapat memperjelas apakah peristiwa seperti ini umum di kawasan kaki Merapi."
    },
    catatan: "Tahun pembangunan awal abad ke-9 berdasarkan gaya. Tahun penimbunan oleh abu Merapi belum pasti dan mungkin jauh lebih muda.",
    sumber: ["Laporan penggalian Candi Sambisari (1966–1987)", "USGS, 10,000 Years of explosive eruptions of Merapi Volcano, Central Java", "Balai pelestarian cagar budaya Yogyakarta"],
    kuis: {
      tanya: "Apa yang menimbun Candi Sambisari?",
      pilihan: ["Endapan abu vulkanik dari Gunung Merapi", "Air laut yang naik", "Gempa yang meruntuhkan bukit"],
      benar: 0,
      penjelasan: "Sambisari diduga tertimbun endapan abu dari Merapi. Tahun penimbunannya masih diperdebatkan."
    },
    keputusan: {
      peran: "Petani pemilik sawah tempat candi ditemukan",
      situasi: "Batu-batu candi muncul di sawahmu. Pemerintah menawarkan penggalian, tetapi sawahmu akan terganggu dan panen tahun ini bisa gagal.",
      pilihan: [
        { id: "a", teks: "Tutup penemuan dan tanam padi seperti biasa.", konsekuensi: "Skenario alternatif: panen aman, tetapi candi yang tersembunyi tetap terpendam." },
        { id: "b", teks: "Laporkan penemuan agar candi digali dan dipugar.", konsekuensi: "Candi kembali terlihat, dan penggalian serta pemugaran berlangsung hingga 1987.", historis: true },
        { id: "c", teks: "Jual batu-batu candi kepada kolektor.", konsekuensi: "Skenario alternatif: kamu mendapat uang, tetapi bagian candi hilang dari konteksnya." }
      ],
      hasilHistoris: "Penemuan itu dilaporkan, dan Candi Sambisari digali serta dipugar hingga selesai pada 1987."
    }
  },
  {
    id: "evt0-028",
    judul: "Kuil Arjuna di Dieng dan prasasti Saka 731",
    tahun: "809",
    mulai: 800,
    akhir: 850,
    lokasi: { nama: "Dataran Tinggi Dieng, Banjarnegara, Jawa Tengah", lat: -7.2056, lng: 109.9222, presisi: "kawasan" },
    kategori: "agama",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Arjuna_Temple_Complex_in_the_Dieng_Plateau.jpg/960px-Arjuna_Temple_Complex_in_the_Dieng_Plateau.jpg", alt: "Kompleks candi Arjuna di dataran tinggi Dieng", sumber: "Wikimedia Commons · Domain publik" },
    ringkas: "Kelompok candi Siwa di dataran tinggi, dengan prasasti Saka 731 yang sama dengan 809 Masehi.",
    cerita: {
      L1: "Di dataran tinggi Dieng, Banjarnegara, berdiri kelompok candi Hindu yang dipersembahkan terutama untuk Siwa. Candi Arjuna dianggap yang tertua dan diperkirakan dibangun pada abad ke-8. Di dekatnya ditemukan prasasti berangka 731 Saka, yang sama dengan 809 Masehi.  Kompleks ini mudah dijangkau dari kota-kota sekitarnya dan menjadi tujuan kunjungan sampai sekarang.",
      L2: "Kelompok candi Dieng terdiri atas beberapa bangunan, yaitu Arjuna, Semar, Srikandi, Puntadewa, dan Sembadra. Nama-nama tokoh wayang itu kemungkinan diberikan kemudian oleh masyarakat setempat, bukan oleh pembangun aslinya. Candi-candi itu berdiri di daerah tinggi yang berkabut dan dikelilingi lanskap vulkanik. Prasasti berangka 731 Saka disimpan di Museum Nasional dengan nomor inventaris D.57, dan ditemukan di belakang Candi Arjuna. Prasasti lain dari abad ke-8 ditulis dalam bahasa Melayu Kuno dan memuat daftar barang persembahan untuk Siwa. Keberadaan dua prasasti itu menunjukkan bahwa tempat ini sudah dikenal sebagai lokasi pemujaan sejak awal abad ke-9. Dieng sering disebut sebagai contoh awal arsitektur Hindu di Jawa, sehingga para peneliti membandingkannya dengan candi-candi di dataran Prambanan. Pengaruh kawasan ini terhadap perkembangan candi di Jawa Tengah belum sepenuhnya dipahami. Yang jelas, tempat ini menjadi pusat ibadah yang berdiri jauh dari istana, di kawasan pegunungan yang sulit dijangkau.  Lanskap dataran tinggi yang dingin membuat tempat ini berbeda dari candi-candi di dataran rendah Prambanan.",
      L3: "Penanggalan Dieng masih diperdebatkan. Sebagian ahli menempatkan kelompok candi ini pada abad ke-7, sementara yang lain menganggapnya dari abad ke-8 atau bahkan ke-9. Tahun 809 menjadi titik acuan karena berasal dari prasasti yang dapat dibaca, tetapi prasasti itu tidak menyebut siapa pembangun candi. Karena itu, tahun 809 menunjukkan bahwa tulisan dibuat di kawasan ini pada masa tersebut, bukan bahwa Arjuna selesai pada tahun itu. Perbedaan pembacaan aksara juga muncul. Sumber modern tidak sepakat apakah prasasti itu ditulis dengan aksara Brahmi atau aksara Jawa Kuno tertua, sehingga pembaca perlu memeriksa laporan penelitian aslinya. Nama-nama wayang pada kelompok candi juga perlu dibedakan dari sejarah awal. Nama itu hidup dalam tradisi masyarakat sekitar dan tidak menjelaskan siapa yang membangun candi. Penelitian Dieng juga menyinggung peran lingkungan. Daerah pegunungan dengan sumber air dan kawah vulkanik mungkin dianggap sakral, tetapi bukti langsung tentang upacara di sana sangat terbatas. Karena itu, Dieng adalah contoh bagus untuk membedakan antara apa yang dapat dibuktikan dari prasasti dan apa yang hanya tampak dari bentuk bangunan. Setiap kesimpulan tentang penguasa atau agama di balik candi harus didasarkan pada bukti tertulis yang kuat.  Setiap tahun dari prasasti kuno perlu dikaitkan dengan sistem kalender yang dipakai saat itu, karena tahun Saka dan Masehi berselisih sekitar 78 tahun."
    },
    catatan: "Penanggalan kelompok Dieng masih diperdebatkan, dari abad ke-7 sampai ke-9. Tahun 809 berasal dari satu prasasti.",
    sumber: ["Prasasti Saka 731 (Museum Nasional, D.57)", "Laporan penelitian Dieng (NUS Press)", "Smithsonian, catatan candi Dieng"],
    kuis: {
      tanya: "Berapa tahun Masehi yang sama dengan prasasti Saka 731?",
      pilihan: ["809", "856", "1016"],
      benar: 0,
      penjelasan: "Tahun Saka 731 sama dengan 809 Masehi. Prasasti itu ditemukan di kawasan candi Arjuna di Dieng."
    },
    keputusan: {
      peran: "Brahmana penjaga kuil di dataran tinggi Dieng",
      situasi: "Warga dari desa-desa sekitar datang untuk bersembahyang, tetapi persediaan persembahan terbatas dan kuil perlu dibersihkan.",
      pilihan: [
        { id: "a", teks: "Tutup kuil bagi pengunjung agar terhindar dari kerusakan.", konsekuensi: "Skenario alternatif: kuil terjaga, tetapi hubungan dengan warga desa renggang." },
        { id: "b", teks: "Atur persembahan bersama warga dan catat setiap sumbangan.", konsekuensi: "Kuil tetap dirawat, dan catatan sumbangan menjadi bagian dari tradisi pemeliharaan.", historis: true },
        { id: "c", teks: "Pindahkan arca ke istana di dataran rendah.", konsekuensi: "Skenario alternatif: arca lebih aman, tetapi kuil di pegunungan kehilangan fungsinya." }
      ],
      hasilHistoris: "Prasasti berangka 731 Saka dan prasasti Melayu Kuno tentang persembahan untuk Siwa menunjukkan bahwa kuil ini dirawat dengan sumbangan dan pencatatan."
    }
  },
  {
    id: "evt0-029",
    judul: "Wihara Abhayagiri di Ratu Boko dan kelompok Siwa di dekatnya",
    tahun: "792–856",
    mulai: 792,
    akhir: 860,
    lokasi: { nama: "Ratu Boko, Sleman, Yogyakarta", lat: -7.771, lng: 110.492, presisi: "situs" },
    kategori: "agama",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Ratu_Boko_front_gate_2014-03-31.jpg/960px-Ratu_Boko_front_gate_2014-03-31.jpg", alt: "Gerbang Ratu Boko", sumber: "Wikimedia Commons · CC BY-SA 3.0" },
    ringkas: "Prasasti berangka 792 menyebut biksu Sinhala di wihara di atas bukit. Sekitar 856 seorang bangsawan Siwa membangun di dekatnya.",
    cerita: {
      L1: "Di atas bukit Ratu Boko, sekitar tiga kilometer di selatan Prambanan, pernah berdiri sebuah wihara Buddha. Sebuah prasasti berangka 792 menyebut biksu Sinhala dari komunitas Abhayagiri yang tinggal di sana. Sekitar tahun 856, seorang bangsawan Siwa bernama Kumbhayoni membangun bangunan di dekat dinding wihara itu.  Kawasan ini juga berada di jalur yang menghubungkan Prambanan dengan pusat-pusat ibadah lain di Jawa Tengah.",
      L2: "Wihara Abhayagiri dibangun di tempat yang tinggi, sehingga pengunjung dapat melihat ke dataran Prambanan. Keberadaan biksu dari Sri Lanka di Jawa menunjukkan bahwa jaringan belajar agama Buddha pada masa itu sangat luas. Para biksu tidak hanya datang dari India, tetapi juga dari pusat-pusat lain di Asia Selatan. Sekitar enam puluh tahun kemudian, Kumbhayoni membangun bangunan Siwa yang letaknya hampir menempel dengan tembok wihara. Sundberg menyebutkan bahwa bangunan dan prasastinya berada dalam jarak kurang dari satu meter dari tembok Abhayagiri. Letak yang begitu dekat menimbulkan pertanyaan tentang maksudnya. Sebagian peneliti melihat hal itu sebagai kehadiran yang disengaja untuk menyaingi kelompok Buddha, bukan dukungan bagi mereka. Nama Ratu Boko sendiri berasal dari cerita rakyat tentang Raja Boko dalam kisah Roro Jonggrang, sehingga nama itu tidak berasal dari masa pembangunannya. Dengan demikian, Ratu Boko menjadi contoh bagaimana satu kawasan bisa menyimpan lapisan sejarah dari dua agama dan dua masa yang berbeda.  Tempat ini memperlihatkan bahwa kompleks keagamaan di bukit dapat berbeda dari candi-candi di dataran.",
      L3: "Tahun 792 dan 856 berasal dari prasasti yang dibaca para ahli, tetapi pembacaannya tidak seragam. Sebagian sumber menyebut tahun 792 sampai 793, dan jenis aksaranya juga berbeda antarpenelitian, sehingga pembaca perlu memeriksa publikasi akademis. Jumlah prasasti Kumbhayoni yang masih ada juga dilaporkan berbeda oleh sumber yang berbeda. Penelitian Jordaan dan Colless pada 2004 membahas wihara ini sebagai bagian dari sejarah pendeta Buddha di Jawa. Sementara itu, bab buku tentang Buddha esoterik di Asia maritim memandang bangunan Kumbhayoni sebagai langkah yang memperlihatkan persaingan kelompok keagamaan. Kedua tafsir itu tidak sepenuhnya bertentangan. Keduanya menunjukkan bahwa para penguasa dan pejabat pada abad ke-9 dapat membangun tempat ibadah dekat dengan kelompok lain. Pertanyaan yang belum terjawab adalah apakah kelompok Siwa dan Buddha di Ratu Boko benar-benar bersaing, atau hanya hidup berdampingan. Sumber tidak menyebut apakah para biksu menanggapi kehadiran bangunan itu. Keheningan sumber ini penting karena banyak buku sejarah menggambarkan konflik agama dengan lebih pasti daripada bukti yang tersedia. Karena itu, kisah Ratu Boko sebaiknya diajarkan sebagai contoh kehidupan berdampingan yang masih diteliti, bukan sebagai pertikaian yang sudah pasti.  Pengajaran tentang kawasan ini sebaiknya menjelaskan apa yang diketahui dari prasasti, apa yang masih dugaan, dan apa yang berasal dari cerita rakyat.  Cerita rakyat tetap penting untuk memahami ingatan masyarakat, tetapi tidak boleh dipakai sebagai bukti peristiwa sejarah."
    },
    catatan: "Tahun 792 dan 856 berasal dari prasasti yang pembacaannya masih diperdebatkan. Sikap biksu terhadap bangunan Siwa tidak tercatat.",
    sumber: ["Sundberg, SHIN IBS (tulisan tentang Abhayagiri)", "Jordaan dan Colless, Berkala Arkeologi (2004)", "Bab buku Esoteric Buddhism in Mediaeval Maritime Asia (Cambridge)"],
    kuis: {
      tanya: "Siapa Kumbhayoni menurut peristiwa ini?",
      pilihan: ["Bangsawan Siwa yang membangun di dekat wihara Abhayagiri", "Biksu Sinhala dari komunitas Abhayagiri", "Raja Sriwijaya yang membangun Ratu Boko"],
      benar: 0,
      penjelasan: "Kumbhayoni adalah bangsawan Siwa yang membangun bangunan di dekat wihara Abhayagiri sekitar tahun 856."
    },
    keputusan: {
      peran: "Biksu kepala wihara Abhayagiri di Ratu Boko",
      situasi: "Seorang bangsawan Siwa membangun bangunan persis di dekat dinding wihara. Murid-muridmu merasa terganggu dan bertanya apa yang harus dilakukan.",
      pilihan: [
        { id: "a", teks: "Usir bangsawan itu dari kawasan wihara.", konsekuensi: "Skenario alternatif: wihara terlindungi, tetapi hubungan dengan penguasa bisa rusak." },
        { id: "b", teks: "Biarkan bangunan itu berdiri dan teruskan kegiatan belajar di wihara.", konsekuensi: "Dua kelompok keagamaan hidup berdampingan di bukit yang sama.", historis: true },
        { id: "c", teks: "Pindahkan seluruh wihara ke tempat lain.", konsekuensi: "Skenario alternatif: wihara aman dari gangguan, tetapi kawasan yang sudah dibangun ditinggalkan." }
      ],
      hasilHistoris: "Bangunan Siwa dan wihara Buddha berdiri berdekatan, sementara sikap para biksu terhadap bangunan itu tidak tercatat dalam sumber."
    }
  },
  {
    id: "evt0-030",
    judul: "Kompleks Buddha Muara Takus di tepi Sungai Kampar",
    tahun: "abad ke-11–12",
    mulai: 1000,
    akhir: 1150,
    lokasi: { nama: "Muara Takus, Kampar, Riau", lat: 0.37, lng: 100.65, presisi: "kawasan" },
    kategori: "agama",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Candi_Muara_Takus_%281%29.jpg/960px-Candi_Muara_Takus_%281%29.jpg", alt: "Candi Muara Takus, Riau", sumber: "Wikimedia Commons · CC BY 4.0" },
    ringkas: "Kompleks candi Buddha Mahayana di Riau yang biasanya dikaitkan dengan Sriwijaya. Tanggalnya belum disepakati.",
    cerita: {
      L1: "Di tepi Sungai Kampar, Riau, berdiri kompleks candi Buddha yang biasanya dikaitkan dengan Sriwijaya. Sisa bangunannya umumnya dianggap berasal dari abad ke-11 dan ke-12. Namun, beberapa peneliti mengusulkan situs ini lebih tua, bahkan sejak abad ke-7.  Letaknya jauh dari Pulau Jawa, sehingga kompleks ini menunjukkan luasnya jaringan Buddha di Sumatra.",
      L2: "Arsitektur kompleks ini menunjukkan ciri Buddha Mahayana. Pada batu pasirnya terdapat ukiran suku kata Buddha dan motif vajra, yaitu lambang kilat yang dipakai dalam tradisi Buddha tertentu. Sebuah prasasti di situs ini secara tentatif dikaitkan dengan raja Sriwijaya bernama Sri Cudamaniwarmadewa pada abad ke-11. Letaknya di tepi Sungai Kampar memperlihatkan bahwa Sriwijaya tidak hanya bergantung pada Palembang. Sungai-sungai di pedalaman Sumatra juga menjadi jalur penting untuk mengangkut hasil hutan dan emas ke pesisir. Soekmono mengusulkan bahwa sistem Sungai Kampar, tempat Muara Takus berada, mungkin merupakan Minanga Tamwan, sebuah nama yang disebut dalam prasasti Sriwijaya. Usulan ini belum diterima semua peneliti, tetapi menunjukkan bahwa pusat kekuasaan Sriwijaya mungkin tidak tunggal. Situs ini juga dilindungi sebagai cagar budaya nasional. Para pengunjung dapat melihat sisa candi di tengah hutan dan lapangan terbuka yang menjadi saksi kehidupan Buddha di pedalaman Riau.  Pada masa itu sungai menjadi jalan utama bagi pedagang dan pejabat yang bergerak antara pedalaman dan pesisir.",
      L3: "Tanggal Muara Takus adalah masalah utama. Ensiklopedia umum menempatkan sisa bangunannya pada abad ke-11 dan ke-12, sedangkan usulan dari UNESCO menyebut kemungkinan awal abad ke-7 dengan mengaitkannya pada catatan biksu I-tsing tentang Sriwijaya. Usulan itu belum memiliki bukti langsung dari lapisan tanah yang dipublikasikan, sehingga harus dibaca sebagai kemungkinan. Perbedaan tanggal ini berpengaruh besar pada cara kita memahami Sriwijaya. Jika kompleks ini sudah ada sejak abad ke-7, ia menunjukkan bahwa jaringan Buddha di Sumatra jauh lebih tua daripada yang biasa diajarkan. Jika baru berkembang pada abad ke-11, ia mungkin mencerminkan perubahan pusat kekuasaan setelah serangan Chola. Usulan lokasi Minanga Tamwan juga bergantung pada pembacaan nama tempat yang masih diperdebatkan. Prasasti Kedukan Bukit tahun 683 biasanya dikaitkan dengan Palembang, sehingga usulan Kampar memerlukan bukti tambahan. Penelitian lapangan yang lebih rinci, termasuk penanggalan lapisan tanah dan analisis prasasti, akan sangat membantu. Sampai saat itu, Muara Takus paling tepat dibaca sebagai kompleks Buddha pedalaman yang penting tetapi asal-usul dan tanggalnya belum tuntas.  Perbandingan dengan situs lain di Sumatra, seperti Muaro Jambi, bisa membantu peneliti menyusun kronologi Buddha di pulau ini. Namun setiap perbandingan harus memperhitungkan perbedaan bahan bangunan dan sumber yang tersedia.  Penelitian lapangan yang lebih banyak akan membantu menjelaskan apakah kompleks ini berkembang bertahap atau dibangun dalam satu masa."
    },
    catatan: "Tanggal abad ke-11–12 dan kemungkinan abad ke-7 belum dipastikan. Hubungan dengan Sriwijaya bersifat dugaan.",
    sumber: ["Entri ensiklopedia tentang Muara Takus (rujukan awal)", "UNESCO Silk Roads, Traces of Buddhism in Sumatra", "Soekmono, Pengantar Sejarah Kebudayaan Indonesia 2"],
    kuis: {
      tanya: "Di tepi sungai apa kompleks Muara Takus berdiri?",
      pilihan: ["Sungai Kampar", "Sungai Musi", "Sungai Brantas"],
      benar: 0,
      penjelasan: "Muara Takus berada di Kabupaten Kampar, Riau, dan dekat dengan Sungai Kampar."
    },
    keputusan: {
      peran: "Pejabat pelabuhan di muara Sungai Kampar",
      situasi: "Pedagang dan biksu dari hulu dan hilir sering singgah di tempatmu. Kamu harus memutuskan apakah membangun kompleks wihara untuk menampung dan menarik mereka.",
      pilihan: [
        { id: "a", teks: "Biarkan mereka singgah tanpa bangunan khusus.", konsekuensi: "Skenario alternatif: biaya rendah, tetapi tidak ada pusat ibadah yang menarik peziarah." },
        { id: "b", teks: "Bangun kompleks wihara besar dengan candi-candi di tepi sungai.", konsekuensi: "Wihara menarik para peziarah, dan tanda kehadiran Buddha tetap terlihat di pedalaman Riau.", historis: true },
        { id: "c", teks: "Tutup sungai bagi pedagang asing.", konsekuensi: "Skenario alternatif: kendali atas sungai terjaga, tetapi perdagangan dan sumbangan ikut terhenti." }
      ],
      hasilHistoris: "Kompleks candi Buddha Muara Takus berdiri di tepi Sungai Kampar, dan sisanya masih dapat dilihat hingga sekarang."
    }
  },
  {
    id: "evt0-031",
    judul: "Wihara Cudamani di Nagapattinam dan hibah desa dari Chola",
    tahun: "1005–1006",
    mulai: 1005,
    akhir: 1090,
    lokasi: { nama: "Nagapattinam, Tamil Nadu, India", lat: 10.7656, lng: 79.8424, presisi: "kota" },
    kategori: "diplomasi",
    moda: "jong",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1e/Brihadisvara_Temple_-_Thanjavur_peruvudaiyar_kovil_ttkcvrvb122k23iph_%28395%29.jpg/960px-Brihadisvara_Temple_-_Thanjavur_peruvudaiyar_kovil_ttkcvrvb122k23iph_%28395%29.jpg", alt: "Kuil Brihadisvara di Thanjavur, kuil Chola yang dibangun Rajaraja I", sumber: "Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Raja Sriwijaya mendirikan wihara di pelabuhan Chola, dan Rajaraja I memberi hasil sebuah desa untuk merawatnya.",
    cerita: {
      L1: "Sekitar tahun 1005 atau 1006, raja Sriwijaya bernama Marawijayottunggawarman membangun wihara di Nagapattinam, pelabuhan utama Chola di India Selatan. Raja Chola, Rajaraja I, memberikan hasil sebuah desa bernama Anaimangalam untuk membiayai perawatan wihara itu.  Piagam itu termasuk bukti tertulis penting tentang hubungan langsung antara Chola dan wihara asing.",
      L2: "Nagapattinam adalah pelabuhan yang ramai dengan pedagang dari berbagai negeri. Bagi Sriwijaya, membangun wihara di sana berarti menempatkan pusat ibadah Buddha di tengah jaringan dagang India Selatan. Wihara itu dinamai Cudamani, yang sejalan dengan nama raja pada masa pembangunannya. Dalam piagam tembaga Rajaraja I disebutkan sebuah ruang suci Buddha yang tinggi di dalam wihara. Hal ini memberi gambaran bahwa bangunan itu cukup megah dan dikenal oleh orang-orang yang datang ke pelabuhan. Pada tahun 1090, Kulottunga I mengeluarkan piagam lain yang memberi wihara itu nama tambahan, yaitu Rajarajap-perumpalli. Perubahan nama ini menunjukkan bahwa penguasa Chola ikut menjaga kedudukan wihara sebagai bagian dari kebijakan mereka terhadap pedagang asing. Hubungan seperti ini memperlihatkan bahwa kerja sama keagamaan antara Sriwijaya dan Chola tidak selalu berakhir dengan permusuhan. Seperti wihara Nalanda pada abad sebelumnya, Cudamani menunjukkan bahwa sumbangan keagamaan dapat menjadi bentuk diplomasi antarnegara di laut Asia.  Hubungan ini juga tampaknya menunjukkan bahwa pedagang Sriwijaya dikenal dan dihormati di pelabuhan-pelabuhan India Selatan.",
      L3: "Tanggal pemberian desa menjadi bahan perdebatan. Penanggalan piagam Rajaraja I bergantung pada tahun pemerintahan ke-21 sang raja, dan sumber berbeda menerjemahkannya menjadi 1005 atau 1006. Perbedaan satu tahun ini tidak mengubah isi hubungan kedua kerajaan, tetapi perlu dicatat dalam buku pelajaran. Nama raja Sriwijaya juga memiliki beberapa bentuk. Sumber Tamil dan Sanskerta memakai nama yang berbeda untuk raja yang sama, sehingga para ahli harus menyesuaikan ejaan dari setiap sumber. Nasib bangunan setelah piagam itu juga tidak jelas. Beberapa ringkasan modern menyebut bangunan itu rusak atau dihancurkan kemudian, tetapi sumber-sumber tersebut sering berupa salinan tanpa rujukan yang kuat, sehingga harus dicek dengan terbitan ilmiah. Para sejarawan seperti Karashima dan Subbarayalu membaca piagam-piagam Chola dengan teliti dan menunjukkan bahwa hibah kepada wihara asing termasuk strategi diplomasi. Pola itu sejalan dengan pemberian sumbangan kepada Nalanda pada abad ke-9. Namun, karena hubungan ini berubah menjadi perang pada 1025, para peneliti perlu berhati-hati agar tidak menganggap semua hubungan antara Chola dan Sriwijaya bersifat damai. Piagam ini merekam satu fase dari hubungan yang panjang, bukan keseluruhan ceritanya.  Ringkasan modern yang tidak merujuk pada piagam asli sebaiknya tidak dipakai sebagai dasar pengajaran, karena detail seperti nama desa dan tahun dapat berubah ketika disalin ulang.  Pembaca juga perlu membedakan antara hibah yang tercatat dan pelaksanaannya di lapangan, karena piagam tidak selalu menjelaskan apa yang terjadi kemudian."
    },
    catatan: "Tahun 1005 atau 1006 bergantung pada penafsiran tahun pemerintahan Rajaraja I. Nasib wihara setelah itu tidak jelas.",
    sumber: ["Piagam tembaga Leiden yang lebih besar (Rajaraja I, tahun ke-21)", "Piagam tembaga Leiden yang lebih kecil (Kulottunga I, 1090)", "Karashima dan Subbarayalu, studi piagam Chola"],
    kuis: {
      tanya: "Apa nama wihara di Nagapattinam yang menerima hibah dari Rajaraja I?",
      pilihan: ["Wihara Cudamani", "Kuil Brihadisvara", "Wihara Nalanda"],
      benar: 0,
      penjelasan: "Wihara Cudamani dibangun dengan bantuan Rajaraja I dan menerima hasil desa Anaimangalam untuk perawatannya."
    },
    keputusan: {
      peran: "Penguasa Nagapattinam",
      situasi: "Utusan Sriwijaya meminta tanah untuk membangun wihara bagi pedagangnya. Sebagian pedagang lokal keberatan karena ruang di pelabuhan terbatas.",
      pilihan: [
        { id: "a", teks: "Tolak permintaan itu agar pelabuhan tidak penuh.", konsekuensi: "Skenario alternatif: pelabuhan lega, tetapi hubungan dengan Sriwijaya memburuk." },
        { id: "b", teks: "Beri sebuah desa dan izin membangun wihara, dengan hasilnya untuk perawatan.", konsekuensi: "Wihara berdiri dan hubungan keagamaan dengan Sriwijaya terjalin.", historis: true },
        { id: "c", teks: "Minta bayaran besar dari utusan itu sebagai imbalan.", konsekuensi: "Skenario alternatif: kas pelabuhan bertambah, tetapi kerja sama diplomatik menjadi renggang." }
      ],
      hasilHistoris: "Rajaraja I memberikan hasil desa Anaimangalam untuk wihara Cudamani, dan piagam tembaga mencatat hibah itu."
    }
  },
  {
    id: "evt0-032",
    judul: "Kapal bercadik di relief Borobudur",
    tahun: "sekitar abad ke-9",
    mulai: 830,
    akhir: 900,
    lokasi: { nama: "Borobudur, Magelang, Jawa Tengah", lat: -7.6079, lng: 110.2038, presisi: "situs" },
    kategori: "perdagangan",
    moda: "jong",
    gambar: { url: "/menu/borobudur-ship-304e2f-500.jpg", alt: "Relief kapal bercadik di Borobudur", sumber: "Wikimedia Commons · lihat SUMBER.txt" },
    ringkas: "Relief di lorong Borobudur memperlihatkan kapal bercadik yang menjadi gambaran pelayaran Jawa pada abad ke-9.",
    cerita: {
      L1: "Di salah satu lorong Borobudur terpahat relief kapal besar dengan layar, tiang, dan cadik di sisi lambung. Kapal semacam ini dipakai untuk pelayaran antarpulau. Relief itu menjadi salah satu bukti paling jelas tentang pelayaran Jawa pada abad ke-9.  Kapal itu menjadi gambaran penting tentang pelaut yang bekerja di perairan antara Jawa dan pulau-pulau lain.",
      L2: "Kapal dalam relief Borobudur memiliki cadik, yaitu bambu atau kayu yang dipasang di sisi lambung untuk menjaga kapal tetap stabil di laut. Bentuk seperti ini memungkinkan kapal membawa muatan berat dan berlayar cukup jauh dari pantai. Para ahli menduga kapal-kapal tersebut membawa barang seperti beras, garam, hasil hutan, dan rempah antara pelabuhan di Jawa dan pulau-pulau lain. Relief kapal tidak hanya menunjukkan bentuk perahu, tetapi juga awak yang sedang bekerja, sehingga pemahat tampaknya ingin menggambarkan kehidupan pelaut. Dalam relief itu juga terlihat tiang dan layar yang diikat dengan tali, yang memberi gambaran tentang teknologi pelayaran lokal sebelum kapal-kapal besar dari luar negeri datang lebih sering. Karena Borobudur dibangun dan dipahat dalam waktu lama, relief kapal ini menjadi catatan visual yang berharga bagi peneliti pelayaran Nusantara.  Pelaut yang mengendalikan kapal seperti itu harus memahami arah angin musim dan letak karang, karena pelayaran jauh bergantung pada pengetahuan lokal yang diwariskan turun-temurun. Pengetahuan itu sering tidak tertulis, sehingga relief menjadi salah satu cara yang tersisa untuk memahaminya.",
      L3: "Para sejarawan membaca relief kapal Borobudur dengan hati-hati, karena pahatan itu tidak selalu menggambarkan kenyataan secara harfiah. Bentuk kapal bisa dipengaruhi oleh konvensi seni dan simbol keagamaan, sehingga detailnya tidak bisa langsung dijadikan gambar teknis perahu. Namun pahatan tersebut tetap penting karena memperlihatkan bahwa pelayaran sudah dikenal luas di kalangan masyarakat Jawa pada masa itu. Sebagian peneliti mengaitkan relief kapal dengan jalur perdagangan antara Jawa, Sumatra, dan pelabuhan di Asia Selatan. Hubungan ini masih bersifat dugaan, karena relief itu tidak menyebut tujuan pelayaran atau nama pelabuhan. Pertanyaan lain menyangkut siapa yang mengoperasikan kapal. Apakah pelaut lokal, pedagang asing, atau keduanya, tidak dapat dipastikan dari relief saja. Sumber tertulis dari masa itu sangat sedikit tentang kapal Jawa, sehingga relief Borobudur menjadi salah satu sumber utama yang tersisa. Perbandingan dengan temuan kapal karam seperti di perairan Belitung dapat membantu melengkapi gambaran, tetapi setiap perbandingan tetap perlu memperhatikan perbedaan waktu dan tempat. Dengan demikian, relief kapal mengajarkan bahwa pelayaran Nusantara harus dipelajari dari berbagai jenis bukti yang saling melengkapi.  Perbandingan dengan kapal dalam sumber lain, seperti catatan pedagang Arab dan Tiongkok, dapat membantu melihat jenis kapal yang berlayar di kawasan ini, meskipun setiap sumber memiliki sudut pandangnya sendiri.  Relief semacam ini juga perlu dibaca bersama teks dan benda lain dari masa yang sama agar gambarannya lebih utuh."
    },
    catatan: "Relief kapal menggambarkan jenis perahu, tetapi detailnya dapat dipengaruhi konvensi seni. Tujuan pelayarannya tidak tercatat.",
    sumber: ["Sejarah Nasional Indonesia II", "Soekmono, Pengantar Sejarah Kebudayaan Indonesia 2", "Dokumentasi relief Borobudur (Wikimedia Commons)"],
    kuis: {
      tanya: "Apa fungsi cadik pada kapal dalam relief Borobudur?",
      pilihan: ["Menjaga kapal tetap stabil di laut", "Menjadi tempat menyimpan air minum", "Menjadi hiasan tanpa fungsi"],
      benar: 0,
      penjelasan: "Cadik dipasang di sisi lambung untuk menjaga kestabilan kapal saat berlayar di laut."
    },
    keputusan: {
      peran: "Nakhoda kapal dagang di pelabuhan Jawa Tengah",
      situasi: "Kamu ingin membawa beras dan garam ke pulau seberang. Angin musim sedang tidak menentu dan kapalmu masih sederhana.",
      pilihan: [
        { id: "a", teks: "Berlayar sekarang juga tanpa menunggu angin yang stabil.", konsekuensi: "Skenario alternatif: perjalanan lebih cepat, tetapi risiko karam sangat besar." },
        { id: "b", teks: "Tunggu musim yang tenang dan lengkapi kapal dengan cadik.", konsekuensi: "Kapal lebih stabil dan barang sampai dengan selamat.", historis: true },
        { id: "c", teks: "Jual barang di pelabuhan terdekat dan batalkan pelayaran.", konsekuensi: "Skenario alternatif: aman, tetapi keuntungan dagang hilang." }
      ],
      hasilHistoris: "Relief Borobudur menunjukkan kapal bercadik sebagai bagian dari kehidupan pelaut Jawa pada abad ke-9."
    }
  },
  {
    id: "evt0-033",
    judul: "Candi Mendut dan arca di dalamnya",
    tahun: "sekitar abad ke-9",
    mulai: 830,
    akhir: 900,
    lokasi: { nama: "Mendut, Magelang, Jawa Tengah", lat: -7.6, lng: 110.2274, presisi: "situs" },
    kategori: "agama",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Mendut_Java_Indonesia_Candi-Mendut-02.jpg/960px-Mendut_Java_Indonesia_Candi-Mendut-02.jpg", alt: "Candi Mendut dilihat dari depan", sumber: "Wikimedia Commons · CC BY-SA 3.0" },
    ringkas: "Candi Buddha yang berdiri segaris dengan Borobudur dan Pawon, dengan tiga arca besar di dalam ruangnya.",
    cerita: {
      L1: "Candi Mendut berdiri tidak jauh dari Borobudur, dan letaknya hampir segaris dengan Pawon serta Borobudur. Di dalam ruang utamanya terdapat tiga arca batu besar yang menggambarkan tokoh-tokoh Buddha. Candi ini diperkirakan dibangun sekitar abad ke-9.  Candi ini juga sering disebut sebagai bagian dari kawasan ziarah yang luas di sekitar Borobudur.",
      L2: "Arca di dalam Candi Mendut berjajar di ruang utama, dan tokoh di tengahnya dianggap sebagai Buddha. Dua arca lain diduga menggambarkan Avalokiteshvara dan Vajrapani, dua bodhisattwa yang sering dipuja dalam tradisi Buddha Mahayana. Penempatan arca dalam satu ruang seperti ini memperlihatkan bagaimana umat dapat memberi penghormatan kepada beberapa tokoh sekaligus. Dinding luar candi dihiasi relief dan pahatan yang menunjukkan keterampilan pemahat Jawa Tengah pada masa itu. Mendut sering dikunjungi peziarah yang ingin melihat rangkaian candi Buddha di sekitar Borobudur. Keberadaannya membantu menjelaskan bahwa Borobudur bukan satu-satunya bangunan suci di kawasan itu. Candi-candi di sekitarnya membentuk jaringan tempat ibadah yang saling berhubungan dalam satu kawasan. Hal ini memperlihatkan bahwa penguasa dan masyarakat Jawa Tengah pada abad ke-9 membangun kawasan suci yang luas, bukan hanya satu candi besar.  Candi ini kecil dibandingkan Borobudur, tetapi tetap menjadi tempat penghormatan yang penting bagi umat Buddha pada masanya. Ruangnya yang tertutup membuat suasana ibadah lebih intim daripada candi besar yang terbuka di puncaknya.",
      L3: "Tahun pembangunan Mendut bersumber dari perkiraan gaya dan perbandingan dengan candi lain, karena tidak ada prasasti pendiri yang jelas. Karena itu penanggalan abad ke-9 perlu dipahami sebagai perkiraan, bukan tahun yang pasti. Identifikasi ketiga arca juga bersifat tafsiran. Nama Avalokiteshvara dan Vajrapani sering dipakai berdasarkan atribut yang tampak pada arca, tetapi tidak ada tulisan di candi yang menyebut nama tokoh-tokoh tersebut secara langsung. Para peneliti juga memperdebatkan hubungan Mendut dengan Borobudur. Sebagian melihat keduanya sebagai bagian dari satu rencana kawasan, sedangkan yang lain menganggap Mendut dibangun terpisah lalu masuk dalam jaringan ziarah yang sama. Keduanya masih mungkin benar, dan bukti yang tersedia belum cukup untuk memilih salah satunya. Pertanyaan tentang siapa yang mendanai Mendut juga belum terjawab. Keberadaan raja Syailendra sering dikaitkan dengan candi-candi Buddha di kawasan itu, tetapi bukti langsung untuk Mendut masih terbatas. Catatan kolonial dan pemugaran berulang juga membuat sebagian bentuk asli candi sulit dipastikan. Karena itu, Mendut sebaiknya dibaca sebagai bagian dari kawasan Borobudur yang lebih luas, dengan kesimpulan yang tetap terbuka.  Bagian atap yang kini terlihat juga merupakan hasil pemugaran, sehingga para pengunjung sebaiknya membedakan bagian asli dari bagian yang diperbarui.  Perbedaan tanggal dan fungsi antara Mendut dan candi lain di sekitarnya sering menjadi bahan diskusi dalam pembelajaran."
    },
    catatan: "Tahun pembangunan dan identifikasi arca masih perkiraan. Hubungan dengan Borobudur diperdebatkan.",
    sumber: ["J.G. de Casparis, Prasasti Indonesia I (1950)", "Sejarah Nasional Indonesia II", "Soekmono, Pengantar Sejarah Kebudayaan Indonesia 2"],
    kuis: {
      tanya: "Candi Mendut berdiri di kawasan mana?",
      pilihan: ["Dekat Borobudur di Magelang", "Di tepi Sungai Brantas", "Di dataran tinggi Dieng"],
      benar: 0,
      penjelasan: "Mendut berada tidak jauh dari Borobudur di Magelang, dan letaknya hampir segaris dengan Pawon serta Borobudur."
    },
    keputusan: {
      peran: "Pemahat yang ditugasi menghias ruang utama Mendut",
      situasi: "Pemimpin proyek ingin tiga arca besar diletakkan di ruang utama. Ada yang menyarankan hanya satu arca Buddha saja.",
      pilihan: [
        { id: "a", teks: "Pasang satu arca Buddha saja agar ruang lebih lapang.", konsekuensi: "Skenario alternatif: pekerjaan cepat, tetapi penghormatan kepada tokoh lain tidak terwakili." },
        { id: "b", teks: "Pasang tiga arca yang menggambarkan Buddha dan dua bodhisattwa.", konsekuensi: "Ruang utama menjadi lengkap sebagai tempat penghormatan bersama.", historis: true },
        { id: "c", teks: "Tunda pemasangan arca sampai ada keputusan dari raja.", konsekuensi: "Skenario alternatif: pekerjaan tertunda lama tanpa kepastian." }
      ],
      hasilHistoris: "Candi Mendut berdiri dengan tiga arca besar di ruang utamanya, sesuai dengan tradisi penghormatan Buddha Mahayana."
    }
  },
  {
    id: "evt0-034",
    judul: "Candi Pawon di antara Mendut dan Borobudur",
    tahun: "sekitar abad ke-9",
    mulai: 830,
    akhir: 900,
    lokasi: { nama: "Pawon, Borobudur, Magelang, Jawa Tengah", lat: -7.605, lng: 110.218, presisi: "situs" },
    kategori: "agama",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Candi_Pawon_-_019_Pavon_%288612044832%29.jpg/960px-Candi_Pawon_-_019_Pavon_%288612044832%29.jpg", alt: "Candi Pawon di Magelang", sumber: "Wikimedia Commons · CC BY 2.0" },
    ringkas: "Candi kecil yang berdiri di antara Mendut dan Borobudur, diduga bagian dari satu rangkaian upacara ziarah.",
    cerita: {
      L1: "Candi Pawon berdiri di antara Mendut dan Borobudur, dan ketiganya diduga berada pada satu garis. Candi ini lebih kecil daripada Borobudur, tetapi memiliki bentuk yang rapi. Pawon diperkirakan dibangun sekitar abad ke-9.  Candi ini memiliki bentuk yang lebih ringkas dibanding Borobudur dan Mendut, sehingga sering dianggap sebagai pelengkap dalam rangkaian ziarah.",
      L2: "Pawon adalah candi kecil yang dibangun dengan batu andesit seperti candi-candi lain di kawasan Borobudur. Bentuk dasarnya sederhana, tetapi ruangnya dapat dimasuki peziarah. Para peneliti menduga Pawon dan Mendut menjadi bagian dari rangkaian kunjungan sebelum peziarah mencapai Borobudur. Perjalanan dari satu candi ke candi lain dapat dibaca sebagai bentuk ziarah yang bertahap. Dengan demikian, kawasan ini tidak hanya berisi satu bangunan besar, tetapi juga beberapa tempat yang dipakai untuk persiapan dan penghormatan. Hubungan antara Pawon dan Borobudur juga memperlihatkan bahwa para pembangun menata lingkungan suci dengan perhitungan letak yang cermat. Hal ini membuat kawasan Borobudur menjadi contoh perencanaan ruang keagamaan yang luas pada abad ke-9.  Pada masa ketika kawasan ini ramai dikunjungi, peziarah kemungkinan membawa persembahan kecil dan berdoa di setiap candi. Kebiasaan semacam itu membuat setiap bangunan memiliki peran tersendiri dalam perjalanan ziarah. Arsitektur yang sederhana membuat Pawon mudah dipahami sebagai bagian dari sistem yang lebih besar. Pengunjung masa kini dapat membandingkan langsung ketiga candi ini dengan berjalan kaki di kawasan yang sama.",
      L3: "Penamaan Pawon berasal dari tradisi setempat dan tidak menunjukkan fungsi asli candi. Nama itu kemudian dipakai untuk menyebut candi kecil tersebut, sehingga pembaca tidak boleh mengira nama itu berasal dari masa pembangunannya. Tahun pembangunan Pawon juga bersifat perkiraan karena tidak ada prasasti pendiri yang jelas. Para peneliti membandingkan gaya pahatan dan bentuk candi untuk menentukan urutannya. Sebagian menganggap Pawon dibangun bersamaan dengan Mendut, sedangkan yang lain menempatkannya sedikit lebih awal atau lebih akhir. Pertanyaan tentang fungsi ritual juga terbuka. Kemungkinan candi ini dipakai untuk persiapan sebelum ziarah, tempat penghormatan, atau bagian dari rangkaian upacara yang lebih besar. Dugaan itu masuk akal, tetapi bukti langsungnya belum ada. Hubungan garis lurus antara Pawon, Mendut, dan Borobudur sering dibahas, tetapi pengukuran semacam itu juga perlu diperiksa ulang oleh peneliti yang meneliti denah kawasan. Karena itu, Pawon dapat dipelajari sebagai bagian dari perencanaan kawasan suci, sambil tetap mengakui bahwa rincian fungsi dan tanggalnya masih belum sepenuhnya terjawab.  Sebagian peneliti menilai penataan candi di sekitar Borobudur mengikuti gagasan arsitektur dan kepercayaan yang berkembang di Jawa pada abad ke-9, tetapi bukti langsungnya masih terbatas. Karena itu pembahasan tentang penataan kawasan ini perlu disertai catatan bahwa banyak hal masih berupa dugaan.  Karena itu tidak semua penjelasan tentang fungsi Pawon dapat dianggap sebagai pengetahuan yang sudah pasti."
    },
    catatan: "Tahun pembangunan Pawon bersifat perkiraan. Fungsi ritualnya masih dugaan.",
    sumber: ["J.G. de Casparis, Prasasti Indonesia I (1950)", "Sejarah Nasional Indonesia II", "Soekmono, Pengantar Sejarah Kebudayaan Indonesia 2"],
    kuis: {
      tanya: "Candi Pawon terletak di antara candi apa?",
      pilihan: ["Mendut dan Borobudur", "Prambanan dan Sewu", "Gedong Songo dan Dieng"],
      benar: 0,
      penjelasan: "Pawon diduga berada pada satu garis dengan Mendut dan Borobudur."
    },
    keputusan: {
      peran: "Pemimpin rombongan peziarah dari desa sekitar",
      situasi: "Rombongan ingin berziarah ke Borobudur. Sebagian ingin langsung ke candi utama, sebagian ingin singgah di candi-candi kecil terlebih dahulu.",
      pilihan: [
        { id: "a", teks: "Langsung ke Borobudur tanpa singgah.", konsekuensi: "Skenario alternatif: perjalanan lebih singkat, tetapi tahapan ziarah dilewatkan." },
        { id: "b", teks: "Singgah di Mendut dan Pawon sebelum mencapai Borobudur.", konsekuensi: "Ziarah dilakukan bertahap melalui kawasan candi.", historis: true },
        { id: "c", teks: "Pulang saja karena perjalanan dianggap terlalu jauh.", konsekuensi: "Skenario alternatif: rombongan tidak menjalankan ziarah sama sekali." }
      ],
      hasilHistoris: "Pawon diduga menjadi bagian dari rangkaian candi yang dilewati peziarah menuju Borobudur."
    }
  },
  {
    id: "evt0-035",
    judul: "Goa Gajah, pertapaan di Bedulu, Bali",
    tahun: "abad ke-11",
    mulai: 1000,
    akhir: 1100,
    lokasi: { nama: "Bedulu, Gianyar, Bali", lat: -8.5245, lng: 115.2906, presisi: "situs" },
    kategori: "agama",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Goa_Gajah%2C_Bedulu%2C_Bali%2C_20220824_0926_0536.jpg/960px-Goa_Gajah%2C_Bedulu%2C_Bali%2C_20220824_0926_0536.jpg", alt: "Goa Gajah di Bedulu, Bali", sumber: "Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Pertapaan yang dipahat di tebing batu di Bali, dengan relief dan ceruk untuk bertapa.",
    cerita: {
      L1: "Goa Gajah di Bedulu, Gianyar, Bali, adalah pertapaan yang dipahat di tebing batu. Di pintu masuknya terdapat relief yang menggambarkan tokoh-tokoh agama. Pertapaan ini diperkirakan dibangun pada abad ke-11, pada masa pemerintahan raja-raja Bali.  Gua ini sering dikunjungi sebagai bagian dari perjalanan mengenal sejarah Bali.",
      L2: "Goa Gajah memiliki ceruk-ceruk kecil yang dipakai untuk bertapa, dan beberapa ruang kecil yang diduga digunakan oleh pendeta. Di sekitar gua terdapat kolam dan pancuran air yang dipahat dari batu. Air dari kolam itu dianggap suci dan dipakai dalam upacara keagamaan. Relief di pintu gua menggambarkan figur yang dihormati, dan bentuknya menunjukkan pengaruh seni dari tradisi Hindu dan Buddha. Pertapaan seperti ini memperlihatkan bahwa kehidupan spiritual di Bali sudah berkembang sebelum abad ke-13. Lokasinya dekat jalur yang menghubungkan pusat-pusat kerajaan di Bali bagian tengah. Karena itu, pertapaan ini sering dibaca sebagai bagian dari jaringan tempat suci Bali pada masa itu. Gua dan kolamnya juga masih dikunjungi dan dihormati oleh masyarakat sekitar sampai sekarang.  Tebing tempat gua ini dipahat juga merupakan bagian dari lanskap Bedulu, yang pada masa lampau menjadi pusat kegiatan di wilayah tengah Bali. Dengan pengaruh seni yang bercampur, Goa Gajah menunjukkan bahwa Bali menerima gagasan keagamaan dari luar dan mengolahnya sesuai tradisinya sendiri. Pengunjung masa kini dapat melihat bagaimana ceruk dan pintu gua disusun dengan rapi.",
      L3: "Tahun pembangunan Goa Gajah berasal dari perkiraan gaya dan perbandingan dengan situs lain di Bali, karena prasasti langsung tentang gua ini terbatas. Karena itu, abad ke-11 harus dibaca sebagai perkiraan. Penghubungan Goa Gajah dengan masa pemerintahan Udayana sering disebut dalam tulisan populer, tetapi hubungan itu perlu ditinjau ulang. Sumber yang tersedia tidak memastikan siapa pendiri pertapaan dan siapa yang dipuja di sana. Identifikasi relief juga beragam. Sebagian peneliti menafsirkan figur di pintu sebagai tokoh Hindu, sedangkan yang lain melihat unsur Buddha. Perpaduan kedua tradisi ini dapat terjadi karena di Bali pada masa itu banyak tempat suci dipakai bersama. Fungsi kolam dan pancuran juga diperdebatkan, karena penggunaan ritual dapat berubah dari satu generasi ke generasi lain. Pemugaran dan penggalian di kawasan itu menemukan benda-benda kecil, tetapi belum cukup untuk menyusun kronologi yang lengkap. Karena itu, Goa Gajah dapat dipelajari sebagai contoh kehidupan keagamaan Bali abad ke-11, dengan catatan bahwa banyak rinciannya masih terbuka untuk penelitian lebih lanjut.  Nama Goa Gajah sendiri diperkirakan berasal dari tradisi setempat dan tidak selalu menggambarkan fungsi aslinya. Penamaan seperti itu sering berubah dari waktu ke waktu, sehingga pembaca perlu memisahkan nama modern dari bukti yang tersisa.  Penelitian lanjutan di kawasan Bedulu dapat membantu menjelaskan kronologi tempat suci ini secara lebih utuh."
    },
    catatan: "Tahun pembangunan abad ke-11 dan hubungan dengan Udayana masih perkiraan. Identitas figur relief diperdebatkan.",
    sumber: ["Goris, Prasasti Bali (1954)", "Sejarah Nasional Indonesia II", "Bernet Kempers, Monumental Bali"],
    kuis: {
      tanya: "Di mana Goa Gajah berada?",
      pilihan: ["Bedulu, Gianyar, Bali", "Dieng, Jawa Tengah", "Tanjore, India Selatan"],
      benar: 0,
      penjelasan: "Goa Gajah adalah pertapaan yang dipahat di tebing batu di Bedulu, Gianyar, Bali."
    },
    keputusan: {
      peran: "Pendeta yang menjaga pertapaan di tebing Bedulu",
      situasi: "Warga desa ingin menggunakan kolam pertapaan untuk mengairi sawah. Namun air itu dipakai dalam upacara keagamaan.",
      pilihan: [
        { id: "a", teks: "Izinkan warga mengambil air untuk sawah tanpa batas.", konsekuensi: "Skenario alternatif: sawah terairi, tetapi kolam suci berkurang dan upacara terganggu." },
        { id: "b", teks: "Atur pembagian air dan sisihkan untuk upacara keagamaan.", konsekuensi: "Kolam tetap dipakai untuk upacara dan warga memperoleh air secukupnya.", historis: true },
        { id: "c", teks: "Tutup kolam dan larang semua orang mendekatinya.", konsekuensi: "Skenario alternatif: kolam aman, tetapi warga kehilangan sumber air." }
      ],
      hasilHistoris: "Pertapaan Goa Gajah tetap dihormati sebagai tempat suci, dan kolamnya dipakai dalam upacara keagamaan."
    }
  },
  {
    id: "evt0-036",
    judul: "Candi Gedong Songo di lereng Ungaran",
    tahun: "sekitar abad ke-8–9",
    mulai: 800,
    akhir: 880,
    lokasi: { nama: "Bandungan, Semarang, Jawa Tengah", lat: -7.2, lng: 110.4, presisi: "kawasan" },
    kategori: "agama",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4c/Larger_Shiva_Temple%2C_Gedong_Songo_III%2C_1210.jpg/960px-Larger_Shiva_Temple%2C_Gedong_Songo_III%2C_1210.jpg", alt: "Candi Siwa besar di Gedong Songo", sumber: "Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Kelompok candi Siwa di lereng Gunung Ungaran, yang namanya berarti sembilan bangunan.",
    cerita: {
      L1: "Gedong Songo adalah kelompok candi Siwa yang berdiri di lereng Gunung Ungaran, dekat Bandungan, Semarang. Namanya berarti sembilan bangunan, meskipun sisa yang masih terlihat lebih sedikit. Candi-candi ini diperkirakan dibangun sekitar abad ke-8 sampai ke-9.  Sisa candi yang tersebar di lereng ini menjadi daya tarik bagi pengunjung dari berbagai kota di Jawa Tengah.",
      L2: "Candi-candi Gedong Songo tersebar di beberapa teras pada lereng gunung, sehingga pengunjung harus mendaki untuk melihat setiap bangunan. Bangunan utama di kelompok ini didedikasikan untuk Siwa, dan beberapa bangunan lain diduga memuat arca pendamping. Pemilihan lokasi di lereng gunung memperlihatkan bahwa tempat tinggi dianggap sakral oleh pembangunnya. Udara sejuk dan pemandangan luas juga membuat kawasan ini cocok untuk tempat bertapa. Di sekitar candi terdapat sisa-sisa sumber air yang dipakai dalam kehidupan sehari-hari dan mungkin dalam upacara. Gedong Songo menjadi bukti bahwa pembangunan candi di Jawa Tengah tidak hanya terjadi di dataran rendah, tetapi juga di kawasan pegunungan yang sulit dijangkau.  Setiap teras memiliki bangunan dengan ukuran yang berbeda, dan susunan ini memperlihatkan bahwa pembangun memilih letak satu per satu sesuai bentuk lereng. Udara pegunungan yang sejuk dan pemandangan ke arah dataran membuat tempat ini terasa jauh dari keramaian kota. Dalam kebudayaan Jawa, tempat yang tinggi sering dianggap dekat dengan dunia para dewa, sehingga letak candi di pegunungan juga mengandung makna keagamaan. Bangunan-bangunan kecil di sekitarnya mungkin dipakai untuk ritual yang berbeda, meskipun fungsi masing-masing belum sepenuhnya diketahui. Pengunjung yang mendaki dapat merasakan bagaimana letak candi menyesuaikan diri dengan medan.",
      L3: "Tanggal Gedong Songo bergantung pada perbandingan gaya dengan candi-candi lain di Jawa Tengah. Karena tidak ada prasasti pendiri yang jelas, abad ke-8 sampai ke-9 sebaiknya dipandang sebagai perkiraan. Beberapa tulisan populer menyebut tahun tertentu dengan yakin, tetapi sumber yang dapat diverifikasi lebih berhati-hati. Pertanyaan tentang pendanaan dan pembangunan juga belum terjawab. Kelompok candi di pegunungan membutuhkan tenaga dan bahan yang sulit diangkut, sehingga pembangunannya kemungkinan melibatkan banyak pihak. Namun catatan tentang siapa yang memerintahkan pembangunannya tidak ditemukan. Hubungan Gedong Songo dengan kelompok candi Siwa di dataran Prambanan juga sering dibahas. Persamaan bentuk dapat menunjukkan tradisi yang sama, tetapi perbedaan tempat dan waktu tetap perlu diperhitungkan. Pemugaran yang dilakukan pada masa modern juga memengaruhi tampilan candi, sehingga para peneliti harus memisahkan bagian asli dari bagian yang ditambahkan kemudian. Dengan kehati-hatian seperti itu, Gedong Songo dapat dipelajari sebagai bagian dari kehidupan keagamaan di pegunungan Jawa Tengah.  Pemugaran di Gedong Songo dilakukan secara bertahap, dan bagian yang dipulihkan tidak selalu dibedakan dengan jelas dari bagian asli. Perbedaan itu penting karena bentuk candi yang terlihat sekarang dapat memengaruhi cara orang membayangkan bangunan aslinya. Karena itu, gambar pemugaran dan laporan teknisnya sebaiknya dibaca bersama.  Pengunjung dan pelajar perlu mengetahui bahwa tidak semua tanggal yang beredar merupakan hasil penelitian resmi."
    },
    catatan: "Tahun pembangunan abad ke-8 sampai ke-9 masih perkiraan. Pendiri kelompok candi ini tidak tercatat.",
    sumber: ["Sejarah Nasional Indonesia II", "Soekmono, Pengantar Sejarah Kebudayaan Indonesia 2", "Laporan pemugaran Gedong Songo"],
    kuis: {
      tanya: "Apa arti nama Gedong Songo?",
      pilihan: ["Sembilan bangunan", "Gunung suci", "Rumah raja"],
      benar: 0,
      penjelasan: "Gedong Songo berarti sembilan bangunan, meskipun sisa yang terlihat sekarang lebih sedikit."
    },
    keputusan: {
      peran: "Pemimpin kelompok pendeta di lereng Ungaran",
      situasi: "Pengikutmu ingin membangun candi baru di puncak yang lebih tinggi. Namun lereng yang lebih rendah sudah dipakai dan lebih mudah diakses.",
      pilihan: [
        { id: "a", teks: "Bangun di puncak yang paling tinggi, meski sulit dijangkau.", konsekuensi: "Skenario alternatif: tempat lebih sakral, tetapi pembangunan sangat berat." },
        { id: "b", teks: "Bangun bertahap di beberapa teras lereng yang mudah dijangkau.", konsekuensi: "Kelompok candi tumbuh dalam beberapa teras yang saling terhubung.", historis: true },
        { id: "c", teks: "Pindahkan seluruh kelompok ke dataran rendah.", konsekuensi: "Skenario alternatif: lebih mudah dijangkau, tetapi tempat suci di gunung ditinggalkan." }
      ],
      hasilHistoris: "Gedong Songo dibangun di beberapa teras lereng Ungaran dan membentuk kelompok candi Siwa yang terpencar."
    }
  },
  {
    id: "evt0-037",
    judul: "Candi Gunung Gangsir di Bangil, Pasuruan",
    tahun: "sekitar abad ke-9–10",
    mulai: 880,
    akhir: 1000,
    lokasi: { nama: "Bangil, Pasuruan, Jawa Timur", lat: -7.5891, lng: 112.781, presisi: "kawasan" },
    kategori: "agama",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/28/035_Main_Entrance%2C_Gunung_Gangsir_%2839519459575%29.jpg/960px-035_Main_Entrance%2C_Gunung_Gangsir_%2839519459575%29.jpg", alt: "Pintu masuk Candi Gunung Gangsir", sumber: "Wikimedia Commons · CC BY 2.0" },
    ringkas: "Candi di dekat Bangil yang diperkirakan dibangun pada masa ketika pusat kerajaan sudah berpindah ke Jawa Timur.",
    cerita: {
      L1: "Candi Gunung Gangsir berdiri di dekat Bangil, Pasuruan, Jawa Timur. Candi ini diperkirakan dibangun pada sekitar abad ke-9 sampai ke-10, ketika pusat kekuasaan sudah berpindah ke Lembah Brantas. Bangunannya dikenal sebagai candi Hindu.  Letaknya berada di kawasan yang sekarang menjadi bagian dari Kabupaten Pasuruan dan dekat jalur darat ke pesisir.",
      L2: "Gunung Gangsir berada di kawasan yang banyak dihuni masyarakat petani dan pedagang. Pintu masuk candi memperlihatkan bentuk yang sederhana, dan bagian bangunannya memberi gambaran tentang kebiasaan membangun candi di Jawa Timur. Lokasinya dekat dengan aliran sungai dan jalur yang menghubungkan pedalaman dengan pesisir utara Jawa. Karena itu, candi ini dapat dibaca sebagai bagian dari jaringan pemukiman yang tumbuh setelah pusat kerajaan berpindah. Bentuk-bentuknya juga memperlihatkan kesinambungan dengan tradisi candi di Jawa Tengah, meskipun ada perbedaan gaya di beberapa bagian. Perbandingan ini membantu peneliti melihat bagaimana tradisi candi berkembang di wilayah baru.  Pada masa setelah pusat kekuasaan berpindah ke timur, kelompok masyarakat tampaknya ikut membangun tempat suci di desa-desa yang subur. Candi di kawasan seperti Bangil menunjukkan bahwa tradisi keagamaan tidak hanya berpusat di istana. Keberadaan candi di dekat sungai juga memudahkan pengangkutan bahan bangunan dan memungkinkan warga dari berbagai desa datang untuk beribadah. Susunan bangunannya yang sederhana dibanding candi besar memperlihatkan kemampuan kelompok lokal membangun tempat suci sesuai kemampuan mereka. Karena itu candi ini penting untuk melihat sisi kehidupan keagamaan yang jarang tercatat dalam prasasti kerajaan.",
      L3: "Penanggalan Gunung Gangsir masih bergantung pada gaya dan perbandingan dengan candi lain di Jawa Timur. Tidak ditemukan prasasti pendiri yang menyebut nama raja atau tahun pembangunan secara jelas, sehingga angka abad ke-9 sampai ke-10 perlu dipahami sebagai perkiraan. Catatan dari masa kolonial juga menyebut keberadaan candi ini, tetapi keterangannya tidak selalu lengkap. Pertanyaan tentang siapa yang membangun candi dan untuk siapa juga masih terbuka. Kawasan Bangil dan Pasuruan berada dekat dengan pusat-pusat kekuasaan di Jawa Timur, sehingga candi ini mungkin dibangun oleh penguasa setempat atau kelompok masyarakat yang lebih kecil. Dugaan seperti itu belum dapat dibuktikan dengan dokumen. Pemugaran dan perubahan lingkungan sekitar juga membuat sebagian bentuk asli sulit dibaca. Karena itu, Gunung Gangsir sebaiknya dipelajari sebagai bukti keberadaan candi di Jawa Timur pada periode yang masih banyak belum diketahui, dengan kesimpulan yang tetap sementara.  Sumber tentang candi-candi kecil di Jawa Timur sering berupa catatan singkat dan gambar, sehingga detail arsitekturnya kadang tidak lengkap. Peneliti perlu berhati-hati ketika menyimpulkan fungsi candi hanya dari bentuk fisiknya. Perbandingan dengan candi lain di Pasuruan dan Probolinggo dapat membantu, tetapi kesimpulan yang lebih kuat membutuhkan bukti tambahan dari penggalian dan prasasti yang belum ditemukan.  Penelitian yang lebih lengkap tentang candi-candi di wilayah ini akan menjadi bahan penting untuk memperbaiki kronologi."
    },
    catatan: "Tahun pembangunan abad ke-9 sampai ke-10 masih perkiraan. Pendirinya tidak diketahui.",
    sumber: ["Catatan masa kolonial tentang candi Jawa Timur", "Sejarah Nasional Indonesia II", "Soekmono, Pengantar Sejarah Kebudayaan Indonesia 2"],
    kuis: {
      tanya: "Di kabupaten mana Candi Gunung Gangsir berada?",
      pilihan: ["Pasuruan", "Klaten", "Magelang"],
      benar: 0,
      penjelasan: "Gunung Gangsir berada di dekat Bangil, Pasuruan, Jawa Timur."
    },
    keputusan: {
      peran: "Pejabat desa yang menjaga candi di dekat Bangil",
      situasi: "Candi mulai rusak karena tanahnya bergeser. Warga ingin membongkar batu-batunya untuk membangun rumah.",
      pilihan: [
        { id: "a", teks: "Izinkan warga mengambil batu untuk membangun rumah.", konsekuensi: "Skenario alternatif: rumah warga selesai, tetapi candi kehilangan bagian aslinya." },
        { id: "b", teks: "Larang pengambilan batu dan perbaiki bagian yang rusak secara bertahap.", konsekuensi: "Candi tetap berdiri dan bentuk aslinya lebih banyak terjaga.", historis: true },
        { id: "c", teks: "Pindahkan seluruh batu candi ke balai desa.", konsekuensi: "Skenario alternatif: batu aman, tetapi candi kehilangan konteks aslinya." }
      ],
      hasilHistoris: "Candi Gunung Gangsir tetap berdiri dan kini menjadi salah satu peninggalan candi di Pasuruan."
    }
  },
  {
    id: "evt0-038",
    judul: "Petirtaan Belahan di lereng Penanggungan",
    tahun: "sekitar abad ke-11",
    mulai: 1019,
    akhir: 1050,
    lokasi: { nama: "Wonosunyo, Gempol, Pasuruan, Jawa Timur", lat: -7.6985, lng: 112.6523, presisi: "situs" },
    kategori: "agama",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Candi_Belahan_1.jpg/960px-Candi_Belahan_1.jpg", alt: "Petirtaan Belahan di lereng Gunung Penanggungan", sumber: "Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Pemandian suci di lereng Penanggungan yang dikaitkan dengan masa Airlangga dan dikenal juga sebagai Sumber Tetek.",
    cerita: {
      L1: "Di lereng Gunung Penanggungan, Jawa Timur, terdapat petirtaan Belahan, yaitu bangunan pemandian suci dengan air yang mengalir dari pancuran batu. Tempat ini dikenal juga sebagai Candi Belahan atau Sumber Tetek. Bangunan ini diperkirakan berasal dari masa Airlangga, pada abad ke-11. Bangunan ini termasuk peninggalan yang paling sering dibahas dalam kajian tempat suci di lereng Penanggungan.",
      L2: "Petirtaan Belahan terdiri atas kolam dan pancuran yang dipahat dari batu, dengan air yang dianggap suci. Air dari pancuran itu dipakai untuk membersihkan diri sebelum upacara keagamaan. Di sekitar bangunan terdapat arca yang kemudian dikaitkan dengan Airlangga, yaitu arca Wisnu di atas Garuda yang juga dibahas dalam peristiwa Airlangga. Ikatan antara arca dan petirtaan ini masih dibicarakan, karena arca tidak selalu berada di tempat asalnya. Lereng Penanggungan dipenuhi tempat suci dari berbagai masa, sehingga Belahan termasuk salah satu bagian dari jaringan pemandian suci di kawasan gunung. Air gunung yang mengalir terus sepanjang tahun menjadi alasan utama tempat ini dianggap suci. Masyarakat sekitar masih menyebut tempat ini Sumber Tetek, yang menunjukkan bahwa nama lama tetap hidup di tengah penduduk. Pemandian seperti ini dipakai bukan hanya untuk membersihkan tubuh, tetapi juga untuk menyiapkan diri sebelum berdoa. Pancuran yang terus mengalir memberi kesan kehidupan dan kesucian pada tempat itu. Pengunjung masa kini masih dapat melihat bagaimana air mengalir melalui saluran batu yang rapi.",
      L3: "Tahun pembangunan Belahan berasal dari angka yang dibaca dari sisa tulisan pada bangunan dan dari perbandingan gaya. Pembacaan angka itu tidak selalu sama antarpeneliti, sehingga abad ke-11 perlu dipahami sebagai perkiraan. Hubungan Belahan dengan Airlangga juga bersifat dugaan. Arca Wisnu di atas Garuda sering dikaitkan dengan raja, tetapi tidak ada tulisan pada arca yang menyebut namanya. Karena itu, tafsiran tentang wajah raja dalam arca harus dibaca sebagai penafsiran modern. Peneliti juga memperdebatkan fungsi pemandian. Sebagian menganggapnya tempat penyucian sebelum upacara, sementara yang lain menilainya bagian dari pemujaan terhadap sumber air. Kedua fungsi itu tidak saling meniadakan. Pertanyaan lain menyangkut pemeliharaan. Sebagian bagian bangunan tampak diperbaiki pada masa yang berbeda, sehingga peneliti harus memisahkan bagian asli dari bagian yang ditambahkan. Sumber tertulis tentang petirtaan ini sangat terbatas, sehingga pemahaman tentangnya bergantung pada pengamatan bangunan dan tradisi lisan masyarakat sekitar. Karena itu, Belahan sebaiknya dibaca sebagai tempat suci yang penting, dengan tanggal dan fungsi yang masih terbuka untuk diteliti lebih lanjut. Sumber tertulis yang langsung membahas fungsi pemandian ini sangat sedikit, sehingga sebagian kesimpulan bergantung pada perbandingan dengan petirtaan lain di Jawa Timur. Perbandingan itu membantu, tetapi tetap perlu diuji dengan bukti yang lebih lengkap. Penjelasan yang terlalu pasti tentang ritual tertentu sebaiknya dihindari, karena catatan langsung tentangnya tidak tersedia."
    },
    catatan: "Tahun pembangunan dan kaitan arca dengan Airlangga masih dugaan.",
    sumber: ["Sejarah Nasional Indonesia II", "Laporan penelitian Penanggungan (Balai Pelestarian Cagar Budaya Jawa Timur)", "Boechari, Melacak Sejarah Kuno Indonesia Lewat Prasasti"],
    kuis: {
      tanya: "Apa nama lain petirtaan Belahan yang dikenal masyarakat sekitar?",
      pilihan: ["Sumber Tetek", "Sumber Payung", "Sumber Air Panas"],
      benar: 0,
      penjelasan: "Petirtaan Belahan juga dikenal sebagai Candi Belahan atau Sumber Tetek."
    },
    keputusan: {
      peran: "Pengelola petirtaan di lereng Penanggungan",
      situasi: "Air dari pancuran dibutuhkan oleh warga untuk mengairi sawah. Air itu juga dipakai untuk upacara suci di petirtaan.",
      pilihan: [
        { id: "a", teks: "Alirkan semua air ke sawah warga tanpa batas.", konsekuensi: "Skenario alternatif: sawah subur, tetapi upacara suci kehilangan air." },
        { id: "b", teks: "Atur pembagian air dan sisihkan untuk upacara di petirtaan.", konsekuensi: "Warga mendapat air secukupnya dan tempat suci tetap berfungsi.", historis: true },
        { id: "c", teks: "Tutup pancuran dan larang semua orang mengambil air.", konsekuensi: "Skenario alternatif: air terjaga, tetapi warga dan para pendeta menjadi terganggu." }
      ],
      hasilHistoris: "Petirtaan Belahan tetap dipakai sebagai tempat suci, dan kisah tentangnya terus hidup di masyarakat sekitar."
    }
  },
  {
    id: "evt0-039",
    judul: "Relief Mrgayavati di Jalatunda",
    tahun: "abad ke-10",
    mulai: 950,
    akhir: 1000,
    lokasi: { nama: "Jalatunda, Trawas, Mojokerto, Jawa Timur", lat: -7.62, lng: 112.57, presisi: "situs" },
    kategori: "budaya",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bc/136_Mrgayavati_Story%2C_Jalatunda%2C_East_Java%2C_10th_c_%2823489515515%29.jpg/960px-136_Mrgayavati_Story%2C_Jalatunda%2C_East_Java%2C_10th_c_%2823489515515%29.jpg", alt: "Relief kisah Mrgayavati dari Jalatunda, abad ke-10", sumber: "Wikimedia Commons · CC BY 2.0" },
    ringkas: "Relief di petirtaan Jalatunda yang menggambarkan kisah Mrgayavati, tokoh dalam sastra Jawa Kuno.",
    cerita: {
      L1: "Di petirtaan Jalatunda, lereng Gunung Penanggungan, terdapat relief yang menggambarkan kisah Mrgayavati. Relief ini berasal dari abad ke-10, dan sekarang menjadi koleksi penting untuk memahami cerita yang beredar di Jawa Timur pada masa itu. Sebagian relief kini disimpan di Museum Nasional. Relief ini juga menjadi bukti bahwa cerita sastra dapat dipahatkan di tempat-tempat yang dianggap sakral.",
      L2: "Kisah Mrgayavati dipahatkan dalam bentuk panel yang dibaca dari kiri ke kanan. Relief ini menunjukkan bahwa cerita sastra tidak hanya dibacakan, tetapi juga digambarkan di tempat-tempat suci. Dengan memahat kisah di sekitar sumber air, pembuat relief tampaknya ingin menghubungkan cerita dengan kesucian tempat. Petirtaan Jalatunda sendiri dibangun sebagai pemandian suci, sehingga relief menjadi bagian dari pengalaman ritual di sana. Para pengunjung yang datang untuk membersihkan diri juga dapat melihat kisah yang dipahat di dinding. Hal ini memperlihatkan bahwa seni dan sastra Jawa Kuno tidak terpisah dari kehidupan keagamaan. Pemahatan kisah semacam itu juga membantu peneliti membandingkan versi cerita yang sampai ke Jawa dengan versi yang berkembang di India. Pemahat menata adegan dalam urutan yang mudah diikuti, sehingga penonton yang berdiri di depan dinding dapat mengikuti jalannya kisah. Gaya pahatan yang sederhana dan tegas juga mencerminkan kebiasaan seni Jawa Timur pada masa itu. Relief-relief di tempat lain di lereng Penanggungan sering dibandingkan dengan Jalatunda untuk melihat perkembangan gaya tersebut.",
      L3: "Identifikasi kisah Mrgayavati berasal dari bentuk dan urutan adegan pada relief, sehingga sebagian penafsiran dapat berbeda antarpeneliti. Tidak semua adegan dapat dibaca dengan pasti, karena relief sudah aus dan sebagian hilang. Karena itu, pembacaan cerita sebaiknya disertai catatan bahwa itu merupakan tafsiran. Pertanyaan lain menyangkut sumber cerita. Beberapa peneliti menghubungkan kisah ini dengan tradisi sastra yang lebih luas di Asia Selatan, sementara yang lain menekankan bahwa penyesuaian lokal dilakukan dengan sangat kuat. Perbedaan itu penting untuk memahami bagaimana masyarakat Jawa menerima dan mengolah cerita dari luar. Relief Jalatunda juga memperlihatkan keterampilan pemahat Jawa Timur pada abad ke-10 dalam menata adegan secara berurutan. Teknik ini berbeda dari gaya relief di Jawa Tengah, sehingga perbandingan keduanya dapat memperlihatkan perkembangan seni di dua wilayah. Karena sumber tertulis tentang kisah ini terbatas, relief tetap menjadi salah satu sumber utama yang dapat dipelajari, dengan tafsiran yang tetap terbuka. Pembacaan adegan yang berbeda dapat menghasilkan penjelasan yang berbeda pula, sehingga para peneliti biasanya mengajukan beberapa tafsiran dan membandingkannya satu sama lain. Dalam pengajaran, pembagian antara adegan yang masih jelas dan adegan yang tafsirannya belum pasti perlu ditunjukkan. Dengan cara itu, pelajar memahami bahwa sejarah seni tidak selalu memiliki jawaban tunggal. Penelitian lebih lanjut dengan foto resolusi tinggi dapat membantu membaca bagian relief yang sudah aus."
    },
    catatan: "Identifikasi adegan relief bersifat tafsiran. Sebagian relief sudah aus.",
    sumber: ["Koleksi Museum Nasional Indonesia", "Sejarah Nasional Indonesia II", "Laporan penelitian petirtaan Jalatunda"],
    kuis: {
      tanya: "Di mana relief Mrgayavati berada?",
      pilihan: ["Petirtaan Jalatunda di lereng Penanggungan", "Candi Borobudur di Magelang", "Pura Besakih di Bali"],
      benar: 0,
      penjelasan: "Relief kisah Mrgayavati terpahat di petirtaan Jalatunda, lereng Gunung Penanggungan, Jawa Timur."
    },
    keputusan: {
      peran: "Pemahat yang ditugasi membuat relief di petirtaan",
      situasi: "Pemimpin rombongan ingin relief menampilkan kisah yang dikenal banyak orang. Ada yang menginginkan adegan dari kisah lokal saja.",
      pilihan: [
        { id: "a", teks: "Pahatkan kisah lokal saja agar lebih mudah dipahami warga.", konsekuensi: "Skenario alternatif: cerita lokal dikenal, tetapi hubungannya dengan sastra yang lebih luas hilang." },
        { id: "b", teks: "Pahatkan kisah yang sudah dikenal dari sastra Jawa Kuno dan sesuaikan dengan tempat.", konsekuensi: "Relief menjadi bagian dari tradisi sastra yang dikenal banyak orang.", historis: true },
        { id: "c", teks: "Tidak memahat apa pun dan biarkan dinding polos.", konsekuensi: "Skenario alternatif: pekerjaan lebih cepat, tetapi tempat suci tampak sederhana." }
      ],
      hasilHistoris: "Relief Mrgayavati dipahatkan di petirtaan Jalatunda dan kini menjadi bukti kehidupan sastra Jawa Timur abad ke-10."
    }
  },
  {
    id: "evt0-040",
    judul: "Mpu Kanwa menulis Kakawin Arjunawiwaha",
    tahun: "sekitar 1030",
    mulai: 1030,
    akhir: 1050,
    lokasi: { nama: "Istana Airlangga, Jawa Timur", lat: -7.52, lng: 112.6, presisi: "kawasan" },
    kategori: "budaya",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/44/Bali-lontar-Balai_Bahasa_Bali-Kakawin_Arjuna_Wiwaha.jpg/960px-Bali-lontar-Balai_Bahasa_Bali-Kakawin_Arjuna_Wiwaha.jpg", alt: "Lontar Kakawin Arjunawiwaha dari Bali", sumber: "Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Puisi panjang tentang pertapaan Arjuna yang digubah pada masa Airlangga dan kemudian disalin di Bali.",
    cerita: {
      L1: "Mpu Kanwa menggubah Kakawin Arjunawiwaha pada masa pemerintahan Airlangga, sekitar tahun 1030. Kakawin ini bercerita tentang Arjuna yang bertapa di gunung untuk memperoleh kesaktian. Puisi ini kemudian disalin berulang kali di Bali dan menjadi salah satu karya sastra Jawa Kuno yang paling terkenal. Naskah ini dipelajari oleh para pengajar sastra karena menjadi contoh kakawin yang lengkap dan indah.",
      L2: "Arjunawiwaha disusun dalam bentuk kakawin, yaitu puisi panjang dengan aturan irama yang ketat. Kisah pertapaan Arjuna dipilih karena dekat dengan gagasan tentang raja yang harus menguasai diri dan kekuatan batin. Banyak pembaca melihat kisah itu sebagai cermin bagi penguasa yang ingin memperoleh kewibawaan. Mpu Kanwa juga memasukkan gambaran alam dan keindahan pertapaan sebagai bagian penting dari puisi. Dengan cara ini, karya sastra berfungsi sebagai pengajaran sekaligus hiburan di lingkungan istana. Arjunawiwaha kemudian menjadi contoh bagi para pujangga lain yang menulis kakawin pada abad-abad berikutnya. Kepopuleran kakawin ini juga terlihat dari banyaknya salinan lontar yang masih tersimpan. Gaya bahasanya memperlihatkan keterampilan pujangga dalam memadukan kisah dari India dengan keindahan bahasa Jawa Kuno. Bait-bait yang panjang sering diselingi gambaran alam seperti gunung, hutan, dan sungai yang terasa dekat dengan pembaca di Jawa. Pujangga juga memanfaatkan aturan metrum untuk menciptakan irama yang mudah dihafalkan ketika dibacakan. Karena itu, Arjunawiwaha dibaca bukan hanya sebagai cerita, tetapi juga sebagai latihan bahasa dan keindahan puisi. Banyak kakawin sesudahnya meniru pola ini, baik dari segi bentuk maupun pilihan tema.",
      L3: "Penanggalan Arjunawiwaha bergantung pada keterangan dalam puisi dan perbandingan dengan prasasti Airlangga. Karena itu tahun sekitar 1030 sebaiknya dipahami sebagai perkiraan. Naskah yang sekarang tersedia adalah salinan dari masa yang jauh lebih muda, sehingga bentuk asli puisi tidak selalu dapat dipastikan. Para filolog membandingkan berbagai salinan untuk menyusun teks yang mendekati aslinya. Perbedaan kecil antarsalinan dapat mengubah makna sebuah bait, sehingga pembaca perlu berhati-hati. Hubungan Arjunawiwaha dengan kehidupan Airlangga juga menjadi bahan diskusi. Sebagian peneliti melihat Arjuna sebagai gambaran raja, sedangkan yang lain menganggap kisah ini sekadar contoh ideal pertapaan. Kedua pandangan itu masih mungkin benar. Sastra semacam ini juga memperlihatkan bagaimana cerita Mahabharata diolah menjadi bahasa Jawa Kuno dengan gaya yang khas. Karena itu, Arjunawiwaha dapat dibaca sebagai karya sastra yang berbicara tentang nilai istana dan agama, sekaligus sebagai dokumen tentang cara berpikir masyarakat Jawa pada abad ke-11. Analisis gaya bahasa membantu para peneliti memperkirakan asal-usul teks, tetapi analisis itu juga bergantung pada salinan yang tersedia. Jika salinan berbeda jauh, penilaian tentang gaya asli bisa berubah. Karena itu, para filolog biasanya menyebut sumber yang mereka gunakan dan menjelaskan alasan memilih bacaan tertentu. Pendekatan seperti ini membuat pembaca dapat menilai sendiri seberapa kuat dasar setiap kesimpulan. Dalam konteks pelajaran sejarah, Arjunawiwaha dapat menjadi contoh bagaimana sastra dipakai untuk memahami nilai-nilai masyarakat, asalkan pembaca tidak menganggap setiap bait sebagai laporan kejadian."
    },
    catatan: "Tahun sekitar 1030 berdasarkan keterangan dalam puisi dan masa Airlangga. Naskah yang ada adalah salinan yang lebih muda.",
    sumber: ["Mpu Kanwa, Kakawin Arjunawiwaha (salinan lontar Bali)", "P.J. Zoetmulder, Kalangwan: Sastra Jawa Kuno Selayang Pandang", "Sejarah Nasional Indonesia II"],
    kuis: {
      tanya: "Siapa penggubah Kakawin Arjunawiwaha?",
      pilihan: ["Mpu Kanwa", "Mpu Sedah", "Mpu Prapanca"],
      benar: 0,
      penjelasan: "Mpu Kanwa menggubah Arjunawiwaha pada masa Airlangga. Mpu Sedah dan Mpu Panuluh menulis Bharatayuddha, dan Mpu Prapanca menulis Nagarakretagama."
    },
    keputusan: {
      peran: "Pujangga istana yang diminta menulis kakawin",
      situasi: "Raja ingin karya sastra yang menggambarkan pertapaan dan kewibawaan. Kamu bisa memilih kisah yang paling dikenal atau kisah baru yang belum pernah ditulis.",
      pilihan: [
        { id: "a", teks: "Tulis kisah baru yang belum pernah dikenal di istana.", konsekuensi: "Skenario alternatif: karya lebih segar, tetapi pembaca kesulitan memahami maknanya." },
        { id: "b", teks: "Ambil kisah pertapaan Arjuna dari Mahabharata dan tuliskan dalam bentuk kakawin.", konsekuensi: "Karya diterima luas di istana dan disalin berulang kali.", historis: true },
        { id: "c", teks: "Tulis dalam bahasa Sanskerta saja agar hanya kalangan tertentu yang membaca.", konsekuensi: "Skenario alternatif: karya dihormati, tetapi tidak terlalu dikenal di kalangan istana." }
      ],
      hasilHistoris: "Mpu Kanwa menulis Arjunawiwaha dalam bentuk kakawin, dan naskahnya kemudian disalin berulang kali di Bali."
    }
  },
  {
    id: "evt0-041",
    judul: "Sistem sima: desa yang dibebaskan dari pajak",
    tahun: "abad ke-9–10",
    mulai: 850,
    akhir: 1000,
    lokasi: { nama: "Jawa Tengah dan Jawa Timur", lat: -7.6, lng: 111.5, presisi: "kawasan" },
    kategori: "politik",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/2/24/Prasasti_Bandaralim_atau_Wwhan_di_Museum_Trowulan.jpg", alt: "Prasasti Wwahan atau Bandaralim di Museum Trowulan, contoh prasasti penetapan tanah", sumber: "Risanprasetyo/Febri Ady Prasetyo via Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Sima adalah status tanah atau desa yang diberi hak istimewa, termasuk pembebasan pajak, dan tercatat dalam banyak prasasti.",
    cerita: {
      L1: "Sima adalah status istimewa yang diberikan raja kepada desa atau tanah tertentu. Desa yang menerima sima biasanya dibebaskan dari sebagian pajak dan kewajiban tertentu. Banyak prasasti Jawa dari abad ke-9 sampai ke-10 mencatat pemberian sima ini. Dengan status sima, sebuah desa dapat mengatur sebagian urusannya sendiri, meskipun tetap berada di bawah pengawasan istana.",
      L2: "Pemberian sima menjadi cara raja mengikat desa dan pemuka setempat. Desa yang menerima hak istimewa diharapkan tetap setia dan membantu merawat bangunan suci, sawah, atau jalan. Hak ini biasanya dicatat dalam prasasti tembaga atau batu, dengan rincian batas tanah dan siapa yang berhak menikmatinya. Sima juga kerap diberikan kepada tempat suci untuk membiayai upacara dan perawatan bangunan. Dengan demikian, sistem ini menjadi penghubung antara kepentingan istana, kebutuhan desa, dan kehidupan keagamaan. Para pejabat setempat biasanya ikut mengawasi pelaksanaan hak tersebut. Sistem sima berlangsung cukup lama dan tampak pada banyak prasasti yang dikeluarkan oleh raja-raja Medang maupun penerusnya di Jawa Timur. Dalam praktiknya, hak ini memberi desa kepastian tentang tanah dan kewajibannya, sehingga warga dapat merencanakan panen dan kerja bakti dengan lebih tenang. Batas tanah yang tercatat dalam prasasti sering dikenali melalui penanda alam seperti sungai, bukit, atau pohon besar. Ketika terjadi sengketa, prasasti menjadi bukti tertulis yang dapat dirujuk. Itulah sebabnya prasasti sima sering dipahatkan dalam bentuk yang tahan lama.",
      L3: "Para ahli membaca sima sebagai instrumen politik sekaligus ekonomi. Dari sisi politik, pemberian sima menunjukkan bahwa raja bergantung pada dukungan desa dan pejabat lokal. Dari sisi ekonomi, pembebasan pajak tidak selalu berarti kehilangan pendapatan, karena hasil desa dapat dialihkan ke bentuk lain yang diatur kerajaan. Pertanyaan yang masih diperdebatkan adalah seberapa luas hak sima benar-benar dijalankan. Prasasti mencatat pemberian, tetapi tidak selalu menjelaskan bagaimana pelaksanaannya di lapangan. Karena itu, sebagian peneliti berhati-hati menyimpulkan bahwa seluruh desa di Jawa hidup bebas dari pajak. Perbedaan antara hak yang tercatat dan kenyataan sehari-hari perlu diingat ketika membaca prasasti. Sistem sima juga memperlihatkan bahwa kerajaan Jawa memiliki administrasi tertulis yang cukup rapi sejak abad ke-9. Setiap pemberian dicatat dengan saksi dan batas wilayah, sehingga sistem ini dapat dipelajari sebagai bentuk awal tata kelola tanah di Nusantara. Sebagian peneliti membandingkan sistem sima dengan bentuk pemberian tanah di kerajaan lain di Asia Selatan, tetapi perbandingan itu harus memperhatikan konteks setempat. Di Jawa, sima tampaknya lebih berkaitan dengan hubungan antara istana, desa, dan tempat suci daripada dengan sistem militer. Perubahan status sima dari waktu ke waktu juga menjadi pertanyaan, karena beberapa prasasti memperbarui atau menegaskan hak yang sama. Pembacaan yang cermat terhadap berbagai prasasti sima dapat memperlihatkan bagaimana administrasi istana berkembang. Pembaca perlu ingat bahwa sistem ini hidup berdampingan dengan kebiasaan adat, sehingga aturan tertulis tidak selalu sama dengan kenyataan di desa."
    },
    catatan: "Pelaksanaan hak sima di lapangan tidak selalu tercatat. Rincian pajak yang dibebaskan bervariasi antarprasasti.",
    sumber: ["Boechari, Melacak Sejarah Kuno Indonesia Lewat Prasasti", "Sejarah Nasional Indonesia II", "Kumpulan prasasti Jawa Kuno (rujukan umum)"],
    kuis: {
      tanya: "Apa yang biasanya diberikan kepada desa yang menerima status sima?",
      pilihan: ["Pembebasan sebagian pajak dan kewajiban tertentu", "Hak memungut bea di pelabuhan asing", "Gelar bangsawan Sriwijaya"],
      benar: 0,
      penjelasan: "Desa yang menerima sima biasanya dibebaskan dari sebagian pajak dan kewajiban tertentu, dan hak itu dicatat dalam prasasti."
    },
    keputusan: {
      peran: "Pejabat istana yang mengusulkan pemberian sima",
      situasi: "Sebuah desa setia membantu merawat sawah dan bangunan suci. Kamu bisa memberinya hak sima atau membiarkannya tetap membayar pajak penuh.",
      pilihan: [
        { id: "a", teks: "Tolak usulan dan minta desa membayar pajak penuh.", konsekuensi: "Skenario alternatif: pendapatan istana tetap, tetapi kesetiaan desa melemah." },
        { id: "b", teks: "Beri status sima dan catat batas tanah serta kewajiban desa.", konsekuensi: "Desa merasa dihargai dan hak itu tercatat dalam prasasti.", historis: true },
        { id: "c", teks: "Ambil alih tanah desa untuk kepentingan istana.", konsekuensi: "Skenario alternatif: tanah dikuasai istana, tetapi desa melawan." }
      ],
      hasilHistoris: "Pemberian sima menjadi cara umum istana mengikat desa dan pemuka setempat, dan tercatat dalam banyak prasasti Jawa."
    }
  },
  {
    id: "evt0-042",
    judul: "Prasasti Karangtengah dan bangunan suci di Kedu",
    tahun: "824",
    mulai: 820,
    akhir: 860,
    lokasi: { nama: "Dataran Kedu, Magelang, Jawa Tengah", lat: -7.6, lng: 110.2, presisi: "kawasan" },
    kategori: "agama",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/d/d0/Candi_Mendut_-_facade_north_%282025%29_-_img_01.jpg", alt: "Candi Mendut di dataran Kedu, Magelang", sumber: "Chainwit. via Wikimedia Commons · CC BY 4.0" },
    ringkas: "Prasasti berangka 824 dari Samaratungga yang mencatat pemberian tanah dan penetapan bangunan suci di Dataran Kedu.",
    cerita: {
      L1: "Prasasti Karangtengah berangka 824 dikeluarkan oleh Raja Samaratungga dari wangsa Syailendra. Prasasti ini mencatat pemberian tanah dan penetapan kegiatan keagamaan di Dataran Kedu, Magelang. Banyak peneliti mengaitkan prasasti ini dengan kawasan Borobudur. Prasasti ini juga menunjukkan bahwa keputusan tentang tanah dan kegiatan suci dapat diumumkan secara resmi kepada masyarakat sekitar.",
      L2: "Samaratungga memerintah Mataram Kuno pada masa ketika pembangunan candi Buddha di Dataran Kedu sedang berlangsung. Prasasti Karangtengah memuat pernyataan tentang sumbangan dan penetapan bangunan suci, sehingga menunjukkan bahwa kegiatan keagamaan diatur melalui kebijakan kerajaan. Nama Pramodawardhani, putrinya, juga tercatat dalam prasasti dari masa yang berdekatan. Hubungan keluarga ini membantu para peneliti memahami siapa saja yang berperan dalam pembangunan candi Buddha pada masa itu. Prasasti semacam ini juga memperlihatkan bahwa penguasa memakai batu tulis untuk mengumumkan keputusan tanah dan kegiatan suci kepada masyarakat sekitar. Batu prasasti biasanya dipahat dengan huruf yang dapat dibaca oleh pejabat dan pemuka setempat, sehingga pengumuman itu tidak hanya tertulis di istana. Pemberian tanah untuk bangunan suci menunjukkan bahwa kerajaan memandang kegiatan keagamaan sebagai bagian dari urusan negara. Penguasa tidak hanya membangun candi, tetapi juga memastikan bahwa candi memiliki sumber daya untuk dirawat. Dalam konteks ini, bangunan suci tidak berdiri sendiri, melainkan dikelola melalui kebijakan tanah dan tenaga kerja. Karena itu, prasasti Karangtengah menjadi contoh penting cara kerajaan mengatur kehidupan keagamaan pada abad ke-9. Bentuk pengumuman seperti ini juga kemudian diikuti oleh raja-raja lain dalam prasasti mereka.",
      L3: "Penafsiran Karangtengah masih terbuka. Sebagian peneliti menghubungkan bangunan suci dalam prasasti dengan Borobudur, sementara yang lain menyatakan bahwa bukti langsungnya belum cukup. Penyebutan nama Samaratungga dan Pramodawardhani memang memperkuat hubungan kerajaan dengan kegiatan keagamaan, tetapi tidak menjelaskan seluruh rincian pembangunan. Karena itu, pembaca perlu berhati-hati agar tidak menganggap setiap bangunan di kawasan itu dibangun oleh raja yang sama. Tafsiran tentang identitas tokoh-tokoh dalam prasasti juga berbeda antarpeneliti. Namun, prasasti ini tetap penting sebagai salah satu tanda kuat bahwa kerajaan di Jawa Tengah mengatur kehidupan keagamaan melalui tulisan resmi. Di sisi lain, sumber ini belum menjelaskan bagaimana dana dan tenaga kerja dikumpulkan. Pertanyaan itu harus dijawab dengan membandingkan prasasti lain yang sejaman dan dengan bukti arkeologi di lapangan. Karena prasasti ini menyebut nama tokoh-tokoh istana, banyak peneliti membandingkannya dengan prasasti lain dari masa yang sama untuk menyusun urutan raja Mataram Kuno. Perbandingan semacam itu tidak selalu berhasil karena beberapa nama memiliki gelar yang berbeda di setiap prasasti. Selain itu, tafsiran tentang tanah yang diberikan juga bergantung pada cara membaca kata-kata lokal yang belum tentu dikenal semua peneliti. Ada pula pertanyaan tentang siapa yang dimaksud dengan penerima hak suci dan apakah mereka adalah kelompok biksu atau pendeta. Pertanyaan-pertanyaan ini mengingatkan bahwa prasasti tidak dapat dibaca hanya dari satu kalimat. Setiap kata harus dipahami dalam hubungannya dengan kalimat lain, dan dengan bukti arkeologi di lapangan. Karena itu, Karangtengah perlu dibaca sebagai bagian dari peta yang lebih besar tentang Mataram Kuno."
    },
    catatan: "Penghubungan prasasti dengan Borobudur masih diperdebatkan.",
    sumber: ["Prasasti Karangtengah (824)", "J.G. de Casparis, Prasasti Indonesia I (1950)", "Sejarah Nasional Indonesia II"],
    kuis: {
      tanya: "Siapa raja yang mengeluarkan Prasasti Karangtengah berangka 824?",
      pilihan: ["Samaratungga", "Mpu Sindok", "Airlangga"],
      benar: 0,
      penjelasan: "Prasasti Karangtengah berangka 824 dikeluarkan oleh Raja Samaratungga dari wangsa Syailendra."
    },
    keputusan: {
      peran: "Samaratungga, raja Mataram Kuno",
      situasi: "Pembangunan candi di Dataran Kedu membutuhkan tanah dan dukungan. Pejabat menyarankan penetapan tanah suci dengan prasasti.",
      pilihan: [
        { id: "a", teks: "Biarkan pembangunan berjalan tanpa keputusan tertulis.", konsekuensi: "Skenario alternatif: pekerjaan berjalan cepat, tetapi hak tanah tidak tercatat." },
        { id: "b", teks: "Tetapkan tanah dan kegiatan suci dengan prasasti batu.", konsekuensi: "Keputusan tercatat dan dapat dibaca oleh masyarakat sekitar.", historis: true },
        { id: "c", teks: "Pindahkan pembangunan ke daerah lain.", konsekuensi: "Skenario alternatif: pembangunan di Kedu terhenti dan dukungan lokal berkurang." }
      ],
      hasilHistoris: "Prasasti Karangtengah mencatat keputusan tanah dan kegiatan suci pada 824, dan menjadi salah satu sumber penting bagi sejarah Mataram Kuno."
    }
  },
  {
    id: "evt0-043",
    judul: "Zabaj dalam catatan geografi Arab",
    tahun: "sekitar 850–885",
    mulai: 850,
    akhir: 900,
    lokasi: { nama: "Nusantara bagian barat (perkiraan)", lat: -2.0, lng: 110.0, presisi: "kawasan" },
    kategori: "perdagangan",
    moda: "jong",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/0/02/Indonesian_archipelago_in_Ajayib_al-Hind.jpg", alt: "Gambaran kepulauan Nusantara dari terbitan Ajaib al-Hind", sumber: "Wikimedia Commons · domain publik" },
    ringkas: "Ahli geografi Arab abad ke-9 menyebut Zabaj, negeri yang kaya emas dan rempah di seberang lautan.",
    cerita: {
      L1: "Pada abad ke-9 seorang ahli geografi Arab, Ibnu Khurdadhbih, menulis tentang jalur-jalur dagang Asia. Dalam tulisannya disebut sebuah negeri bernama Zabaj, yang dikenal kaya emas dan hasil alam. Banyak peneliti menafsirkan Zabaj sebagai wilayah di Nusantara, meskipun letak pastinya belum disepakati. Catatan ini termasuk sumber yang sering dikutip ketika membahas pelayaran Asia pada masa itu.",
      L2: "Catatan Ibnu Khurdadhbih termasuk sumber awal yang menyebut pedagang Arab dan jalur laut menuju Asia Tenggara. Zabaj disebut dalam konteks jalur pelayaran dari Teluk Persia menuju Timur, sehingga letaknya dianggap berada di jalur perdagangan yang menghubungkan Asia Barat dan Asia Timur. Penyebutan emas dan hasil alam memperlihatkan bahwa wilayah itu dikenal sebagai sumber barang berharga. Sebagian peneliti mengaitkan Zabaj dengan Jawa, sebagian lain dengan Sumatra. Tafsiran itu muncul karena sumber Arab sering memakai nama yang sulit dicocokkan dengan nama lokal. Catatan semacam ini membantu melihat bagaimana wilayah Nusantara dipandang dari luar pada abad ke-9. Ibnu Khurdadhbih adalah pejabat pos yang juga mengumpulkan kabar dari pedagang yang sering bepergian. Karena itu, catatannya memuat jalur darat dan laut yang dipakai pedagang pada masa itu, termasuk nama tempat yang mereka dengar. Nama seperti Zabaj tidak selalu ditulis dengan ejaan yang sama dalam sumber lain, sehingga peneliti perlu membandingkan berbagai penulisannya. Informasi itu memberi gambaran tentang bagaimana pedagang Arab memandang kawasan timur sebagai sumber barang yang bernilai tinggi. Catatan semacam ini juga menjadi petunjuk bahwa jalur perdagangan Nusantara sudah dikenal jauh sebelum kota-kota pesisir berkembang sebagai pusat Islam.",
      L3: "Identifikasi Zabaj adalah salah satu persoalan klasik dalam sejarah Asia Tenggara. Nama itu dapat merujuk pada Jawa atau Sumatra, tetapi kedua tafsiran itu sama-sama bergantung pada perbandingan nama dan deskripsi yang terbatas. Karena sumber Arab tidak selalu menggambarkan tempat secara rinci, para peneliti harus berhati-hati agar tidak memaksakan satu identitas. Perbedaan penulisan nama antara sumber Arab, Persia, dan Tiongkok juga membuat identifikasi makin sulit. Sebagian peneliti menganggap Zabaj sebagai sebutan umum untuk kawasan kepulauan, bukan satu kerajaan tertentu. Pandangan itu mengingatkan bahwa dunia pelayaran abad ke-9 belum mengenal batas negara seperti sekarang. Yang dapat dipastikan adalah bahwa pedagang asing sudah mengenal Nusantara sebagai sumber barang berharga, dan catatan seperti Zabaj memperlihatkan bagaimana jaringan dagang itu dibicarakan di luar kawasan. Hubungan antara catatan ini dengan kehadiran pedagang Muslim di Sumatra dan Jawa pada abad berikutnya juga menjadi bahan penelitian yang menarik. Para peneliti tidak sepakat tentang seberapa jauh berita dari pedagang dapat dipercaya. Kabar yang didengar dari orang lain dapat bercampur dengan dongeng atau dilebih-lebihkan, sehingga catatan geografi harus dibaca sebagai kumpulan informasi, bukan peta yang akurat. Karena itu, Zabaj sebaiknya diajarkan sebagai nama yang masih menjadi perdebatan, dengan menjelaskan dasar setiap tafsiran. Pelajar juga dapat diajak membandingkan catatan Arab dengan catatan Tiongkok untuk melihat perbedaan sudut pandang. Latihan semacam ini membantu pembaca memahami bahwa sumber asing menyimpan informasi berharga, tetapi tidak selalu sesuai dengan kenyataan setempat."
    },
    catatan: "Letak Zabaj masih diperdebatkan, antara Jawa, Sumatra, atau kawasan yang lebih luas.",
    sumber: ["Ibnu Khurdadhbih, Kitab al-Masalik wa al-Mamalik (abad ke-9)", "George Coedès, The Indianized States of Southeast Asia", "Sejarah Nasional Indonesia II"],
    kuis: {
      tanya: "Siapa ahli geografi yang menyebut Zabaj pada abad ke-9?",
      pilihan: ["Ibnu Khurdadhbih", "Yijing", "Marco Polo"],
      benar: 0,
      penjelasan: "Ibnu Khurdadhbih menulis tentang jalur dagang Asia pada abad ke-9 dan menyebut Zabaj. Yijing adalah biksu Tiongkok, dan Marco Polo hidup jauh setelahnya."
    },
    keputusan: {
      peran: "Pedagang Arab yang menyusun laporan jalur dagang",
      situasi: "Kamu harus melaporkan negeri-negeri yang kaya emas di timur. Kabar tentang Zabaj masih simpang siur di pelabuhanmu.",
      pilihan: [
        { id: "a", teks: "Tulis laporan dengan menyebut semua kabar tanpa memeriksanya.", konsekuensi: "Skenario alternatif: laporan lengkap, tetapi banyak kesalahan ikut tersebar." },
        { id: "b", teks: "Catat Zabaj sebagai negeri kaya emas dan tandai bahwa letaknya belum pasti.", konsekuensi: "Laporan dapat dipercaya dan menjadi dasar catatan geografi berikutnya.", historis: true },
        { id: "c", teks: "Lewatkan saja negeri itu karena terlalu jauh.", konsekuensi: "Skenario alternatif: laporan lebih singkat, tetapi peluang dagang tidak tercatat." }
      ],
      hasilHistoris: "Zabaj disebut dalam catatan geografi Arab abad ke-9, dan letaknya hingga kini masih diperdebatkan."
    }
  },
  {
    id: "evt0-044",
    judul: "Uang kepeng Tiongkok beredar di pasar Jawa",
    tahun: "abad ke-9–11",
    mulai: 900,
    akhir: 1100,
    lokasi: { nama: "Pelabuhan dan pasar Jawa Timur", lat: -7.2, lng: 112.7, presisi: "kawasan" },
    kategori: "perdagangan",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/d/d3/3_different_types_of_Northern_Song_dynasty_coins.jpg", alt: "Tiga jenis uang kepeng Dinasti Song Utara", sumber: "Donald Trung via Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Uang tembaga berlubang dari Tiongkok, yang disebut kepeng, dipakai dalam perdagangan dan pembayaran di Jawa.",
    cerita: {
      L1: "Uang kepeng adalah keping tembaga berlubang di tengahnya yang dibuat di Tiongkok dan dibawa ke berbagai pelabuhan Asia. Di Jawa, uang ini dipakai dalam perdagangan sehari-hari dan dalam beberapa pembayaran. Kepeng menjadi tanda bahwa perdagangan dengan Tiongkok sudah berlangsung lama. Karena mudah dibawa dan dipakai di banyak tempat, kepeng menjadi salah satu alat pertukaran yang paling dikenal di kawasan ini.",
      L2: "Kepeng mudah dibawa dan dapat dipecah menjadi nilai yang lebih kecil, sehingga cocok untuk transaksi di pasar. Keping-keping itu juga sering diikat dalam seutas tali untuk memudahkan penghitungan. Di Jawa, pedagang dan pejabat dapat memakai kepeng untuk membayar barang, membayar bea, atau mencatat nilai tertentu. Penemuan kepeng di berbagai situs menunjukkan bahwa uang ini beredar luas, bukan hanya di pelabuhan besar. Kehadirannya juga berkaitan dengan perdagangan keramik dan sutra yang masuk dari Tiongkok. Karena itu, kepeng menjadi bagian dari sistem ekonomi yang menghubungkan Jawa dengan jaringan perdagangan Asia Timur. Penggunaan kepeng juga mendorong pedagang untuk menghitung harga dengan lebih teliti, karena setiap keping memiliki nilai tertentu. Dalam kondisi seperti itu, pasar lokal bisa terhubung dengan harga barang yang berasal dari jauh. Pedagang yang berpengalaman tahu bahwa nilai kepeng dapat berubah tergantung pada permintaan dan kondisi keuangan di pelabuhan. Karena itu, kepeng tidak hanya berfungsi sebagai uang, tetapi juga sebagai ukuran nilai yang membantu pasar berkembang. Keberadaannya membuat hubungan antara desa dan pelabuhan menjadi lebih mudah dikelola.",
      L3: "Peran kepeng dalam ekonomi Jawa masih diperdebatkan. Sebagian peneliti menganggap uang ini digunakan secara luas, sementara yang lain berpendapat bahwa di pedesaan barter tetap menjadi cara utama. Penemuan kepeng dalam jumlah besar di satu situs tidak selalu berarti uang itu beredar di seluruh masyarakat. Pertanyaan lain menyangkut cara menentukan nilai kepeng. Prasasti Jawa sering menyebut jumlah pembayaran, tetapi tidak selalu menjelaskan apakah nilainya ditentukan oleh berat, jumlah keping, atau kesepakatan pasar. Karena itu, sejarah uang di Jawa perlu dipelajari dari berbagai sumber, termasuk catatan dagang dari luar. Kepeng juga menunjukkan bagaimana benda kecil dapat menjadi penghubung antara pasar lokal dan jaringan perdagangan jarak jauh. Penelitian tentang peredaran kepeng dapat membantu menjelaskan seberapa dalam pengaruh perdagangan Tiongkok masuk ke kehidupan sehari-hari masyarakat Jawa pada abad ke-9 sampai ke-11. Penelitian tentang kepeng sering dilakukan dengan menghitung temuan koin di situs arkeologi, tetapi jumlah temuan tidak selalu mencerminkan jumlah yang benar-benar beredar. Koin bisa disimpan dalam waktu lama, dibuang, atau dilebur kembali. Karena itu, para peneliti membandingkan temuan kepeng dengan catatan dagang dan prasasti yang menyebut pembayaran. Pendekatan gabungan ini memberi gambaran yang lebih seimbang. Bagi pembaca awam, penting untuk diingat bahwa sejarah ekonomi sering dibangun dari bukti yang terpisah-pisah. Setiap temuan hanya menjadi bagian dari teka-teki yang lebih besar."
    },
    catatan: "Luas peredaran kepeng dan cara penentuan nilainya masih diperdebatkan.",
    sumber: ["Jan Wisseman Christie, Javanese Markets and the Asian Sea Trade Boom (1998)", "Sejarah Nasional Indonesia II", "Koleksi kepeng dalam museum arkeologi (rujukan umum)"],
    kuis: {
      tanya: "Apa nama uang tembaga berlubang dari Tiongkok yang beredar di Jawa?",
      pilihan: ["Kepeng", "Dinar", "Real"],
      benar: 0,
      penjelasan: "Kepeng adalah keping tembaga berlubang dari Tiongkok yang dipakai dalam perdagangan di Jawa."
    },
    keputusan: {
      peran: "Pedagang di pasar pelabuhan Jawa Timur",
      situasi: "Pembeli dari pedalaman ingin membayar dengan hasil bumi, sedangkan pedagang dari pesisir meminta kepeng. Kamu harus memilih cara pembayaran.",
      pilihan: [
        { id: "a", teks: "Terima hasil bumi saja dan abaikan kepeng.", konsekuensi: "Skenario alternatif: pembeli dari desa senang, tetapi pedagang pesisir kehilangan pembeli." },
        { id: "b", teks: "Terima kepeng dan hasil bumi, dengan nilai yang disepakati bersama.", konsekuensi: "Pasar tetap ramai dan kedua cara pembayaran dapat digunakan.", historis: true },
        { id: "c", teks: "Larang semua pembayaran kecuali dengan kepeng.", konsekuensi: "Skenario alternatif: pembayaran seragam, tetapi petani kecil kesulitan." }
      ],
      hasilHistoris: "Kepeng beredar di pasar Jawa bersama bentuk pembayaran lain, dan menjadi bagian dari perdagangan dengan Tiongkok."
    }
  },
  {
    id: "evt0-045",
    judul: "Lembah Bujang, pelabuhan dan candi di Kedah",
    tahun: "abad ke-9–11",
    mulai: 900,
    akhir: 1100,
    lokasi: { nama: "Lembah Bujang, Kedah, Malaysia", lat: 5.7, lng: 100.4, presisi: "kawasan" },
    kategori: "perdagangan",
    moda: "jong",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/2/2e/Candi_Batu_Pahat_of_Bujang_Valley.jpg", alt: "Candi Bukit Batu Pahat di Lembah Bujang, Kedah", sumber: "abdullatif hamidin via Wikimedia Commons · CC BY-SA 2.0" },
    ringkas: "Kawasan di Kedah dengan sisa candi dan permukiman yang diduga menjadi pelabuhan perdagangan di Semenanjung Melayu.",
    cerita: {
      L1: "Lembah Bujang di Kedah, Malaysia, memiliki banyak sisa candi dan permukiman dari masa lampau. Tempat ini diduga menjadi pelabuhan dagang di Semenanjung Melayu sekitar abad ke-9 sampai ke-11. Sisa candinya menunjukkan adanya pengaruh Hindu dan Buddha di kawasan itu. Kawasan ini sering disebut sebagai salah satu situs penting untuk memahami jaringan perdagangan di Selat Malaka.",
      L2: "Lembah Bujang dekat dengan jalur pelayaran Selat Malaka, sehingga kapal dari India dan Asia Timur dapat singgah di sana. Di kawasan ini ditemukan pecahan keramik, manik-manik, dan benda-benda lain yang menunjukkan hubungan dagang dengan berbagai negeri. Sisa bangunannya dibangun dari batu bata, dan sebagian memperlihatkan bentuk candi. Keberadaan candi di pelabuhan menandakan bahwa tempat ibadah dan perdagangan sering berjalan beriringan. Pedagang yang datang tentu membutuhkan tempat tinggal dan tempat berdoa. Karena itu, Lembah Bujang menjadi contoh bagaimana kota pelabuhan dapat tumbuh di sekitar pusat keagamaan. Kawasan ini menarik bagi peneliti yang ingin memahami jaringan dagang di Selat Malaka sebelum kota-kota pelabuhan besar berkembang. Keberadaan permukiman dan bangunan keagamaan di satu kawasan menunjukkan bahwa pelabuhan ini memiliki kehidupan yang beragam. Pedagang, pendeta, dan pekerja pelabuhan kemungkinan tinggal berdekatan. Dalam konteks seperti itu, barang dagangan dapat dengan cepat berpindah dari kapal ke gudang dan dari gudang ke pasar. Kawasan ini juga mengajarkan bahwa kota pelabuhan tidak selalu besar, tetapi tetap bisa penting bagi jalur perdagangan jarak jauh.",
      L3: "Penanggalan Lembah Bujang sangat bergantung pada pecahan keramik dan hasil penggalian, sehingga rentang tahun masih terus diperbarui. Karena itu abad ke-9 sampai ke-11 sebaiknya dipahami sebagai perkiraan yang dapat berubah. Hubungannya dengan Sriwijaya juga menjadi bahan perdebatan. Sebagian peneliti menganggap kawasan ini bagian dari jaringan Sriwijaya, sedangkan yang lain menilai Lembah Bujang memiliki kekuasaan sendiri. Kedua pandangan itu menunjukkan betapa rumitnya pola kekuasaan di Selat Malaka pada masa itu. Bata-bata candi juga memperlihatkan teknik pembangunan yang berbeda dari batu andesit di Jawa, sehingga perbandingan antara kedua wilayah sering dilakukan. Lembah Bujang juga mengingatkan bahwa jaringan perdagangan kuno tidak hanya berpusat di Sumatra atau Jawa. Wilayah di Semenanjung Melayu memiliki peran penting sebagai titik singgah. Karena itu, sejarah Nusantara perlu dibaca bersama sejarah kawasan sekitarnya agar gambaran jaringan pelayaran menjadi lebih utuh. Pengetahuan tentang Lembah Bujang berkembang seiring penggalian yang dilakukan dalam beberapa tahap, sehingga gambaran tentangnya kadang berubah. Penemuan baru dapat menggeser tanggal atau memperjelas fungsi bangunan yang sebelumnya dianggap berbeda. Karena itu, pembaca sebaiknya memeriksa laporan terbaru sebelum menyimpulkan sesuatu. Perbandingan dengan pelabuhan lain di Asia Tenggara juga penting untuk melihat apa yang khas dari Lembah Bujang. Di dalam jaringan itu, kawasan ini mungkin berperan sebagai titik singgah yang menghubungkan pedagang dari barat dengan pasar di timur."
    },
    catatan: "Rentang tahun berdasarkan keramik dan penggalian, dapat berubah. Hubungan dengan Sriwijaya diperdebatkan.",
    sumber: ["Laporan penggalian Lembah Bujang (rujukan umum)", "Sejarah Nasional Indonesia II", "George Coedès, The Indianized States of Southeast Asia"],
    kuis: {
      tanya: "Lembah Bujang terletak di negara bagian mana di Malaysia?",
      pilihan: ["Kedah", "Johor", "Sabah"],
      benar: 0,
      penjelasan: "Lembah Bujang terletak di Kedah, di pantai barat Semenanjung Melayu, dekat jalur Selat Malaka."
    },
    keputusan: {
      peran: "Pemimpin pedagang di pelabuhan Kedah",
      situasi: "Kapal dari India dan Tiongkok ingin singgah. Kamu harus memutuskan apakah pelabuhan dibuka untuk semua pedagang atau hanya untuk kelompok tertentu.",
      pilihan: [
        { id: "a", teks: "Buka pelabuhan untuk semua pedagang yang membayar bea.", konsekuensi: "Pelabuhan ramai dan pendapatan bertambah.", historis: true },
        { id: "b", teks: "Tutup pelabuhan bagi pedagang asing.", konsekuensi: "Skenario alternatif: kendali lokal terjaga, tetapi perdagangan merosot." },
        { id: "c", teks: "Serahkan pelabuhan kepada kerajaan yang lebih besar.", konsekuensi: "Skenario alternatif: perlindungan didapat, tetapi kemerdekaan pelabuhan hilang." }
      ],
      hasilHistoris: "Lembah Bujang berkembang sebagai tempat singgah dagang dengan bangunan keagamaan di sekitarnya."
    }
  },
  {
    id: "evt0-046",
    judul: "Gunung Penanggungan sebagai tempat suci",
    tahun: "abad ke-10–11",
    mulai: 950,
    akhir: 1100,
    lokasi: { nama: "Gunung Penanggungan, Mojokerto–Pasuruan, Jawa Timur", lat: -7.6, lng: 112.6, presisi: "kawasan" },
    kategori: "agama",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/f/f6/Mount_Penanggungan_viewed_from_Porong.jpg", alt: "Gunung Penanggungan dilihat dari Porong", sumber: "Dede2008 via Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Gunung yang dipenuhi candi dan petirtaan, dan dianggap sebagai tempat suci pada masa Jawa Timur kuno.",
    cerita: {
      L1: "Gunung Penanggungan di Jawa Timur dipenuhi sisa candi, petirtaan, dan bangunan suci dari abad ke-10 sampai ke-11. Gunung ini dianggap tempat suci, dan banyak pemuja datang ke lerengnya. Peninggalan di sana menjadi salah satu kumpulan candi paling padat di Jawa Timur. Banyak pengunjung masih mendaki gunung ini untuk melihat sisa bangunan dan mengenal sejarah keagamaan Jawa Timur.",
      L2: "Bangunan di Penanggungan tersebar di lereng-lereng gunung, dengan candi kecil, pemandian, dan tempat pertapaan. Setiap bangunan biasanya terletak di tempat yang dianggap sakral karena dekat dengan sumber air atau puncak tertentu. Dalam kepercayaan Hindu, gunung sering dianggap sebagai tempat tinggal para dewa, sehingga Penanggungan mudah dipahami sebagai pusat ziarah. Banyak peninggalan di sini berkaitan dengan petirtaan, seperti Jalatunda dan Belahan. Kawasan ini juga menjadi tempat pertapaan bagi orang yang ingin menjauh dari istana. Dengan demikian, Penanggungan menjadi bagian penting dari kehidupan keagamaan Jawa Timur pada masa kerajaan. Pendakian menuju bangunan di lereng gunung memperlihatkan bagaimana tempat suci disusun mengikuti medan. Jalan setapak, teras, dan sumber air membentuk jalur yang digunakan peziarah dari waktu ke waktu. Setiap situs memiliki karakter sendiri, ada yang berupa candi kecil, ada pula pemandian dan ruang pertapaan. Keragaman ini membuat Penanggungan menjadi laboratorium yang kaya bagi peneliti arsitektur Jawa Timur. Di sisi lain, kawasan ini juga menghadapi tantangan pelestarian karena jumlah pengunjung dan kerusakan alam yang terus berlangsung.",
      L3: "Penanggalan candi-candi di Penanggungan bergantung pada gaya dan sisa tulisan yang masih dapat dibaca. Karena itu rentang abad ke-10 sampai ke-11 sebaiknya dipahami sebagai perkiraan. Pertanyaan yang sering dibahas adalah apakah seluruh gunung dibangun dalam satu rencana atau tumbuh bertahap dari banyak kelompok. Bukti yang tersedia lebih mendukung pertumbuhan bertahap, karena setiap bangunan tampak berasal dari masa dan pemilik yang berbeda. Sebagian peneliti juga menghubungkan Penanggungan dengan kepercayaan tentang gunung sebagai pusat kosmos. Pandangan ini masuk akal, tetapi tidak selalu didukung tulisan langsung dari masa itu. Pemugaran di kawasan ini dilakukan secara bertahap, sehingga pembedaan antara bagian asli dan tambahan modern penting untuk dilakukan. Penanggungan menunjukkan bahwa tempat suci dapat tumbuh di sekitar gunung tanpa harus berada di pusat istana. Karena itu, kawasan ini sering menjadi contoh untuk memahami jaringan keagamaan di pedalaman Jawa Timur. Penelitian tentang Penanggungan menghadapi kendala karena banyak bangunan telah rusak atau dipindahkan selama berabad-abad. Peneliti harus menyusun kembali urutan pembangunan dari sisa-sisa yang tersisa, dan sebagian kesimpulannya bersifat sementara. Perbandingan dengan candi lain di Jawa Timur membantu, tetapi perlu hati-hati agar tidak memaksakan pola yang sama pada setiap situs. Penanggungan karena itu sebaiknya dipelajari sebagai kumpulan tempat suci yang saling terkait, bukan sebagai satu bangunan utuh."
    },
    catatan: "Rentang tahun candi di Penanggungan bersifat perkiraan. Rencana pembangunannya masih diperdebatkan.",
    sumber: ["Laporan penelitian Gunung Penanggungan (rujukan umum)", "Sejarah Nasional Indonesia II", "Boechari, Melacak Sejarah Kuno Indonesia Lewat Prasasti"],
    kuis: {
      tanya: "Gunung apa yang dipenuhi candi dan petirtaan di Jawa Timur?",
      pilihan: ["Penanggungan", "Merapi", "Kelud"],
      benar: 0,
      penjelasan: "Gunung Penanggungan dipenuhi candi, petirtaan, dan tempat pertapaan dari abad ke-10 sampai ke-11."
    },
    keputusan: {
      peran: "Pendeta yang ingin mendirikan tempat pertapaan di lereng Penanggungan",
      situasi: "Kamu ingin membangun pertapaan di lereng gunung. Ada tempat dekat sumber air yang sudah dipakai warga, dan ada tempat yang lebih sepi di puncak.",
      pilihan: [
        { id: "a", teks: "Bangun di puncak yang paling sepi.", konsekuensi: "Skenario alternatif: tempat lebih tenang, tetapi sulit dijangkau pengikut." },
        { id: "b", teks: "Bangun dekat sumber air yang sudah dianggap suci.", konsekuensi: "Pertapaan mudah dijangkau dan menyatu dengan tradisi pemandian suci.", historis: true },
        { id: "c", teks: "Pindah ke istana dan tinggalkan gunung.", konsekuensi: "Skenario alternatif: dekat kekuasaan, tetapi tempat suci di gunung ditinggalkan." }
      ],
      hasilHistoris: "Lereng Penanggungan dipenuhi candi dan pemandian suci yang dibangun bertahap oleh berbagai kelompok."
    }
  },
  {
    id: "evt0-047",
    judul: "Kisah Panji dari Janggala dan Kadiri",
    tahun: "abad ke-12",
    mulai: 1100,
    akhir: 1200,
    lokasi: { nama: "Kediri, Jawa Timur", lat: -7.82, lng: 112.02, presisi: "kota" },
    kategori: "budaya",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/7/75/COLLECTIE_TROPENMUSEUM_Prins_Panji_in_een_hof_met_drie_vrouwen._TMnr_2110-1.jpg", alt: "Gambar Panji di taman bersama tiga perempuan", sumber: "Tropenmuseum via Wikimedia Commons · CC BY-SA 3.0" },
    ringkas: "Cerita percintaan pangeran Janggala dan putri Kadiri yang kemudian menyebar di banyak negeri Asia Tenggara.",
    cerita: {
      L1: "Cerita Panji berkisah tentang cinta antara pangeran dari Janggala dan putri dari Kadiri. Cerita ini diperkirakan berkembang pada abad ke-12 di Jawa Timur. Kemudian kisah ini menyebar ke berbagai negeri di Asia Tenggara dan menjadi sumber banyak pertunjukan. Tokoh-tokoh dalam cerita ini kemudian muncul dalam berbagai bentuk seni, mulai dari relief hingga pertunjukan.",
      L2: "Cerita Panji sering digambarkan dengan tokoh yang menyamar, perjalanan panjang, dan pertemuan yang tertunda. Tema ini menarik karena menggabungkan kisah cinta dengan unsur politik, sebab kedua kerajaan Janggala dan Kadiri memang pernah berselisih. Relief yang menggambarkan kisah Panji ditemukan di beberapa candi Jawa Timur. Dari situ para peneliti menduga cerita ini hidup dalam budaya istana dan dibagikan di luar lingkungan istana. Penyebarannya ke berbagai negeri menunjukkan bahwa cerita itu dapat disesuaikan dengan bahasa dan kebiasaan setempat. Karena itu, Panji menjadi salah satu warisan sastra Jawa Timur yang paling luas pengaruhnya. Cerita Panji juga menarik perhatian karena menampilkan tokoh perempuan dan laki-laki dengan peran yang cukup aktif dalam pengembaraan mereka. Ceritanya sering diulang dengan variasi nama dan latar, sesuai dengan tempat cerita itu dibawakan. Dalam pertunjukan, tokoh-tokoh Panji dikenal melalui topeng, tarian, dan gerak yang khas. Keragaman bentuk ini menunjukkan bahwa cerita dapat hidup lama karena terus disesuaikan dengan penonton. Dengan begitu, kisah Panji menjadi jembatan antara sastra istana dan budaya rakyat.",
      L3: "Hubungan antara cerita Panji dan peristiwa sejarah Janggala dan Kadiri masih diperdebatkan. Sebagian peneliti menganggap kisah ini mencerminkan ingatan tentang perselisihan dua kerajaan, sementara yang lain menilai kisah cinta itu hanya memakai latar sejarah sebagai bingkai cerita. Naskah tertua yang dikenal berasal dari abad-abad setelah masa cerita diperkirakan muncul, sehingga bentuk asli cerita sulit dipastikan. Penyebaran Panji ke Bali, Semenanjung Melayu, dan Thailand juga perlu dibaca dengan hati-hati, karena setiap wilayah mengolah cerita itu menurut tradisinya sendiri. Perbedaan versi ini justru memperlihatkan kekayaan budaya yang dapat berkembang dari satu kisah. Panji juga mengingatkan bahwa sejarah sering bercampur dengan kisah yang diceritakan ulang. Karena itu, pembaca perlu memisahkan apa yang berasal dari peristiwa, apa yang berasal dari tafsiran, dan apa yang berasal dari imajinasi cerita. Pertanyaan tentang asal cerita juga menimbulkan perbedaan pendapat. Sebagian peneliti menganggap bentuk awalnya berasal dari Jawa Timur, sedangkan yang lain menekankan pengaruh dari luar yang kemudian diolah secara lokal. Karena naskah dan relief yang tersedia tidak selalu sezaman, urutan perkembangannya belum dapat dibangun dengan pasti. Pengajaran tentang Panji sebaiknya menunjukkan perbedaan antara bukti tertulis, bukti pahatan, dan tradisi pertunjukan. Ketiganya memberi petunjuk yang berbeda, dan tidak semuanya berasal dari masa yang sama. Dengan memisahkan bukti, pembaca dapat memahami mengapa kisah ini sulit diurutkan secara kronologis, sekaligus menghargai peran cerita itu dalam kehidupan budaya."
    },
    catatan: "Hubungan kisah Panji dengan peristiwa Janggala dan Kadiri diperdebatkan. Naskah tertua muncul lebih muda dari masa ceritanya.",
    sumber: ["Relief Panji di candi Jawa Timur (rujukan umum)", "Sejarah Nasional Indonesia II", "Kajian sastra Panji (rujukan umum)"],
    kuis: {
      tanya: "Dari kerajaan mana putri dalam cerita Panji berasal?",
      pilihan: ["Kadiri", "Mataram", "Sriwijaya"],
      benar: 0,
      penjelasan: "Dalam cerita Panji, pangeran berasal dari Janggala dan putrinya dari Kadiri."
    },
    keputusan: {
      peran: "Pujangga istana yang diminta menyusun cerita untuk pertunjukan",
      situasi: "Raja ingin cerita yang menyatukan kisah cinta dan kenangan perselisihan. Kamu bisa menuliskan kisah yang sepenuhnya rekaan atau memakai latar kerajaan yang dikenal.",
      pilihan: [
        { id: "a", teks: "Tulis kisah rekaan tanpa latar kerajaan yang dikenal.", konsekuensi: "Skenario alternatif: cerita bebas, tetapi kurang terhubung dengan ingatan istana." },
        { id: "b", teks: "Pakai latar Janggala dan Kadiri agar penonton mengenali kerajaan mereka.", konsekuensi: "Cerita dikenal luas dan menyebar sebagai warisan sastra.", historis: true },
        { id: "c", teks: "Batalkan cerita karena tidak sesuai dengan sejarah resmi.", konsekuensi: "Skenario alternatif: sejarah resmi terjaga, tetapi karya budaya hilang." }
      ],
      hasilHistoris: "Cerita Panji dengan latar Janggala dan Kadiri berkembang dan menyebar ke berbagai negeri Asia Tenggara."
    }
  },
  {
    id: "evt0-048",
    judul: "Pedagang Gujarat dan Persia di pelabuhan Jawa",
    tahun: "abad ke-10–11",
    mulai: 950,
    akhir: 1100,
    lokasi: { nama: "Gresik, Jawa Timur", lat: -7.16, lng: 112.65, presisi: "kota" },
    kategori: "perdagangan",
    moda: "jong",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/0/01/Situs_Makam_Leran_%283%29.png", alt: "Situs makam kuno di Leran, Gresik", sumber: "Wikimedia Commons · domain publik" },
    ringkas: "Pedagang dari Gujarat dan Persia singgah di pelabuhan Jawa dan ikut membawa barang serta gagasan baru.",
    cerita: {
      L1: "Pada abad ke-10 dan ke-11, pedagang dari Gujarat dan Persia singgah di pelabuhan-pelabuhan Jawa. Mereka membawa barang seperti kain, manik-manik, dan barang logam, lalu membeli hasil bumi serta rempah. Kehadiran mereka menjadi bagian penting dari perdagangan lintas samudra. Kehadiran mereka menjadikan pelabuhan tempat bertemunya berbagai pedagang, dengan kebiasaan dan bahasa yang berbeda.",
      L2: "Pedagang asing biasanya datang dengan musim angin tertentu, sehingga mereka perlu menunggu di pelabuhan sampai angin berbalik. Selama menunggu, mereka berinteraksi dengan penduduk setempat, membeli kebutuhan, dan kadang tinggal beberapa bulan. Dalam kondisi seperti itu, pertukaran barang juga disertai pertukaran kebiasaan dan gagasan. Gresik dan Tuban menjadi tempat yang sering disebut sebagai pelabuhan penting di pesisir utara Jawa. Keberadaan pedagang asing membuat pelabuhan menjadi tempat bertemunya berbagai bahasa dan kepercayaan. Hubungan ini membantu menjelaskan mengapa kemudian banyak kota pesisir berkembang sebagai pusat perdagangan Islam. Pedagang asing biasanya membangun hubungan dengan syahbandar atau penguasa pelabuhan untuk memastikan barang mereka aman dan bea dapat dibayar dengan jelas. Pertemuan ini menuntut kesepakatan tentang harga, cara penimbangan, dan perlakuan terhadap kapal yang datang dari jauh. Selain barang, pedagang juga membawa cerita tentang negeri asal mereka, dan cerita itu dapat memperkaya pengetahuan penduduk pelabuhan. Hubungan yang baik membuat pelabuhan tetap menarik bagi kapal yang mencari tempat singgah. Karena itu, aturan pelabuhan menjadi bagian penting dalam menjaga perdagangan tetap berjalan.",
      L3: "Sumber tentang pedagang Gujarat dan Persia di Jawa pada abad ke-10 dan ke-11 relatif terbatas, sehingga sebagian gambaran harus dibangun dari berita dagang dan jejak barang. Peneliti perlu berhati-hati agar tidak membesar-besarkan peran satu kelompok pedagang. Kehadiran pedagang asing tidak selalu berarti mereka menetap atau memegang kekuasaan di pelabuhan. Sebagian mungkin hanya singgah dan pergi mengikuti angin. Penelitian tentang hubungan ini sering dikaitkan dengan perkembangan Islam di pesisir, tetapi hubungan langsung antara perdagangan dan penyebaran agama perlu dibuktikan dengan lebih banyak bukti. Perbandingan dengan Barus dan Lobu Tua di Sumatra juga menunjukkan bahwa pedagang asing sering membangun jaringan yang berpusat di beberapa titik. Karena itu, pelabuhan Jawa perlu dilihat sebagai bagian dari jaringan laut yang lebih luas, bukan sebagai tempat yang berdiri sendiri. Sumber yang mencatat pedagang asing sering berasal dari pihak yang berkepentingan, sehingga gambaran tentang mereka dapat dipengaruhi oleh sudut pandang penulis. Catatan dagang biasanya menekankan barang dan keuntungan, bukan kehidupan sehari-hari pedagang. Oleh karena itu, peneliti perlu menggabungkan catatan asing dengan temuan barang seperti pecahan keramik dan manik-manik. Gabungan itu membantu melihat siapa yang benar-benar hadir di pelabuhan dan barang apa yang berpindah tangan. Pembaca juga perlu menyadari bahwa tidak semua pedagang asing menetap, sehingga jejak kehadiran mereka sering tampak singkat dan tersebar. Dengan kehati-hatian seperti itu, peran pedagang Gujarat dan Persia dapat digambarkan secara lebih seimbang."
    },
    catatan: "Peran pedagang asing dan kaitannya dengan penyebaran agama masih perlu bukti lebih banyak.",
    sumber: ["Jan Wisseman Christie, Javanese Markets and the Asian Sea Trade Boom (1998)", "M.C. Ricklefs, Sejarah Indonesia Modern", "Sejarah Nasional Indonesia III"],
    kuis: {
      tanya: "Dari mana pedagang yang singgah di pelabuhan Jawa pada abad ke-10 dan ke-11?",
      pilihan: ["Gujarat dan Persia", "Mesir dan Yunani", "Jepang dan Korea"],
      benar: 0,
      penjelasan: "Pedagang dari Gujarat dan Persia termasuk yang singgah di pelabuhan Jawa dalam perdagangan lintas samudra."
    },
    keputusan: {
      peran: "Syahbandar pelabuhan Gresik",
      situasi: "Pedagang Gujarat meminta tempat tinggal sementara sampai angin berubah. Penduduk setempat khawatir kehadiran mereka akan mengganggu kehidupan desa.",
      pilihan: [
        { id: "a", teks: "Larang pedagang asing tinggal di pelabuhan.", konsekuensi: "Skenario alternatif: desa tenang, tetapi pelabuhan kehilangan pembeli." },
        { id: "b", teks: "Sediakan tempat tinggal sementara dengan aturan yang jelas.", konsekuensi: "Pedagang nyaman, dan pelabuhan tetap ramai.", historis: true },
        { id: "c", teks: "Usir semua pedagang yang menunggu angin.", konsekuensi: "Skenario alternatif: pelabuhan aman, tetapi jaringan dagang terputus." }
      ],
      hasilHistoris: "Pedagang asing dari Gujarat dan Persia singgah di pelabuhan Jawa dan ikut membentuk jaringan perdagangan pesisir."
    }
  },
  {
    id: "evt0-049",
    judul: "Utusan Sanfoqi datang ke istana Song",
    tahun: "abad ke-10–11",
    mulai: 960,
    akhir: 1080,
    lokasi: { nama: "Kaifeng, ibu kota Dinasti Song (Tiongkok)", lat: 34.8, lng: 114.3, presisi: "kota" },
    kategori: "diplomasi",
    moda: "jong",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/9/90/Song_Taizu.jpg", alt: "Potret Kaisar Taizu, pendiri Dinasti Song", sumber: "Wikimedia Commons · domain publik" },
    ringkas: "Utusan Sanfoqi, nama Tiongkok untuk Sriwijaya, beberapa kali datang ke istana Song untuk menjalin hubungan dagang dan diplomatik.",
    cerita: {
      L1: "Dalam catatan Dinasti Song, utusan dari Sanfoqi beberapa kali datang ke ibu kota Tiongkok pada abad ke-10 dan ke-11. Sanfoqi adalah nama yang dipakai orang Tiongkok untuk Sriwijaya. Kunjungan itu membawa hadiah dan permintaan untuk mempertahankan hubungan dagang. Setiap kunjungan dicatat dengan cermat dalam sejarah dinasti, sehingga catatan itu menjadi salah satu sumber penting untuk hubungan Nusantara dan Tiongkok.",
      L2: "Setiap kunjungan utusan biasanya disertai hadiah seperti barang-barang berharga dari Nusantara, lalu dibalas dengan hadiah dari kaisar. Hubungan ini penting bagi kedua pihak. Sanfoqi mendapat pengakuan resmi yang membantu kapalnya berdagang di pelabuhan Tiongkok, sementara Tiongkok memperoleh barang-barang langka. Dalam tata hubungan kerajaan Tiongkok, kedatangan utusan dicatat sebagai bentuk pengakuan terhadap kedudukan negeri tersebut. Karena itu, catatan utusan juga menjadi sumber penting untuk mengetahui siapa yang memegang kekuasaan di Sriwijaya pada masa tertentu. Hubungan ini berlangsung cukup lama, meskipun frekuensinya berubah sesuai situasi politik di kedua negeri. Kedatangan utusan juga menjadi kesempatan untuk memperdagangkan barang yang tidak mudah diperoleh di Tiongkok, seperti rempah, kayu harum, dan barang-barang langka dari selatan. Pertukaran itu memperkuat jaringan dagang yang tidak hanya bergantung pada pelayaran pedagang biasa. Sebagian hadiah diberikan dalam bentuk barang berharga, sementara balasan dari kaisar sering berupa kain, uang, atau gelar kehormatan. Dengan demikian, hubungan diplomatik dan ekonomi berjalan bersama, dan sering sulit dipisahkan.",
      L3: "Catatan Dinasti Song adalah sumber penting, tetapi perlu dibaca dengan cara yang hati-hati. Catatan itu ditulis dari sudut pandang istana Tiongkok, sehingga kedatangan utusan kadang digambarkan sebagai bentuk tunduk, padahal hubungan sebenarnya bisa lebih seimbang. Nama Sanfoqi juga tidak selalu merujuk pada satu kerajaan secara tetap, karena dalam sumber Tiongkok nama itu dapat mencakup pusat-pusat pelabuhan di sekitar selat. Karena itu, peneliti harus memeriksa setiap catatan dan membandingkannya dengan sumber lain. Perbedaan jumlah dan tanggal kunjungan antara berbagai terbitan juga perlu diperhatikan. Hubungan diplomatik semacam ini memperlihatkan bahwa perdagangan laut bergantung pada pengakuan politik. Pelabuhan yang mendapat pengakuan dapat menjalankan perdagangan dengan lebih mudah, sehingga kunjungan utusan memiliki arti ekonomi yang nyata. Namun semua itu harus dipahami sebagai gambaran dari satu pihak yang mencatat, bukan seluruh kenyataan hubungan kedua negeri. Pembacaan catatan Tiongkok perlu memperhatikan pola bahasa yang dipakai istana, karena istilah seperti upeti sering digunakan untuk menggambarkan hubungan yang sebenarnya lebih bersifat perdagangan. Peneliti yang membandingkan catatan Tiongkok dengan sumber Arab dan Nusantara dapat melihat bagian mana yang saling mendukung dan bagian mana yang berbeda. Perbedaan itu bukan kesalahan, melainkan petunjuk tentang kepentingan masing-masing pihak. Dalam pengajaran, pelajar sebaiknya diajak memahami bahwa satu jenis catatan tidak cukup untuk menggambarkan seluruh hubungan antarnegara pada masa itu."
    },
    catatan: "Nama Sanfoqi dalam sumber Tiongkok dapat merujuk pada kawasan pelabuhan yang lebih luas. Tanggal kunjungan bervariasi antarterbitan.",
    sumber: ["Sejarah Dinasti Song (Song Shi)", "George Coedès, The Indianized States of Southeast Asia", "Sejarah Nasional Indonesia II"],
    kuis: {
      tanya: "Nama apa yang dipakai orang Tiongkok untuk Sriwijaya?",
      pilihan: ["Sanfoqi", "Shepo", "Chenla"],
      benar: 0,
      penjelasan: "Sanfoqi adalah nama yang dipakai orang Tiongkok untuk Sriwijaya. Shepo adalah nama yang dipakai untuk Jawa."
    },
    keputusan: {
      peran: "Utusan Sanfoqi yang akan berangkat ke ibu kota Tiongkok",
      situasi: "Kamu membawa hadiah dan surat untuk kaisar. Perjalanan panjang dan biayanya besar, sementara pelabuhan di rumah sedang menghadapi persaingan.",
      pilihan: [
        { id: "a", teks: "Batalkan perjalanan agar biaya bisa dipakai untuk pelabuhan.", konsekuensi: "Skenario alternatif: biaya hemat, tetapi pengakuan resmi tidak diperoleh." },
        { id: "b", teks: "Berangkat dengan hadiah dan surat resmi untuk menjaga hubungan dagang.", konsekuensi: "Hubungan diplomatik terjaga dan kapal dagang mendapat kemudahan di Tiongkok.", historis: true },
        { id: "c", teks: "Kirim hadiah saja tanpa membawa surat resmi.", konsekuensi: "Skenario alternatif: beban lebih ringan, tetapi kedudukan resmi tidak tercatat." }
      ],
      hasilHistoris: "Utusan Sanfoqi beberapa kali datang ke istana Song dan kunjungannya dicatat dalam sejarah Tiongkok."
    }
  },
  {
    id: "evt0-050",
    judul: "Kakawin Ramayana dalam bahasa Jawa Kuno",
    tahun: "diperkirakan abad ke-9–10",
    mulai: 850,
    akhir: 1000,
    lokasi: { nama: "Jawa Tengah dan Jawa Timur (perkiraan)", lat: -7.6, lng: 111.5, presisi: "kawasan" },
    kategori: "budaya",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/6/63/Kakawin_ramayana_Or_14022_f2-4.jpg", alt: "Halaman naskah Kakawin Ramayana", sumber: "Wikimedia Commons · domain publik" },
    ringkas: "Kisah Ramayana digubah dalam bentuk kakawin Jawa Kuno dan menjadi salah satu karya sastra awal di Jawa.",
    cerita: {
      L1: "Kakawin Ramayana adalah versi Jawa Kuno dari kisah Ramayana yang berasal dari India. Karya ini diperkirakan digubah pada abad ke-9 atau ke-10. Ia menjadi salah satu bukti bahwa cerita India sudah dikenal dan diolah oleh pujangga Jawa sejak lama. Versi Jawa ini menunjukkan bagaimana cerita dari luar diolah sesuai kebiasaan dan bahasa masyarakat setempat.",
      L2: "Kakawin Ramayana disusun dalam bentuk puisi panjang dengan aturan irama yang ketat. Pujangga Jawa tidak hanya menerjemahkan kisah itu, tetapi juga menambahkan gambaran alam dan kehidupan di Jawa. Kisah Rama, Sita, dan Rahwana dihadirkan dengan cara yang dekat dengan pembaca lokal. Karya seperti ini biasanya dibacakan di lingkungan istana dan pertemuan keagamaan. Pengaruhnya tampak dalam relief candi yang juga menggambarkan kisah Ramayana. Dengan demikian, kakawin menjadi bagian dari tradisi sastra dan seni yang saling melengkapi. Bentuk puisi ini kemudian menjadi model bagi karya-karya Jawa Kuno lainnya. Penyadur juga kemungkinan memilih bagian tertentu dari Ramayana yang sesuai dengan kebutuhan istana atau pertunjukan. Adegan pengasingan, perjalanan, dan pertempuran sering menjadi pusat cerita karena mudah dibawakan di depan banyak penonton. Dalam bentuk kakawin, kisah itu juga dapat dibaca perlahan oleh pejabat dan pendeta yang ingin memahami nilai moral di dalamnya. Pilihan semacam ini membuat kakawin tidak sekadar salinan, tetapi karya yang menunjukkan selera dan kepentingan penyadurnya. Karena itu, Ramayana Jawa sering dipelajari sebagai bagian dari sejarah selera budaya.",
      L3: "Penanggalan Kakawin Ramayana masih diperdebatkan karena naskah yang tersedia berasal dari salinan yang lebih muda. Para filolog membandingkan berbagai salinan untuk menyusun teks yang dianggap paling mendekati aslinya. Perbedaan bacaan kecil dapat memengaruhi pemahaman terhadap bait tertentu. Hubungan kakawin ini dengan Ramayana versi India juga perlu dibaca dengan hati-hati, karena penyadur Jawa sering mengubah urutan adegan dan menambahkan detail lokal. Dengan demikian, kakawin bukan sekadar terjemahan, melainkan karya baru yang berakar pada cerita asli. Karya ini juga memperlihatkan bagaimana bahasa Jawa Kuno dapat mengungkapkan gagasan yang rumit tentang kewajiban, cinta, dan kesetiaan. Banyak peneliti menilai bahwa kakawin Ramayana penting untuk memahami perkembangan sastra Jawa sebelum masa Kadiri dan Singhasari. Namun tanggal dan asal penyusunannya tetap menjadi perkiraan, sehingga pembaca perlu membedakan antara bukti langsung dan penafsiran. Hubungan antara kakawin Ramayana dan relief Ramayana di candi tidak selalu jelas, karena tidak setiap relief mengikuti teks yang sama. Pemahat dapat memakai cerita lisan, gambaran dari pertunjukan, atau versi lain yang tidak lagi tersedia. Karena itu peneliti harus berhati-hati ketika menyamakan adegan di relief dengan bait tertentu dalam kakawin. Penelitian lebih lanjut terhadap naskah dan relief dapat membantu menjelaskan keterkaitan ini. Sampai saat itu, Ramayana Jawa dapat dipelajari sebagai contoh bagaimana satu kisah hidup dalam bentuk yang berbeda-beda sekaligus."
    },
    catatan: "Tanggal penyusunan dan naskah tertua belum pasti. Teks yang ada adalah salinan yang lebih muda.",
    sumber: ["Kakawin Ramayana (salinan naskah Jawa Kuno)", "P.J. Zoetmulder, Kalangwan: Sastra Jawa Kuno Selayang Pandang", "Sheldon Pollock, The Language of the Gods in the World of Men"],
    kuis: {
      tanya: "Dalam bentuk apa Ramayana disusun di Jawa?",
      pilihan: ["Kakawin Jawa Kuno", "Syair Melayu", "Hikayat Aceh"],
      benar: 0,
      penjelasan: "Ramayana di Jawa disusun dalam bentuk kakawin, yaitu puisi panjang bahasa Jawa Kuno."
    },
    keputusan: {
      peran: "Pujangga istana yang diminta menyadur Ramayana",
      situasi: "Raja ingin kisah Ramayana dapat dipahami oleh pejabat dan pendeta di istana. Naskah asli berbahasa Sanskerta dianggap terlalu panjang.",
      pilihan: [
        { id: "a", teks: "Salin naskah Sanskerta apa adanya tanpa perubahan.", konsekuensi: "Skenario alternatif: kesetiaan pada teks terjaga, tetapi hanya sedikit yang memahaminya." },
        { id: "b", teks: "Sadur ke dalam kakawin Jawa Kuno dengan menambahkan gambaran lokal.", konsekuensi: "Kisah dikenal luas di istana dan menjadi model sastra Jawa Kuno.", historis: true },
        { id: "c", teks: "Ganti tokoh-tokohnya dengan nama raja Jawa.", konsekuensi: "Skenario alternatif: terasa dekat, tetapi hubungan dengan kisah asli terputus." }
      ],
      hasilHistoris: "Ramayana disadur dalam bentuk kakawin Jawa Kuno dan kisahnya juga dipahatkan di relief candi."
    }
  },
];
