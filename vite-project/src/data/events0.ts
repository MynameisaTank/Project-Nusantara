import type { Era, SejarahEvent } from "../types";
import { EVENTS_MELAYU_0 } from "./eventsMelayuA";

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
  {
    id: "evt0-051",
    judul: "Panai dan candi-candi bata di Padang Lawas",
    tahun: "abad ke-11–13",
    mulai: 1025,
    akhir: 1200,
    lokasi: { nama: "Portibi, Padang Lawas Utara, Sumatra Utara", lat: 1.5, lng: 99.73, presisi: "situs" },
    kategori: "agama",
    penting: true,
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Candi_Bahal_mirza_baihaqie.jpg/960px-Candi_Bahal_mirza_baihaqie.jpg", alt: "Petugas membersihkan halaman Candi Bahal III di Padang Lawas", sumber: "Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Negeri Panai yang disebut dalam prasasti Chola meninggalkan kompleks candi bata Buddha esoterik di dataran Padang Lawas.",
    cerita: {
      L1: "Panai adalah negeri di dataran Padang Lawas, Sumatra Utara, yang disebut dalam prasasti Raja Rajendra Chola tahun 1030 sebagai salah satu negeri yang diserang armada Chola. Di daerah itu berdiri banyak candi bata yang disebut biaro oleh penduduk, seperti Bahal I, II, dan III. Candi-candi itu memperlihatkan pemujaan Buddha aliran esoterik pada abad ke-11 sampai ke-13.",
      L2: "Padang Lawas adalah dataran luas berpadang rumput di pedalaman Sumatra Utara, dialiri Sungai Barumun dan Sungai Pane yang mengalir ke Selat Malaka. Letaknya strategis, karena menghubungkan pantai timur dengan jalur darat menuju pantai barat, tempat pelabuhan Barus yang terkenal dengan kapur barus. Prasasti Tanjore, yang dipahat atas perintah Rajendra Chola dari India selatan pada 1030, mendaftar negeri-negeri yang ditaklukkan dalam serangan ke wilayah Sriwijaya tahun 1025. Salah satunya Pannai, yang digambarkan memiliki tempat mandi berair. Para ahli menyamakan Pannai dengan Panai di Padang Lawas, nama yang masih bertahan pada Sungai Pane. Nama Pane juga tercantum dalam Negarakertagama tahun 1365 sebagai salah satu negeri di Sumatra. Di sepanjang sungai-sungai itu terdapat belasan kompleks candi bata. Yang paling terkenal adalah Biaro Bahal I, II, dan III di Kecamatan Padang Bolak. Bahal I memiliki candi induk berhias pahatan singa dan tokoh-tokoh penari, dikelilingi pagar bata dengan gerbang. Di Bahal II pernah ditemukan arca Heruka, dewa esoterik yang digambarkan menari di atas jenazah. Temuan itu menunjukkan bahwa penghuni Padang Lawas menganut Buddha Wajrayana, aliran yang mementingkan mantra, upacara rahasia, dan pemujaan dewa-dewa berwajah garang. Di daerah ini juga ditemukan arca perunggu Lokanatha dari Gunung Tua dengan tulisan Melayu Kuno dari awal abad ke-11, yang menyebut nama pandai logam pembuatnya. Prasasti-prasasti pendek lain dari situs Si Pamutung dan tempat-tempat lain menunjukkan bahwa kegiatan di kompleks candi berlanjut sampai abad ke-13 dan ke-14. Para penguasa Panai tampaknya hidup dari perdagangan hasil hutan dan emas dari pedalaman Sumatra. Dataran Padang Lawas yang kering dan berumput juga membuat bangunan bata di sana tampak menonjol dari kejauhan. Bata dipakai karena batu andesit sulit didapat, berbeda dengan candi-candi di Jawa Tengah. Kompleks-kompleks candi itu biasanya dikelilingi pagar bata berbentuk persegi, dengan satu gerbang utama yang menghadap ke arah tertentu. Penduduk setempat menyebut setiap kompleks dengan nama biaro, kata yang berasal dari wihara.",
      L3: "Candi-candi Padang Lawas mulai diteliti secara serius oleh F.M. Schnitger pada 1930-an. Ia menggali beberapa biaro dan menerbitkan hasilnya dalam buku tentang arkeologi Sumatra Hindu pada 1937. Schnitger menekankan kekhasan aliran esoterik di Padang Lawas dan menghubungkannya dengan pengaruh dari India timur dan Tibet. Sesudah itu penelitian lama terhenti, sampai tim gabungan Indonesia dan Prancis, termasuk Daniel Perret dan para arkeolog dari Pusat Penelitian Arkeologi Nasional, melakukan survei dan penggalian pada awal abad ke-21. Penelitian baru itu memperlihatkan bahwa kompleks Padang Lawas jauh lebih luas daripada dugaan awal, dan bahwa kegiatan di sana berlangsung dari sekitar abad ke-11 sampai ke-14. Ada beberapa perdebatan penting. Yang pertama menyangkut penyamaan Pannai dalam Prasasti Tanjore dengan Panai di Padang Lawas. Kemiripan nama dan letak di jalur dagang membuat penyamaan itu umum diterima, tetapi belum ada temuan di Padang Lawas yang bertanggal sezaman dengan serangan Chola tahun 1025. Sebagian peneliti menduga Panai yang diserang Chola berada di pantai, di muara Sungai Barumun atau Pane, sedangkan candi-candi di pedalaman baru dibangun sesudahnya. Perdebatan kedua menyangkut hubungan Panai dengan Sriwijaya dan Malayu. Prasasti Tanjore menempatkan Panai di antara negeri-negeri dalam lingkup Sriwijaya. Setelah serangan Chola melemahkan pusat di Palembang, negeri-negeri seperti Panai mungkin tumbuh lebih mandiri. Pada abad ke-13, Padang Lawas tampaknya berhubungan erat dengan Malayu di Jambi dan Dharmasraya. Pertanyaan ketiga menyangkut tanggal arca Lokanatha dari Gunung Tua. Tulisannya sudah aus, dan angka tahunnya dibaca berbeda oleh para ahli, sehingga ada yang menyebut 1024 dan ada yang menyebut tahun lain pada pertengahan abad ke-11. Ciri esoterik Padang Lawas juga mengundang tafsiran. Arca-arca dewa garang dan tempat upacara terbuka di sana sering dibandingkan dengan praktik di Benggala dan Tibet, dan sebagian peneliti melihatnya sebagai bukti hubungan langsung para biksu Sumatra dengan biara-biara di India timur. Namun hubungan itu bisa juga melalui Jawa atau pusat-pusat Melayu lain. Yang jelas, Padang Lawas menunjukkan bahwa setelah masa kejayaan Sriwijaya, pedalaman Sumatra tetap menjadi pusat agama dan perdagangan yang hidup. Kompleks candinya kini dilindungi sebagai cagar budaya, tetapi masih banyak gundukan bata yang belum digali, sehingga sejarah Panai kemungkinan masih akan bertambah. Penamaan arca dan bangunan di Padang Lawas juga masih terus diperiksa. Banyak arca sudah dipindahkan ke museum di Medan dan Jakarta sejak masa kolonial, sehingga hubungan antara arca dan biaro asalnya tidak selalu tercatat. Sebagian benda bahkan hilang atau rusak. Para peneliti kini mencoba menyusun kembali hubungan itu dari catatan lama, foto-foto Schnitger, dan laporan penggalian. Setiap penggalian baru di sana berpeluang mengubah cara kita memahami Sumatra setelah masa Sriwijaya.",
    },
    catatan: "Penyamaan Pannai dalam Prasasti Tanjore dengan Panai di Padang Lawas umum diterima tetapi belum dibuktikan dengan temuan sezaman. Angka tahun pada arca Lokanatha dari Gunung Tua dibaca berbeda-beda.",
    sumber: ["Prasasti Tanjore dari Rajendra Chola (1030)", "F.M. Schnitger, The Archaeology of Hindoo Sumatra (1937)", "Daniel Perret dkk., Padang Lawas: Sejarah dan Arkeologi (terbitan penelitian Indonesia–Prancis)", "Negarakertagama (1365)"],
    kuis: {
      tanya: "Aliran agama Buddha apa yang terlihat dari temuan arca Heruka di Biaro Bahal II?",
      pilihan: ["Buddha esoterik atau Wajrayana", "Buddha Zen dari Jepang", "Hindu pemuja Wisnu"],
      benar: 0,
      penjelasan: "Heruka adalah dewa esoterik yang digambarkan menari di atas jenazah, sehingga temuannya menunjukkan aliran Wajrayana di Padang Lawas."
    },
    keputusan: {
      peran: "Penguasa Panai setelah serangan Chola",
      situasi: "Armada Chola sudah pergi, dan pusat Sriwijaya di Palembang melemah. Pedagang emas dan kapur barus masih melewati lembah sungaimu.",
      pilihan: [
        { id: "a", teks: "Kuasai jalur dagang antara pantai timur dan barat, lalu bangun kompleks candi untuk para biksu.", konsekuensi: "Panai tumbuh sebagai pusat agama dan dagang di pedalaman, meninggalkan banyak biaro bata.", historis: true },
        { id: "b", teks: "Tetap tunduk penuh kepada Palembang dan mengirim semua hasil ke sana.", konsekuensi: "Skenario alternatif: hubungan lama terjaga, tetapi peluang tumbuh mandiri hilang." },
        { id: "c", teks: "Mendekati Chola dan meminta perlindungan mereka.", konsekuensi: "Skenario alternatif: kamu mendapat sekutu kuat, tetapi pusatnya sangat jauh di India." }
      ],
      hasilHistoris: "Setelah serangan Chola, Padang Lawas berkembang dengan kompleks-kompleks candi Buddha esoterik yang bertahan sampai abad ke-14."
    }
  },
  {
    id: "evt0-052",
    judul: "Lamuri, pelabuhan di ujung utara Sumatra",
    tahun: "abad ke-9–12",
    mulai: 850,
    akhir: 1200,
    lokasi: { nama: "Lamreh, Krueng Raya, Aceh Besar", lat: 5.6, lng: 95.53, presisi: "kawasan" },
    kategori: "perdagangan",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/aa/Avalokiteshvara_head_Aceh_Srivijaya_3.JPG/960px-Avalokiteshvara_head_Aceh_Srivijaya_3.JPG", alt: "Kepala arca Awalokiteswara dari Aceh, abad ke-9", sumber: "Wikimedia Commons · CC BY-SA 3.0" },
    ringkas: "Pelabuhan di ujung Sumatra yang disebut Rami oleh penulis Arab dan Ilamuridesam dalam prasasti Chola.",
    cerita: {
      L1: "Lamuri adalah pelabuhan di ujung utara Sumatra, di daerah Aceh Besar sekarang. Para penulis Arab abad ke-9 menyebutnya Rami, pulau yang kaya kapur barus dan gajah. Prasasti Chola tahun 1030 menyebutnya Ilamuridesam. Letaknya di pintu masuk Selat Malaka membuat Lamuri menjadi tempat singgah pertama bagi kapal-kapal yang datang dari India dan Arab.",
      L2: "Kapal yang menyeberangi Teluk Benggala dari India atau Sri Lanka biasanya pertama kali melihat daratan Sumatra di ujung utaranya. Karena itu pelabuhan di daerah Aceh menjadi tempat penting untuk mengisi air, memperbaiki kapal, dan menunggu angin sebelum masuk ke Selat Malaka. Ibnu Khurdadhbih, penulis geografi Arab dari sekitar 850, menyebut pulau Rami yang menghasilkan kapur barus, kayu sapan, dan bambu, serta dihuni gajah dan badak. Penulis-penulis lain sesudahnya juga menyebut Rami atau Ramni. Prasasti Tanjore tahun 1030 memasukkan Ilamuridesam ke dalam daftar negeri yang diserang Rajendra Chola, dengan julukan negeri yang gagah dalam perang. Catatan Tiongkok abad ke-13 menyebutnya Lanwuli. Di Lamreh, dekat Teluk Krueng Raya, para arkeolog menemukan sisa permukiman, pecahan keramik Tiongkok dari berbagai masa, dan banyak nisan kuno. Dari Aceh juga berasal kepala arca Awalokiteswara dari batu yang kini disimpan di Museum Nasional, dengan arca kecil Buddha Amitabha di mahkotanya. Arca itu menunjukkan bahwa sebelum Islam berkembang, agama Buddha juga dianut di ujung utara Sumatra.",
      L3: "Sejarah Lamuri disusun dari potongan sumber yang ditulis dalam berbagai bahasa: Arab, Tamil, Tionghoa, dan kemudian Melayu serta Portugis. Setiap sumber memakai nama yang berbeda, sehingga para ahli harus memastikan bahwa semuanya menunjuk tempat yang sama. Penyamaan Rami, Ilamuridesam, dan Lanwuli dengan Lamuri umum diterima karena kemiripan bunyi dan letaknya di ujung Sumatra, tetapi tetap mengandung ketidakpastian. Penelitian arkeologi di Lamreh sejak awal abad ke-21, termasuk oleh Edmund Edwards McKinnon dan tim dari Aceh, menemukan keramik dari abad ke-11 sampai ke-15 dan kompleks makam Islam awal. Karena itu banyak temuan di Lamreh berasal dari masa yang lebih muda daripada sumber Arab abad ke-9. Bisa jadi pusat Lamuri berpindah-pindah di sepanjang pesisir, atau situs yang lebih tua belum ditemukan. Asal kepala Awalokiteswara juga tidak tercatat rinci, sehingga tidak dapat dipastikan dari situs mana di Aceh arca itu berasal. Pada abad ke-13 dan ke-14, Lamuri menjadi salah satu pelabuhan Islam awal di Sumatra, bersama Samudra Pasai, dan kemudian menjadi bagian dari Kesultanan Aceh. Perjalanan sejarah ini memperlihatkan bagaimana satu pelabuhan dapat melewati masa Buddha, masa serangan Chola, dan masa Islam. Erosi pantai dan pembangunan kini mengancam situs-situs di Lamreh, sehingga penelitian dan perlindungan menjadi semakin mendesak. Penelitian bersama dengan masyarakat setempat juga penting, karena banyak temuan pertama kali dikenali oleh penduduk desa.",
    },
    catatan: "Penyamaan nama Rami, Ilamuridesam, dan Lanwuli dengan Lamuri umum diterima tetapi berdasarkan kemiripan bunyi dan letak. Temuan arkeologi di Lamreh kebanyakan lebih muda dari abad ke-11.",
    sumber: ["Ibnu Khurdadhbih, Kitab al-Masalik wa al-Mamalik (sekitar 850)", "Prasasti Tanjore dari Rajendra Chola (1030)", "E. Edwards McKinnon, kajian arkeologi Lamreh dan Lamuri"],
    kuis: {
      tanya: "Dengan nama apa para penulis Arab abad ke-9 menyebut daerah Lamuri?",
      pilihan: ["Rami atau Ramni", "Zabaj", "Qanbalu"],
      benar: 0,
      penjelasan: "Ibnu Khurdadhbih dan penulis Arab lain menyebut pulau Rami atau Ramni yang kaya kapur barus dan gajah."
    },
    keputusan: {
      peran: "Syahbandar di pelabuhan Lamuri",
      situasi: "Kapal-kapal dari India dan Arab tiba dalam keadaan rusak setelah menyeberangi Teluk Benggala. Mereka butuh air, kayu, dan perbaikan.",
      pilihan: [
        { id: "a", teks: "Sediakan air, kayu, dan tempat memperbaiki kapal dengan bayaran yang wajar.", konsekuensi: "Lamuri menjadi tempat singgah pertama yang ramai bagi kapal-kapal dari barat.", historis: true },
        { id: "b", teks: "Tarik bea yang sangat tinggi karena kapal-kapal itu tidak punya pilihan.", konsekuensi: "Skenario alternatif: kas cepat penuh, tetapi nakhoda mencari tempat singgah lain." },
        { id: "c", teks: "Tolak kapal asing agar penduduk tidak terganggu.", konsekuensi: "Skenario alternatif: kehidupan tenang, tetapi pelabuhan kehilangan peran di jalur dagang." }
      ],
      hasilHistoris: "Lamuri berkembang sebagai pelabuhan singgah di ujung Sumatra dan tercatat dalam sumber Arab, Tamil, dan Tionghoa."
    }
  },
  {
    id: "evt0-053",
    judul: "Virarajendra Chola mengembalikan Kadaram kepada rajanya",
    tahun: "sekitar 1068",
    mulai: 1068,
    akhir: 1070,
    lokasi: { nama: "Kadaram (Kedah), Semenanjung Melayu", lat: 5.65, lng: 100.5, presisi: "kawasan" },
    kategori: "perang",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Coin_of_Virarajendra_Chola.jpg/960px-Coin_of_Virarajendra_Chola.jpg", alt: "Koin emas Raja Virarajendra Chola dari abad ke-11", sumber: "Wikimedia Commons · domain publik" },
    ringkas: "Prasasti Chola menyebut Virarajendra menaklukkan Kadaram lalu menyerahkannya kembali kepada raja yang meminta bantuannya.",
    cerita: {
      L1: "Sekitar 1068, empat puluh tahun setelah serangan besar Rajendra Chola, armada Chola kembali datang ke Asia Tenggara. Prasasti Raja Virarajendra menyebut bahwa ia menaklukkan Kadaram, yaitu Kedah, lalu menyerahkannya kembali kepada rajanya yang datang meminta perlindungan. Peristiwa ini menunjukkan bahwa Chola kadang ikut campur dalam pertikaian di wilayah Sriwijaya.",
      L2: "Virarajendra memerintah Kerajaan Chola di India selatan sekitar 1063 sampai 1070. Prasasti-prasastinya biasanya diawali dengan daftar kemenangan raja, yang disebut meykirti. Salah satu bagian menyebut bahwa pada tahun ketujuh pemerintahannya ia menaklukkan Kadaram demi seorang raja yang datang mencari bantuan dan perlindungan, lalu menyerahkan negeri itu kepadanya. Kalimat ini singkat, tetapi isinya jelas: Chola tidak datang untuk menduduki Kedah, melainkan untuk membantu satu pihak dalam perebutan kekuasaan. Siapa raja yang meminta bantuan itu tidak disebutkan. Kedah saat itu adalah pelabuhan penting di pantai barat Semenanjung dan bagian dari jaringan Sriwijaya. Setelah serangan Rajendra Chola pada 1025, hubungan antara Chola dan Sriwijaya tidak selalu bermusuhan. Pedagang Tamil terus berdagang di pelabuhan-pelabuhan Asia Tenggara, dan raja Sriwijaya bahkan tetap mendukung wihara di Nagapattinam yang berada di wilayah Chola. Campur tangan Virarajendra memperlihatkan hubungan yang rumit antara persaingan, perdagangan, dan persekutuan di kawasan Teluk Benggala. Bagi para penguasa di Asia Tenggara, Chola adalah tetangga yang kuat di seberang laut, yang bisa menjadi musuh, mitra dagang, atau sekutu dalam perebutan takhta.",
      L3: "Bagian prasasti Virarajendra tentang Kadaram dibahas oleh K.A. Nilakanta Sastri dalam sejarah Chola yang ia tulis pada 1930-an. Ia menafsirkannya sebagai campur tangan dalam perang saudara di Sriwijaya, ketika seorang pangeran atau penguasa daerah meminta bantuan Chola untuk merebut atau mempertahankan takhta. Tafsiran ini masih banyak diikuti, tetapi sumbernya hanya satu, sehingga rinciannya tidak dapat diperiksa. Sebagian sejarawan juga mengingatkan bahwa daftar kemenangan raja-raja Chola cenderung membesar-besarkan. Bisa jadi yang terjadi hanyalah pengiriman pasukan kecil atau armada dagang bersenjata, bukan serangan besar seperti tahun 1025. Sumber Tiongkok memberi sudut pandang yang menarik. Catatan Dinasti Song pada masa itu bahkan menganggap Chola berada di bawah Sanfoqi atau Sriwijaya, sebuah salah paham yang mungkin berasal dari keterangan para utusan Sriwijaya. Keterangan ini menunjukkan bahwa setiap pihak menceritakan hubungan antarnegeri sesuai kepentingannya. Penelitian arkeologi di Lembah Bujang menemukan keramik dan benda-benda dari abad ke-11, tetapi belum ada bukti langsung tentang kehadiran pasukan Chola. Peristiwa 1068 tetap penting karena memperlihatkan bahwa setelah 1025, Sriwijaya tidak lagi mampu mengendalikan semua pelabuhannya sendiri, dan kekuatan dari luar dapat dipanggil untuk menentukan siapa yang berkuasa. Pada akhir abad ke-11, hubungan Chola dan Sriwijaya kembali tampak bersahabat, ketika Raja Kulottunga I meneguhkan hak wihara Sriwijaya di Nagapattinam. Kedah sendiri kelak muncul dalam hikayat Melayu dengan kisah asal-usul yang sama sekali berbeda.",
    },
    catatan: "Peristiwa ini hanya diketahui dari daftar kemenangan dalam prasasti Virarajendra, sehingga nama raja Kadaram dan besarnya pasukan tidak diketahui.",
    sumber: ["Prasasti Virarajendra Chola (sekitar 1068–1069)", "K.A. Nilakanta Sastri, The Cholas (1935)", "Hermann Kulke dkk., Nagapattinam to Suvarnadwipa (2009)"],
    kuis: {
      tanya: "Apa yang dilakukan Virarajendra setelah menaklukkan Kadaram menurut prasastinya?",
      pilihan: ["Menyerahkannya kembali kepada raja yang meminta bantuannya", "Menjadikannya ibu kota Chola yang baru", "Menghancurkan semua pelabuhannya"],
      benar: 0,
      penjelasan: "Prasasti Virarajendra menyebut ia menaklukkan Kadaram demi raja yang mencari perlindungan, lalu menyerahkan negeri itu kepadanya."
    },
    keputusan: {
      peran: "Virarajendra Chola",
      situasi: "Seorang raja dari Kadaram datang ke istanamu meminta bantuan melawan saingannya. Kadaram jauh di seberang Teluk Benggala.",
      pilihan: [
        { id: "a", teks: "Kirim armada, kalahkan saingannya, lalu serahkan Kadaram kepada raja yang meminta bantuan.", konsekuensi: "Kamu mendapat sekutu yang berutang budi dan kemenangan yang dicatat dalam prasasti.", historis: true },
        { id: "b", teks: "Duduki Kadaram dan tempatkan gubernur Chola di sana.", konsekuensi: "Skenario alternatif: kekuasaanmu bertambah, tetapi wilayah yang jauh sulit dipertahankan." },
        { id: "c", teks: "Tolak permintaan itu.", konsekuensi: "Skenario alternatif: tidak ada biaya perang, tetapi pengaruhmu di seberang laut berkurang." }
      ],
      hasilHistoris: "Menurut prasastinya, Virarajendra menaklukkan Kadaram dan menyerahkannya kembali kepada raja yang meminta perlindungan."
    }
  },
  {
    id: "evt0-054",
    judul: "Airlangga menundukkan Wurawari dan Wengker",
    tahun: "1029–1035",
    mulai: 1029,
    akhir: 1035,
    lokasi: { nama: "Sambeng, Lamongan (Prasasti Cane dan Patakan)", lat: -7.22, lng: 112.27, presisi: "kawasan" },
    kategori: "perang",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d6/Prasasti_Cane_Patakan_Lamongan.jpg/960px-Prasasti_Cane_Patakan_Lamongan.jpg", alt: "Prasasti Cane dan Prasasti Patakan di Sambeng, Lamongan", sumber: "Wikimedia Commons · domain publik" },
    ringkas: "Prasasti Pucangan mencatat rangkaian perang Airlangga melawan raja-raja yang menolak tunduk, termasuk Wurawari, penghancur istana Dharmawangsa.",
    cerita: {
      L1: "Setelah istana Dharmawangsa Teguh dihancurkan pada 1016, Airlangga perlahan membangun kembali kekuasaan di Jawa Timur. Antara 1029 dan 1035 ia memerangi raja-raja yang menolak tunduk. Salah satunya Wurawari, raja dari Lwaram yang dianggap bertanggung jawab atas penghancuran istana. Musuh terakhirnya adalah raja Wengker di daerah Ponorogo sekarang.",
      L2: "Rangkaian perang Airlangga dicatat dalam bagian Sanskerta Prasasti Pucangan tahun 1041. Menurut prasasti itu, pada 1029 Airlangga menyerang raja bernama Bhismaprabhawa. Tahun berikutnya ia mengalahkan Wijayawarma dari Wuratan, lalu Adhamapanuda pada 1031. Pada 1032 ia menghadapi seorang ratu dari selatan yang digambarkan perkasa seperti raksasi, dan setelah itu menghancurkan Wurawari. Pada 1035 raja Wengker, yang juga bernama Wijayawarma, melarikan diri dan akhirnya ditangkap. Perang-perang ini tidak selalu berjalan mulus. Prasasti Terep tahun 1032 menyebut bahwa Airlangga pernah meninggalkan istananya di Wwatan Mas dan mengungsi ke Patakan ketika diserang musuh. Desa-desa yang membantu raja dalam masa sulit itu diberi hadiah. Prasasti Cane tahun 1021, misalnya, memberi status sima kepada penduduk Cane karena setia menjaga daerah perbatasan dari musuh. Prasasti Cane dan Patakan kini masih berdiri di Kecamatan Sambeng, Lamongan. Setelah semua musuh dikalahkan, Airlangga memerintah kerajaan yang luas di Jawa Timur dan memindahkan istananya ke Kahuripan. Kemenangan-kemenangan itu juga dirayakan dengan pemberian sima kepada desa dan bangunan suci yang dianggap membantu raja.",
      L3: "Prasasti Pucangan adalah sumber utama tentang perang-perang Airlangga, tetapi juga sumber yang berpihak. Prasasti itu dibuat atas perintah Airlangga sendiri untuk memuliakan kemenangannya dan menggambarkan para musuh sebagai pengacau. Karena itu sejarawan membacanya dengan hati-hati. Letak negeri-negeri musuh banyak diperdebatkan. Wengker umumnya ditempatkan di daerah Ponorogo dan Madiun. Lwaram, negeri asal Wurawari, ada yang mencarinya di daerah Blora dan Cepu di perbatasan Jawa Tengah dan Jawa Timur, sementara pendapat lain menghubungkannya dengan Sriwijaya. Pendapat kedua muncul karena serangan ke istana Dharmawangsa terjadi tidak lama setelah pasukan Jawa menyerang Sriwijaya pada 990-an, sehingga Wurawari dianggap sekutu Sriwijaya yang membalas. Namun prasasti hanya menyebut Wurawari dari Lwaram, tanpa kaitan langsung dengan Sumatra. Ratu perkasa dari selatan juga menarik perhatian. Identitasnya tidak diketahui, dan sebagian peneliti menduga ia penguasa di daerah Tulungagung atau pantai selatan. Tahun-tahun dalam prasasti diberikan dengan tepat, tetapi tafsiran urutannya kadang berbeda, karena bagian prasasti yang aus harus direkonstruksi. Prasasti-prasasti kecil seperti Cane, Terep, dan Patakan sangat membantu, karena memperlihatkan sisi lain perang: desa-desa yang setia, raja yang sempat mengungsi, dan hadiah bagi penduduk yang membantu. Tanpa prasasti-prasasti itu, gambaran tentang Airlangga hanya berasal dari pujian resmi. Dengan membandingkan prasasti resmi dan prasasti desa, sejarawan dapat melihat perang dari dua sisi: sisi raja yang menang dan sisi rakyat yang ikut menanggung bebannya.",
    },
    catatan: "Letak Lwaram dan negeri-negeri musuh Airlangga lainnya masih diperdebatkan. Urutan dan tahun perang mengikuti Prasasti Pucangan, yang sebagian bagiannya aus.",
    sumber: ["Prasasti Pucangan (1041)", "Prasasti Cane (1021) dan Prasasti Terep (1032)", "Ninie Susanti, Airlangga: Biografi Raja Pembaru Jawa Abad XI (2010)"],
    kuis: {
      tanya: "Menurut Prasasti Pucangan, siapa raja yang dianggap bertanggung jawab atas penghancuran istana Dharmawangsa dan kemudian dikalahkan Airlangga?",
      pilihan: ["Wurawari dari Lwaram", "Balaputradewa", "Rajendra Chola"],
      benar: 0,
      penjelasan: "Prasasti Pucangan menyebut Haji Wurawari dari Lwaram sebagai penyerang istana pada 1016, dan Airlangga menghancurkannya pada 1032."
    },
    keputusan: {
      peran: "Airlangga pada 1032",
      situasi: "Istanamu di Wwatan Mas diserang dan kamu harus mengungsi. Beberapa desa tetap setia, sementara musuh masih kuat.",
      pilihan: [
        { id: "a", teks: "Mengungsi ke Patakan, kumpulkan kekuatan dari desa-desa yang setia, lalu kembali menyerang.", konsekuensi: "Kamu bangkit lagi, mengalahkan musuh satu per satu, dan memberi hadiah kepada desa-desa yang membantu.", historis: true },
        { id: "b", teks: "Berdamai dengan musuh dan membagi wilayah.", konsekuensi: "Skenario alternatif: perang berhenti, tetapi kerajaanmu tetap terpecah." },
        { id: "c", teks: "Bertahan di istana sampai titik terakhir.", konsekuensi: "Skenario alternatif: kamu menunjukkan keberanian, tetapi bisa kehilangan segalanya jika istana jatuh." }
      ],
      hasilHistoris: "Airlangga sempat mengungsi ke Patakan, lalu mengalahkan musuh-musuhnya termasuk Wurawari pada 1032 dan Wengker pada 1035."
    }
  },
  {
    id: "evt0-055",
    judul: "Subak: pengaturan air sawah di Bali",
    tahun: "abad ke-9–11",
    mulai: 882,
    akhir: 1200,
    lokasi: { nama: "Jatiluwih, Tabanan, Bali", lat: -8.37, lng: 115.13, presisi: "kawasan" },
    kategori: "budaya",
    penting: true,
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/36/Rice_terraces_in_Jatiluwih%2C_Tabanan_Regency%2C_Bali%2C_Indonesia.jpg/960px-Rice_terraces_in_Jatiluwih%2C_Tabanan_Regency%2C_Bali%2C_Indonesia.jpg", alt: "Sawah bertingkat di Jatiluwih, Tabanan, Bali", sumber: "Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Prasasti Bali sejak abad ke-9 menyebut sawah, saluran, dan ahli terowongan air, sedangkan istilah kasuwakan muncul pada abad ke-11.",
    cerita: {
      L1: "Subak adalah organisasi petani di Bali yang mengatur pembagian air untuk sawah. Prasasti-prasasti Bali dari abad ke-9 sudah menyebut sawah dan ahli pembuat terowongan air. Pada abad ke-11, prasasti masa Raja Anak Wungsu memakai istilah kasuwakan, yang dianggap asal kata subak. Sistem ini bertahan lebih dari seribu tahun dan kini diakui sebagai Warisan Dunia oleh UNESCO.",
      L2: "Bali adalah pulau bergunung api dengan sungai-sungai yang mengalir di jurang-jurang dalam. Untuk mengairi sawah di lereng, petani harus membangun bendungan kecil, saluran, dan terowongan yang menembus bukit. Prasasti Sukawana tahun 882, salah satu prasasti tertua di Bali, sudah menyebut kegiatan bercocok tanam. Prasasti Bebetin tahun 896 menyebut undagi pangarung, yaitu ahli pembuat terowongan air, di antara para pekerja terampil. Keterangan ini menunjukkan bahwa teknik membawa air menembus bukit sudah dikenal pada akhir abad ke-9. Pada masa Raja Anak Wungsu, sekitar 1071 dan 1072, prasasti-prasasti Bali memakai istilah kasuwakan untuk menyebut wilayah atau perkumpulan pengairan. Para ahli menghubungkan kata itu dengan suwak, saluran air, dan dengan subak yang dikenal sekarang. Dalam subak, petani yang mengambil air dari sumber yang sama membentuk satu perkumpulan. Mereka bersama-sama memelihara saluran, menentukan jadwal tanam, dan membagi air secara adil, bahkan bagi sawah di ujung saluran. Setiap subak memiliki pura sendiri, dan jadwal tanam sering disesuaikan dengan upacara di pura-pura air yang lebih besar, seperti Pura Ulun Danu Batur di tepi Danau Batur. Ikatan agama ini membantu menjaga kerja sama antarpetani. Prinsip yang mendasarinya kemudian dirumuskan sebagai Tri Hita Karana, yaitu keselarasan hubungan manusia dengan Tuhan, dengan sesama, dan dengan alam. Pada 2012, UNESCO menetapkan lanskap budaya Bali yang mencakup subak sebagai Warisan Dunia. Sawah bertingkat di Jatiluwih, Tabanan, termasuk bagian dari kawasan tersebut. Para pengunjung datang untuk melihat sawah, tetapi yang sebenarnya diwariskan adalah cara petani mengatur air bersama-sama selama berabad-abad. Sawah di Bali juga terkait erat dengan kalender. Petani menghitung hari baik untuk menanam dan memanen dengan sistem penanggalan Bali, dan setiap tahap pertumbuhan padi ditandai dengan upacara kecil di sawah, dari menanam benih sampai padi bunting dan siap dipanen. Dewi Sri, dewi padi, dihormati di setiap tahap itu. Hubungan antara kerja, upacara, dan pembagian air inilah yang membuat subak lebih dari sekadar perkumpulan irigasi.",
      L3: "Sejarah subak menjadi bahan perdebatan menarik tentang hubungan antara pengairan dan kekuasaan. Pada pertengahan abad ke-20, sejarawan Karl Wittfogel berpendapat bahwa masyarakat yang bergantung pada pengairan besar cenderung melahirkan negara yang sangat terpusat, karena hanya penguasa kuat yang mampu mengatur pembangunan dan pembagian air. Bali sering dipakai untuk menguji pendapat itu. Antropolog Clifford Geertz, dalam bukunya tentang negara Bali abad ke-19, menunjukkan bahwa subak justru diatur oleh para petani sendiri, sementara raja lebih berperan dalam upacara dan tontonan kekuasaan. J. Stephen Lansing kemudian meneliti peran pura-pura air dalam mengatur jadwal tanam. Ia menemukan bahwa jaringan pura, dari pura subak kecil sampai pura besar di tepi danau, mengoordinasikan ratusan subak sehingga hama dapat dikendalikan dan air terbagi adil. Penelitiannya memakai model komputer untuk menunjukkan bahwa sistem itu menghasilkan panen yang lebih baik daripada pengaturan dari atas. Pada 1970-an, program Revolusi Hijau mendorong petani menanam padi unggul sepanjang tahun tanpa mengikuti jadwal pura. Akibatnya hama meledak dan air kacau di beberapa daerah, sampai pemerintah akhirnya mengakui pentingnya jadwal tradisional. Pengalaman ini sering dikutip sebagai contoh nilai pengetahuan setempat. Bagi sejarawan, masalahnya adalah sumber. Prasasti abad ke-9 sampai ke-11 hanya menyebut istilah-istilah singkat, seperti sawah, terowongan, dan kasuwakan, tanpa menjelaskan cara kerja organisasinya. Karena itu gambaran subak kuno sering disusun dari pengamatan subak modern, padahal organisasinya pasti berubah selama seribu tahun. Sebagian ahli juga mengingatkan bahwa raja-raja Bali kuno tetap terlibat, misalnya dengan menetapkan pajak atas sawah dan memberi hak kepada desa-desa tertentu. Hubungan antara petani dan raja tampaknya lebih saling bergantung daripada yang digambarkan, baik oleh Wittfogel maupun Geertz. Kini subak menghadapi tantangan baru: alih fungsi sawah menjadi hotel dan vila, kekurangan air karena pariwisata, dan berkurangnya generasi muda yang mau bertani. Pengakuan sebagai Warisan Dunia diharapkan membantu, tetapi masa depan subak tetap bergantung pada para petani yang menjalankannya setiap hari. Penelitian arkeologi juga mulai membantu. Survei di sekitar Danau Batur dan lereng Gunung Batukaru menemukan sisa saluran dan terowongan tua, walaupun umurnya sulit ditentukan karena saluran terus diperbaiki dan dipakai sampai sekarang. Para peneliti juga membandingkan istilah dalam prasasti Bali dengan prasasti Jawa Kuno, yang menyebut pejabat pengurus air dan pajak sawah. Perbandingan itu memperlihatkan bahwa Bali dan Jawa berbagi banyak istilah, tetapi Bali mengembangkan bentuk perkumpulan petani yang lebih kuat dan bertahan lebih lama. Subak juga sering dibandingkan dengan sistem pengairan bersama di Filipina dan Jepang, sehingga para peneliti dapat melihat pola umum masyarakat petani padi di Asia. Perbandingan semacam ini menunjukkan bahwa kerja sama petani bukan hal yang unik bagi Bali, tetapi bentuknya di Bali sangat terpelihara.",
    },
    catatan: "Prasasti kuno hanya menyebut istilah-istilah singkat tentang pengairan. Penyamaan kasuwakan dengan subak modern umum diterima, tetapi cara kerja subak pada abad ke-11 tidak diketahui rinci.",
    sumber: ["Prasasti Sukawana (882), Bebetin (896), dan prasasti masa Anak Wungsu (1071–1072)", "Clifford Geertz, Negara: The Theatre State in Nineteenth-Century Bali (1980)", "J. Stephen Lansing, Priests and Programmers (1991)", "UNESCO, Cultural Landscape of Bali Province (2012)"],
    kuis: {
      tanya: "Apa arti undagi pangarung yang disebut dalam Prasasti Bebetin tahun 896?",
      pilihan: ["Ahli pembuat terowongan air", "Pemimpin pasukan laut", "Penulis prasasti istana"],
      benar: 0,
      penjelasan: "Undagi pangarung adalah ahli pembuat terowongan air, bukti bahwa teknik membawa air menembus bukit sudah dikenal di Bali pada abad ke-9."
    },
    keputusan: {
      peran: "Kelian atau ketua subak",
      situasi: "Musim tanam tiba. Petani di hulu ingin menanam lebih dulu, sementara petani di hilir khawatir air tidak akan sampai ke sawah mereka.",
      pilihan: [
        { id: "a", teks: "Kumpulkan semua anggota di pura subak dan tetapkan jadwal tanam serta giliran air bersama, mengikuti petunjuk pura air yang lebih besar.", konsekuensi: "Air terbagi adil, hama lebih mudah dikendalikan, dan kerja sama antarpetani bertahan.", historis: true },
        { id: "b", teks: "Biarkan setiap petani mengambil air sesukanya.", konsekuensi: "Skenario alternatif: petani hulu untung, tetapi sawah di hilir kekeringan dan pertikaian muncul." },
        { id: "c", teks: "Serahkan semua keputusan kepada pejabat raja.", konsekuensi: "Skenario alternatif: aturan seragam, tetapi pejabat yang jauh tidak mengenal keadaan setiap saluran." }
      ],
      hasilHistoris: "Petani Bali mengatur air melalui subak dan pura-pura air, sistem yang akarnya terlihat dalam prasasti sejak abad ke-9 dan istilah kasuwakan pada abad ke-11."
    }
  },
  {
    id: "evt0-056",
    judul: "Kapal karam Cirebon dan muatannya",
    tahun: "sekitar 970",
    mulai: 960,
    akhir: 980,
    lokasi: { nama: "Laut Jawa di utara Cirebon", lat: -5.9, lng: 108.6, presisi: "kawasan" },
    kategori: "perdagangan",
    penting: true,
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/Five_Dynasties_to_Northern_Song_Yue-Ware_Celadon_Bowl_%2810180406444%29.jpg/960px-Five_Dynasties_to_Northern_Song_Yue-Ware_Celadon_Bowl_%2810180406444%29.jpg", alt: "Mangkuk seladon Yue dari masa Lima Dinasti sampai Song Utara, jenis keramik terbanyak dalam muatan kapal karam Cirebon", sumber: "Wikimedia Commons · CC0" },
    ringkas: "Kapal Asia Tenggara yang tenggelam di Laut Jawa sekitar 970 membawa ratusan ribu keramik Tiongkok dan barang mewah dari Timur Tengah.",
    cerita: {
      L1: "Sekitar tahun 970, sebuah kapal dagang tenggelam di Laut Jawa, di utara Cirebon. Bangkainya ditemukan nelayan pada awal abad ke-21. Kapal itu membawa ratusan ribu benda, terutama keramik seladon dari Tiongkok, juga kaca dari Timur Tengah, perhiasan, dan logam. Muatannya memperlihatkan betapa ramainya perdagangan di Nusantara pada akhir abad ke-10.",
      L2: "Bangkai kapal ini berada di dasar laut sedalam sekitar lima puluh meter, kira-kira seratus mil laut di utara pantai Cirebon. Nelayan yang menemukan pecahan keramik di jaring mereka melaporkan temuan itu, dan pengangkatan muatan dilakukan pada 2004 sampai 2005 oleh perusahaan swasta dengan izin pemerintah. Kapalnya sendiri adalah kapal Asia Tenggara yang dibuat dengan teknik papan ikat dan tambuku, panjangnya diperkirakan sekitar tiga puluh meter. Muatannya luar biasa banyak. Sebagian besar berupa keramik seladon dari tungku-tungku Yue di Tiongkok selatan, dengan glasir hijau keabuan yang sangat digemari. Ada mangkuk, piring, kendi, kotak bertutup, dan pedupaan. Salah satu mangkuk bertuliskan angka tahun dalam hitungan siklus Tiongkok yang dibaca sebagai tahun 968, sehingga kapal diperkirakan tenggelam tidak lama sesudahnya. Selain keramik, kapal membawa barang-barang dari Timur Tengah, seperti botol dan bejana kaca dari Persia atau Mesir, serta benda dari kristal batu. Ada pula batangan logam, cermin perunggu, uang logam Tiongkok, perhiasan emas, permata, dan benda-benda upacara Buddha dari perunggu. Barang-barang ini menunjukkan bahwa kapal itu berlayar di jaringan dagang yang menghubungkan Tiongkok, Asia Tenggara, India, dan dunia Islam. Arah pelayarannya masih diperdebatkan. Ada yang menduga kapal itu baru saja meninggalkan pelabuhan di Sumatra menuju Jawa, membawa barang dari Tiongkok dan Timur Tengah yang sudah dikumpulkan di pelabuhan Sriwijaya. Pada masa itu Jawa diperintah Wangsa Isyana di Jawa Timur, dan istana Jawa membutuhkan barang-barang mewah untuk upacara dan hadiah. Muatan kapal Cirebon melengkapi gambaran dari kapal karam Belitung yang lebih tua, dan menunjukkan pergeseran dari keramik Tang ke keramik Lima Dinasti dan awal Song. Di antara muatan juga terdapat barang yang sangat langka, seperti benda dari kristal batu berukir yang diduga berasal dari Mesir pada masa Dinasti Fatimiyah. Ada pula ribuan manik-manik kaca dan batu, serta potongan damar yang mungkin dipakai sebagai wewangian atau perekat. Semua barang ini disusun rapat di lambung kapal, dengan keramik yang lebih kecil dimasukkan ke dalam keramik besar untuk menghemat tempat.",
      L3: "Kapal karam Cirebon menjadi salah satu temuan bawah air terpenting di Asia Tenggara, tetapi juga salah satu yang paling diperdebatkan. Masalah utamanya adalah cara pengangkatan. Pekerjaan itu dilakukan oleh perusahaan swasta dengan tujuan menjual sebagian besar muatan, sesuai aturan Indonesia pada masa itu yang membagi hasil temuan antara pemerintah dan perusahaan. Para arkeolog mengkritik pendekatan ini. Menurut mereka, pengangkatan yang bertujuan komersial cenderung mengutamakan benda yang laku dijual dan kurang mencatat posisi benda di dasar laut, padahal posisi itu penting untuk memahami susunan muatan dan bentuk kapal. Sebagian pihak lain menjawab bahwa tanpa perusahaan swasta, muatan kapal itu mungkin sudah dijarah habis oleh pencari harta, karena lokasinya sudah diketahui nelayan. Pada 2010 pemerintah Indonesia mencoba melelang sebagian besar muatan di Jakarta, dengan harga dasar yang sangat tinggi. Lelang itu sepi peminat dan gagal, sebagian karena museum-museum besar enggan membeli benda dari pengangkatan komersial yang tidak sesuai dengan pedoman UNESCO. Sesudah itu Indonesia memperketat aturan dan menghentikan sementara izin pengangkatan muatan kapal tenggelam. Banyak benda dari kapal Cirebon kini tersimpan di gudang pemerintah, dan sebagian kecil dipamerkan. Dari sisi sejarah, para peneliti seperti Horst Liebner telah mengkaji muatan dan kapalnya secara rinci. Temuan ini memberi banyak keterangan. Banyaknya keramik Yue menunjukkan bahwa Tiongkok pada masa Lima Dinasti, walaupun terpecah secara politik, tetap aktif mengekspor barang. Kaca dan kristal dari Timur Tengah membuktikan bahwa barang dari dunia Islam sampai ke Nusantara jauh sebelum agama Islam berkembang di sini. Benda-benda upacara Buddha mungkin dibawa untuk dijual kepada wihara atau bangsawan di Jawa dan Sumatra. Jumlah pasti muatan juga diperdebatkan, karena angka yang beredar berbeda antara jumlah benda utuh dan pecahan. Para ahli juga membahas apakah kapal ini milik pedagang Sriwijaya, Jawa, atau pedagang dari tempat lain yang memakai kapal buatan Asia Tenggara. Kapal karam Cirebon mengajarkan bahwa dasar laut Nusantara menyimpan arsip sejarah yang sangat kaya, dan bahwa cara kita mengangkat serta merawat arsip itu sama pentingnya dengan temuannya sendiri. Kapal karam Cirebon juga berguna untuk memahami teknologi pelayaran. Kapal Asia Tenggara sebesar itu mampu membawa muatan berton-ton menyeberangi laut terbuka, sehingga tidak perlu bergantung pada kapal Tiongkok atau Arab. Sisa lambung kapal yang ditemukan memperlihatkan papan yang diikat tali ke rusuk, sama seperti tradisi yang terlihat pada perahu Pontian dan Punjulharjo. Penemuan lain di Laut Jawa, seperti kapal karam Intan dari masa yang hampir sama, membantu membandingkan muatan dan rute. Semakin banyak kapal yang diteliti dengan baik, semakin jelas gambaran perdagangan Nusantara pada abad ke-10.",
    },
    catatan: "Jumlah benda yang diangkat dilaporkan berbeda-beda. Tahun 968 berasal dari tulisan pada satu mangkuk, sehingga tahun tenggelamnya kapal hanya perkiraan. Arah pelayaran dan pemilik kapal tidak diketahui.",
    sumber: ["Horst Liebner, The Siren of Cirebon: A Tenth-Century Trading Vessel Lost in the Java Sea (disertasi, 2014)", "Laporan pemerintah Indonesia tentang pengangkatan muatan kapal tenggelam Cirebon (2005)", "Michael Flecker, kajian kapal karam abad ke-10 di Laut Jawa"],
    kuis: {
      tanya: "Jenis keramik apa yang paling banyak ditemukan dalam muatan kapal karam Cirebon?",
      pilihan: ["Seladon dari tungku Yue di Tiongkok selatan", "Porselen biru putih Dinasti Ming", "Gerabah Majapahit dari Trowulan"],
      benar: 0,
      penjelasan: "Sebagian besar muatan kapal Cirebon adalah keramik seladon Yue berglasir hijau dari masa Lima Dinasti dan awal Song."
    },
    keputusan: {
      peran: "Pejabat pemerintah pada 2004",
      situasi: "Nelayan menemukan bangkai kapal penuh keramik kuno. Pencari harta mulai berdatangan, tetapi negara tidak punya dana dan kapal untuk mengangkatnya sendiri.",
      pilihan: [
        { id: "a", teks: "Beri izin kepada perusahaan swasta untuk mengangkat muatan dengan pembagian hasil.", konsekuensi: "Muatan terselamatkan dari penjarahan, tetapi pengangkatan komersial menuai kritik dari para arkeolog.", historis: true },
        { id: "b", teks: "Biarkan bangkai kapal di dasar laut sampai ada dana penelitian.", konsekuensi: "Skenario alternatif: situs utuh secara hukum, tetapi penjarah bisa mengambil muatannya diam-diam." },
        { id: "c", teks: "Undang lembaga penelitian internasional untuk penggalian ilmiah.", konsekuensi: "Skenario alternatif: pencatatan jauh lebih rinci, tetapi butuh waktu lama untuk mengumpulkan dana dan izin." }
      ],
      hasilHistoris: "Muatan kapal Cirebon diangkat oleh perusahaan swasta pada 2004–2005, dan lelang tahun 2010 gagal karena sepi peminat."
    }
  },
  {
    id: "evt0-057",
    judul: "Kapal karam Intan dan genta perunggu",
    tahun: "abad ke-10",
    mulai: 920,
    akhir: 960,
    lokasi: { nama: "Laut Jawa, dekat ladang minyak Intan", lat: -5.2, lng: 106.7, presisi: "kawasan" },
    kategori: "perdagangan",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/MET_1987_142_235a_O1.jpg/960px-MET_1987_142_235a_O1.jpg", alt: "Genta perunggu Jawa abad ke-10 sampai ke-11 di Metropolitan Museum of Art", sumber: "Wikimedia Commons · CC0" },
    ringkas: "Kapal Asia Tenggara yang tenggelam di Laut Jawa pada abad ke-10 membawa timah, perak, keramik, dan benda upacara Buddha dari perunggu.",
    cerita: {
      L1: "Pada abad ke-10, sebuah kapal dagang tenggelam di Laut Jawa, tidak jauh dari tempat yang kini menjadi ladang minyak Intan, di barat laut Jakarta. Bangkainya diteliti pada 1997. Kapal itu membawa batangan timah dan perak, keramik Tiongkok, kaca, dan banyak benda perunggu untuk upacara Buddha, seperti genta dan wajra. Muatannya memperlihatkan perdagangan antara Tiongkok, Semenanjung, dan Jawa.",
      L2: "Bangkai kapal Intan ditemukan oleh penyelam yang bekerja di sekitar anjungan minyak lepas pantai, lalu diangkat dan dicatat pada 1997 di bawah pimpinan arkeolog maritim Michael Flecker. Kapalnya adalah kapal Asia Tenggara dengan teknik papan ikat, sama seperti tradisi kapal-kapal Nusantara lainnya. Muatannya sangat beragam. Ada batangan timah yang kemungkinan berasal dari Semenanjung Melayu atau Bangka, daerah penghasil timah sejak lama. Ada batangan perak yang dicap dengan tulisan Tionghoa, dan uang logam Tiongkok. Ada keramik dari Tiongkok selatan, pecahan kaca dari Timur Tengah, cermin perunggu, dan perhiasan. Yang paling menarik adalah benda-benda upacara Buddha dari perunggu, seperti genta, wajra, dan bagian arca, yang gayanya mirip benda-benda dari Jawa. Benda-benda seperti ini dipakai para pendeta Buddha esoterik dalam upacara, dengan genta melambangkan kebijaksanaan dan wajra melambangkan cara atau upaya. Kehadiran benda-benda itu dalam muatan kapal menunjukkan bahwa perlengkapan upacara juga diperdagangkan atau dibawa sebagai pesanan. Lokasinya di jalur antara Selat Bangka dan pantai utara Jawa menunjukkan bahwa kapal itu mungkin berlayar dari pelabuhan di Sumatra atau Semenanjung menuju Jawa. Pada masa itu pusat kerajaan Jawa baru pindah ke Jawa Timur di bawah Mpu Sindok, dan perdagangan logam sangat penting untuk membuat benda-benda perunggu.",
      L3: "Kapal karam Intan diterbitkan dengan cukup rinci oleh Michael Flecker pada 2002, sehingga menjadi salah satu kapal kuno Asia Tenggara yang paling banyak dipakai sebagai bahan perbandingan. Penanggalannya pada pertengahan abad ke-10 didasarkan pada keramik, uang logam, dan tulisan pada batangan perak. Sebagian peneliti menempatkan kapal ini sedikit lebih tua daripada kapal karam Cirebon, sehingga keduanya dapat dibandingkan untuk melihat perubahan perdagangan dalam beberapa puluh tahun. Batangan perak bertulisan Tionghoa menarik perhatian. Ada yang menghubungkannya dengan pajak atau perdagangan di Tiongkok selatan pada masa Lima Dinasti, ketika wilayah itu diperintah kerajaan-kerajaan kecil seperti Han Selatan. Jika benar, perak itu mungkin dibawa untuk membeli barang dari Asia Tenggara. Benda upacara Buddha dalam muatan juga memunculkan pertanyaan. Apakah benda itu dibuat di Jawa lalu diekspor, dibuat di tempat lain untuk pasar Jawa, atau dibawa oleh biksu dalam perjalanan? Gaya beberapa benda mirip dengan arca-arca perunggu dari Nganjuk dan temuan lain di Jawa Timur, tetapi bengkel pembuatnya belum dapat dipastikan. Pengangkatan muatan kapal Intan juga dilakukan dalam rangka kerja sama dengan pihak swasta, sehingga sebagian kritik terhadap pengangkatan komersial berlaku pula di sini, walaupun pencatatannya dianggap cukup baik. Temuan ini mengingatkan bahwa perdagangan di Nusantara abad ke-10 tidak hanya menyangkut barang mewah dari Tiongkok, tetapi juga bahan mentah seperti timah dan barang-barang keagamaan yang dibutuhkan masyarakat setempat.",
    },
    catatan: "Penanggalan kapal Intan berdasarkan muatannya, sehingga tahun tenggelamnya hanya perkiraan. Asal benda-benda upacara Buddha dalam muatan belum dipastikan. Gambar menampilkan genta Jawa sejenis dari koleksi museum, bukan benda dari kapal ini.",
    sumber: ["Michael Flecker, The Archaeological Excavation of the 10th Century Intan Shipwreck (2002)", "Pierre-Yves Manguin, kajian kapal Asia Tenggara", "Koleksi Metropolitan Museum of Art"],
    kuis: {
      tanya: "Bahan mentah apa yang ditemukan dalam muatan kapal karam Intan dan kemungkinan berasal dari Semenanjung atau Bangka?",
      pilihan: ["Batangan timah", "Batu bara", "Minyak bumi"],
      benar: 0,
      penjelasan: "Kapal Intan membawa batangan timah yang kemungkinan berasal dari Semenanjung Melayu atau Bangka, daerah penghasil timah sejak lama."
    },
    keputusan: {
      peran: "Pedagang logam di pelabuhan Sumatra",
      situasi: "Bengkel-bengkel perunggu di Jawa membutuhkan timah, dan para pendeta di sana memesan genta serta wajra.",
      pilihan: [
        { id: "a", teks: "Muat timah, perak, dan benda upacara ke kapal, lalu berlayar ke Jawa.", konsekuensi: "Barang-barangmu sangat dicari, walaupun pelayaran di Laut Jawa tetap berbahaya.", historis: true },
        { id: "b", teks: "Jual timah hanya kepada pedagang Tiongkok.", konsekuensi: "Skenario alternatif: harga mungkin lebih baik, tetapi kamu kehilangan pasar Jawa yang dekat." },
        { id: "c", teks: "Simpan timah sampai harganya naik.", konsekuensi: "Skenario alternatif: untung bisa lebih besar, tetapi modalmu tertahan lama." }
      ],
      hasilHistoris: "Kapal Intan berlayar membawa timah, perak, keramik, dan benda upacara Buddha, lalu tenggelam di Laut Jawa pada abad ke-10."
    }
  },
  {
    id: "evt0-058",
    judul: "Prasasti Sukawana dan Bebetin, tulisan tertua di Bali",
    tahun: "882 dan 896",
    mulai: 882,
    akhir: 896,
    lokasi: { nama: "Sukawana, Kintamani, Bangli", lat: -8.2, lng: 115.35, presisi: "situs" },
    kategori: "politik",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/99/COLLECTIE_TROPENMUSEUM_Een_rij_Hindoe%C3%AFstische_beelden_te_Soekawana_nabij_Kintamani_waaronder_een_met_een_hoofddoek_tegen_de_zon_beschermde_Ganesha_TMnr_60042731.jpg/960px-thumbnail.jpg", alt: "Deretan arca Hindu di Sukawana dekat Kintamani, foto tahun 1922", sumber: "Wikimedia Commons · CC BY-SA 3.0" },
    ringkas: "Dua prasasti bertanggal tertua di Bali ditulis dalam bahasa Bali Kuno dan mengatur pertapaan serta kehidupan desa.",
    cerita: {
      L1: "Prasasti Sukawana dari tahun 882 dan Prasasti Bebetin dari tahun 896 adalah prasasti bertanggal tertua di Bali. Keduanya ditulis pada lempengan tembaga dalam bahasa Bali Kuno, bukan bahasa Jawa Kuno. Prasasti Sukawana memberi izin membangun pertapaan di Bukit Kintamani, sedangkan Prasasti Bebetin mengatur desa yang pernah diserang dan menyebut banyak jenis pekerja terampil.",
      L2: "Kedua prasasti ini dikeluarkan dari istana yang disebut Singhamandawa, tetapi nama rajanya tidak disebut. Isinya diawali dengan ungkapan yumu pakatahu, yang kira-kira berarti ketahuilah oleh kalian semua, sehingga prasasti-prasasti Bali awal sering disebut prasasti yumu pakatahu. Prasasti Sukawana mencatat izin bagi para pendeta untuk mendirikan pertapaan dan tempat penginapan di Bukit Cintamani, daerah Kintamani sekarang, beserta aturan tentang kewajiban dan hak penghuninya. Prasasti Bebetin bercerita tentang desa di daerah Buleleng yang pernah diserang dan dijarah, lalu penduduknya diizinkan kembali dan diberi aturan baru. Prasasti ini menyebut berbagai pekerja dan seniman yang hidup di desa, seperti pandai emas, pandai besi, pandai tembaga, tukang batu, ahli terowongan air, penabuh gamelan, penyanyi, dan penari. Daftar itu memberi gambaran masyarakat desa Bali abad ke-9 yang sudah memiliki pembagian kerja yang rinci. Bahasa Bali Kuno dalam prasasti ini berbeda dengan bahasa Jawa Kuno yang dipakai prasasti Bali sesudah akhir abad ke-10, ketika hubungan istana Bali dengan Jawa menguat pada masa Udayana. Banyak arca dan sisa bangunan suci kuno juga ditemukan di daerah Sukawana dan Kintamani, menunjukkan bahwa dataran tinggi di sekitar Danau Batur sejak lama menjadi pusat kehidupan keagamaan.",
      L3: "Prasasti-prasasti Bali awal dihimpun dan diterbitkan oleh Roelof Goris pada 1954 dalam karyanya tentang prasasti Bali. Goris membagi prasasti Bali menurut bahasa dan masa, dan menunjukkan bahwa prasasti berbahasa Bali Kuno berlangsung dari akhir abad ke-9 sampai akhir abad ke-10. Karena nama raja tidak disebut dalam prasasti tertua, para ahli berdebat tentang siapa yang memerintah Bali pada masa itu. Sebagian menghubungkannya dengan Sri Kesari Warmadewa, yang namanya muncul pada tugu Blanjong tahun 914, tetapi prasasti Sukawana lebih tua tiga puluh tahun. Sebagian lain menduga ada raja-raja sebelum Warmadewa yang namanya tidak tercatat. Nama Singhamandawa juga belum dapat dipastikan letaknya, walaupun banyak yang mencarinya di sekitar Bedulu dan Pejeng. Penggunaan bahasa Bali Kuno penting bagi sejarah bahasa, karena memperlihatkan bahwa bahasa Bali sudah dipakai sebagai bahasa tulisan resmi sebelum bahasa Jawa Kuno menggantikannya. Daftar pekerja dalam Prasasti Bebetin juga sering dikutip untuk sejarah kesenian Bali. Penyebutan penabuh dan penari menunjukkan bahwa seni pertunjukan sudah menjadi bagian kehidupan desa sejak abad ke-9. Namun istilah-istilah itu kadang sulit diterjemahkan dengan pasti, karena maknanya bisa berubah selama berabad-abad. Serangan terhadap desa dalam Prasasti Bebetin juga belum jelas pelakunya. Ada yang menyebut perompak dari laut, karena desa itu terletak tidak jauh dari pantai utara Bali, tetapi prasasti tidak menjelaskan asal para penyerang. Keterangan seperti ini mengingatkan bahwa kehidupan di pesisir Bali kuno tidak selalu aman.",
    },
    catatan: "Nama raja yang mengeluarkan kedua prasasti tidak disebut, dan letak istana Singhamandawa belum diketahui. Pelaku serangan dalam Prasasti Bebetin juga tidak dijelaskan.",
    sumber: ["Prasasti Sukawana AI (882) dan Prasasti Bebetin AI (896)", "R. Goris, Prasasti Bali (1954)", "Sejarah Nasional Indonesia II"],
    kuis: {
      tanya: "Dalam bahasa apa Prasasti Sukawana dan Bebetin ditulis?",
      pilihan: ["Bahasa Bali Kuno", "Bahasa Jawa Kuno", "Bahasa Sanskerta murni"],
      benar: 0,
      penjelasan: "Prasasti Bali tertua ditulis dalam bahasa Bali Kuno; bahasa Jawa Kuno baru dipakai di prasasti Bali sejak akhir abad ke-10."
    },
    keputusan: {
      peran: "Pejabat istana Singhamandawa",
      situasi: "Penduduk sebuah desa yang pernah dijarah ingin kembali ke tanah mereka. Mereka meminta kepastian hak dan kewajiban.",
      pilihan: [
        { id: "a", teks: "Tuliskan aturan desa pada lempengan tembaga: pajak, kewajiban kerja, dan hak penduduk.", konsekuensi: "Desa dibangun kembali dengan kepastian hukum, dan prasastinya menjadi sumber sejarah tertua Bali.", historis: true },
        { id: "b", teks: "Biarkan penduduk kembali tanpa aturan tertulis.", konsekuensi: "Skenario alternatif: urusan cepat selesai, tetapi sengketa mudah muncul kemudian." },
        { id: "c", teks: "Pindahkan penduduk ke dekat istana.", konsekuensi: "Skenario alternatif: penduduk lebih terlindung, tetapi tanah dan sawah lama terbengkalai." }
      ],
      hasilHistoris: "Istana Bali mengeluarkan Prasasti Bebetin pada 896 yang mengatur kembali desa yang pernah diserang."
    }
  },
  {
    id: "evt0-059",
    judul: "Tirta Empul dan Prasasti Manukaya",
    tahun: "962",
    mulai: 962,
    akhir: 962,
    lokasi: { nama: "Tirta Empul, Tampaksiring, Gianyar", lat: -8.415, lng: 115.315, presisi: "situs" },
    kategori: "agama",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/83/Bali_-_Pura_Tirta_Empul_%282025%29_-_img_22.jpg/960px-Bali_-_Pura_Tirta_Empul_%282025%29_-_img_22.jpg", alt: "Kolam pancuran Pura Tirta Empul di Tampaksiring, Bali", sumber: "Wikimedia Commons · CC BY 4.0" },
    ringkas: "Prasasti dari Desa Manukaya mencatat bahwa raja Bali memperbaiki kolam di sumber air suci Tirta Empul pada 962.",
    cerita: {
      L1: "Tirta Empul di Tampaksiring adalah sumber air suci yang sampai sekarang dipakai umat Hindu Bali untuk mandi penyucian. Prasasti Manukaya tahun 962 menyebut bahwa Raja Sri Candrabhayasingha Warmadewa membuat atau memperbaiki kolam di sumber air itu. Artinya, tempat ini sudah dihormati lebih dari seribu tahun. Air dari mata air itu juga mengalir ke sawah-sawah di sekitarnya.",
      L2: "Prasasti Manukaya ditemukan di Desa Manukaya, tidak jauh dari Tirta Empul. Isinya ditulis dalam bahasa Bali Kuno dan menyebut tahun 884 Saka, atau 962 Masehi. Raja Candrabhayasingha Warmadewa, salah satu raja dari Wangsa Warmadewa, disebut membangun kolam atau telaga di sumber air yang dinamai tirtha di air mpul. Nama itu masih bertahan menjadi Tirta Empul. Kompleks pura kini memiliki kolam panjang dengan deretan pancuran, tempat umat berdiri di bawah setiap pancuran secara berurutan untuk menyucikan diri. Upacara penyucian ini disebut melukat. Mata airnya muncul dari tanah di dalam kolam berpagar, dengan pasir dan gelembung yang terus bergerak. Tradisi Bali menghubungkan sumber air ini dengan kisah Mayadenawa, raja jahat yang meracuni sungai-sungai. Dewa Indra kemudian menusukkan senjatanya ke tanah sehingga memancar air yang menawarkan racun dan menghidupkan kembali pasukannya. Kisah itu tercatat dalam naskah Usana Bali dari masa yang jauh lebih muda. Di bukit di atas Tirta Empul kini berdiri Istana Tampaksiring, yang dibangun atas prakarsa Presiden Sukarno pada 1950-an. Air dari Tirta Empul mengalir ke Sungai Pakerisan, yang lembahnya dipenuhi peninggalan kuno seperti Gunung Kawi dan Goa Gajah.",
      L3: "Prasasti Manukaya penting karena menghubungkan tempat suci yang masih hidup dengan sumber tertulis dari abad ke-10. Banyak tempat suci di Bali dipercaya sangat tua, tetapi hanya sedikit yang memiliki bukti tertulis seperti ini. Pembacaan prasasti ini dibahas antara lain oleh W.F. Stutterheim dan Roelof Goris pada masa kolonial. Ada perdebatan kecil tentang apakah raja membangun kolam baru atau memperbaiki kolam yang sudah ada. Kata-kata dalam prasasti dapat ditafsirkan keduanya, sehingga Tirta Empul mungkin sudah dihormati sebelum 962. Nama raja Candrabhayasingha Warmadewa juga hanya muncul dalam sedikit prasasti, sehingga masa pemerintahannya tidak diketahui panjangnya. Kisah Mayadenawa dalam tradisi Bali menarik untuk dibandingkan dengan sumber prasasti. Sebagian sejarawan menafsirkan Mayadenawa sebagai ingatan tentang raja setempat yang menolak ajaran atau kekuasaan baru, sementara Indra melambangkan kekuatan yang datang dari luar. Tafsiran seperti ini sulit dibuktikan, tetapi menunjukkan bagaimana cerita rakyat dapat menyimpan pandangan masyarakat tentang perubahan sejarah. Kini Tirta Empul menjadi salah satu tempat paling ramai dikunjungi wisatawan di Bali, dan ini menimbulkan tantangan menjaga kesucian tempat. Pengelola pura membuat aturan pakaian dan tata cara agar pengunjung tidak mengganggu umat yang sedang beribadah. Kisah Tirta Empul memperlihatkan bahwa sebuah tempat suci dapat bertahan dan terus berubah fungsinya selama lebih dari seribu tahun. Bagi peneliti, Tirta Empul juga menjadi contoh baik tentang perlunya menggabungkan prasasti, tradisi lisan, dan pengamatan langsung atas upacara yang masih hidup.",
    },
    catatan: "Prasasti Manukaya dapat ditafsirkan sebagai pembangunan kolam baru atau perbaikan kolam lama. Kisah Mayadenawa berasal dari naskah yang jauh lebih muda.",
    sumber: ["Prasasti Manukaya (962)", "R. Goris, Prasasti Bali (1954)", "Naskah Usana Bali"],
    kuis: {
      tanya: "Raja siapa yang menurut Prasasti Manukaya membangun kolam di Tirta Empul pada 962?",
      pilihan: ["Sri Candrabhayasingha Warmadewa", "Airlangga", "Dharmawangsa Teguh"],
      benar: 0,
      penjelasan: "Prasasti Manukaya menyebut Raja Sri Candrabhayasingha Warmadewa membangun kolam di sumber air yang disebut tirtha di air mpul."
    },
    keputusan: {
      peran: "Raja Candrabhayasingha Warmadewa",
      situasi: "Sumber air suci di Tampaksiring didatangi banyak orang untuk upacara, tetapi tempatnya belum tertata.",
      pilihan: [
        { id: "a", teks: "Bangun kolam dan pancuran di sumber air itu, lalu catat dalam prasasti.", konsekuensi: "Tempat suci itu tertata dan terus dipakai umat hingga lebih dari seribu tahun kemudian.", historis: true },
        { id: "b", teks: "Biarkan sumber air tetap alami tanpa bangunan.", konsekuensi: "Skenario alternatif: alam tetap asli, tetapi upacara sulit diatur ketika umat makin banyak." },
        { id: "c", teks: "Alirkan seluruh air ke sawah istana.", konsekuensi: "Skenario alternatif: panen istana bertambah, tetapi rakyat kehilangan tempat penyucian." }
      ],
      hasilHistoris: "Pada 962 Raja Candrabhayasingha Warmadewa membangun kolam di Tirta Empul, yang hingga kini dipakai untuk upacara melukat."
    }
  },
  {
    id: "evt0-060",
    judul: "Mpu Kuturan dan pura-pura desa di Bali",
    tahun: "sekitar awal abad ke-11 (menurut tradisi)",
    mulai: 1000,
    akhir: 1030,
    lokasi: { nama: "Pura Silayukti, Padangbai, Karangasem", lat: -8.532, lng: 115.512, presisi: "situs" },
    kategori: "agama",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0c/Silayukti-Temple-Main-Temple-Padangbai.jpg/960px-Silayukti-Temple-Main-Temple-Padangbai.jpg", alt: "Pura Silayukti di Padangbai, Bali", sumber: "Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Tradisi Bali mengisahkan Mpu Kuturan dari Jawa yang menyatukan berbagai sekte dan memperkenalkan tiga pura di setiap desa.",
    cerita: {
      L1: "Menurut tradisi Bali, pada masa Raja Udayana datang seorang pendeta dari Jawa bernama Mpu Kuturan. Ia dikisahkan mempersatukan berbagai aliran agama yang saling bersaing dalam sebuah pertemuan di Pura Samuan Tiga. Ia juga dipercaya memperkenalkan Kahyangan Tiga, yaitu tiga pura yang ada di setiap desa adat Bali. Pura Silayukti di Padangbai diyakini sebagai tempat tinggalnya.",
      L2: "Kisah Mpu Kuturan tercatat dalam naskah-naskah lontar Bali, seperti Usana Dewa dan berbagai babad, yang ditulis berabad-abad setelah masanya. Menurut kisah itu, pada awal abad ke-11 Bali memiliki banyak sekte, seperti pemuja Siwa, Wisnu, Brahma, Buddha, dan lain-lain, yang sering berselisih. Mpu Kuturan, yang disebut berasal dari Jawa Timur dan bersaudara dengan beberapa pendeta terkenal lain, mengumpulkan para pemimpin sekte dalam pertemuan di Bedulu. Tempat pertemuan itu kemudian dikenal sebagai Pura Samuan Tiga, yang berarti pertemuan tiga. Hasilnya adalah kesepakatan untuk memuja Trimurti, yaitu Brahma, Wisnu, dan Siwa, dalam tiga pura di setiap desa. Pura Desa atau Bale Agung untuk Brahma, Pura Puseh untuk Wisnu, dan Pura Dalem untuk Siwa. Susunan ini masih menjadi dasar kehidupan desa adat di Bali. Mpu Kuturan juga dipercaya memperkenalkan bentuk meru, bangunan suci beratap tumpang yang menjadi ciri pura Bali, dan aturan-aturan tentang desa adat. Pura Silayukti di bukit kecil di Padangbai, pelabuhan di pantai timur Bali, dipercaya sebagai tempat ia tinggal dan mencapai moksa. Setiap tahun umat datang ke pura ini untuk menghormatinya.",
      L3: "Sejarawan memperlakukan kisah Mpu Kuturan dengan hati-hati karena sumbernya muda dan bersifat keagamaan. Tidak ada prasasti sezaman yang menceritakan pertemuan di Samuan Tiga atau pembentukan Kahyangan Tiga. Namun menariknya, prasasti-prasasti Bali dari masa Udayana menyebut jabatan senapati kuturan, yaitu salah satu pejabat tinggi istana. Sebagian ahli menduga tokoh Mpu Kuturan dalam tradisi berasal dari ingatan tentang pejabat atau beberapa pejabat dengan gelar itu, yang kemudian dipadukan menjadi satu tokoh pendeta yang sangat berjasa. Ada pula yang menganggap Mpu Kuturan tokoh nyata yang perannya dibesar-besarkan. Pembagian Kahyangan Tiga juga mungkin berkembang bertahap selama beberapa abad, bukan ditetapkan dalam satu pertemuan. Bagi masyarakat Bali, kisah Mpu Kuturan berfungsi menjelaskan asal-usul susunan desa adat dan pura yang mereka warisi. Fungsi ini penting, walaupun tidak sama dengan catatan peristiwa. Hubungan dengan Jawa dalam kisah ini sejalan dengan bukti prasasti. Pada masa Udayana dan permaisurinya Mahendradatta dari Jawa, bahasa Jawa Kuno mulai menggantikan bahasa Bali Kuno dalam prasasti, dan pengaruh budaya Jawa makin kuat di istana Bali. Putra mereka, Airlangga, kelak menjadi raja besar di Jawa Timur. Dengan demikian kisah Mpu Kuturan dapat dibaca sebagai cermin dari masa ketika Bali dan Jawa saling memengaruhi secara erat, dan ketika kehidupan beragama di Bali mulai ditata dalam bentuk yang kelak dikenal luas.",
    },
    catatan: "Kisah Mpu Kuturan hanya dikenal dari naskah lontar yang jauh lebih muda. Prasasti sezaman hanya menyebut jabatan senapati kuturan, bukan pertemuan di Samuan Tiga.",
    sumber: ["Lontar Usana Dewa dan babad-babad Bali", "Prasasti-prasasti Bali masa Udayana (akhir abad ke-10 sampai awal abad ke-11)", "R. Goris, Prasasti Bali (1954)"],
    kuis: {
      tanya: "Apa yang dimaksud dengan Kahyangan Tiga yang menurut tradisi diperkenalkan Mpu Kuturan?",
      pilihan: ["Tiga pura di setiap desa adat: Pura Desa, Pura Puseh, dan Pura Dalem", "Tiga gunung suci di Bali", "Tiga kitab suci agama Buddha"],
      benar: 0,
      penjelasan: "Kahyangan Tiga adalah tiga pura di setiap desa adat Bali, untuk memuja Brahma, Wisnu, dan Siwa."
    },
    keputusan: {
      peran: "Mpu Kuturan menurut tradisi",
      situasi: "Berbagai sekte di Bali saling berselisih, dan desa-desa terpecah karena perbedaan pemujaan.",
      pilihan: [
        { id: "a", teks: "Kumpulkan para pemimpin sekte dan sepakati pemujaan bersama dalam tiga pura di setiap desa.", konsekuensi: "Menurut tradisi, perselisihan mereda dan susunan desa adat Bali terbentuk.", historis: true },
        { id: "b", teks: "Pilih satu sekte sebagai agama istana dan larang yang lain.", konsekuensi: "Skenario alternatif: aturan seragam, tetapi perlawanan dari sekte lain bisa makin keras." },
        { id: "c", teks: "Biarkan setiap sekte berjalan sendiri-sendiri.", konsekuensi: "Skenario alternatif: tidak ada paksaan, tetapi perselisihan tetap berlanjut." }
      ],
      hasilHistoris: "Tradisi Bali mengisahkan pertemuan di Samuan Tiga dan pembentukan Kahyangan Tiga oleh Mpu Kuturan, walaupun prasasti sezaman tidak mencatatnya."
    }
  },
  {
    id: "evt0-061",
    judul: "Situs Liyangan, permukiman yang terkubur letusan Sindoro",
    tahun: "abad ke-9–10",
    mulai: 850,
    akhir: 1000,
    lokasi: { nama: "Liyangan, Purbosari, Ngadirejo, Temanggung", lat: -7.235, lng: 110.06, presisi: "situs" },
    kategori: "budaya",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/78/Candi_Liyangan_%28temple%29.JPG/960px-Candi_Liyangan_%28temple%29.JPG", alt: "Penggalian situs Candi Liyangan di lereng Gunung Sindoro", sumber: "Wikimedia Commons · CC BY-SA 3.0" },
    ringkas: "Penambang pasir menemukan permukiman lengkap dengan candi, rumah kayu, dan sawah yang terkubur material letusan Gunung Sindoro.",
    cerita: {
      L1: "Pada 2008 para penambang pasir di lereng Gunung Sindoro, Temanggung, menemukan batu-batu candi di bawah timbunan material vulkanik. Penggalian berikutnya membuka permukiman kuno lengkap: bangunan suci, rumah dari kayu dan bambu yang hangus, jalan berbatu, saluran air, dan sisa padi. Situs Liyangan terkubur letusan gunung sekitar abad ke-10, sehingga banyak bagiannya terawetkan.",
      L2: "Situs Liyangan terletak di Desa Purbosari, Kecamatan Ngadirejo, sekitar seribu dua ratus meter di atas permukaan laut. Setelah penambang pasir menemukan batu candi, Balai Arkeologi Yogyakarta melakukan penggalian bertahap sejak 2009. Hasilnya mengejutkan. Di bawah lapisan material vulkanik setebal beberapa meter terdapat kompleks dengan beberapa batur atau teras batu, bangunan candi kecil, yoni, dan arca. Selain bangunan suci, para arkeolog menemukan sisa rumah kayu dan bambu yang hangus menjadi arang karena tertimbun awan panas. Bentuk tiang, dinding anyaman, dan atap ijuk masih dapat dikenali. Di sekitar rumah ditemukan pecahan gerabah, keramik Tiongkok, alat logam, dan bulir padi yang hangus. Ada pula jalan berbatu, pagar, dan saluran air yang mengatur aliran dari lereng. Di bagian lain ditemukan bekas petak-petak lahan yang diduga sawah atau ladang. Situs ini sering dijuluki Pompeii dari Jawa, merujuk pada kota Romawi yang terkubur letusan Gunung Vesuvius. Julukan itu menunjukkan betapa langkanya temuan rumah biasa dari masa Hindu-Buddha di Jawa. Kebanyakan peninggalan yang kita kenal adalah candi batu, sedangkan rumah kayu penduduk jarang bertahan. Liyangan memberi kesempatan langka untuk melihat kehidupan sehari-hari di sekitar bangunan suci.",
      L3: "Penanggalan Situs Liyangan masih diteliti. Hasil penanggalan radiokarbon pada arang menunjukkan bahwa tempat ini dihuni dalam rentang yang cukup panjang, mungkin sejak beberapa abad sebelum letusan yang menguburnya. Letusan terakhir diperkirakan terjadi sekitar abad ke-10 atau ke-11, tetapi angka pastinya belum disepakati. Ada juga petunjuk bahwa permukiman ini pernah terkena letusan lebih awal lalu dibangun kembali. Fungsi situs ini juga dibahas. Sebagian peneliti melihatnya sebagai kompleks keagamaan dengan permukiman pendeta dan pekerja di sekitarnya, sedangkan yang lain menganggapnya desa pertanian yang memiliki tempat suci sendiri. Keberadaan yoni dan batur-batur besar menunjukkan pemujaan Siwa, tetapi beberapa temuan lain memperlihatkan kegiatan ekonomi yang ramai. Liyangan juga menambah pembahasan tentang perpindahan pusat Kerajaan Medang dari Jawa Tengah ke Jawa Timur pada awal abad ke-10. Sebagian sejarawan menduga letusan gunung, termasuk Merapi, ikut mendorong perpindahan itu. Situs seperti Liyangan menunjukkan bahwa ancaman gunung api memang nyata bagi permukiman di lereng-lereng Jawa Tengah. Namun satu situs tidak cukup untuk menjelaskan perpindahan seluruh kerajaan, yang juga berkaitan dengan politik dan perdagangan. Penambangan pasir di sekitar situs sempat merusak sebagian lapisan, sehingga perlindungan situs menjadi persoalan penting. Kini sebagian area dilindungi dan dibuka untuk pengunjung, tetapi penggalian dan penelitian masih terus berlangsung. Para peneliti juga berharap Liyangan dapat membantu memahami cara membangun rumah, menata lahan, dan bertani di lereng gunung pada masa Jawa Kuno.",
    },
    catatan: "Waktu letusan yang mengubur Liyangan dan masa awal permukimannya masih diteliti. Fungsi situs sebagai kompleks keagamaan atau desa pertanian juga diperdebatkan.",
    sumber: ["Laporan penelitian Balai Arkeologi Yogyakarta tentang Situs Liyangan (2009–sekarang)", "Sugeng Riyanto, kajian Situs Liyangan", "Sejarah Nasional Indonesia II"],
    kuis: {
      tanya: "Mengapa Situs Liyangan sering dijuluki Pompeii dari Jawa?",
      pilihan: ["Karena permukimannya terkubur dan terawetkan oleh letusan gunung", "Karena dibangun oleh orang Romawi", "Karena terletak di tepi pantai"],
      benar: 0,
      penjelasan: "Seperti Pompeii yang terkubur letusan Vesuvius, permukiman Liyangan terkubur material letusan Gunung Sindoro sehingga rumah kayu dan padi ikut terawetkan."
    },
    keputusan: {
      peran: "Kepala desa di lereng Sindoro",
      situasi: "Gunung Sindoro mulai bergemuruh dan abu turun ke sawah. Penduduk takut, tetapi enggan meninggalkan rumah, sawah, dan tempat suci mereka.",
      pilihan: [
        { id: "a", teks: "Ajak penduduk mengungsi ke tempat yang lebih aman, walaupun rumah dan tempat suci harus ditinggalkan.", konsekuensi: "Nyawa terselamatkan, tetapi permukiman terkubur dan baru ditemukan seribu tahun kemudian.", historis: true },
        { id: "b", teks: "Bertahan dan menggelar upacara agar gunung tenang.", konsekuensi: "Skenario alternatif: tempat suci tetap dijaga, tetapi penduduk terancam awan panas." },
        { id: "c", teks: "Pindahkan barang berharga dulu, baru mengungsi.", konsekuensi: "Skenario alternatif: sebagian harta selamat, tetapi waktu mengungsi menjadi terlalu sempit." }
      ],
      hasilHistoris: "Permukiman Liyangan terkubur material letusan Gunung Sindoro dan ditemukan kembali oleh penambang pasir pada 2008."
    }
  },
  {
    id: "evt0-062",
    judul: "Prasasti Rukam dan desa yang hancur oleh gunung api",
    tahun: "907",
    mulai: 907,
    akhir: 907,
    lokasi: { nama: "Candi Sojiwan, Prambanan, Klaten", lat: -7.7633, lng: 110.4938, presisi: "situs" },
    kategori: "politik",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/03/Candi_Sojiwan_02.jpg/960px-Candi_Sojiwan_02.jpg", alt: "Candi Sojiwan di kawasan Prambanan", sumber: "Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Prasasti Rukam mencatat desa yang hancur oleh letusan gunung lalu dibangun kembali atas perintah seorang bangsawan perempuan, Rakryan Sanjiwana.",
    cerita: {
      L1: "Prasasti Rukam dari tahun 907 bercerita tentang Desa Rukam yang hancur oleh letusan gunung api. Seorang bangsawan perempuan bernama Rakryan Sanjiwana memerintahkan desa itu dibangun kembali dan dijadikan sima, dengan kewajiban merawat sebuah bangunan suci. Nama Sanjiwana sering dihubungkan dengan Candi Sojiwan di dekat Prambanan, candi Buddha yang terkenal dengan relief cerita binatang.",
      L2: "Prasasti Rukam ditemukan pada 1975 di daerah Parakan, Temanggung. Prasasti tembaga ini dikeluarkan pada masa Raja Balitung dan bertahun 829 Saka, atau 907 Masehi. Isinya menyebut bahwa Desa Rukam hilang atau hancur karena letusan gunung api. Nini Haji Rakryan Sanjiwana, bangsawan perempuan yang tampaknya berkedudukan tinggi dan mungkin nenek raja, memerintahkan agar desa itu dihuni kembali. Desa Rukam kemudian ditetapkan sebagai sima, sehingga penduduknya dibebaskan dari sebagian pajak, tetapi wajib merawat bangunan suci di Limwung. Upacara penetapan sima itu dihadiri para pejabat dan disertai persembahan, makan bersama, dan pertunjukan. Nama Sanjiwana juga muncul dalam Prasasti Rumwiga dari masa yang berdekatan. Banyak ahli menduga Candi Sojiwan, candi Buddha di Desa Kebon Dalem Kidul, Prambanan, dibangun atau dipersembahkan untuk tokoh ini, karena nama Sojiwan mirip dengan Sanjiwana. Candi Sojiwan terkenal dengan relief di kaki candi yang menggambarkan cerita-cerita binatang dari Pancatantra dan Jataka, seperti kisah kura-kura yang dibawa terbang oleh angsa. Candi ini dipugar dalam waktu yang lama, sejak 1990-an sampai selesai pada 2011.",
      L3: "Prasasti Rukam sangat berharga karena merupakan salah satu catatan tertulis tentang bencana gunung api dari masa Jawa Kuno. Para ahli geologi dan sejarah memakainya untuk membahas hubungan antara letusan gunung dan kehidupan masyarakat di Jawa Tengah. Gunung yang meletus tidak disebut namanya. Karena prasasti ditemukan di Temanggung, sebagian peneliti menduga yang dimaksud Gunung Sindoro atau Sumbing, sementara yang lain mempertimbangkan Merapi. Letak Desa Rukam dan bangunan suci di Limwung juga belum pasti. Prasasti ini juga memperlihatkan peran perempuan bangsawan dalam pemerintahan Medang. Rakryan Sanjiwana memiliki wewenang untuk memerintahkan pembangunan kembali desa dan menetapkan sima, wewenang yang biasanya dimiliki raja atau pejabat tinggi. Hal ini sejalan dengan prasasti-prasasti lain yang menyebut perempuan sebagai penyumbang bangunan suci dan pemilik tanah. Penyamaan Sanjiwana dengan Candi Sojiwan berdasarkan kemiripan nama dan Prasasti Rumwiga, tetapi tidak ada prasasti di candi itu yang menyebutnya langsung. Penanggalan candi berdasarkan gaya juga tidak terlalu tepat, sehingga ada yang menempatkannya pada pertengahan abad ke-9, sebelum masa Sanjiwana. Jika demikian, nama Sojiwan mungkin hanya bertahan sebagai sebutan setempat yang kebetulan mirip. Kasus ini mengingatkan bahwa hubungan antara prasasti dan bangunan sering bersifat dugaan, walaupun dugaan itu masuk akal dan berguna untuk menyusun gambaran sejarah. Bagi masyarakat di lereng gunung api masa kini, Prasasti Rukam juga menjadi pengingat bahwa bencana serupa pernah terjadi dan dapat terulang.",
    },
    catatan: "Nama gunung yang meletus dan letak Desa Rukam tidak diketahui. Hubungan Rakryan Sanjiwana dengan Candi Sojiwan masih dugaan.",
    sumber: ["Prasasti Rukam (907)", "Prasasti Rumwiga (awal abad ke-10)", "Laporan pemugaran Candi Sojiwan (1996–2011)"],
    kuis: {
      tanya: "Mengapa Desa Rukam harus dibangun kembali menurut prasastinya?",
      pilihan: ["Karena hancur oleh letusan gunung api", "Karena diserang armada Chola", "Karena terendam banjir laut"],
      benar: 0,
      penjelasan: "Prasasti Rukam menyebut desa itu hancur karena letusan gunung api, lalu Rakryan Sanjiwana memerintahkan agar desa dihuni kembali dan dijadikan sima."
    },
    keputusan: {
      peran: "Rakryan Sanjiwana",
      situasi: "Desa Rukam hancur oleh letusan gunung. Penduduknya mengungsi, dan bangunan suci yang biasa mereka rawat terbengkalai.",
      pilihan: [
        { id: "a", teks: "Perintahkan desa dihuni kembali dan tetapkan sebagai sima dengan kewajiban merawat bangunan suci.", konsekuensi: "Penduduk mendapat keringanan pajak untuk bangkit kembali, dan bangunan suci kembali terawat.", historis: true },
        { id: "b", teks: "Biarkan desa itu kosong dan pindahkan penduduk ke tempat lain.", konsekuensi: "Skenario alternatif: penduduk lebih aman dari gunung, tetapi sawah dan bangunan suci terlantar." },
        { id: "c", teks: "Tetap tarik pajak penuh dari penduduk yang kembali.", konsekuensi: "Skenario alternatif: kas tidak berkurang, tetapi penduduk kesulitan membangun kembali hidupnya." }
      ],
      hasilHistoris: "Rakryan Sanjiwana memerintahkan Desa Rukam dihuni kembali dan dijadikan sima pada 907."
    }
  },
  {
    id: "evt0-063",
    judul: "Pertunjukan wayang dalam prasasti Jawa Kuno",
    tahun: "abad ke-9–11",
    mulai: 840,
    akhir: 1030,
    lokasi: { nama: "Jawa Tengah, wilayah Medang", lat: -7.6, lng: 110.25, presisi: "kawasan" },
    kategori: "budaya",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/4/44/COLLECTIE_TROPENMUSEUM_Wajang_kulit_pop_voorstellende_Bima_TMnr_8-265.jpg", alt: "Wayang kulit tokoh Bima, koleksi Tropenmuseum", sumber: "Wikimedia Commons · CC BY-SA 3.0" },
    ringkas: "Prasasti abad ke-9 dan ke-10 sudah menyebut pemain wayang dan pertunjukan kisah Bima, bukti bahwa wayang adalah seni yang sangat tua.",
    cerita: {
      L1: "Wayang sudah dikenal di Jawa lebih dari seribu tahun lalu. Prasasti-prasasti dari abad ke-9 dan ke-10 menyebut pemain wayang di antara para penghibur dalam upacara penetapan sima. Salah satu prasasti dari masa Raja Balitung mencatat seorang bernama Galigi yang memainkan wayang untuk para dewa dengan membawakan kisah Bima Kumara. Kakawin Arjunawiwaha dari abad ke-11 juga menggambarkan penonton wayang yang menangis.",
      L2: "Upacara penetapan sima di Jawa Kuno biasanya ditutup dengan pesta. Para pejabat dan tamu makan bersama, minum, lalu menonton berbagai hiburan. Prasasti-prasasti mencatat para penghibur itu dengan istilah-istilah khusus, seperti penari, penabuh, pelawak, dan pemain topeng. Salah satu istilah yang muncul sejak abad ke-9 adalah haringgit, dari kata ringgit yang berarti wayang. Prasasti Kuti dari tahun 840 termasuk yang sering dikutip menyebut istilah semacam ini di antara para penghibur yang dilarang masuk atau dikenai aturan di wilayah sima. Keterangan paling terkenal berasal dari Prasasti Wukajana, dari masa Raja Balitung pada awal abad ke-10. Prasasti itu menyebut si Galigi mawayang buat hyang, macarita Bhima Kumara, yang berarti Galigi memainkan wayang untuk para dewa dengan membawakan kisah Bima muda. Bima adalah tokoh Pandawa yang kuat dari kisah Mahabharata, dan kisahnya masih sering dibawakan dalang sampai sekarang. Pada abad ke-11, Mpu Kanwa dalam Kakawin Arjunawiwaha menulis tentang orang yang menonton wayang lalu menangis dan terharu, padahal mereka tahu bahwa yang bergerak dan berbicara hanyalah kulit yang diukir. Kalimat itu menunjukkan bahwa wayang kulit dengan tokoh-tokoh dari kulit berukir sudah dikenal pada masa itu.",
      L3: "Keterangan prasasti tentang wayang banyak dibahas dalam sejarah seni pertunjukan Indonesia. Sebagian ahli Belanda pada awal abad ke-20 menduga wayang berasal dari India atau Tiongkok, karena di kedua tempat itu juga ada pertunjukan bayangan. Para sarjana lain, termasuk J.L.A. Brandes dan kemudian banyak peneliti Indonesia, menekankan bahwa wayang berakar pada upacara pemujaan leluhur di Jawa, ketika bayangan dianggap sebagai perwujudan roh. Kalimat mawayang buat hyang, memainkan wayang untuk para dewa atau leluhur, sering dipakai untuk mendukung pendapat bahwa wayang awalnya bagian dari upacara keagamaan. Namun prasasti tidak menjelaskan bentuk wayang pada masa itu. Tidak diketahui apakah tokohnya dibuat dari kulit, kayu, atau bahan lain, dan apakah pertunjukannya memakai layar dan lampu seperti wayang kulit sekarang. Kalimat dalam Arjunawiwaha tentang kulit yang diukir memberi petunjuk penting, tetapi itu baru dari abad ke-11. Wayang kulit yang kita kenal sekarang juga sudah banyak berubah, terutama setelah masa Islam ketika bentuk tokoh-tokohnya digayakan lebih jauh dari bentuk manusia. Para ahli juga berdebat tentang tanggal Prasasti Wukajana, karena sebagian angkanya tidak terbaca jelas. Meskipun banyak pertanyaan tersisa, prasasti-prasasti ini membuktikan bahwa kisah-kisah Mahabharata sudah dibawakan dalam pertunjukan di Jawa sejak awal abad ke-10. Pada 2003 UNESCO menetapkan wayang sebagai mahakarya warisan budaya lisan dan takbenda, pengakuan atas seni yang usianya lebih dari seribu tahun ini.",
    },
    catatan: "Bentuk wayang pada abad ke-9 dan ke-10 tidak diketahui. Tanggal Prasasti Wukajana tidak terbaca lengkap, sehingga hanya dapat ditempatkan pada masa Balitung.",
    sumber: ["Prasasti Kuti (840) dan Prasasti Wukajana (masa Balitung)", "Mpu Kanwa, Kakawin Arjunawiwaha (sekitar 1030)", "UNESCO, The Wayang Puppet Theatre (2003)"],
    kuis: {
      tanya: "Kisah apa yang dibawakan si Galigi dalam pertunjukan wayang menurut Prasasti Wukajana?",
      pilihan: ["Kisah Bima Kumara", "Kisah Ramayana di Alengka", "Kisah Panji dan Candra Kirana"],
      benar: 0,
      penjelasan: "Prasasti Wukajana menyebut si Galigi memainkan wayang untuk para dewa dengan membawakan kisah Bima Kumara, yaitu Bima muda."
    },
    keputusan: {
      peran: "Penyelenggara upacara penetapan sima",
      situasi: "Para pejabat dan tamu sudah makan bersama. Kamu harus memilih hiburan penutup yang pantas untuk upacara suci.",
      pilihan: [
        { id: "a", teks: "Undang pemain wayang untuk membawakan kisah Bima bagi para dewa dan tamu.", konsekuensi: "Upacara ditutup dengan pertunjukan yang dicatat dalam prasasti, salah satu bukti tertua wayang di Jawa.", historis: true },
        { id: "b", teks: "Cukup akhiri upacara tanpa hiburan.", konsekuensi: "Skenario alternatif: biaya lebih hemat, tetapi upacara terasa kurang meriah bagi para tamu." },
        { id: "c", teks: "Undang penari dari negeri asing.", konsekuensi: "Skenario alternatif: tamu terkesan dengan hal baru, tetapi pertunjukan itu kurang menyatu dengan upacara setempat." }
      ],
      hasilHistoris: "Prasasti dari masa Balitung mencatat si Galigi memainkan wayang dengan kisah Bima Kumara dalam upacara."
    }
  },
  {
    id: "evt0-064",
    judul: "Sang Hyang Kamahayanikan, kitab Buddha Mantrayana dari masa Sindok",
    tahun: "sekitar 929–947",
    mulai: 929,
    akhir: 947,
    lokasi: { nama: "Jawa Timur, masa pemerintahan Mpu Sindok", lat: -7.55, lng: 112.3, presisi: "kawasan" },
    kategori: "agama",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a0/Lontar_manuscripts.jpg/960px-Lontar_manuscripts.jpg", alt: "Naskah-naskah lontar koleksi Balai Bahasa Provinsi Bali", sumber: "Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Kitab Buddha berbahasa Sanskerta dan Jawa Kuno yang mengajarkan jalan Mantrayana, disusun pada masa Mpu Sindok dan disimpan dalam lontar di Bali.",
    cerita: {
      L1: "Sang Hyang Kamahayanikan adalah kitab ajaran Buddha aliran Mantrayana yang disusun di Jawa Timur pada masa Raja Mpu Sindok, sekitar pertengahan abad ke-10. Kitab ini berisi bait-bait Sanskerta yang dijelaskan dalam bahasa Jawa Kuno. Isinya mengajarkan cara mencapai kebuddhaan melalui samadi, mantra, dan pemahaman tentang para Buddha. Naskahnya bertahan dalam bentuk lontar di Bali.",
      L2: "Kitab ini disebut disusun oleh Mpu Shri Sambhara Suryawarana untuk Raja Sindok, raja Medang yang memindahkan pusat kerajaan ke Jawa Timur pada 929. Walaupun Sindok sendiri pemuja Siwa, ia dikenal melindungi agama Buddha, dan kitab ini menunjukkan kegiatan para pendeta Buddha di istananya. Bentuk kitabnya khas Jawa: satu bait Sanskerta dikutip, lalu diterangkan panjang dalam bahasa Jawa Kuno supaya mudah dipahami murid. Isinya dimulai dengan nasihat bagi orang yang ingin menempuh jalan Mahayana, seperti menjaga perilaku dan menjauhi keinginan berlebihan. Kemudian dijelaskan berbagai tingkat pencapaian dan susunan para dewa Buddha. Salah satu bagian penting menggambarkan lima Buddha atau Pancatathagata, yaitu Wairocana, Aksobhya, Ratnasambhawa, Amitabha, dan Amoghasiddhi, masing-masing dengan arah mata angin, warna, dan lambangnya sendiri. Kitab ini juga menjelaskan hubungan antara para Buddha, dewi-dewi pendamping, dan para bodhisattwa, sehingga memberi gambaran tentang susunan mandala yang dipakai dalam samadi. Naskah-naskah lontar yang memuat kitab ini ditemukan dan disalin di Bali, tempat banyak karya sastra Jawa Kuno terselamatkan setelah masa Majapahit. Pada 1910 J. Kats menerbitkan teks dan terjemahannya dalam bahasa Belanda.",
      L3: "Sang Hyang Kamahayanikan menjadi salah satu sumber terpenting tentang agama Buddha di Jawa, karena kebanyakan keterangan lain hanya berasal dari arca dan bangunan. Para ahli memakainya untuk menafsirkan susunan arca Buddha di candi-candi, termasuk Borobudur. Misalnya, arca-arca Buddha di relung Borobudur yang berbeda sikap tangan di setiap sisi sering dihubungkan dengan lima Buddha dalam kitab ini. Namun cara ini mengandung masalah. Borobudur selesai dibangun sekitar satu abad sebelum kitab ini disusun, sehingga ajaran yang tergambar mungkin sudah berubah. Kitab ini juga tidak menyebut Borobudur sama sekali. Karena itu banyak peneliti menganggap kitab ini berguna sebagai pembanding, tetapi tidak dapat dipakai sebagai petunjuk langsung untuk memahami candi. Pertanyaan lain menyangkut keaslian dan susunan naskah. Naskah lontar di Bali disalin berkali-kali selama berabad-abad, dan beberapa bagian mungkin ditambahkan atau diubah oleh para penyalin. Para ahli juga membandingkan isinya dengan kitab-kitab Mantrayana dari India dan Tibet, dan menemukan banyak kesamaan sekaligus beberapa unsur yang khas Jawa. Misalnya, penekanan pada hubungan antara ajaran Buddha dan dewa-dewa Siwa dalam beberapa bagian sering dibaca sebagai tanda awal paham Siwa-Buddha yang kuat pada masa Singhasari dan Majapahit. Kitab ini memperlihatkan bahwa Jawa tidak hanya menerima ajaran dari India, tetapi juga menyusun kitab sendiri untuk mengajarkannya dalam bahasa setempat. Penerbitan ulang dan terjemahan baru ke dalam bahasa Indonesia membantu kitab ini dibaca lebih luas.",
    },
    catatan: "Nama penyusun dan hubungan kitab ini dengan masa Sindok berasal dari keterangan dalam naskah. Naskah yang ada adalah salinan lontar Bali dari masa yang jauh lebih muda.",
    sumber: ["Sang Hyang Kamahayanikan (abad ke-10)", "J. Kats, Sang Hyang Kamahayanikan: Oud-Javaansche tekst (1910)", "Lokesh Chandra, kajian Sang Hyang Kamahayanikan dan Borobudur"],
    kuis: {
      tanya: "Bagaimana bentuk penulisan Sang Hyang Kamahayanikan?",
      pilihan: ["Bait Sanskerta yang dijelaskan dalam bahasa Jawa Kuno", "Seluruhnya dalam bahasa Tionghoa", "Syair Melayu tanpa bahasa Sanskerta"],
      benar: 0,
      penjelasan: "Kitab ini mengutip bait-bait Sanskerta, lalu menjelaskannya dalam bahasa Jawa Kuno supaya mudah dipahami murid."
    },
    keputusan: {
      peran: "Pendeta Buddha di istana Mpu Sindok",
      situasi: "Murid-muridmu kesulitan memahami kitab-kitab Sanskerta dari India. Raja melindungi agama Buddha walaupun ia memuja Siwa.",
      pilihan: [
        { id: "a", teks: "Susun kitab yang mengutip bait Sanskerta lalu menjelaskannya dalam bahasa Jawa Kuno.", konsekuensi: "Ajaran lebih mudah dipelajari, dan kitabmu disalin turun-temurun sampai ke Bali.", historis: true },
        { id: "b", teks: "Ajarkan hanya secara lisan tanpa menulis kitab.", konsekuensi: "Skenario alternatif: ajaran tetap rahasia, tetapi mudah hilang ketika guru wafat." },
        { id: "c", teks: "Paksa murid menghafal teks Sanskerta tanpa penjelasan.", konsekuensi: "Skenario alternatif: teks asli terjaga, tetapi hanya sedikit murid yang benar-benar memahami isinya." }
      ],
      hasilHistoris: "Sang Hyang Kamahayanikan disusun pada masa Sindok dengan bait Sanskerta dan penjelasan Jawa Kuno, lalu bertahan dalam lontar di Bali."
    }
  },
  {
    id: "evt0-065",
    judul: "Mpu Dharmaja menggubah Kakawin Smaradahana",
    tahun: "sekitar 1115–1130",
    mulai: 1115,
    akhir: 1130,
    lokasi: { nama: "Kadiri, Jawa Timur", lat: -7.82, lng: 112.01, presisi: "kawasan" },
    kategori: "budaya",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/34/Smaradahana_%28I_Ketut_Ged%C3%A9%29.jpg/960px-Smaradahana_%28I_Ketut_Ged%C3%A9%29.jpg", alt: "Lukisan kain dari Bali sekitar 1890 yang menggambarkan adegan Smaradahana", sumber: "Wikimedia Commons · domain publik" },
    ringkas: "Kakawin tentang terbakarnya Dewa Kama oleh mata ketiga Siwa, dipersembahkan kepada Raja Kameswara dari Kadiri.",
    cerita: {
      L1: "Pada masa Raja Kameswara dari Kadiri, sekitar awal abad ke-12, pujangga Mpu Dharmaja menggubah Kakawin Smaradahana. Judulnya berarti terbakarnya Smara, nama lain Dewa Kama, dewa cinta. Kakawin ini bercerita tentang Kama yang terbakar oleh api dari mata ketiga Siwa. Sang pujangga memuji Raja Kameswara dan permaisurinya sebagai titisan Kama dan istrinya, Ratih.",
      L2: "Kisah dalam Smaradahana berasal dari mitologi India. Para dewa terancam oleh raksasa Nilarudraka, yang hanya dapat dikalahkan oleh putra Siwa. Masalahnya, Siwa sedang bertapa dan tidak memedulikan dunia. Para dewa lalu mengutus Kama, dewa cinta, untuk membangunkan Siwa dan membangkitkan rasa cintanya kepada Dewi Uma. Kama melepaskan panah-panah bunganya. Siwa memang terbangun, tetapi marah karena tapanya diganggu, lalu membakar Kama dengan api dari mata ketiganya. Ratih, istri Kama, menyusul suaminya ke dalam api. Kemudian Siwa bersatu dengan Uma dan lahirlah Ganesha, yang mengalahkan raksasa itu. Kama dan Ratih tidak lenyap. Roh mereka disebar ke dunia dan tinggal di hati manusia sebagai rasa cinta. Dalam penutup kakawin, Mpu Dharmaja menyebut bahwa Raja Kameswara adalah titisan Kama, dan permaisurinya, Sri Kirana, adalah titisan Ratih. Pujian ini menghubungkan raja dengan dewa yang tampan dan penuh cinta, sekaligus menunjukkan keindahan pasangan istana. Kakawin ini ditulis dengan bahasa yang sangat halus dan penuh gambaran alam, seperti bunga, bulan, dan suasana taman, yang menjadi ciri sastra Kadiri.",
      L3: "Smaradahana menarik perhatian para ahli karena hubungannya dengan kisah Panji. Dalam cerita Panji yang terkenal di Jawa dan Asia Tenggara, tokoh Panji Inu Kertapati dari Janggala menikah dengan Candra Kirana dari Kadiri. Poerbatjaraka berpendapat bahwa kisah Panji berakar pada pasangan Kameswara dan Sri Kirana dalam Smaradahana, sehingga raja dan permaisuri Kadiri kemudian dikenang sebagai pahlawan cerita rakyat. Pendapat ini banyak diikuti, walaupun kisah Panji juga memadukan banyak unsur lain dan baru tercatat dalam naskah yang jauh lebih muda. Tahun pemerintahan Kameswara juga tidak pasti. Prasasti yang dikaitkan dengannya sedikit, sehingga sejarawan hanya dapat menempatkannya di antara raja-raja Kadiri awal abad ke-12. Para ahli sastra, seperti P.J. Zoetmulder dalam kajiannya tentang sastra Jawa Kuno, memuji Smaradahana sebagai salah satu kakawin terindah. Ia juga mencatat bahwa para pujangga Kadiri menggubah kisah dari India dengan bebas, menambah dan mengurangi bagian sesuai selera istana Jawa. Kisah Smaradahana terus hidup di Bali, misalnya dalam lukisan kain dan pertunjukan, seperti terlihat pada lukisan dari akhir abad ke-19. Bagi masyarakat Bali, kisah ini juga dihubungkan dengan hari raya dan upacara tertentu. Dengan demikian kakawin dari abad ke-12 ini menjadi jembatan antara mitologi India, istana Kadiri, dan budaya Bali hingga kini. Kakawin ini juga menunjukkan bahwa sastra istana dapat menjadi sumber sejarah, karena menyebut nama raja dan permaisuri yang hampir tidak tercatat di prasasti.",
    },
    catatan: "Tahun pemerintahan Raja Kameswara tidak pasti. Hubungan kakawin ini dengan kisah Panji adalah pendapat para ahli, terutama Poerbatjaraka.",
    sumber: ["Mpu Dharmaja, Kakawin Smaradahana (awal abad ke-12)", "R.Ng. Poerbatjaraka, Smaradahana (1931)", "P.J. Zoetmulder, Kalangwan: Sastra Jawa Kuno Selayang Pandang (terjemahan 1983)"],
    kuis: {
      tanya: "Siapa yang menurut Kakawin Smaradahana merupakan titisan Dewa Kama?",
      pilihan: ["Raja Kameswara dari Kadiri", "Airlangga", "Balaputradewa"],
      benar: 0,
      penjelasan: "Mpu Dharmaja memuji Raja Kameswara sebagai titisan Kama dan permaisurinya, Sri Kirana, sebagai titisan Ratih."
    },
    keputusan: {
      peran: "Mpu Dharmaja",
      situasi: "Raja Kameswara memintamu menggubah karya yang indah. Kamu ingin memuji raja sekaligus menghibur istana.",
      pilihan: [
        { id: "a", teks: "Gubah kisah Kama yang terbakar oleh Siwa, lalu puji raja dan permaisuri sebagai titisan Kama dan Ratih.", konsekuensi: "Karyamu menjadi salah satu kakawin terindah dan ikut mengilhami kisah-kisah sesudahnya.", historis: true },
        { id: "b", teks: "Tulis daftar kemenangan raja dalam perang.", konsekuensi: "Skenario alternatif: raja senang, tetapi karya itu kurang hidup sebagai sastra." },
        { id: "c", teks: "Terjemahkan kisah India apa adanya tanpa menyebut raja.", konsekuensi: "Skenario alternatif: kisah tetap setia pada asalnya, tetapi tidak berkaitan dengan istana Kadiri." }
      ],
      hasilHistoris: "Mpu Dharmaja menggubah Kakawin Smaradahana dan memuji Raja Kameswara serta Sri Kirana sebagai titisan Kama dan Ratih."
    }
  },
  {
    id: "evt0-066",
    judul: "Kisah Kresna dalam Kakawin Kresnayana dan Hariwangsa",
    tahun: "abad ke-12",
    mulai: 1104,
    akhir: 1157,
    lokasi: { nama: "Kadiri, Jawa Timur", lat: -7.85, lng: 112.05, presisi: "kawasan" },
    kategori: "budaya",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/e/ea/COLLECTIE_TROPENMUSEUM_Bas-reli%C3%ABfs_op_de_Candi_Induk_Panataran_tempelcomplex_TMnr_60037357.jpg", alt: "Relief pada Candi Induk Penataran, foto tahun 1867", sumber: "Wikimedia Commons · CC BY-SA 3.0" },
    ringkas: "Dua kakawin dari masa Kadiri menceritakan Kresna melarikan Rukmini, dan kisahnya kelak dipahat pada relief Candi Penataran.",
    cerita: {
      L1: "Pada abad ke-12, para pujangga Kadiri menggubah dua kakawin tentang Kresna, titisan Dewa Wisnu. Kakawin Kresnayana karya Mpu Triguna dan Kakawin Hariwangsa karya Mpu Panuluh sama-sama menceritakan Kresna yang melarikan Rukmini, putri yang akan dinikahkan dengan raja lain. Kisah Kresna ini kemudian dipahat pada relief Candi Penataran di Blitar pada abad ke-14.",
      L2: "Kakawin Kresnayana digubah oleh Mpu Triguna, kemungkinan pada masa Raja Warsajaya di awal abad ke-12. Kakawin Hariwangsa digubah oleh Mpu Panuluh pada masa Raja Jayabhaya, yang memerintah sekitar 1135 sampai 1157. Mpu Panuluh juga ikut menyelesaikan Kakawin Bharatayuddha yang dimulai Mpu Sedah. Kedua kakawin bercerita tentang Rukmini, putri Raja Bhismaka dari Kundina, yang akan dinikahkan dengan Raja Cedi. Rukmini sebenarnya mencintai Kresna. Pada hari menjelang pernikahan, Kresna datang dan membawa Rukmini pergi, lalu mengalahkan para raja yang mengejarnya. Pernikahan Kresna dan Rukmini menjadi puncak kisah. Para pujangga menambahkan banyak gambaran tentang keindahan alam, peperangan, dan perasaan para tokoh. Dalam Hariwangsa, Mpu Panuluh juga memuji Raja Jayabhaya sebagai titisan Wisnu, sama seperti Kresna. Dengan cara itu kisah dari India dipakai untuk memuliakan raja Jawa. Kisah Kresna sangat digemari di Jawa Timur. Pada abad ke-14, relief Kresnayana dipahat di teras kedua Candi Induk Penataran, kompleks candi terbesar di Jawa Timur, sementara teras pertama dihiasi relief Ramayana. Para pemahat Penataran menggambarkan tokoh-tokohnya dengan gaya pipih yang mirip wayang.",
      L3: "Kedua kakawin ini memperlihatkan cara pujangga Jawa mengolah sumber dari India. Kisah Kresna dan Rukmini berasal dari kitab-kitab seperti Harivamsa dan Bhagavata Purana, tetapi para pujangga Kadiri tidak sekadar menerjemahkan. Mereka menyusun ulang alur cerita, menambah adegan, dan memasukkan suasana alam serta adat istana Jawa. P.J. Zoetmulder menunjukkan bahwa kakawin Jawa Kuno memiliki aturan persajakan India, tetapi isi dan rasa bahasanya sangat Jawa. Hubungan antara kakawin dan relief Penataran juga menarik perhatian. Relief dibuat sekitar dua abad setelah kakawin digubah, sehingga para ahli membandingkan adegan-adegannya untuk mengetahui versi cerita mana yang diikuti pemahat. Beberapa adegan cocok dengan Kresnayana, tetapi ada juga yang berbeda, mungkin karena pemahat mengikuti versi lisan atau pertunjukan yang berkembang kemudian. Penanggalan Kresnayana sendiri tidak pasti, karena nama raja yang disebut dalam kakawin hanya dapat dicocokkan dengan sedikit prasasti. Pujian kepada raja sebagai titisan Wisnu juga dibahas sebagai bagian dari ideologi kerajaan Kadiri. Raja-raja Kadiri, seperti Jayabhaya, menampilkan diri sebagai penyelamat dunia yang membawa ketertiban, mirip Kresna dalam cerita. Gagasan ini kemudian tetap hidup di Jawa, termasuk dalam ramalan-ramalan yang dikaitkan dengan nama Jayabhaya pada masa yang jauh lebih muda. Kisah Kresna dan Rukmini juga terus dibawakan dalam wayang dan sastra Jawa Baru, sehingga warisan para pujangga Kadiri masih terasa sampai sekarang.",
    },
    catatan: "Tahun penggubahan Kakawin Kresnayana tidak pasti. Relief Penataran dibuat sekitar dua abad setelah kakawin ditulis dan tidak selalu sama dengan isinya.",
    sumber: ["Mpu Triguna, Kakawin Kresnayana (awal abad ke-12)", "Mpu Panuluh, Kakawin Hariwangsa (masa Jayabhaya)", "P.J. Zoetmulder, Kalangwan: Sastra Jawa Kuno Selayang Pandang (terjemahan 1983)"],
    kuis: {
      tanya: "Siapa putri yang dilarikan Kresna dalam Kakawin Kresnayana dan Hariwangsa?",
      pilihan: ["Rukmini", "Sita", "Drupadi"],
      benar: 0,
      penjelasan: "Kedua kakawin menceritakan Kresna yang melarikan Rukmini, putri Raja Bhismaka, sebelum ia dinikahkan dengan raja lain."
    },
    keputusan: {
      peran: "Mpu Panuluh di istana Jayabhaya",
      situasi: "Raja Jayabhaya ingin dikenang sebagai raja besar. Kamu harus memilih kisah yang cocok untuk memuliakannya.",
      pilihan: [
        { id: "a", teks: "Gubah kisah Kresna dan Rukmini, lalu puji raja sebagai titisan Wisnu seperti Kresna.", konsekuensi: "Raja dimuliakan melalui kisah yang indah, dan kakawinmu bertahan hingga kini.", historis: true },
        { id: "b", teks: "Tulis kronik perang raja tanpa kisah dewa.", konsekuensi: "Skenario alternatif: catatan lebih lugas, tetapi kurang menyentuh hati pendengar istana." },
        { id: "c", teks: "Gubah kisah tentang raja negeri asing.", konsekuensi: "Skenario alternatif: kisahnya baru, tetapi tidak menghubungkan Jayabhaya dengan dewa yang dihormati." }
      ],
      hasilHistoris: "Mpu Panuluh menggubah Kakawin Hariwangsa pada masa Jayabhaya dan memuji raja sebagai titisan Wisnu."
    }
  },
  {
    id: "evt0-067",
    judul: "Pasar dan pekan lima hari di Jawa Kuno",
    tahun: "abad ke-9–11",
    mulai: 850,
    akhir: 1050,
    lokasi: { nama: "Dataran Jawa Tengah dan Jawa Timur", lat: -7.7, lng: 110.6, presisi: "kawasan" },
    kategori: "perdagangan",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Javanese_week.jpg/960px-Javanese_week.jpg", alt: "Tanda-tanda pekan lima hari Jawa (pasaran), terbitan tahun 1820", sumber: "Wikimedia Commons · domain publik" },
    ringkas: "Prasasti Jawa Kuno mencatat tanggal dengan pekan lima hari, yang juga menentukan hari pasar bergilir antardesa.",
    cerita: {
      L1: "Orang Jawa sejak dulu mengenal pekan lima hari: Legi, Pahing, Pon, Wage, dan Kliwon. Hitungan ini sudah dipakai dalam prasasti-prasasti Jawa Kuno dari abad ke-9. Selain untuk menandai tanggal, pekan lima hari juga dipakai untuk mengatur pasar. Pasar diadakan bergiliran di beberapa desa yang berdekatan, sehingga pedagang dapat berpindah dari satu pasar ke pasar lain setiap hari.",
      L2: "Prasasti Jawa Kuno biasanya dibuka dengan tanggal yang sangat rinci. Selain tahun Saka, bulan, dan tanggal, prasasti menyebut nama hari dalam tiga pekan sekaligus: pekan enam hari, pekan lima hari, dan pekan tujuh hari. Nama hari dalam pekan lima hari ditulis dengan singkatan, seperti U untuk Umanis atau Legi, Pa untuk Pahing, Po untuk Pon, Wa untuk Wagai atau Wage, dan Ka untuk Kaliwuan atau Kliwon. Pekan enam hari, yang disebut sadwara, sudah tidak dipakai lagi di Jawa, tetapi pekan lima dan tujuh hari masih bertahan. Gabungan hari dari pekan lima dan tujuh hari, seperti Senin Legi atau Jumat Kliwon, masih dipakai orang Jawa untuk menentukan hari baik. Prasasti juga sering menyebut para pedagang, seperti abakul untuk pedagang eceran dan adagang untuk pedagang, beserta barang yang mereka jual, misalnya beras, garam, minyak, kain, gula, dan alat logam. Pedagang dikenai pajak, dan prasasti sima sering mengatur batas jumlah pedagang yang dibebaskan dari pajak di desa itu. Banyak sejarawan menduga pasar di Jawa Kuno sudah diadakan menurut pekan lima hari, seperti pasar tradisional yang namanya masih memakai hari pasaran, misalnya Pasar Legi atau Pasar Kliwon.",
      L3: "Hubungan antara pekan lima hari dan pasar bergilir sudah lama dibahas. Di Jawa masa kemudian dikenal sistem mancapat, ketika satu desa pusat dan empat desa di sekitarnya, menurut arah mata angin, bergantian menjadi tempat pasar sesuai hari pasaran. Para ahli seperti Jan Wisseman Christie meneliti prasasti-prasasti Jawa Kuno untuk mencari bukti sistem semacam itu pada abad ke-9 dan ke-10. Prasasti memang menunjukkan bahwa perdagangan desa sangat ramai dan diatur, tetapi tidak ada prasasti yang menjelaskan sistem mancapat secara langsung. Karena itu gambaran pasar bergilir pada masa Jawa Kuno sebagian merupakan penarikan mundur dari keadaan yang lebih muda. Asal-usul pekan lima hari juga diperdebatkan. Hitungan ini tidak berasal dari India, berbeda dengan pekan tujuh hari yang dikenal dari astronomi India. Sebagian peneliti menduga pekan lima hari sudah dipakai di Jawa sebelum pengaruh India, dan berkaitan dengan siklus pasar di masyarakat petani. Hitungan pekan pendek seperti ini juga dikenal di berbagai masyarakat Asia Tenggara dan Afrika Barat, yang sama-sama memiliki pasar bergilir. Raffles dalam bukunya tentang sejarah Jawa pada awal abad ke-19 mencatat tanda-tanda pekan lima hari, menunjukkan bahwa hitungan ini tetap hidup selama seribu tahun. Prasasti-prasasti Jawa Kuno dengan tanggal lengkapnya juga memungkinkan para ahli menghitung tanggal Masehi dengan tepat, karena gabungan tiga pekan dan bulan hanya cocok dengan hari-hari tertentu. Dengan demikian, kebiasaan menghitung hari yang tampak sederhana ini menjadi alat penting bagi sejarawan.",
    },
    catatan: "Prasasti tidak menjelaskan cara kerja pasar bergilir secara langsung. Gambaran pasar menurut pekan lima hari pada masa Jawa Kuno sebagian disimpulkan dari keadaan masa kemudian.",
    sumber: ["Prasasti-prasasti Jawa Kuno abad ke-9 sampai ke-11", "Jan Wisseman Christie, kajian pasar dan perdagangan dalam prasasti Jawa Kuno", "Thomas Stamford Raffles, The History of Java (1817)"],
    kuis: {
      tanya: "Hari-hari apa saja yang termasuk pekan lima hari Jawa?",
      pilihan: ["Legi, Pahing, Pon, Wage, dan Kliwon", "Senin, Selasa, Rabu, Kamis, dan Jumat", "Tunglai, Haryang, Wurukung, Paningron, dan Uwas"],
      benar: 0,
      penjelasan: "Pekan lima hari Jawa terdiri dari Legi atau Umanis, Pahing, Pon, Wage, dan Kliwon, yang sudah dipakai dalam prasasti sejak abad ke-9."
    },
    keputusan: {
      peran: "Pemimpin desa di dataran Jawa Tengah",
      situasi: "Penduduk desamu dan desa-desa tetangga ingin berjual beli, tetapi pedagang tidak bisa datang ke semua desa setiap hari.",
      pilihan: [
        { id: "a", teks: "Sepakati dengan desa tetangga agar pasar diadakan bergiliran menurut hari dalam pekan lima hari.", konsekuensi: "Pedagang dapat berkeliling setiap hari, dan setiap desa mendapat hari pasarnya sendiri.", historis: true },
        { id: "b", teks: "Adakan pasar setiap hari di desamu saja.", konsekuensi: "Skenario alternatif: desamu ramai, tetapi desa tetangga merasa dirugikan dan bisa membuat pasar saingan." },
        { id: "c", teks: "Larang pedagang dari luar desa.", konsekuensi: "Skenario alternatif: pedagang setempat terlindungi, tetapi barang dari luar menjadi langka dan mahal." }
      ],
      hasilHistoris: "Masyarakat Jawa memakai pekan lima hari untuk menandai tanggal dan, menurut dugaan banyak ahli, untuk mengatur pasar bergilir."
    }
  },
  {
    id: "evt0-068",
    judul: "Perempuan dalam prasasti Jawa Kuno",
    tahun: "abad ke-9–11",
    mulai: 820,
    akhir: 1050,
    lokasi: { nama: "Candi Plaosan, Prambanan", lat: -7.74, lng: 110.505, presisi: "situs" },
    kategori: "politik",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/Candi_Plaosan_Lor_%28South_Plaosan_Temple%29_04.jpg/960px-Candi_Plaosan_Lor_%28South_Plaosan_Temple%29_04.jpg", alt: "Candi Plaosan Lor bagian selatan di Klaten", sumber: "Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Prasasti Jawa Kuno menyebut perempuan sebagai ratu, penyumbang bangunan suci, pemilik tanah, saksi, dan pedagang.",
    cerita: {
      L1: "Prasasti-prasasti Jawa Kuno dari abad ke-9 sampai ke-11 menyebut banyak perempuan dengan peran penting. Ada ratu dan putri raja yang memerintah atau menyumbang bangunan suci, ada perempuan bangsawan yang menetapkan sima, dan ada perempuan desa yang menjadi pedagang. Keterangan ini menunjukkan bahwa perempuan di Jawa Kuno memiliki hak dan peran yang cukup luas.",
      L2: "Contoh peran perempuan terlihat di banyak tempat. Di kompleks Candi Plaosan terdapat puluhan prasasti pendek yang menyebut para penyumbang bangunan, dan sebagian di antaranya perempuan bangsawan. Sri Kahulunan, gelar seorang ratu atau bangsawan perempuan tinggi pada pertengahan abad ke-9, disebut dalam prasasti sebagai penyumbang tanah untuk merawat bangunan suci. Pada awal abad ke-10, Rakryan Sanjiwana memerintahkan desa yang hancur dibangun kembali dan dijadikan sima. Putri Mpu Sindok, Sri Isyanatunggawijaya, menjadi ratu yang memerintah dan menurunkan Wangsa Isyana. Di Bali, Mahendradatta, putri dari Jawa, memerintah bersama suaminya, Udayana, dan namanya disebut lebih dulu dalam prasasti mereka. Di tingkat desa, prasasti sering menyebut perempuan sebagai pemilik sawah, saksi dalam upacara penetapan sima, dan penerima hadiah kain atau perhiasan. Para pedagang perempuan juga tercatat, misalnya penjual kain dan barang-barang rumah tangga. Daftar hadiah dalam upacara sima biasanya membedakan hadiah untuk para pejabat laki-laki dan istri mereka, yang menunjukkan bahwa istri pejabat ikut hadir dan dihormati dalam upacara resmi.",
      L3: "Kajian tentang perempuan dalam prasasti Jawa Kuno berkembang pada akhir abad ke-20. Antoinette Barrett Jones, dalam kajiannya tentang Jawa awal abad ke-10 berdasarkan prasasti, mencatat banyak perempuan yang memiliki tanah, menjadi saksi, dan menerima hadiah. Sejarawan seperti Barbara Watson Andaya kemudian membahas kedudukan perempuan di Asia Tenggara secara lebih luas, dan menunjukkan bahwa di banyak masyarakat Asia Tenggara perempuan memiliki peran ekonomi yang besar, misalnya dalam perdagangan dan pengelolaan harta keluarga. Pandangan ini berbeda dengan anggapan lama bahwa perempuan di masa lalu selalu berada di bawah bayang-bayang laki-laki. Namun prasasti juga memiliki batas. Prasasti dibuat terutama untuk mencatat urusan tanah dan pajak, sehingga perempuan muncul hanya ketika urusan itu menyangkut mereka. Kehidupan sehari-hari kebanyakan perempuan, seperti kerja di sawah, menenun, dan mengurus rumah tangga, jarang tercatat. Perempuan bangsawan lebih sering disebut daripada perempuan biasa. Identitas beberapa tokoh juga diperdebatkan. Gelar Sri Kahulunan, misalnya, ada yang menafsirkannya sebagai gelar Pramodawardhani, putri Samaratungga, sedangkan yang lain menganggapnya gelar ibu suri atau bangsawan lain. Di samping itu, istilah dalam prasasti tidak selalu jelas menunjukkan jenis kelamin seseorang, sehingga jumlah perempuan yang tercatat mungkin lebih banyak atau lebih sedikit dari perkiraan. Meskipun demikian, bukti dari prasasti cukup kuat untuk menunjukkan bahwa perempuan Jawa Kuno ikut serta dalam kehidupan politik, agama, dan ekonomi, bukan hanya sebagai pendamping laki-laki.",
    },
    catatan: "Identitas beberapa tokoh perempuan, seperti pemilik gelar Sri Kahulunan, masih diperdebatkan. Prasasti lebih banyak mencatat perempuan bangsawan daripada perempuan biasa.",
    sumber: ["Prasasti-prasasti pendek Candi Plaosan (pertengahan abad ke-9)", "Antoinette M. Barrett Jones, Early Tenth Century Java from the Inscriptions (1984)", "Barbara Watson Andaya, The Flaming Womb (2006)"],
    kuis: {
      tanya: "Siapa putri Mpu Sindok yang kemudian menjadi ratu dan menurunkan Wangsa Isyana?",
      pilihan: ["Sri Isyanatunggawijaya", "Ratu Sima", "Tribhuwana Tunggadewi"],
      benar: 0,
      penjelasan: "Sri Isyanatunggawijaya, putri Mpu Sindok, memerintah sebagai ratu dan menurunkan raja-raja Wangsa Isyana."
    },
    keputusan: {
      peran: "Perempuan bangsawan di Jawa Tengah abad ke-9",
      situasi: "Kamu memiliki sawah yang luas dan ingin ikut membangun kompleks bangunan suci yang sedang didirikan raja.",
      pilihan: [
        { id: "a", teks: "Sumbangkan bangunan kecil dan tanah untuk perawatannya, lalu minta namamu dipahat sebagai penyumbang.", konsekuensi: "Namamu tercatat dalam prasasti, dan sumbanganmu ikut membentuk kompleks suci itu.", historis: true },
        { id: "b", teks: "Serahkan semua urusan sumbangan kepada suamimu.", konsekuensi: "Skenario alternatif: keluarga tetap menyumbang, tetapi namamu sendiri tidak tercatat." },
        { id: "c", teks: "Simpan hasil sawah untuk keluargamu saja.", konsekuensi: "Skenario alternatif: hartamu terjaga, tetapi kamu tidak ikut dalam kegiatan keagamaan istana." }
      ],
      hasilHistoris: "Prasasti-prasasti Jawa Kuno, seperti di Candi Plaosan, mencatat perempuan bangsawan sebagai penyumbang bangunan suci dan pemilik tanah."
    }
  },
  {
    id: "evt0-069",
    judul: "Rakai, watak, dan wanua: susunan pemerintahan Medang",
    tahun: "abad ke-9–10",
    mulai: 820,
    akhir: 1000,
    lokasi: { nama: "Temanggung, Kedu, Jawa Tengah", lat: -7.31, lng: 110.18, presisi: "kawasan" },
    kategori: "politik",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Prasasti_Wanua_Tnah_II.jpg/960px-Prasasti_Wanua_Tnah_II.jpg", alt: "Prasasti Wanua Tengah II dari Temanggung", sumber: "Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Kerajaan Medang tersusun dari desa-desa yang dipimpin para tetua dan daerah-daerah watak yang dikuasai bangsawan bergelar rakai.",
    cerita: {
      L1: "Kerajaan Medang di Jawa Tengah dan Jawa Timur tidak diperintah dari satu pusat saja. Dasarnya adalah wanua, yaitu desa yang dipimpin para tetua yang disebut rama. Beberapa desa membentuk watak, daerah yang dikuasai bangsawan bergelar rakai atau rakryan. Raja berada di atas para rakai. Gelar rakai biasanya diikuti nama daerah, seperti Rakai Pikatan yang berarti penguasa Pikatan.",
      L2: "Prasasti-prasasti Jawa Kuno memperlihatkan susunan pemerintahan berlapis. Di tingkat paling bawah ada wanua, desa dengan sawah, kebun, dan penduduknya sendiri. Desa dipimpin dewan para rama, yaitu para tetua yang mengurus pembagian air, penyelesaian sengketa, dan pemungutan pajak untuk diteruskan ke atas. Di atas wanua ada watak, wilayah yang terdiri dari banyak desa. Penguasa watak bergelar rakai atau rakryan, dan gelarnya menunjukkan wilayah yang ia kuasai. Banyak raja Medang juga dikenal dengan gelar rakai, misalnya Rakai Panangkaran, Rakai Pikatan, dan Rakai Kayuwangi, karena sebelum naik takhta mereka adalah penguasa watak tertentu. Di istana, raja dibantu para pejabat tinggi, terutama rakryan mapatih i hino, lalu rakryan i halu, i sirikan, dan i wka. Jabatan-jabatan ini sering dipegang putra raja atau kerabat dekat. Ketika raja menetapkan sima, keputusan itu disampaikan melalui para pejabat ke penguasa watak, lalu kepada para rama di desa yang bersangkutan. Upacara penetapan sima dihadiri wakil-wakil dari desa-desa tetangga sebagai saksi. Prasasti Wanua Tengah dari Temanggung, misalnya, mencatat status sawah sebuah desa yang berubah-ubah dari pemerintahan ke pemerintahan, sehingga memperlihatkan hubungan erat antara desa dan raja.",
      L3: "Para sejarawan berbeda pendapat tentang seberapa kuat kekuasaan raja Medang. Jan Wisseman Christie, dalam kajiannya tentang raja dan rama pada 1983, menunjukkan bahwa kerajaan Jawa Kuno sangat bergantung pada kerja sama para penguasa watak dan desa. Raja tidak memerintah secara langsung atas semua desa, melainkan melalui jaringan bangsawan yang memiliki wilayah dan pengikut sendiri. Pandangan ini sering disebut model kerajaan longgar atau mandala, berbeda dengan bayangan lama tentang kerajaan yang sangat terpusat. Sebagian ahli lain, seperti Boechari, menekankan bahwa raja tetap memiliki kekuasaan besar, terlihat dari kemampuannya menetapkan sima di mana saja dan menarik pajak dari banyak daerah. Perdebatan ini penting untuk memahami pergantian raja dan perpindahan pusat kerajaan. Jika para rakai cukup kuat, mereka bisa bersaing memperebutkan takhta, dan banyak pergantian raja di Medang memang tampak tidak mulus. Daftar raja dalam prasasti-prasasti seperti Mantyasih dan Wanua Tengah III, yang menyebut para raja dengan gelar rakai, menunjukkan bahwa takhta sering berpindah di antara cabang-cabang keluarga bangsawan. Istilah-istilah pemerintahan Jawa Kuno juga tidak selalu mudah diterjemahkan. Kata watak, misalnya, kadang dipakai untuk wilayah dan kadang untuk kelompok orang. Para ahli seperti Antoinette Barrett Jones membuat daftar pejabat dan istilah dari ratusan prasasti untuk menyusun gambaran yang lebih jelas. Susunan desa yang dipimpin dewan tetua ternyata bertahan lama, dan jejaknya masih terlihat dalam pemerintahan desa di Jawa dan Bali sampai sekarang.",
    },
    catatan: "Arti beberapa istilah pemerintahan Jawa Kuno, seperti watak, masih diperdebatkan. Seberapa kuat kekuasaan raja atas para rakai juga ditafsirkan berbeda.",
    sumber: ["Prasasti Wanua Tengah III (908) dan Prasasti Mantyasih (907)", "Jan Wisseman Christie, Raja and Rama: The Classical State in Early Java (1983)", "Antoinette M. Barrett Jones, Early Tenth Century Java from the Inscriptions (1984)"],
    kuis: {
      tanya: "Apa arti gelar Rakai Pikatan?",
      pilihan: ["Penguasa daerah Pikatan", "Pendeta tertinggi Siwa", "Panglima armada laut"],
      benar: 0,
      penjelasan: "Gelar rakai diikuti nama daerah yang dikuasai, sehingga Rakai Pikatan berarti penguasa watak Pikatan."
    },
    keputusan: {
      peran: "Rama atau tetua desa di Kedu",
      situasi: "Utusan raja datang membawa kabar bahwa desamu akan dijadikan sima untuk merawat bangunan suci. Penguasa watak juga ingin tetap mendapat bagian.",
      pilihan: [
        { id: "a", teks: "Hadiri upacara penetapan sima bersama saksi dari desa tetangga dan catat aturan barunya.", konsekuensi: "Hak dan kewajiban desa menjadi jelas, dan perselisihan dengan penguasa watak dapat dicegah.", historis: true },
        { id: "b", teks: "Tolak keputusan itu karena desa lebih suka diatur penguasa watak.", konsekuensi: "Skenario alternatif: hubungan dengan rakai terjaga, tetapi desamu bisa berselisih dengan raja." },
        { id: "c", teks: "Terima sima tetapi diam-diam tetap membayar pajak ke rakai.", konsekuensi: "Skenario alternatif: semua pihak tampak puas, tetapi penduduk menanggung beban ganda." }
      ],
      hasilHistoris: "Desa-desa di Medang diatur melalui jaringan rama, rakai, dan raja, seperti terlihat dalam upacara penetapan sima yang dicatat prasasti."
    }
  },
  {
    id: "evt0-070",
    judul: "Alat-alat musik di relief Borobudur",
    tahun: "sekitar 800–825",
    mulai: 800,
    akhir: 825,
    lokasi: { nama: "Candi Borobudur, Magelang", lat: -7.6079, lng: 110.2038, presisi: "situs" },
    kategori: "budaya",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/e/e4/Kinnaras_with_cymbals_and_stick-zither_vina_from_Borobudur%2C_photo_by_Kassian_C%C3%A9phas_-_Relief_of_the_hidden_base_of_Borobudur_-_1890-1891_veena.jpg", alt: "Relief kinnara memainkan simbal dan sitar tongkat di kaki tersembunyi Borobudur, foto Kassian Céphas 1890–1891", sumber: "Wikimedia Commons · domain publik" },
    ringkas: "Relief Borobudur menggambarkan ratusan pemain musik dengan genderang, seruling, kecapi, simbal, dan alat musik lain.",
    cerita: {
      L1: "Relief-relief Borobudur tidak hanya bercerita tentang ajaran Buddha, tetapi juga menggambarkan kehidupan sehari-hari, termasuk musik. Di banyak panel terlihat orang dan makhluk kahyangan memainkan genderang, seruling, kecapi, simbal, lonceng, dan kerang. Gambar-gambar ini menjadi bukti tertua tentang alat musik di Jawa dan membantu para ahli menelusuri sejarah gamelan.",
      L2: "Borobudur memiliki lebih dari seribu panel relief cerita. Di antara adegan-adegan itu, pemain musik sering muncul dalam upacara, arak-arakan, pesta istana, dan perayaan di kahyangan. Para peneliti menghitung ratusan gambar alat musik yang dapat dikelompokkan menjadi beberapa jenis. Ada alat musik pukul seperti genderang berbagai ukuran, simbal, dan lonceng. Ada alat musik tiup seperti seruling dan terompet dari kerang. Ada pula alat musik petik, seperti kecapi berbentuk busur dan sitar tongkat, yaitu alat musik bersenar yang direntangkan pada sebatang kayu dengan wadah gema dari labu. Salah satu contoh terkenal ditemukan di kaki tersembunyi Borobudur, bagian dasar candi yang tertutup batu tambahan. Pada 1890 dan 1891, bagian itu dibuka sementara dan dipotret oleh Kassian Céphas, fotografer Jawa pertama yang terkenal. Foto-fotonya memperlihatkan kinnara, makhluk setengah manusia setengah burung, yang memainkan simbal dan sitar tongkat. Setelah dipotret, relief itu ditutup kembali kecuali satu sudut yang kini bisa dilihat pengunjung. Di relief lain terlihat juga alat musik yang mirip kendang dan beberapa jenis alat pukul, yang mungkin merupakan leluhur alat-alat gamelan.",
      L3: "Relief alat musik di Borobudur memicu perdebatan tentang asal-usul gamelan. Sebagian peneliti melihat alat-alat seperti kecapi busur dan sitar tongkat sebagai pengaruh India, karena alat serupa digambarkan dalam seni India pada masa yang sama. Yang lain menekankan alat-alat yang tampak khas Asia Tenggara, seperti beberapa jenis genderang dan alat pukul. Gong perunggu besar, ciri utama gamelan sekarang, tidak jelas terlihat di relief Borobudur, sehingga banyak ahli menduga gong baru berkembang kemudian, terutama pada masa Jawa Timur. Jaap Kunst, ahli musik Belanda yang meneliti musik Jawa pada awal abad ke-20, termasuk yang pertama mempelajari alat musik di relief candi secara sistematis. Ia menunjukkan bahwa relief dapat menjadi sumber penting, tetapi juga mengingatkan bahwa pemahat mungkin menggambarkan alat musik secara disederhanakan atau mengikuti contoh dari India. Pada 2021, sebuah gerakan yang dikenal sebagai Sound of Borobudur mengajak para musisi dan pembuat alat musik membuat ulang alat-alat dari relief, lalu memainkannya dalam pertunjukan. Usaha ini menarik perhatian luas, tetapi para ahli mengingatkan bahwa bunyi asli alat-alat itu tidak dapat diketahui dengan pasti, karena relief tidak menunjukkan bahan, ukuran, atau cara menyetel nada. Hasil pembuatan ulang lebih tepat dianggap tafsiran kreatif daripada pemulihan bunyi masa lalu. Meskipun demikian, relief Borobudur membuktikan bahwa musik menjadi bagian penting dari upacara dan kehidupan istana di Jawa sejak abad ke-9.",
    },
    catatan: "Jumlah gambar alat musik di relief Borobudur dihitung berbeda oleh para peneliti. Bentuk dan bunyi asli alat-alat itu hanya dapat diperkirakan dari gambar.",
    sumber: ["Relief Candi Borobudur (awal abad ke-9)", "Jaap Kunst, Hindu-Javanese Musical Instruments (1927, edisi Inggris 1968)", "Foto Kassian Céphas tentang kaki tersembunyi Borobudur (1890–1891)"],
    kuis: {
      tanya: "Siapa yang memotret relief di kaki tersembunyi Borobudur pada 1890–1891?",
      pilihan: ["Kassian Céphas", "Thomas Stamford Raffles", "Jaap Kunst"],
      benar: 0,
      penjelasan: "Kaki tersembunyi Borobudur dibuka sementara pada 1890–1891 dan dipotret oleh Kassian Céphas sebelum ditutup kembali."
    },
    keputusan: {
      peran: "Kepala pemahat relief Borobudur",
      situasi: "Kamu harus menggambarkan adegan kebahagiaan di kahyangan dan upacara di istana. Para pemahat bertanya bagaimana menunjukkan suasana meriah.",
      pilihan: [
        { id: "a", teks: "Pahatkan para pemain musik dengan alat-alat yang dikenal di istana dan kuil, dari genderang sampai kecapi.", konsekuensi: "Relief menjadi hidup dan kelak menjadi bukti tertua tentang alat musik di Jawa.", historis: true },
        { id: "b", teks: "Pahatkan hanya tokoh-tokoh yang duduk bersamadi.", konsekuensi: "Skenario alternatif: suasana tenang, tetapi gambaran kehidupan istana hilang." },
        { id: "c", teks: "Tiru semua alat musik dari contoh gambar India.", konsekuensi: "Skenario alternatif: gambar sesuai contoh, tetapi tidak menunjukkan alat musik setempat." }
      ],
      hasilHistoris: "Relief Borobudur menggambarkan ratusan pemain musik dengan berbagai alat musik, sumber penting bagi sejarah musik Jawa."
    }
  },
  {
    id: "evt0-071",
    judul: "Candi Ijo di bukit tertinggi sekitar Prambanan",
    tahun: "abad ke-9",
    mulai: 850,
    akhir: 900,
    lokasi: { nama: "Sambirejo, Prambanan, Sleman", lat: -7.7838, lng: 110.5121, presisi: "situs" },
    kategori: "agama",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Candi_Ijo_%281%29.jpg/960px-Candi_Ijo_%281%29.jpg", alt: "Candi Ijo di bukit Gumuk Ijo, Sleman", sumber: "Wikimedia Commons · CC BY-SA 3.0" },
    ringkas: "Kompleks candi Siwa bertingkat di bukit Gumuk Ijo, dengan prasasti yang mengulang mantra kutukan enam belas kali.",
    cerita: {
      L1: "Candi Ijo berdiri di bukit Gumuk Ijo di Sleman, sekitar empat kilometer di tenggara Candi Prambanan. Letaknya paling tinggi di antara candi-candi di sekitar Yogyakarta, sehingga dari halamannya terlihat dataran Prambanan dan Bandara Adisutjipto. Kompleks candi Siwa ini dibangun pada abad ke-9 di atas sebelas teras bertingkat. Di sana ditemukan prasasti berisi mantra kutukan yang diulang-ulang.",
      L2: "Kompleks Candi Ijo terdiri dari sekitar tujuh belas bangunan yang tersebar di sebelas teras, dari yang paling rendah di barat sampai yang paling tinggi di timur. Candi induk berdiri di teras teratas, menghadap ke barat, dengan bilik berisi lingga dan yoni. Di depannya berderet tiga candi pendamping yang diduga dipersembahkan untuk Brahma, Wisnu, dan Siwa, atau untuk wahana dewa-dewa tersebut. Dinding candi induk dihiasi pahatan kala dan makara yang halus, serta relung-relung untuk arca dewa. Salah satu temuan penting adalah sebuah prasasti batu yang memuat kalimat om sarwwawinasa, sarwwawinasa, yang diulang enam belas kali. Kalimat itu berarti semoga semuanya binasa, dan dianggap sebagai mantra kutukan atau penolak bahaya bagi siapa saja yang merusak tempat suci itu. Di kompleks ini juga ditemukan prasasti pendek pada sebuah batu yang dibaca guywan, yang oleh sebagian ahli diartikan sebagai tempat pertapaan. Nama Ijo berasal dari Gumuk Ijo, yang berarti bukit hijau, nama yang juga muncul dalam prasasti dari abad ke-10 sebagai nama desa di sekitarnya. Pemugaran candi induk dan beberapa candi pendamping dilakukan bertahap oleh lembaga pelestarian purbakala, dan penggalian di teras-teras bawah masih terus menemukan sisa bangunan baru.",
      L3: "Candi Ijo menarik karena letaknya di bukit, berbeda dengan kebanyakan candi di dataran Prambanan. Sebagian ahli menghubungkannya dengan tradisi punden berundak, yaitu tempat suci bertingkat di lereng bukit yang sudah dikenal sebelum pengaruh India. Susunan teras yang makin tinggi ke arah timur dapat dibaca sebagai perpaduan antara konsep gunung suci dalam ajaran Hindu dan pemujaan tempat tinggi dalam kepercayaan setempat. Pendapat ini masuk akal, tetapi sulit dibuktikan, karena banyak candi bukit di Jawa Tengah juga dapat dijelaskan dengan ajaran Hindu saja. Penanggalan Candi Ijo pada paruh kedua abad ke-9 berdasarkan gaya pahatan dan bentuk aksara pada prasastinya. Pada masa itu, dataran Prambanan menjadi pusat pembangunan besar, termasuk kompleks Siwa Prambanan yang diresmikan pada 856. Candi Ijo mungkin dibangun oleh bangsawan atau pendeta yang dekat dengan istana. Mantra kutukan yang diulang enam belas kali juga dibahas para ahli epigrafi. Pengulangan seperti itu jarang ditemukan dan mungkin berkaitan dengan upacara penyucian atau perlindungan tempat suci, yang dipercaya makin kuat jika mantra diucapkan berulang kali. Sebagian peneliti melihat hubungan dengan praktik esoterik yang juga berkembang dalam agama Siwa di Jawa. Kini Candi Ijo menjadi tempat yang ramai dikunjungi untuk melihat matahari terbenam. Keramaian ini membawa manfaat bagi masyarakat, tetapi juga tantangan untuk menjaga kelestarian teras-teras yang belum dipugar.",
    },
    catatan: "Arti kata guywan dan fungsi pasti mantra yang diulang enam belas kali masih ditafsirkan berbeda. Penanggalan candi berdasarkan gaya dan aksara.",
    sumber: ["Prasasti batu dari Candi Ijo (abad ke-9)", "Laporan pemugaran Candi Ijo oleh lembaga pelestarian purbakala Yogyakarta", "Jacques Dumarçay, The Temples of Java (1986)"],
    kuis: {
      tanya: "Kalimat apa yang diulang enam belas kali dalam prasasti Candi Ijo?",
      pilihan: ["Om sarwwawinasa", "Om mani padme hum", "Siddham swasti"],
      benar: 0,
      penjelasan: "Prasasti batu di Candi Ijo mengulang kalimat om sarwwawinasa, yang berarti semoga semuanya binasa, sebagai mantra kutukan atau penolak bahaya."
    },
    keputusan: {
      peran: "Pendeta pengelola Candi Ijo",
      situasi: "Kompleks candi di bukit sudah selesai. Kamu khawatir tempat suci ini dirusak atau dicuri bahannya setelah kamu tiada.",
      pilihan: [
        { id: "a", teks: "Pahat prasasti berisi mantra kutukan yang diulang-ulang untuk melindungi tempat suci.", konsekuensi: "Mantra itu bertahan dan kini menjadi salah satu prasasti yang unik di Jawa.", historis: true },
        { id: "b", teks: "Tempatkan penjaga bersenjata secara turun-temurun.", konsekuensi: "Skenario alternatif: penjagaan nyata, tetapi butuh biaya dan tanah untuk menghidupi penjaga." },
        { id: "c", teks: "Serahkan perlindungan sepenuhnya kepada desa di kaki bukit.", konsekuensi: "Skenario alternatif: desa merasa memiliki candi, tetapi tidak ada aturan tertulis yang mengikat." }
      ],
      hasilHistoris: "Di Candi Ijo dipahat prasasti yang mengulang mantra om sarwwawinasa enam belas kali."
    }
  },
  {
    id: "evt0-072",
    judul: "Candi Ngawen dan arca-arca singanya",
    tahun: "abad ke-9",
    mulai: 800,
    akhir: 850,
    lokasi: { nama: "Ngawen, Muntilan, Magelang", lat: -7.6, lng: 110.31, presisi: "situs" },
    kategori: "agama",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/9/91/COLLECTIE_TROPENMUSEUM_De_Candi_Ngawen_TMnr_10015991.jpg", alt: "Candi Ngawen di Muntilan dalam foto lama koleksi Tropenmuseum", sumber: "Wikimedia Commons · CC BY-SA 3.0" },
    ringkas: "Lima candi Buddha berjajar di dekat Muntilan, dua di antaranya dihiasi arca singa berdiri di setiap sudut.",
    cerita: {
      L1: "Candi Ngawen adalah kompleks lima candi Buddha yang berjajar dari utara ke selatan di dekat Muntilan, Magelang, tidak jauh dari Borobudur dan Mendut. Candi ini terkenal karena arca singa di sudut-sudut kakinya, yang berdiri tegak seperti menopang bangunan. Para ahli menduga Candi Ngawen adalah bangunan suci bernama Wenuwana yang disebut dalam prasasti tahun 824.",
      L2: "Kelima candi di kompleks Ngawen dibangun di atas tanah datar dan diberi nomor I sampai V. Candi II dan IV memiliki bentuk yang lebih lengkap, dengan arca singa di keempat sudut kakinya. Singa-singa itu digambarkan berdiri dengan kaki belakang, dan mulutnya berfungsi sebagai pancuran untuk mengalirkan air hujan dari atas candi. Cara memadukan hiasan dan fungsi seperti ini termasuk unik di Jawa. Di dalam bilik Candi II terdapat arca Buddha duduk yang kepalanya sudah hilang. Sikap tangannya menunjukkan bahwa arca itu mungkin menggambarkan Ratnasambhawa, salah satu dari lima Buddha dalam ajaran Mahayana. Candi Ngawen ditemukan kembali pada masa kolonial dalam keadaan runtuh, dan Candi II dipugar oleh dinas purbakala Hindia Belanda pada akhir 1920-an. Foto-foto dari masa itu memperlihatkan pekerjaan pemugaran dan keadaan candi sebelum ditata. Letaknya di jalur antara Borobudur dan dataran Prambanan membuat banyak ahli menghubungkannya dengan kegiatan pembangunan pada masa Syailendra. J.G. de Casparis mengusulkan bahwa Candi Ngawen adalah Wenuwana, yang berarti hutan bambu, bangunan suci yang disebut dalam Prasasti Karangtengah tahun 824. Nama Ngawen sendiri diduga berasal dari kata awi atau awu, yang dalam beberapa bahasa berkaitan dengan bambu.",
      L3: "Penyamaan Candi Ngawen dengan Wenuwana dalam Prasasti Karangtengah adalah salah satu contoh cara para ahli menghubungkan nama dalam prasasti dengan bangunan yang masih ada. Usulan de Casparis didasarkan pada kemiripan arti nama dan letak candi yang tidak jauh dari tempat prasasti ditemukan. Namun bukti langsung, seperti prasasti di candi itu sendiri, tidak ada. Sebagian peneliti menerima usulan itu sebagai kemungkinan kuat, sedangkan yang lain menganggapnya terlalu bergantung pada permainan kata. Prasasti Karangtengah sendiri menyebut bahwa Wenuwana didirikan untuk menyimpan abu jenazah seorang raja, sehingga jika penyamaan itu benar, Candi Ngawen juga memiliki fungsi sebagai tempat penghormatan leluhur. Ini menambah pembahasan tentang hubungan antara candi dan pemujaan leluhur di Jawa. Arca singa Ngawen juga dibahas dalam kajian seni. Singa bukan hewan asli Jawa, sehingga bentuknya mengikuti contoh dari India dan dari seni Buddha di Asia. Para pemahat Jawa menggambarkannya dengan gaya yang khas, setengah singa setengah makhluk khayalan. Penempatan singa sebagai pancuran air menunjukkan kepekaan para pembangun terhadap masalah air hujan yang deras di Jawa, yang dapat merusak bangunan batu. Kini Candi Ngawen lebih sepi dibandingkan Borobudur dan Mendut, padahal kompleks ini memberi gambaran menarik tentang ragam bangunan Buddha pada masa Syailendra. Penelitian lanjutan, misalnya penggalian di halaman kompleks dan pembacaan ulang Prasasti Karangtengah, mungkin kelak dapat memastikan atau membantah dugaan tentang Wenuwana.",
    },
    catatan: "Penyamaan Candi Ngawen dengan Wenuwana dalam Prasasti Karangtengah adalah usulan de Casparis dan belum dapat dibuktikan. Identitas arca Buddha di dalamnya juga hanya perkiraan.",
    sumber: ["Prasasti Karangtengah (824)", "J.G. de Casparis, Prasasti Indonesia I (1950)", "Laporan pemugaran Oudheidkundige Dienst (akhir 1920-an)"],
    kuis: {
      tanya: "Apa fungsi mulut arca singa di sudut Candi Ngawen?",
      pilihan: ["Sebagai pancuran untuk mengalirkan air hujan", "Sebagai tempat menyimpan abu jenazah", "Sebagai lampu minyak"],
      benar: 0,
      penjelasan: "Arca singa di sudut Candi Ngawen berfungsi ganda sebagai hiasan dan pancuran yang mengalirkan air hujan dari atas candi."
    },
    keputusan: {
      peran: "Arsitek kompleks Candi Ngawen",
      situasi: "Hujan deras sering merusak bangunan batu. Kamu ingin candi tetap indah sekaligus tahan air.",
      pilihan: [
        { id: "a", teks: "Pasang arca singa di setiap sudut yang mulutnya menjadi pancuran air hujan.", konsekuensi: "Air hujan mengalir dengan teratur, dan arca singa menjadi ciri khas candi ini.", historis: true },
        { id: "b", teks: "Buat atap candi dari kayu agar air tidak meresap.", konsekuensi: "Skenario alternatif: air tertahan, tetapi kayu cepat lapuk dan harus sering diganti." },
        { id: "c", teks: "Biarkan air mengalir begitu saja di dinding.", konsekuensi: "Skenario alternatif: pembangunan lebih cepat, tetapi batu cepat aus dan berlumut." }
      ],
      hasilHistoris: "Candi Ngawen dibangun dengan arca singa di sudut-sudutnya yang berfungsi sebagai pancuran air hujan."
    }
  },
  {
    id: "evt0-073",
    judul: "Candi Songgoriti di atas mata air panas",
    tahun: "abad ke-10 (perkiraan)",
    mulai: 900,
    akhir: 1000,
    lokasi: { nama: "Songgoriti, Batu, Malang", lat: -7.8746, lng: 112.5136, presisi: "situs" },
    kategori: "agama",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2a/Candi_Sanggariti%2C_Batu%2C_Malang%2C_2017-10-01_04.jpg/960px-Candi_Sanggariti%2C_Batu%2C_Malang%2C_2017-10-01_04.jpg", alt: "Candi Songgoriti di Batu, Malang", sumber: "Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Candi Siwa kecil di lereng Gunung Panderman yang dibangun di dekat sumber air panas dan dipercaya berasal dari masa awal Medang di Jawa Timur.",
    cerita: {
      L1: "Candi Songgoriti berdiri di lereng Gunung Panderman, Kota Batu, Malang, di samping sumber air panas yang masih dipakai untuk mandi. Candi Siwa kecil ini diperkirakan dibangun pada abad ke-10, ketika pusat Kerajaan Medang pindah ke Jawa Timur. Bersama Candi Badut, Songgoriti termasuk candi tertua di daerah Malang. Air panas di dekatnya membuat tempat ini dianggap suci dan berkhasiat.",
      L2: "Candi Songgoriti kini hanya tersisa bagian kaki dan sebagian tubuhnya, dengan beberapa arca yang diletakkan di sekitarnya. Candi ini dibuat dari batu andesit, dan di halamannya terdapat arca-arca dewa Hindu, seperti Ganesha dan Agastya, serta yoni yang menunjukkan pemujaan Siwa. Keunikan candi ini adalah letaknya yang berada tepat di atas atau di samping mata air panas, sehingga uap dan air hangat keluar dari tanah di sekitarnya. Mata air panas di daerah gunung api sering dianggap tempat suci di Jawa dan Bali, karena dipercaya memiliki kekuatan penyembuhan dan penyucian. Tradisi setempat menyebut bahwa candi ini dibangun pada masa Mpu Sindok oleh seorang empu, dan bahwa air di sekitarnya pernah dipakai untuk menempa atau mencuci pusaka. Kisah semacam ini tidak dapat dibuktikan, tetapi menunjukkan bahwa masyarakat mengaitkan tempat ini dengan masa kerajaan awal di Jawa Timur. Daerah Songgoriti kini menjadi kawasan wisata dengan kolam pemandian air panas, penginapan, dan pasar, sementara candinya berada di tengah keramaian itu. Candi ini dipugar beberapa kali, antara lain pada masa kolonial dan kemudian oleh pemerintah Indonesia.",
      L3: "Penanggalan Candi Songgoriti tidak pasti karena tidak ada prasasti yang ditemukan di candi itu. Perkiraan abad ke-10 didasarkan pada bentuk bangunan dan arca yang mirip dengan peninggalan masa peralihan dari Jawa Tengah ke Jawa Timur. Sebagian ahli bahkan menempatkannya pada akhir abad ke-9, sebelum perpindahan pusat kerajaan oleh Sindok. Jika demikian, candi ini memperlihatkan bahwa pemujaan Siwa sudah berkembang di dataran tinggi Malang sebelum Medang pindah ke timur, sejalan dengan bukti dari Candi Badut dan Prasasti Dinoyo yang lebih tua. Kaitan candi dengan mata air panas juga menarik untuk dibandingkan dengan tempat-tempat suci lain di Jawa Timur, seperti petirtaan Jalatunda dan Belahan di lereng Gunung Penanggungan. Di tempat-tempat itu, air dari gunung dialirkan melalui pancuran dan kolam, dan dianggap sebagai air amerta yang suci. Songgoriti berbeda karena airnya panas dan keluar langsung dari tanah. Para ahli juga membahas kerusakan candi akibat uap belerang dan kelembapan, yang membuat batu-batunya cepat lapuk. Upaya pemugaran harus menghadapi masalah ini, dan sebagian batu yang hilang diganti dengan batu baru. Perkembangan wisata di sekitarnya menambah tekanan terhadap candi, sehingga pengaturan kawasan menjadi penting. Candi kecil ini mengingatkan bahwa banyak tempat suci kuno di Jawa dibangun dengan memanfaatkan kekayaan alam gunung api, dari mata air sampai batu andesit.",
    },
    catatan: "Tidak ada prasasti di Candi Songgoriti. Penanggalan abad ke-10 hanya perkiraan, dan kisah tentang pembangunannya pada masa Sindok berasal dari tradisi setempat.",
    sumber: ["Laporan pemugaran Candi Songgoriti", "Tradisi lisan masyarakat Batu", "Sejarah Nasional Indonesia II"],
    kuis: {
      tanya: "Apa keunikan letak Candi Songgoriti?",
      pilihan: ["Dibangun di dekat sumber air panas", "Dibangun di tengah laut", "Dibangun di dalam gua"],
      benar: 0,
      penjelasan: "Candi Songgoriti berdiri di samping sumber air panas di lereng Gunung Panderman, yang dianggap suci dan berkhasiat."
    },
    keputusan: {
      peran: "Pendeta di dataran tinggi Malang",
      situasi: "Di lereng gunung kamu menemukan sumber air panas yang dipercaya menyembuhkan penyakit. Penduduk ingin tempat itu dihormati.",
      pilihan: [
        { id: "a", teks: "Dirikan candi Siwa kecil di dekat sumber air panas itu.", konsekuensi: "Tempat itu menjadi pusat pemujaan dan bertahan sebagai candi hingga kini.", historis: true },
        { id: "b", teks: "Biarkan sumber air tetap alami tanpa bangunan.", konsekuensi: "Skenario alternatif: alam tetap asli, tetapi tidak ada tanda yang mengingatkan kesuciannya." },
        { id: "c", teks: "Tutup sumber air karena baunya menyengat.", konsekuensi: "Skenario alternatif: bau hilang, tetapi penduduk kehilangan tempat penyembuhan." }
      ],
      hasilHistoris: "Candi Songgoriti dibangun di samping sumber air panas di lereng Gunung Panderman."
    }
  },
  {
    id: "evt0-074",
    judul: "Kompleks Candi Bumiayu di tepi Sungai Lematang",
    tahun: "abad ke-9–13",
    mulai: 850,
    akhir: 1200,
    lokasi: { nama: "Bumiayu, Tanah Abang, Penukal Abab Lematang Ilir", lat: -3.36, lng: 104.03, presisi: "situs" },
    kategori: "agama",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/15/Lion_Head_from_Lematang_Ilir_South_Sumatra.jpg/960px-Lion_Head_from_Lematang_Ilir_South_Sumatra.jpg", alt: "Hiasan kepala singa dari terakota yang ditemukan di Lematang Ilir, Sumatra Selatan", sumber: "Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Kompleks candi bata Hindu terbesar di Sumatra Selatan, berdiri di wilayah yang lama berada dalam pengaruh Sriwijaya yang beragama Buddha.",
    cerita: {
      L1: "Di tepi Sungai Lematang, Sumatra Selatan, terdapat kompleks Candi Bumiayu, kumpulan candi bata terbesar di provinsi itu. Para arkeolog menemukan lebih dari sepuluh gundukan candi, arca-arca Hindu, dan hiasan terakota. Kompleks ini dipakai dari sekitar abad ke-9 sampai ke-13. Menariknya, candi-candi ini bercorak Hindu, padahal Sriwijaya yang berkuasa di daerah itu terkenal sebagai pusat agama Buddha.",
      L2: "Kompleks Bumiayu terletak di Kecamatan Tanah Abang, Kabupaten Penukal Abab Lematang Ilir, sekitar seratus dua puluh kilometer di barat daya Palembang. Daerah ini dikelilingi sungai dan parit, sehingga candi-candi berada di tanah yang terlindung air. Laporan pertama tentang sisa bangunan kuno di sana ditulis oleh E.P. Tombrink pada 1864, yang menyebut adanya peninggalan Hindu di daerah Lematang. Penelitian sistematis baru dilakukan sejak 1990-an oleh Pusat Penelitian Arkeologi Nasional dan Balai Arkeologi Palembang. Sampai kini telah ditemukan sedikitnya sebelas candi, sebagian sudah dipugar. Candi-candi itu dibangun dari bata, dengan hiasan dari terakota berbentuk kepala singa, makara, dan tokoh-tokoh khayalan. Di antara arca yang ditemukan terdapat arca Siwa, Agastya, Nandi, dan arca-arca yang berwajah garang. Beberapa arca menunjukkan ciri aliran esoterik dalam agama Siwa. Temuan keramik Tiongkok dari berbagai masa membantu menentukan rentang waktu penggunaan kompleks, dari abad ke-9 sampai sekitar abad ke-13 atau ke-14. Kehadiran kompleks Hindu sebesar ini di pedalaman Sumatra Selatan memperlihatkan bahwa wilayah Sriwijaya tidak hanya dihuni pemeluk agama Buddha.",
      L3: "Candi Bumiayu mengubah gambaran lama tentang Sriwijaya sebagai kerajaan yang seluruhnya beragama Buddha. Para peneliti seperti Bambang Budi Utomo dan tim Pusat Penelitian Arkeologi Nasional menunjukkan bahwa di wilayah pengaruh Sriwijaya hidup juga komunitas pemuja Siwa yang cukup kuat untuk membangun kompleks candi besar. Ada beberapa tafsiran. Sebagian ahli melihat Bumiayu sebagai pusat penguasa daerah yang memiliki agama sendiri tetapi tetap mengakui Sriwijaya. Yang lain menduga kompleks ini berkembang terutama setelah Sriwijaya melemah, ketika penguasa-penguasa daerah tumbuh mandiri. Pengaruh dari Jawa juga dipertimbangkan, karena beberapa ciri arca mirip dengan arca Jawa, dan hubungan Sumatra dengan Jawa cukup erat. Penanggalan Bumiayu juga rumit. Bangunan bata sering diperbaiki dan ditambah selama berabad-abad, sehingga satu candi bisa memiliki beberapa tahap pembangunan. Hiasan terakota kepala singa dalam gambar di sini, misalnya, diperkirakan koleksi museum berasal dari abad ke-14 sampai ke-15, lebih muda dari tahap awal kompleks. Ini menunjukkan bahwa Bumiayu dipakai dalam waktu yang sangat panjang. Situs ini juga menghadapi ancaman dari banjir, penggalian liar, dan perkebunan di sekitarnya. Pemugaran beberapa candi dan pembangunan museum kecil di lokasi membantu melindungi temuan, tetapi masih banyak gundukan yang belum diteliti. Bumiayu memperlihatkan bahwa pedalaman Sumatra Selatan menyimpan sejarah keagamaan yang beragam, jauh melampaui gambaran tentang satu kerajaan Buddha di pesisir.",
    },
    catatan: "Rentang waktu penggunaan Bumiayu berdasarkan keramik dan gaya arca. Hiasan kepala singa dalam gambar diperkirakan berasal dari abad ke-14–15, lebih muda dari tahap awal kompleks.",
    sumber: ["E.P. Tombrink, laporan tentang peninggalan Hindu di Lematang (1864)", "Bambang Budi Utomo dkk., penelitian Situs Bumiayu", "Koleksi Museum Nasional Indonesia"],
    kuis: {
      tanya: "Mengapa kompleks Candi Bumiayu menarik bagi sejarah Sriwijaya?",
      pilihan: ["Karena bercorak Hindu, padahal Sriwijaya terkenal sebagai pusat agama Buddha", "Karena dibangun oleh orang Eropa", "Karena terbuat dari kayu jati"],
      benar: 0,
      penjelasan: "Bumiayu adalah kompleks candi Hindu di wilayah pengaruh Sriwijaya, sehingga menunjukkan bahwa penduduk di sana tidak seluruhnya beragama Buddha."
    },
    keputusan: {
      peran: "Penguasa daerah di tepi Sungai Lematang",
      situasi: "Kamu dan para pengikutmu memuja Siwa, sementara pusat kerajaan di muara Musi melindungi agama Buddha.",
      pilihan: [
        { id: "a", teks: "Bangun kompleks candi Siwa di tanah yang dikelilingi sungai, sambil tetap menjaga hubungan dagang dengan pusat.", konsekuensi: "Komunitasmu memiliki pusat pemujaan sendiri yang bertahan berabad-abad.", historis: true },
        { id: "b", teks: "Beralih ke agama Buddha agar disukai pusat kerajaan.", konsekuensi: "Skenario alternatif: hubungan dengan pusat makin erat, tetapi para pengikutmu bisa menolak." },
        { id: "c", teks: "Memisahkan diri sepenuhnya dari pusat kerajaan.", konsekuensi: "Skenario alternatif: kamu bebas, tetapi kehilangan akses ke perdagangan di muara." }
      ],
      hasilHistoris: "Di tepi Sungai Lematang berkembang kompleks candi Hindu Bumiayu yang dipakai dari sekitar abad ke-9 sampai ke-13."
    }
  },
  {
    id: "evt0-075",
    judul: "Kota Cina, bandar di muara Sungai Deli",
    tahun: "abad ke-11–14",
    mulai: 1070,
    akhir: 1300,
    lokasi: { nama: "Kota Cina, Medan Marelan, Sumatra Utara", lat: 3.77, lng: 98.68, presisi: "situs" },
    kategori: "perdagangan",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/MDDS_06.0001_Koin_Cina_01.jpg/960px-MDDS_06.0001_Koin_Cina_01.jpg", alt: "Uang logam Tiongkok kuno dalam koleksi museum, jenis yang banyak ditemukan di situs Kota Cina", sumber: "Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Situs bandar di pesisir timur Sumatra yang menyimpan puluhan ribu pecahan keramik dan uang logam Tiongkok serta arca-arca bergaya India Selatan.",
    cerita: {
      L1: "Di pinggiran utara Kota Medan terdapat situs Kota Cina, bekas bandar dagang yang ramai sekitar abad ke-11 sampai ke-14. Di sana ditemukan pecahan keramik Tiongkok, uang logam Song, manik-manik, dan arca Buddha serta Wisnu bergaya India Selatan. Temuan ini menunjukkan bahwa pedagang dari Tiongkok, India, dan Nusantara pernah bertemu di muara Sungai Deli.",
      L2: "Nama Kota Cina sudah dipakai penduduk setempat sejak lama, mungkin karena banyaknya pecahan keramik Tiongkok yang muncul di tanah. Penelitian arkeologi dimulai pada awal 1970-an oleh E. Edwards McKinnon bersama peneliti Indonesia, lalu dilanjutkan oleh Pusat Penelitian Arkeologi Nasional, Balai Arkeologi Medan, dan tim internasional. Situs ini dulu terletak dekat pantai, tetapi kini berada beberapa kilometer ke darat karena endapan sungai terus menambah daratan. Para arkeolog menemukan sisa tiang kayu, bata, sumur, dan lapisan tanah yang penuh pecahan tembikar setempat dan keramik Tiongkok. Uang logam Tiongkok yang ditemukan berjumlah ribuan, sebagian besar dari masa Song Utara dan Song Selatan. Selain itu ada arca-arca batu, termasuk arca Buddha dan arca Wisnu serta Laksmi yang gayanya mirip arca dari Tamil Nadu. Para ahli menghubungkan arca-arca ini dengan kehadiran pedagang Tamil, sejalan dengan bukti lain tentang serikat dagang Tamil di Sumatra Utara, seperti prasasti di Barus. Kota Cina tampaknya berkembang setelah serangan Chola ke Sriwijaya pada 1025, ketika bandar-bandar baru tumbuh di pesisir Selat Malaka. Bandar ini kemudian ditinggalkan sekitar abad ke-14, mungkin karena perubahan jalur dagang atau serangan dari luar.",
      L3: "Kota Cina sering dipakai sebagai contoh bandar dagang yang tidak tercatat dalam sumber tertulis. Tidak ada prasasti atau catatan Tiongkok yang jelas menyebut namanya, sehingga hampir semua yang diketahui berasal dari arkeologi. McKinnon menafsirkan Kota Cina sebagai pusat pertukaran yang menghubungkan hasil hutan pedalaman Sumatra Utara, seperti kapur barus dan kemenyan, dengan kapal-kapal dari Tiongkok dan India. Pandangan ini didukung oleh temuan barang impor dalam jumlah besar dan sisa-sisa pengolahan barang dagang. Pertanyaan yang lebih sulit adalah siapa yang menguasai bandar ini. Sebagian peneliti menghubungkannya dengan Kerajaan Aru, yang disebut dalam sumber-sumber abad ke-13 dan ke-14 sebagai kekuatan di pesisir timur Sumatra Utara. Yang lain menduga Kota Cina adalah bandar mandiri yang dikelola para pedagang dan pemuka setempat. Perdebatan juga menyangkut nama situs. Kata cina dalam nama itu mungkin hanya menunjukkan banyaknya keramik Tiongkok, bukan bukti adanya permukiman orang Tiongkok. Para ahli seperti John Miksic dan Daniel Perret menempatkan Kota Cina dalam jaringan bandar Selat Malaka yang lebih luas, bersama Barus, Lamuri, dan Kedah. Sayangnya, situs ini terancam oleh perluasan kota Medan, tambak, dan penggalian liar. Sebagian temuan kini disimpan di Museum Situs Kota Cina yang dibangun di lokasi, sehingga masyarakat dapat melihat jejak bandar kuno di dekat rumah mereka.",
    },
    catatan: "Nama asli bandar ini tidak diketahui, dan hubungannya dengan Kerajaan Aru hanya dugaan. Kata cina dalam nama situs belum tentu menunjukkan permukiman orang Tiongkok.",
    sumber: ["E. Edwards McKinnon, laporan penelitian Kota Cina (1970-an)", "John N. Miksic, Singapore and the Silk Road of the Sea (2013)", "Daniel Perret dkk., penelitian situs-situs pesisir Sumatra Utara"],
    kuis: {
      tanya: "Arca bergaya mana yang ditemukan di Kota Cina dan menunjukkan hubungan dengan pedagang Tamil?",
      pilihan: ["Arca bergaya India Selatan", "Arca bergaya Mesir", "Arca bergaya Yunani"],
      benar: 0,
      penjelasan: "Arca Buddha serta Wisnu dan Laksmi di Kota Cina bergaya India Selatan, yang dihubungkan dengan kehadiran pedagang Tamil."
    },
    keputusan: {
      peran: "Pemuka bandar di muara Sungai Deli",
      situasi: "Setelah Sriwijaya melemah, kapal-kapal mencari tempat singgah baru di pesisir Selat Malaka. Pedagang dari Tiongkok dan India datang ke muara sungaimu.",
      pilihan: [
        { id: "a", teks: "Sediakan tempat tinggal dan pemujaan bagi pedagang asing, sambil mengumpulkan hasil hutan dari pedalaman.", konsekuensi: "Bandar ramai, dan barang dari banyak negeri tertinggal di tanahmu.", historis: true },
        { id: "b", teks: "Hanya izinkan pedagang Tiongkok berlabuh.", konsekuensi: "Skenario alternatif: hubungan dengan Tiongkok erat, tetapi pedagang India pindah ke bandar lain." },
        { id: "c", teks: "Tutup bandar agar tidak menarik perhatian kerajaan besar.", konsekuensi: "Skenario alternatif: kampung aman dari serangan, tetapi kehilangan kekayaan dari perdagangan." }
      ],
      hasilHistoris: "Kota Cina tumbuh menjadi bandar dagang ramai pada abad ke-11 sampai ke-14 sebelum ditinggalkan."
    }
  },
  {
    id: "evt0-076",
    judul: "Prasasti Hujung Langit di Lampung Barat",
    tahun: "997",
    mulai: 997,
    akhir: 997,
    lokasi: { nama: "Bawang, Liwa, Lampung Barat", lat: -5.03, lng: 104.06, presisi: "situs" },
    kategori: "politik",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dd/Prasasti_Hujung_Langit.jpg/960px-Prasasti_Hujung_Langit.jpg", alt: "Prasasti Hujung Langit di Liwa, Lampung Barat", sumber: "Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Prasasti batu di pegunungan Lampung yang mencatat penetapan tanah suci pada 997, salah satu dari sedikit prasasti Sumatra dari masa akhir Sriwijaya.",
    cerita: {
      L1: "Prasasti Hujung Langit adalah batu bertulis di Desa Bawang, dekat Liwa, Lampung Barat. Prasasti ini berangka tahun 919 Saka atau 997 Masehi dan mencatat penetapan sebidang tanah sebagai sima. Tulisannya sudah sangat aus sehingga sulit dibaca. Meskipun begitu, prasasti ini membuktikan bahwa pegunungan Lampung sudah memiliki pemerintahan yang mengenal tulisan pada akhir abad ke-10.",
      L2: "Prasasti Hujung Langit dipahat pada sebuah batu besar yang masih berdiri di tempat aslinya, di lingkungan perkebunan kopi di dataran tinggi Lampung Barat. Batu ini dilaporkan pada masa kolonial dan kemudian dibaca oleh beberapa ahli, terutama Louis-Charles Damais, ahli epigrafi Prancis yang banyak meneliti penanggalan prasasti Nusantara. Damais memastikan angka tahun prasasti ini, yaitu 919 Saka, yang sama dengan 997 Masehi. Bahasa prasasti ini adalah Melayu Kuno dengan pengaruh Jawa Kuno, dan hurufnya mirip aksara yang dipakai di Jawa pada masa itu. Isinya menyebut penetapan tanah di Hujung Langit sebagai sima, yaitu tanah yang dibebaskan dari pajak biasa untuk kepentingan keagamaan. Nama Hujung Langit sendiri berarti ujung langit, nama yang cocok untuk tempat di pegunungan tinggi. Prasasti ini juga menyebut gelar seorang penguasa, tetapi bagian itu rusak sehingga namanya tidak dapat dibaca dengan pasti. Di atas tulisan terdapat gambar pahatan yang diduga menggambarkan senjata atau lambang tertentu. Prasasti ini kini dilindungi dengan cungkup sederhana dan menjadi cagar budaya Kabupaten Lampung Barat.",
      L3: "Prasasti Hujung Langit menarik karena berasal dari masa ketika sumber tertulis tentang Sumatra sangat sedikit. Setelah prasasti-prasasti Sriwijaya abad ke-7, hampir tidak ada prasasti berbahasa Melayu Kuno dari Sumatra Selatan sampai abad ke-10. Karena itu, para ahli bertanya apakah Hujung Langit masih berada di bawah Sriwijaya atau sudah dikuasai pihak lain. Pengaruh Jawa dalam bahasa dan aksaranya membuat sebagian ahli menduga ada hubungan dengan kerajaan di Jawa. Pada akhir abad ke-10, Medang di bawah Dharmawangsa Teguh sedang bermusuhan dengan Sriwijaya, dan catatan Tiongkok menyebut serangan Jawa ke Sanfoqi sekitar 990-an. Sebagian peneliti menduga Lampung, yang berada di antara kedua kerajaan, mungkin terpengaruh persaingan ini. Namun dugaan itu sulit dibuktikan karena isi prasasti yang terbaca tidak menyebut perang atau kerajaan tertentu. Peneliti lain menekankan bahwa pengaruh aksara Jawa bisa saja berasal dari hubungan budaya dan perdagangan, bukan dari penguasaan politik. Kerusakan batu menjadi kendala utama. Pembacaan ulang dengan teknik pemotretan dan pemindaian modern diharapkan dapat mengungkap lebih banyak bagian tulisan. Prasasti ini juga penting bagi masyarakat Lampung Barat sebagai bukti sejarah tertulis tertua di daerah mereka, dan sering dikaitkan dengan asal-usul masyarakat adat Lampung di sekitar Danau Ranau dan Liwa. Dengan demikian, Hujung Langit menjadi titik terang kecil di tengah masa yang hampir gelap dalam sejarah tertulis Sumatra bagian selatan.",
    },
    catatan: "Tulisan prasasti sangat aus. Nama penguasa yang disebut tidak terbaca dengan pasti, dan hubungannya dengan Sriwijaya atau Medang hanya dugaan.",
    sumber: ["Prasasti Hujung Langit (997)", "Louis-Charles Damais, kajian penanggalan prasasti Nusantara (1950-an)", "Sejarah Nasional Indonesia II"],
    kuis: {
      tanya: "Apa yang dicatat dalam Prasasti Hujung Langit?",
      pilihan: ["Penetapan tanah sebagai sima", "Kemenangan armada laut", "Pernikahan seorang putri raja"],
      benar: 0,
      penjelasan: "Prasasti Hujung Langit tahun 997 mencatat penetapan tanah di Hujung Langit sebagai sima untuk kepentingan keagamaan."
    },
    keputusan: {
      peran: "Penguasa di pegunungan Lampung",
      situasi: "Kamu ingin menetapkan tanah suci di dataran tinggi. Juru tulis yang pandai aksara datang dari tempat jauh.",
      pilihan: [
        { id: "a", teks: "Pahatkan penetapan tanah suci itu pada batu besar dengan tahun yang jelas.", konsekuensi: "Batu itu bertahan lebih dari seribu tahun dan menjadi bukti sejarah tertulis di daerahmu.", historis: true },
        { id: "b", teks: "Cukup umumkan secara lisan di depan para tetua.", konsekuensi: "Skenario alternatif: semua orang tahu saat itu, tetapi tidak ada catatan bagi generasi mendatang." },
        { id: "c", teks: "Tulis di daun lontar dan simpan di rumah ibadah.", konsekuensi: "Skenario alternatif: mudah dibuat, tetapi lontar cepat rusak di udara lembap pegunungan." }
      ],
      hasilHistoris: "Penetapan tanah di Hujung Langit dipahat pada batu besar berangka tahun 997."
    }
  },
  {
    id: "evt0-077",
    judul: "Raja Sriwijaya membiayai kuil di Tiongkok",
    tahun: "1003 dan 1079",
    mulai: 1003,
    akhir: 1079,
    lokasi: { nama: "Guangzhou, Tiongkok", lat: 23.13, lng: 113.26, presisi: "kota" },
    kategori: "diplomasi",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Portrait_assis_de_l%27empereur_Song_Zhenzong.jpg/960px-Portrait_assis_de_l%27empereur_Song_Zhenzong.jpg", alt: "Lukisan potret Kaisar Song Zhenzong", sumber: "Wikimedia Commons · domain publik" },
    ringkas: "Para penguasa Sanfoqi mendirikan kuil Buddha untuk mendoakan kaisar Song dan menyumbang perbaikan kuil Tao di Guangzhou.",
    cerita: {
      L1: "Hubungan Sriwijaya dengan Tiongkok tidak hanya berupa pengiriman utusan dan upeti. Pada 1003, utusan Sanfoqi memberi tahu Kaisar Song Zhenzong bahwa raja mereka telah membangun kuil Buddha untuk mendoakan panjang umur sang kaisar. Kaisar memberi nama kuil itu dan mengirim lonceng. Pada 1079, utusan Sanfoqi juga menyumbang banyak uang untuk memperbaiki kuil Tao di Guangzhou.",
      L2: "Catatan resmi Dinasti Song, Song Shi, mencatat bahwa pada 1003 raja Sanfoqi yang namanya ditulis Sili Zhulawuniefu mengirim utusan ke istana. Para ahli membaca nama itu sebagai Sri Culamaniwarmadewa, raja yang juga dikenal dari prasasti Leiden dalam hubungannya dengan biara Buddha di Nagapattinam, India Selatan. Utusan itu melaporkan bahwa raja telah mendirikan sebuah kuil Buddha untuk mendoakan panjang umur kaisar. Kaisar Zhenzong menyambut baik kabar itu dan memberikan nama kuil, Chengtian Wanshou, serta lonceng untuk kuil tersebut. Letak kuil itu tidak disebut dengan jelas dalam catatan, sehingga para ahli berbeda pendapat apakah kuil itu berada di Sanfoqi sendiri atau di Tiongkok. Bukti lain yang lebih jelas berasal dari Guangzhou. Sebuah prasasti tahun 1079 di kuil Tao Tianqing Guan mencatat bahwa seorang pemimpin dari Sanfoqi menyumbangkan sejumlah besar uang untuk memperbaiki kuil itu, yang rusak dan terbengkalai. Prasasti itu menyebut nama-nama utusan dan jumlah sumbangan dengan rinci. Para pedagang dan utusan dari Asia Tenggara memang tinggal cukup lama di Guangzhou, bandar utama Tiongkok untuk perdagangan laut, dan mereka ikut mendukung lembaga-lembaga keagamaan setempat.",
      L3: "Kisah sumbangan Sriwijaya kepada kuil-kuil di Tiongkok memperlihatkan cara kerajaan maritim menjaga hubungan baik dengan kekuatan besar. Para sejarawan seperti Wang Gungwu dan Derek Heng menafsirkan tindakan ini sebagai bagian dari diplomasi dagang. Dengan mendoakan kaisar dan menyumbang kuil, penguasa Sanfoqi memperoleh nama baik di istana dan di kalangan pejabat bandar, sehingga kapal-kapal mereka mendapat perlakuan yang lebih baik. Prasasti Tianqing Guan pertama kali dibahas secara luas oleh Tan Yeok Seong pada pertengahan abad ke-20, dan kemudian dikaji ulang oleh peneliti Tiongkok dan Barat. Prasasti itu menarik karena menyebut sumbangan untuk kuil Tao, bukan kuil Buddha, padahal Sriwijaya dikenal sebagai pusat agama Buddha. Hal ini menunjukkan sikap yang lentur terhadap agama setempat, atau mungkin keinginan untuk mendekati pejabat-pejabat yang mengurus kuil itu. Nama-nama utusan dalam prasasti juga dipakai untuk menelusuri siapa yang berkuasa di Sanfoqi pada akhir abad ke-11, ketika pusat kerajaan mungkin sudah bergeser ke Jambi. Sebagian ahli bahkan menduga bahwa pada masa itu sebutan Sanfoqi dalam catatan Tiongkok tidak lagi selalu merujuk pada penguasa yang sama dengan Sriwijaya abad ke-7. Perdebatan ini belum selesai, tetapi kedua peristiwa itu jelas menunjukkan bahwa orang-orang dari Sumatra ikut aktif dalam kehidupan keagamaan dan sosial di bandar Tiongkok. Kisah ini juga mengingatkan bahwa diplomasi masa lalu sering dijalankan melalui hadiah keagamaan, bukan hanya melalui surat dan perjanjian.",
    },
    catatan: "Letak kuil yang dinamai Kaisar Zhenzong pada 1003 tidak jelas. Hubungan antara Sanfoqi abad ke-11 dan Sriwijaya awal juga masih diperdebatkan.",
    sumber: ["Song Shi, bab tentang Sanfoqi", "Prasasti Tianqing Guan, Guangzhou (1079)", "Derek Heng, Sino-Malay Trade and Diplomacy from the Tenth through the Fourteenth Century (2009)"],
    kuis: {
      tanya: "Apa yang disumbangkan pemimpin dari Sanfoqi menurut prasasti Tianqing Guan tahun 1079?",
      pilihan: ["Uang untuk memperbaiki kuil Tao di Guangzhou", "Kapal perang untuk kaisar", "Gajah putih untuk istana"],
      benar: 0,
      penjelasan: "Prasasti Tianqing Guan mencatat sumbangan besar dari Sanfoqi untuk memperbaiki kuil Tao di Guangzhou."
    },
    keputusan: {
      peran: "Utusan Sanfoqi di Guangzhou",
      situasi: "Kuil tua di bandar Guangzhou rusak dan para pejabat setempat mencari penyumbang. Kapal-kapal kerajaanmu sering berlabuh di sini.",
      pilihan: [
        { id: "a", teks: "Sumbangkan dana besar untuk memperbaiki kuil, meskipun bukan kuil agamamu.", konsekuensi: "Nama kerajaanmu tercatat di prasasti kuil dan dihormati para pejabat bandar.", historis: true },
        { id: "b", teks: "Tolak karena kuil itu bukan kuil Buddha.", konsekuensi: "Skenario alternatif: dana tetap utuh, tetapi kesempatan menjalin hubungan baik terlewat." },
        { id: "c", teks: "Bangun kuil Buddha baru sendiri di samping kuil itu.", konsekuensi: "Skenario alternatif: agamamu tampil, tetapi pejabat setempat bisa merasa tersinggung." }
      ],
      hasilHistoris: "Pada 1079, pemimpin dari Sanfoqi menyumbang dana untuk memperbaiki kuil Tao Tianqing Guan di Guangzhou."
    }
  },
  {
    id: "evt0-078",
    judul: "Lokanatha dari Sriwijaya dalam naskah Nepal tahun 1015",
    tahun: "1015",
    mulai: 1015,
    akhir: 1015,
    lokasi: { nama: "Sriwijaya (Palembang–Jambi)", lat: -2.99, lng: 104.76, presisi: "kawasan" },
    kategori: "agama",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Bodhisattva_Padmapani_Lokeshvara_expounding_dharma_to_assembly_of_divinities.jpg/960px-Bodhisattva_Padmapani_Lokeshvara_expounding_dharma_to_assembly_of_divinities.jpg", alt: "Sampul kayu naskah Prajnaparamita bergambar dari Benggala, akhir abad ke-11, sebagai contoh tradisi naskah sejenis", sumber: "Wikimedia Commons · domain publik" },
    ringkas: "Sebuah naskah Buddha dari Nepal tahun 1015 memuat lukisan arca Lokanatha yang terkenal di Sriwijaya, bukti bahwa Sumatra dikenal sebagai pusat ziarah.",
    cerita: {
      L1: "Di Perpustakaan Universitas Cambridge tersimpan naskah Buddha dari Nepal yang selesai ditulis pada 1015. Naskah ini berisi lukisan-lukisan kecil arca terkenal di dunia Buddha, masing-masing dengan keterangan tempatnya. Salah satunya adalah arca Lokanatha, wujud Bodhisattwa Awalokiteswara, yang disebut berada di Sriwijaya. Lukisan ini membuktikan bahwa Sumatra dikenal sebagai tempat suci sampai ke Himalaya.",
      L2: "Naskah Cambridge Add. 1643 adalah salinan Prajnaparamita, kitab Buddha Mahayana tentang kebijaksanaan sempurna. Naskah daun lontar ini ditulis di Nepal dan dihiasi sekitar delapan puluh lima lukisan kecil. Setiap lukisan menggambarkan arca Buddha atau Bodhisattwa yang terkenal, dan di bawahnya ditulis nama tempat arca itu berada. Tempat-tempat yang disebut tersebar dari India, Nepal, Benggala, sampai Asia Tenggara. Salah satu keterangan berbunyi Suwarnapure Sriwijayapure Lokanatha, yang berarti Lokanatha di Sriwijayapura di Suwarnapura. Suwarnapura atau Suwarnadwipa adalah sebutan lama untuk Sumatra, pulau emas. Lukisan itu menunjukkan sosok Bodhisattwa yang duduk dengan latar berwarna, mengikuti gaya lukisan naskah Benggala dan Nepal. Naskah ini sudah dikenal di Eropa sejak abad ke-19, dan kajian lengkap tentang lukisan-lukisannya ditulis oleh Alfred Foucher pada 1900. Pada masa itu, Sriwijaya masih menjadi kerajaan Buddha penting yang memiliki hubungan dengan biara Nalanda di India dan dengan guru-guru Buddha dari berbagai negeri. Atisha, guru Buddha dari Benggala yang kelak berpengaruh besar di Tibet, belajar di Suwarnadwipa selama sekitar dua belas tahun pada awal abad ke-11.",
      L3: "Lukisan Lokanatha dari Sriwijaya dalam naskah Cambridge banyak dibahas karena merupakan salah satu gambaran tertua tentang arca Sumatra yang dibuat di luar Nusantara. Alfred Foucher menganggap lukisan-lukisan dalam naskah itu sebagai semacam daftar ziarah, yang menunjukkan arca-arca yang dianggap paling suci atau paling ajaib pada masanya. Kajian lebih baru oleh Jinah Kim menekankan bahwa naskah seperti ini tidak sekadar daftar, tetapi juga benda suci yang memusatkan kekuatan arca-arca terkenal ke dalam satu kitab. Masuknya Lokanatha Sriwijaya ke dalam naskah itu menunjukkan bahwa Sumatra menjadi bagian dari dunia Buddha yang saling terhubung. Para ahli bertanya apakah pelukis Nepal pernah melihat arca itu sendiri. Kemungkinan besar tidak. Lukisan itu mungkin dibuat berdasarkan contoh gambar atau cerita para peziarah, sehingga tidak dapat dipakai untuk merekonstruksi bentuk arca aslinya secara tepat. Letak arca Lokanatha itu di Sumatra juga tidak diketahui. Beberapa peneliti menghubungkannya dengan temuan arca Awalokiteswara di Palembang atau Jambi, tetapi tidak ada bukti langsung. Gambar sampul kayu dalam peristiwa ini berasal dari naskah lain dari Benggala dan hanya dipakai sebagai contoh gaya naskah bergambar pada masa itu. Meskipun banyak hal belum jelas, naskah Cambridge membuktikan bahwa nama Sriwijaya dikenal dan dihormati jauh di pegunungan Himalaya pada awal abad ke-11. Bagi sejarah Indonesia, lukisan kecil ini menjadi pengingat bahwa Sumatra pernah dipandang sebagai salah satu pusat ziarah Buddha terpenting di Asia.",
    },
    catatan: "Gambar yang dipakai adalah sampul naskah lain dari Benggala, bukan halaman naskah Cambridge Add. 1643. Letak arca Lokanatha di Sumatra tidak diketahui.",
    sumber: ["Naskah Prajnaparamita, Cambridge University Library Add. 1643 (1015)", "Alfred Foucher, Étude sur l'iconographie bouddhique de l'Inde (1900)", "Jinah Kim, Receptacle of the Sacred (2013)"],
    kuis: {
      tanya: "Apa arti keterangan Suwarnapure Sriwijayapure Lokanatha dalam naskah Nepal tahun 1015?",
      pilihan: ["Lokanatha di Sriwijayapura di pulau emas", "Raja Sriwijaya yang pergi ke Nepal", "Kapal emas milik Lokanatha"],
      benar: 0,
      penjelasan: "Keterangan itu menyebut arca Lokanatha di Sriwijayapura di Suwarnapura, sebutan lama untuk Sumatra."
    },
    keputusan: {
      peran: "Pelukis naskah di Nepal",
      situasi: "Kamu diminta melukis arca-arca paling suci di dunia Buddha. Para peziarah menceritakan arca Lokanatha yang termasyhur di pulau emas.",
      pilihan: [
        { id: "a", teks: "Lukis Lokanatha itu dan tulis nama tempatnya di bawah gambar.", konsekuensi: "Naskahmu menjadi bukti tertua bahwa arca Sriwijaya dikenal di Himalaya.", historis: true },
        { id: "b", teks: "Lewati arca itu karena kamu belum pernah melihatnya.", konsekuensi: "Skenario alternatif: lukisanmu lebih tepat, tetapi naskah kehilangan gambaran dunia Buddha yang luas." },
        { id: "c", teks: "Lukis arca itu tanpa menyebut tempatnya.", konsekuensi: "Skenario alternatif: gambarnya ada, tetapi tidak ada yang tahu asal arca itu." }
      ],
      hasilHistoris: "Naskah Nepal tahun 1015 memuat lukisan Lokanatha dengan keterangan bahwa arca itu berada di Sriwijaya."
    }
  },
  {
    id: "evt0-079",
    judul: "Utusan Po-ni ke istana Song",
    tahun: "977",
    mulai: 977,
    akhir: 977,
    lokasi: { nama: "Po-ni (pesisir Brunei)", lat: 4.89, lng: 114.94, presisi: "kawasan" },
    kategori: "diplomasi",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/50/Taizong_of_Song.jpg/960px-Taizong_of_Song.jpg", alt: "Lukisan potret Kaisar Song Taizong", sumber: "Wikimedia Commons · domain publik" },
    ringkas: "Raja Po-ni di pesisir barat laut Kalimantan mengirim utusan ke Kaisar Song Taizong dengan kapur barus, kulit penyu, gading, dan kayu cendana.",
    cerita: {
      L1: "Pada 977, raja negeri Po-ni di pesisir barat laut Kalimantan mengirim utusan ke istana Kaisar Song Taizong. Utusan itu membawa surat raja dan hadiah berupa kapur barus, kulit penyu, gading, dan kayu cendana. Catatan Song menggambarkan Po-ni sebagai negeri dengan rumah-rumah beratap daun dan raja yang dikawal banyak pengikut. Po-ni biasanya dianggap sebagai cikal bakal Brunei.",
      L2: "Song Shi, catatan resmi Dinasti Song, menyimpan laporan cukup panjang tentang kedatangan utusan Po-ni. Raja Po-ni, yang namanya ditulis Xiangda dalam aksara Tiongkok, mengirim utusan bernama Pu Yali bersama beberapa pengiring. Sebagian ahli membaca nama Pu Yali sebagai Abu Ali, yang menunjukkan bahwa utusan itu mungkin seorang pedagang Muslim atau berasal dari kalangan pedagang Arab dan Persia yang bekerja untuk raja. Surat raja menyebut bahwa ia mendengar kabar tentang kaisar yang bijaksana dari seorang pedagang Tiongkok bernama Pu Lu Xie, yang kapalnya terdampar di Po-ni. Raja lalu meminta agar kapal-kapal Tiongkok berlayar langsung ke negerinya tanpa singgah di Champa, sehingga perdagangan lebih mudah. Catatan itu juga menggambarkan kehidupan di Po-ni. Ibu kotanya dikelilingi pagar kayu, rajanya memakai pakaian seperti orang Tiongkok, dan rakyatnya menghasilkan kapur barus, lilin lebah, dan kulit penyu. Di sana juga diceritakan bahwa penduduk makan dengan piring dari daun dan bahwa raja diiringi ratusan prajurit bersenjata. Laporan ini menjadi salah satu gambaran tertua tentang kerajaan di Kalimantan bagian utara.",
      L3: "Letak Po-ni menjadi bahan perdebatan panjang di kalangan sejarawan. Pandangan yang paling umum menyamakan Po-ni dengan Brunei, karena kemiripan nama dan keterangan bahwa Po-ni berada di sebelah tenggara Champa. Namun sebagian ahli, seperti Robert Nicholl yang lama meneliti sejarah Brunei, berpendapat bahwa Po-ni abad ke-10 mungkin berada di tempat lain, misalnya di pesisir barat Kalimantan, atau bahkan merupakan sebutan untuk beberapa negeri berbeda dalam kurun waktu yang panjang. Ada pula pendapat yang menghubungkan Po-ni dengan Pulau Borneo secara umum, karena kata Borneo sendiri diduga berasal dari nama Brunei. Penelitian arkeologi di Kota Batu, Brunei, menemukan keramik Tiongkok dari masa Song dan kemudian, yang mendukung adanya pusat perdagangan di sana sejak abad ke-10 atau ke-11. Meski demikian, bukti arkeologi dari masa tepat 977 masih terbatas. Kisah pedagang Pu Lu Xie juga menarik karena memperlihatkan peran pedagang perorangan dalam membuka hubungan antara kerajaan. Raja Po-ni mengetahui Tiongkok dari pedagang yang terdampar, bukan dari utusan resmi. Ini sejalan dengan gambaran bahwa jaringan dagang laut lebih dulu terbentuk sebelum hubungan diplomatik. Permintaan agar kapal Tiongkok berlayar langsung tanpa singgah di Champa menunjukkan persaingan antarbandar di Laut Tiongkok Selatan. Kini, peristiwa ini sering disebut sebagai awal sejarah tertulis Brunei, tetapi para sejarawan tetap berhati-hati dalam menyamakan Po-ni dengan Brunei modern.",
    },
    catatan: "Penyamaan Po-ni dengan Brunei adalah pendapat umum tetapi tidak disepakati semua ahli. Bacaan Pu Yali sebagai Abu Ali juga hanya dugaan.",
    sumber: ["Song Shi, bab tentang Po-ni", "Robert Nicholl, European Sources for the History of the Sultanate of Brunei (1975)", "Derek Heng, Sino-Malay Trade and Diplomacy (2009)"],
    kuis: {
      tanya: "Apa yang diminta raja Po-ni dalam suratnya kepada kaisar Song pada 977?",
      pilihan: ["Agar kapal Tiongkok berlayar langsung ke Po-ni tanpa singgah di Champa", "Agar kaisar mengirim pasukan", "Agar Po-ni dibebaskan dari pajak"],
      benar: 0,
      penjelasan: "Raja Po-ni meminta kapal-kapal Tiongkok datang langsung ke negerinya tanpa melalui Champa, agar perdagangan lebih mudah."
    },
    keputusan: {
      peran: "Raja Po-ni",
      situasi: "Seorang pedagang Tiongkok yang kapalnya terdampar bercerita tentang kaisar Song yang kaya dan bijaksana. Kapal-kapal Tiongkok selama ini singgah dulu di Champa.",
      pilihan: [
        { id: "a", teks: "Kirim utusan dengan surat dan hadiah, serta minta kapal Tiongkok datang langsung ke negerimu.", konsekuensi: "Po-ni tercatat dalam sejarah resmi Song dan mendapat perhatian pedagang Tiongkok.", historis: true },
        { id: "b", teks: "Menunggu pedagang Tiongkok datang sendiri.", konsekuensi: "Skenario alternatif: tidak ada biaya, tetapi Champa tetap menguasai jalur dagang." },
        { id: "c", teks: "Mengirim utusan ke Champa untuk bekerja sama.", konsekuensi: "Skenario alternatif: hubungan dengan tetangga membaik, tetapi Po-ni tetap bergantung pada Champa." }
      ],
      hasilHistoris: "Pada 977, utusan Po-ni tiba di istana Song dengan hadiah dan surat raja yang meminta hubungan dagang langsung."
    }
  },
  {
    id: "evt0-080",
    judul: "Butuan mengirim utusan ke Tiongkok",
    tahun: "1001",
    mulai: 1001,
    akhir: 1011,
    lokasi: { nama: "Butuan, Mindanao", lat: 8.95, lng: 125.54, presisi: "kota" },
    kategori: "diplomasi",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Planks_of_a_Butuan_balangay_in_the_Butuan_National_Museum.jpg/960px-Planks_of_a_Butuan_balangay_in_the_Butuan_National_Museum.jpg", alt: "Papan perahu balangay yang ditemukan di Butuan, Mindanao", sumber: "Wikimedia Commons · CC BY 2.0" },
    ringkas: "Negeri Butuan di Mindanao pertama kali tercatat dalam sejarah Song ketika rajanya mengirim utusan pada 1001, sementara perahu-perahu kunonya ditemukan di tanah Butuan.",
    cerita: {
      L1: "Pada 1001, negeri Butuan di pesisir utara Mindanao mengirim utusan ke istana Song. Ini adalah catatan tertulis pertama tentang Butuan. Di Butuan sendiri, para arkeolog menemukan sisa-sisa perahu kayu besar yang disebut balangay, dibuat dengan cara menyambung papan memakai pasak. Temuan ini menunjukkan bahwa Butuan adalah bandar dagang yang terhubung dengan jaringan laut Nusantara.",
      L2: "Song Shi mencatat bahwa pada 1001 raja Butuan, yang namanya ditulis Qilin, mengirim utusan bernama Li Yuxi dengan hadiah untuk kaisar. Butuan disebut sebagai negeri kecil di laut, yang terletak di sebelah timur Champa. Pada tahun-tahun berikutnya Butuan kembali mengirim utusan, dan pada 1011 utusan Butuan meminta perlakuan yang sama dengan utusan Champa, tetapi permintaan itu ditolak. Di tanah Butuan, pada 1976, penduduk yang menggali tanah di daerah Libertad menemukan sisa perahu kayu besar. Penggalian oleh Museum Nasional Filipina kemudian menemukan sejumlah perahu serupa, yang disebut balangay atau perahu Butuan. Perahu-perahu ini dibuat dari papan kayu yang disambung dengan pasak kayu dan diikat dengan tali ijuk pada tonjolan di sisi dalam papan. Teknik ini sama dengan teknik pembuatan perahu di Nusantara, termasuk perahu Punjulharjo di Jawa dan perahu Pontian di Semenanjung Malaya. Penanggalan radiokarbon menunjukkan bahwa perahu-perahu Butuan dibuat dari sekitar abad ke-4 sampai ke-13. Di situs yang sama ditemukan juga keramik Tiongkok, emas, dan barang-barang lain yang menunjukkan kekayaan bandar ini.",
      L3: "Utusan Butuan ke istana Song menarik karena memperlihatkan bahwa negeri-negeri di Filipina selatan ikut serta dalam jaringan diplomasi dan perdagangan Asia Tenggara. Para sejarawan Filipina, seperti William Henry Scott, menggunakan catatan Song dan temuan arkeologi Butuan untuk menyusun sejarah prakolonial Filipina. Scott mengingatkan bahwa nama-nama dalam catatan Tiongkok sering sulit dicocokkan dengan nama asli, sehingga bacaan Qilin sebagai Kiling atau nama lain hanyalah dugaan. Sebagian ahli melihat kata Kiling sebagai sebutan untuk orang dari India atau keturunannya, yang mungkin menunjukkan pengaruh India di Butuan, tetapi pendapat ini lemah. Penolakan istana Song terhadap permintaan utusan Butuan pada 1011 juga menarik. Istana Song menyusun urutan kehormatan bagi negeri-negeri yang mengirim utusan, dan Champa ditempatkan lebih tinggi karena hubungannya lebih lama. Hal ini menunjukkan bahwa negeri-negeri kecil berusaha meningkatkan kedudukan mereka di mata Tiongkok. Perahu-perahu balangay juga menjadi bahan kajian tentang teknologi perahu Austronesia. Para ahli seperti Pierre-Yves Manguin membandingkannya dengan perahu-perahu lain di Asia Tenggara dan menunjukkan adanya tradisi bersama dalam membangun perahu papan berpasak. Tradisi ini menghubungkan Butuan dengan Sumatra, Jawa, dan Semenanjung Malaya. Di Filipina, balangay kini menjadi lambang nasional yang dikaitkan dengan asal-usul masyarakat barangay, satuan kampung tradisional yang namanya berasal dari kata yang sama. Kedua jenis bukti ini, tulisan dan perahu, saling melengkapi dalam menggambarkan Butuan sebagai bandar yang ramai.",
    },
    catatan: "Bacaan nama raja Butuan dari aksara Tiongkok tidak pasti. Hubungan antara perahu balangay dan utusan tahun 1001 hanya sezaman, bukan bukti langsung.",
    sumber: ["Song Shi, catatan tentang Butuan", "William Henry Scott, Prehispanic Source Materials for the Study of Philippine History (1984)", "Pierre-Yves Manguin, kajian tentang perahu papan berpasak Asia Tenggara"],
    kuis: {
      tanya: "Dengan cara apa perahu balangay Butuan dibuat?",
      pilihan: ["Papan kayu disambung pasak dan diikat tali ijuk", "Dilubangi dari satu batang pohon tanpa sambungan", "Dirakit dengan paku besi"],
      benar: 0,
      penjelasan: "Perahu balangay dibuat dari papan kayu yang disambung pasak dan diikat tali ijuk, teknik yang juga dipakai di Nusantara."
    },
    keputusan: {
      peran: "Raja Butuan",
      situasi: "Kapal-kapal dagang dari Champa dan Tiongkok mulai berlabuh di pesisir Mindanao. Kamu ingin negerimu dikenal di istana Song.",
      pilihan: [
        { id: "a", teks: "Kirim utusan dengan hadiah ke istana Song.", konsekuensi: "Butuan tercatat dalam sejarah resmi Song dan dikenal para pedagang Tiongkok.", historis: true },
        { id: "b", teks: "Titipkan hadiah melalui utusan Champa.", konsekuensi: "Skenario alternatif: lebih hemat, tetapi Butuan dianggap bawahan Champa." },
        { id: "c", teks: "Tetap berdagang dengan tetangga di kepulauan saja.", konsekuensi: "Skenario alternatif: perdagangan lokal stabil, tetapi barang mewah Tiongkok jarang datang." }
      ],
      hasilHistoris: "Pada 1001, Butuan mengirim utusan ke istana Song, catatan tertulis pertama tentang negeri itu."
    }
  },
  {
    id: "evt0-081",
    judul: "Armada Waqwaq menyerbu pesisir Afrika Timur",
    tahun: "945–946",
    mulai: 945,
    akhir: 946,
    lokasi: { nama: "Qanbalu (diduga Pulau Pemba), Afrika Timur", lat: -5.2, lng: 39.8, presisi: "kawasan" },
    kategori: "perang",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/53/Muhammad_ibn_Muhammad_Shakir_Ruzmah-%27i_Nathani_-_Queen_of_the_Island_of_Vaqvaq_-_Walters_W659150A_-_Full_Page.jpg/960px-Muhammad_ibn_Muhammad_Shakir_Ruzmah-%27i_Nathani_-_Queen_of_the_Island_of_Vaqvaq_-_Walters_W659150A_-_Full_Page.jpg", alt: "Ratu Pulau Waqwaq dalam lukisan naskah Utsmaniyah tahun 1717", sumber: "Wikimedia Commons · domain publik" },
    ringkas: "Sebuah kisah pelaut Persia menceritakan seribu perahu orang Waqwaq yang datang dari timur jauh dan menyerang Qanbalu di Afrika Timur.",
    cerita: {
      L1: "Sebuah buku kisah pelayaran dari abad ke-10 menceritakan bahwa pada tahun 334 Hijriah, sekitar 945–946, orang-orang Waqwaq datang dengan sekitar seribu perahu dan menyerang Qanbalu di pesisir Afrika Timur. Mereka mengaku telah berlayar selama setahun untuk mencari barang dagangan dan budak. Banyak ahli menduga orang Waqwaq adalah pelaut dari Nusantara, kerabat leluhur penduduk Madagaskar.",
      L2: "Kisah ini tercatat dalam Aja'ib al-Hind, atau Keajaiban-keajaiban India, kumpulan cerita yang disusun sekitar pertengahan abad ke-10 dan dikaitkan dengan seorang nakhoda Persia bernama Buzurg bin Syahriyar. Buku itu berisi cerita para pelaut tentang negeri-negeri di Samudra Hindia, dari Afrika Timur sampai Tiongkok. Menurut kisahnya, orang-orang Waqwaq tiba di Qanbalu, sebuah pulau berbenteng di pesisir Afrika Timur yang banyak ahli samakan dengan Pulau Pemba di Tanzania sekarang. Mereka datang dengan armada besar dan mencoba merebut kota itu, tetapi penduduk Qanbalu bertahan di balik benteng. Orang Waqwaq lalu menjarah kampung-kampung di sekitarnya. Ketika ditanya mengapa mereka datang dari tempat sejauh itu, mereka menjawab bahwa mereka mencari barang dari negeri itu, seperti gading, kulit penyu, kulit macan tutul, dan ambar, yang dibutuhkan di negeri mereka dan di Tiongkok, serta budak dari kalangan orang Zanj. Mereka juga mengaku melewati pulau-pulau di sepanjang jalan. Kisah ini sering dikaitkan dengan bukti lain tentang hubungan laut antara Nusantara dan Afrika Timur, termasuk bahasa Malagasi yang berkerabat dengan bahasa Ma'anyan dari Kalimantan Selatan.",
      L3: "Identitas orang Waqwaq menjadi bahan perdebatan panjang. Dalam karya para penulis Arab, nama Waqwaq dipakai untuk beberapa negeri yang jauh dan ajaib, kadang di timur dekat Tiongkok, kadang di selatan dekat Afrika. Nama itu juga dikaitkan dengan pohon ajaib yang buahnya berbentuk kepala manusia dan berteriak waq-waq. Naskah Utsmaniyah tahun 1717 pada gambar di sini bahkan melukis seorang ratu Pulau Waqwaq. Karena itu, sebagian ahli menganggap kisah Waqwaq sebagai campuran fakta dan dongeng. Gabriel Ferrand, ahli Prancis yang meneliti sumber-sumber Arab tentang Asia Tenggara pada awal abad ke-20, berpendapat bahwa Waqwaq di timur merujuk pada kepulauan Nusantara, dan bahwa serangan tahun 945 dilakukan oleh pelaut Nusantara. Pendapat ini didukung oleh para peneliti Madagaskar, yang melihat kisah ini sebagai bukti pelayaran besar dari Nusantara ke Afrika. Peneliti lain lebih berhati-hati. Mereka menunjukkan bahwa buku Aja'ib al-Hind memuat banyak cerita pelaut yang dilebih-lebihkan, dan bahwa jumlah seribu perahu kemungkinan besar tidak tepat. Ada pula pendapat bahwa Waqwaq dalam kisah ini adalah penduduk Madagaskar sendiri, yang sudah menetap di sana dan memiliki hubungan dengan Nusantara. Gambar naskah yang dipakai di sini dibuat hampir delapan abad setelah peristiwa itu, sehingga hanya menunjukkan bagaimana legenda Waqwaq dibayangkan, bukan rupa orang Waqwaq yang sebenarnya. Meskipun demikian, kisah ini tetap menjadi salah satu catatan paling menarik tentang jangkauan pelayaran dari timur sampai ke Afrika.",
    },
    catatan: "Kisah ini berasal dari kumpulan cerita pelaut yang memuat banyak unsur legenda. Identitas orang Waqwaq dan jumlah perahunya tidak dapat dipastikan. Gambar berasal dari naskah tahun 1717.",
    sumber: ["Buzurg bin Syahriyar (dikaitkan), Aja'ib al-Hind (abad ke-10)", "Gabriel Ferrand, kajian tentang Waqwaq dalam sumber Arab (1907)", "Philippe Beaujard, The Worlds of the Indian Ocean (2019)"],
    kuis: {
      tanya: "Barang apa yang dicari orang Waqwaq di Afrika Timur menurut kisah tahun 945?",
      pilihan: ["Gading, kulit penyu, kulit macan tutul, dan ambar", "Rempah cengkih dan pala", "Kain sutra dan porselen"],
      benar: 0,
      penjelasan: "Menurut Aja'ib al-Hind, orang Waqwaq mencari gading, kulit penyu, kulit macan tutul, ambar, dan budak dari Afrika Timur."
    },
    keputusan: {
      peran: "Penduduk Qanbalu",
      situasi: "Ratusan perahu asing muncul di laut. Para penyerang dari negeri jauh mencoba merebut kotamu.",
      pilihan: [
        { id: "a", teks: "Bertahan di balik benteng kota dan menunggu para penyerang pergi.", konsekuensi: "Kota selamat, meskipun kampung-kampung di sekitarnya dijarah.", historis: true },
        { id: "b", teks: "Menyerang perahu-perahu mereka di laut.", konsekuensi: "Skenario alternatif: mungkin menghancurkan sebagian armada, tetapi pasukanmu bisa kalah jumlah." },
        { id: "c", teks: "Menawarkan barang dagangan agar mereka pergi.", konsekuensi: "Skenario alternatif: kekerasan dapat dihindari, tetapi kota kehilangan banyak kekayaan." }
      ],
      hasilHistoris: "Menurut kisahnya, penduduk Qanbalu bertahan di balik benteng, sementara orang Waqwaq menjarah daerah sekitarnya."
    }
  },
  {
    id: "evt0-082",
    judul: "Utusan terakhir Holing ke istana Tang",
    tahun: "813–818",
    mulai: 813,
    akhir: 818,
    lokasi: { nama: "Holing (pesisir utara Jawa Tengah)", lat: -6.59, lng: 110.67, presisi: "kawasan" },
    kategori: "diplomasi",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/c/c5/TangXianzong.jpg", alt: "Lukisan potret Kaisar Tang Xianzong", sumber: "Wikimedia Commons · domain publik" },
    ringkas: "Pada 813, Holing mengirim empat budak Zengzhi, burung kakatua lima warna, dan burung langka ke Kaisar Tang Xianzong, salah satu utusan terakhir sebelum nama Holing hilang dari catatan Tiongkok.",
    cerita: {
      L1: "Pada 813, negeri Holing di Jawa mengirim utusan ke istana Kaisar Tang Xianzong dengan hadiah empat budak Zengzhi, burung kakatua lima warna, dan burung pinjia yang langka. Kaisar memberi gelar kehormatan kepada utusan itu. Utusan Holing datang lagi pada 815 dan 818. Setelah itu, nama Holing tidak lagi muncul, dan catatan Tiongkok kemudian menyebut Jawa dengan nama Shepo.",
      L2: "Catatan Tang menyebut Holing sebagai negeri di laut selatan yang sudah lama mengirim utusan ke Tiongkok, sejak abad ke-7. Pada masa Kaisar Xianzong, yang memerintah 805 sampai 820, Holing kembali mengirim beberapa utusan. Xin Tangshu, atau Sejarah Baru Tang, mencatat bahwa pada 813 utusan Holing membawa empat budak Zengzhi, burung kakatua lima warna, dan burung pinjia. Kata Zengzhi biasanya dipahami sebagai Zanji, yaitu orang dari Afrika Timur, yang menunjukkan bahwa Holing terlibat dalam jaringan dagang yang menjangkau Samudra Hindia bagian barat. Burung kakatua lima warna kemungkinan berasal dari Indonesia bagian timur, sedangkan burung pinjia belum dapat dikenali dengan pasti. Kaisar menghadiahkan gelar kehormatan kepada utusan itu, tetapi utusan tersebut meminta gelar itu diberikan kepada adiknya. Kaisar terkesan dengan sikap itu dan memberikan gelar kepada keduanya. Jiu Tangshu, atau Sejarah Lama Tang, mencatat utusan Holing lagi pada 815 dan 818. Utusan-utusan ini datang pada masa ketika Jawa Tengah dikuasai wangsa Syailendra, yang sedang membangun candi-candi besar seperti Borobudur. Setelah masa itu, catatan Tiongkok tidak lagi menyebut Holing dan mulai memakai nama Shepo untuk Jawa.",
      L3: "Hilangnya nama Holing dari catatan Tiongkok setelah awal abad ke-9 menimbulkan banyak pertanyaan. Sebagian ahli berpendapat bahwa perubahan nama dari Holing ke Shepo mencerminkan perubahan politik di Jawa, misalnya perpindahan pusat kekuasaan atau naiknya keluarga penguasa baru. Yang lain menganggap perubahan itu lebih berkaitan dengan cara orang Tiongkok mencatat nama negeri asing, yang bisa berubah ketika juru tulis atau sumber keterangan berganti. Nama Shepo sendiri diduga berasal dari kata Jawa, dan sudah dipakai dalam catatan Tiongkok yang lebih tua untuk menyebut pulau itu. Para ahli seperti Wolters dan Noorduyn membahas apakah Holing abad ke-9 masih negeri yang sama dengan Holing abad ke-7, yang terkenal dengan kisah Ratu Sima. Mengingat jarak waktu yang panjang, sangat mungkin bahwa nama Holing pada masa Xianzong merujuk pada kerajaan di Jawa Tengah secara umum, termasuk wilayah Syailendra. Hadiah budak Zengzhi juga dibahas dalam kajian tentang perdagangan budak di Samudra Hindia. Kehadiran orang Afrika Timur sebagai hadiah dari Jawa memperlihatkan bahwa jaringan dagang Jawa menjangkau sangat jauh, atau setidaknya bahwa Jawa memperoleh budak dari pedagang Arab dan Persia. Ini sejalan dengan kisah orang Waqwaq yang mencari budak Zanj di Afrika Timur. Perlu diingat bahwa catatan Tiongkok menyebut barang-barang ini sebagai upeti, tetapi bagi pihak Jawa, pengiriman semacam ini lebih tepat dipahami sebagai pertukaran hadiah untuk menjaga hubungan dagang.",
    },
    catatan: "Arti kata Zengzhi dan jenis burung pinjia tidak pasti. Hubungan antara Holing abad ke-9 dan Holing abad ke-7 juga diperdebatkan.",
    sumber: ["Xin Tangshu, bab tentang Holing", "Jiu Tangshu, catatan utusan Holing 815 dan 818", "W.P. Groeneveldt, Notes on the Malay Archipelago and Malacca Compiled from Chinese Sources (1880)"],
    kuis: {
      tanya: "Apa saja hadiah utusan Holing kepada Kaisar Tang Xianzong pada 813?",
      pilihan: ["Budak Zengzhi, kakatua lima warna, dan burung pinjia", "Kuda, sutra, dan teh", "Emas, perak, dan perunggu"],
      benar: 0,
      penjelasan: "Xin Tangshu mencatat hadiah empat budak Zengzhi, burung kakatua lima warna, dan burung pinjia dari Holing pada 813."
    },
    keputusan: {
      peran: "Utusan Holing di istana Tang",
      situasi: "Kaisar ingin memberimu gelar kehormatan. Adikmu ikut dalam rombongan dan juga bekerja keras dalam perjalanan.",
      pilihan: [
        { id: "a", teks: "Minta agar gelar itu diberikan kepada adikmu.", konsekuensi: "Kaisar terkesan dan memberi gelar kepada kalian berdua.", historis: true },
        { id: "b", teks: "Terima gelar itu untuk dirimu sendiri.", konsekuensi: "Skenario alternatif: kehormatan milikmu, tetapi kesan istimewa di mata kaisar tidak muncul." },
        { id: "c", teks: "Tolak gelar itu karena kamu hanya utusan.", konsekuensi: "Skenario alternatif: kamu dianggap rendah hati, tetapi bisa dianggap menolak kebaikan kaisar." }
      ],
      hasilHistoris: "Utusan Holing meminta gelar diberikan kepada adiknya, dan kaisar menghormati keduanya."
    }
  },
  {
    id: "evt0-083",
    judul: "Prasasti Sangguran atau Batu Minto",
    tahun: "928",
    mulai: 928,
    akhir: 928,
    lokasi: { nama: "Ngandat, Mojorejo, Batu, Malang", lat: -7.89, lng: 112.55, presisi: "situs" },
    kategori: "politik",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/ae/Minto_stone.jpg/960px-Minto_stone.jpg", alt: "Prasasti Sangguran atau Batu Minto", sumber: "Wikimedia Commons · domain publik" },
    ringkas: "Prasasti yang menetapkan Desa Sangguran sebagai sima untuk bangunan suci, kemudian dibawa ke Skotlandia pada masa Raffles.",
    cerita: {
      L1: "Prasasti Sangguran berasal dari tahun 928 dan ditemukan di daerah Batu, Malang. Prasasti ini menetapkan Desa Sangguran sebagai sima untuk sebuah bangunan suci, atas perintah Raja Dyah Wawa. Pada awal abad ke-19, prasasti ini dibawa dari Jawa dan dihadiahkan kepada Lord Minto, gubernur jenderal Inggris di India. Sejak itu batu ini berada di Skotlandia dan dikenal sebagai Batu Minto.",
      L2: "Prasasti Sangguran dipahat pada batu andesit setinggi hampir dua meter, dengan tulisan Jawa Kuno di kedua sisinya. Isinya mencatat bahwa pada tahun 850 Saka, atau 928 Masehi, Sri Maharaja Rakai Pangkaja Dyah Wawa memerintahkan agar Desa Sangguran dijadikan sima. Penghasilan desa itu diserahkan untuk merawat bangunan suci di Mananjung. Prasasti ini juga menyebut Mpu Sindok sebagai rakryan mapatih i hino, pejabat tertinggi setelah raja. Beberapa tahun kemudian, Sindok sendiri menjadi raja dan memindahkan pusat kerajaan ke Jawa Timur. Prasasti Sangguran juga memuat daftar pejabat, saksi, dan kutukan bagi siapa saja yang melanggar ketetapan itu. Pada masa pendudukan Inggris di Jawa, 1811 sampai 1816, batu ini diambil dari tempat asalnya atas perintah Thomas Stamford Raffles. Raffles mengirimnya kepada atasannya, Lord Minto, yang memimpin penaklukan Jawa. Batu itu dibawa ke Kalkuta dan kemudian ke kediaman keluarga Minto di Skotlandia, tempat ia berdiri di taman selama hampir dua abad. Penduduk setempat di Skotlandia mengenalnya sebagai Batu Minto, sementara di Indonesia batu ini mulai dibicarakan sebagai benda bersejarah yang perlu dipulangkan.",
      L3: "Prasasti Sangguran menjadi contoh penting dalam perdebatan tentang pemulangan benda bersejarah yang diambil pada masa kolonial. Batu ini diambil bukan melalui pembelian atau penggalian ilmiah, melainkan sebagai hadiah dari pejabat kolonial kepada atasannya. Sejak awal abad ke-21, pemerintah Indonesia, para arkeolog, dan pemerhati sejarah mulai mengupayakan pemulangan batu ini. Upaya itu menghadapi berbagai kendala, karena batu tersebut berada di tanah milik pribadi dan dilindungi peraturan warisan budaya di Inggris. Pembicaraan antara pemerintah Indonesia, keluarga pemilik, dan pihak berwenang di Skotlandia berlangsung beberapa kali, dan perkembangannya diberitakan media di kedua negara. Dari segi ilmu sejarah, prasasti ini penting karena menyebut Mpu Sindok sebelum ia menjadi raja. Para ahli seperti Boechari memakai prasasti ini untuk menyusun urutan raja dan pejabat pada masa peralihan dari Jawa Tengah ke Jawa Timur. Prasasti ini juga menunjukkan bahwa daerah Malang sudah termasuk wilayah kerajaan Medang sebelum perpindahan pusat kerajaan oleh Sindok. Pembacaan prasasti pertama kali dilakukan pada abad ke-19, lalu diperbaiki oleh para ahli seperti Brandes dan kemudian oleh peneliti Indonesia. Sebagian bagian tulisan sudah aus karena bertahun-tahun berada di udara terbuka di Skotlandia yang lembap. Kisah Batu Minto mengingatkan bahwa sejarah benda bersejarah tidak berhenti pada masa pembuatannya, tetapi berlanjut dalam perjalanan dan perpindahannya. Bagi masyarakat Batu dan Malang, kembalinya batu ini akan menjadi kesempatan untuk mengenal langsung salah satu sumber tertulis tertua tentang daerah mereka.",
    },
    catatan: "Upaya pemulangan Prasasti Sangguran ke Indonesia masih berlangsung dan perkembangannya dapat berubah. Letak tepat bangunan suci di Mananjung tidak diketahui.",
    sumber: ["Prasasti Sangguran (928)", "J.L.A. Brandes dan N.J. Krom, Oud-Javaansche Oorkonden (1913)", "Boechari, Melacak Sejarah Kuno Indonesia Lewat Prasasti (2012)"],
    kuis: {
      tanya: "Siapa pejabat tinggi yang disebut dalam Prasasti Sangguran dan kemudian menjadi raja?",
      pilihan: ["Mpu Sindok", "Airlangga", "Ken Arok"],
      benar: 0,
      penjelasan: "Prasasti Sangguran menyebut Mpu Sindok sebagai rakryan mapatih i hino. Beberapa tahun kemudian ia menjadi raja Medang."
    },
    keputusan: {
      peran: "Pejabat Inggris di Jawa pada 1812",
      situasi: "Atasanmu ingin kenang-kenangan dari Jawa. Di Malang ada batu bertulis kuno yang besar.",
      pilihan: [
        { id: "a", teks: "Kirim batu itu kepada atasanmu sebagai hadiah.", konsekuensi: "Batu itu berpindah ke Skotlandia dan kelak menjadi bahan perdebatan tentang pemulangan.", historis: true },
        { id: "b", teks: "Biarkan batu itu di tempatnya dan buat salinan gambarnya saja.", konsekuensi: "Skenario alternatif: batu tetap di Jawa dan tetap menjadi milik masyarakat setempat." },
        { id: "c", teks: "Serahkan batu itu kepada lembaga ilmu pengetahuan di Batavia.", konsekuensi: "Skenario alternatif: batu dapat diteliti dan tetap berada di Jawa." }
      ],
      hasilHistoris: "Prasasti Sangguran dikirim Raffles kepada Lord Minto dan berada di Skotlandia selama hampir dua abad."
    }
  },
  {
    id: "evt0-084",
    judul: "Tarikh Sanjaya dalam prasasti Mpu Daksa",
    tahun: "910–913",
    mulai: 910,
    akhir: 913,
    lokasi: { nama: "Jawa Tengah bagian selatan", lat: -7.75, lng: 110.4, presisi: "kawasan" },
    kategori: "politik",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0f/Timbangan_Wungkal_Inscription_20180620_142022.jpg/960px-Timbangan_Wungkal_Inscription_20180620_142022.jpg", alt: "Prasasti Timbangan Wungkal dari masa Mpu Daksa", sumber: "Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Raja Daksa memakai hitungan tahun baru yang dimulai dari Sanjaya, mungkin untuk menegaskan dirinya sebagai pewaris raja pendiri.",
    cerita: {
      L1: "Biasanya prasasti Jawa Kuno memakai tarikh Saka, hitungan tahun dari India. Namun beberapa prasasti dari masa Raja Daksa, sekitar 910 sampai 913, memakai hitungan lain yang disebut tarikh Sanjaya. Para ahli menghitung bahwa tarikh ini dimulai sekitar 717, masa awal pemerintahan Raja Sanjaya. Daksa mungkin memakainya untuk menunjukkan bahwa ia keturunan atau pewaris sah Sanjaya.",
      L2: "Mpu Daksa adalah tokoh penting di Kerajaan Medang pada awal abad ke-10. Dalam Prasasti Mantyasih tahun 907, ia disebut sebagai pejabat tinggi pada masa Raja Balitung. Sekitar 910, Daksa naik takhta dengan gelar Sri Daksottama Bahubajra Pratipaksaksaya. Beberapa prasasti dari masa pemerintahannya, seperti Prasasti Taji Gunung dan Prasasti Timbangan Wungkal, mencantumkan angka tahun yang tidak sesuai dengan tarikh Saka. Louis-Charles Damais, ahli penanggalan prasasti, menunjukkan bahwa angka-angka itu adalah tahun dalam hitungan Sanjaya, yaitu tahun yang dihitung dari peristiwa penting pada masa Raja Sanjaya. Dengan membandingkan angka itu dengan tarikh Saka, Damais menyimpulkan bahwa tarikh Sanjaya dimulai sekitar tahun 717. Angka ini sesuai dengan masa awal pemerintahan Sanjaya, raja yang dikenal dari Prasasti Canggal tahun 732. Pemakaian tarikh Sanjaya hanya ditemukan pada masa Daksa dan tidak dilanjutkan oleh raja-raja sesudahnya. Hal ini membuat para ahli menduga bahwa tarikh itu sengaja dipakai Daksa untuk tujuan politik. Daksa juga dikenal sebagai raja yang memerintahkan pembangunan atau peresmian beberapa bangunan suci, dan sebagian ahli menghubungkannya dengan perbaikan kompleks Prambanan.",
      L3: "Mengapa Daksa memakai tarikh Sanjaya? Pertanyaan ini terkait dengan perdebatan tentang wangsa Sanjaya dan wangsa Syailendra. Dalam Prasasti Mantyasih, Balitung menyebut daftar raja yang dimulai dari Sanjaya, seolah-olah semua raja itu berasal dari satu garis keturunan. Para ahli seperti Poerbatjaraka dan de Casparis menafsirkan daftar ini secara berbeda. Sebagian melihatnya sebagai bukti adanya wangsa Sanjaya yang terpisah dari Syailendra, sementara yang lain berpendapat bahwa semua raja itu termasuk satu wangsa Syailendra. Daksa mungkin bukan keturunan langsung dari Balitung, sehingga ia perlu memperkuat kedudukannya. Dengan memakai hitungan tahun dari Sanjaya, Daksa menegaskan bahwa ia adalah bagian dari garis raja-raja besar yang dimulai dari pendiri kerajaan. Ada juga yang menduga bahwa Daksa adalah saudara ipar atau kerabat Balitung yang merebut takhta, dan tarikh Sanjaya menjadi cara untuk menutupi cara ia naik takhta. Namun dugaan itu sulit dibuktikan. Para ahli juga berbeda pendapat tentang peristiwa yang menjadi awal tarikh Sanjaya. Mungkin itu adalah tahun Sanjaya naik takhta, mungkin tahun penaklukan penting, atau tahun peresmian sebuah bangunan suci. Yang jelas, pemakaian tarikh khusus ini menunjukkan bahwa raja-raja Jawa Kuno menyadari pentingnya sejarah dan leluhur dalam membangun kekuasaan. Penanggalan semacam ini juga menjadi pengingat bagi para peneliti untuk selalu memeriksa sistem tahun yang dipakai dalam setiap prasasti.",
    },
    catatan: "Awal tarikh Sanjaya sekitar 717 adalah hasil perhitungan Damais. Alasan Daksa memakainya hanya dapat ditafsirkan.",
    sumber: ["Prasasti Taji Gunung dan Timbangan Wungkal (masa Daksa)", "Louis-Charles Damais, Études d'épigraphie indonésienne (1951–1955)", "Prasasti Mantyasih (907)"],
    kuis: {
      tanya: "Sekitar tahun berapa tarikh Sanjaya dimulai menurut perhitungan Damais?",
      pilihan: ["717", "856", "1006"],
      benar: 0,
      penjelasan: "Damais menghitung bahwa tarikh Sanjaya yang dipakai dalam prasasti Daksa dimulai sekitar 717, masa awal pemerintahan Sanjaya."
    },
    keputusan: {
      peran: "Raja Daksa",
      situasi: "Kamu baru naik takhta, dan sebagian bangsawan meragukan hakmu. Juru tulis istana bertanya tahun apa yang dipakai dalam prasasti baru.",
      pilihan: [
        { id: "a", teks: "Pakai hitungan tahun dari Sanjaya, pendiri kerajaan.", konsekuensi: "Kamu menegaskan diri sebagai pewaris raja besar, dan prasastimu menjadi unik dalam sejarah.", historis: true },
        { id: "b", teks: "Tetap pakai tarikh Saka seperti biasa.", konsekuensi: "Skenario alternatif: tidak ada yang aneh, tetapi kamu kehilangan cara untuk menegaskan kedudukanmu." },
        { id: "c", teks: "Buat hitungan tahun baru yang dimulai dari tahun penobatanmu.", konsekuensi: "Skenario alternatif: namamu tercatat, tetapi bangsawan bisa menganggapmu sombong." }
      ],
      hasilHistoris: "Daksa memakai tarikh Sanjaya dalam beberapa prasastinya, kebiasaan yang tidak dilanjutkan raja-raja sesudahnya."
    }
  },
  {
    id: "evt0-085",
    judul: "Prasasti-prasasti Raja Jayapangus di Bali",
    tahun: "1181",
    mulai: 1178,
    akhir: 1181,
    lokasi: { nama: "Kintamani, Bangli, Bali", lat: -8.25, lng: 115.33, presisi: "kawasan" },
    kategori: "politik",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cc/Copper_plate_inscriptions_of_king_Jayapangus_regarding_the_village_border_in_Kintamani_Bangli_Bali_12th_century.jpg/960px-Copper_plate_inscriptions_of_king_Jayapangus_regarding_the_village_border_in_Kintamani_Bangli_Bali_12th_century.jpg", alt: "Lempeng prasasti tembaga dari masa Raja Jayapangus di Bali", sumber: "Wikimedia Commons · CC BY-SA 3.0" },
    ringkas: "Raja Jayapangus mengeluarkan puluhan prasasti tembaga dalam satu tahun, yang mengatur kehidupan banyak desa di Bali.",
    cerita: {
      L1: "Raja Jayapangus memerintah Bali pada akhir abad ke-12. Ia terkenal karena mengeluarkan lebih dari tiga puluh prasasti tembaga, sebagian besar berangka tahun 1103 Saka atau 1181 Masehi. Prasasti-prasasti itu mengatur hak dan kewajiban desa-desa di Bali. Dalam cerita rakyat Bali, Jayapangus dikaitkan dengan legenda pernikahannya dengan putri Tiongkok bernama Kang Cing Wie.",
      L2: "Prasasti-prasasti Jayapangus ditemukan di banyak desa di Bali, terutama di daerah pegunungan seperti Kintamani dan Bangli. Prasasti-prasasti itu ditulis pada lempeng tembaga dalam bahasa Jawa Kuno dan sering disimpan di pura desa sebagai benda suci. Dalam prasasti, Jayapangus disebut bersama dua permaisurinya, Paduka Bhatari Sri Parameswari Indujaketana dan Paduka Sri Mahadewi Sasangkajacihna. Nama-nama permaisuri ini sering dibahas karena dianggap mengandung lambang bulan, yang dalam legenda dikaitkan dengan putri Tiongkok. Isi prasasti umumnya mengatur pajak, kewajiban kerja, hak atas tanah dan hutan, serta aturan upacara. Banyak prasasti menyebut bahwa desa-desa tertentu dibebaskan dari pajak tertentu karena telah membantu kerajaan atau karena memelihara pura. Ada juga prasasti yang menyebut bahwa raja memperbarui aturan karena desa-desa itu mengalami kesulitan, misalnya akibat bencana atau perselisihan. Banyaknya prasasti yang dikeluarkan dalam satu tahun menunjukkan bahwa Jayapangus melakukan penataan besar-besaran terhadap desa-desa di Bali. Pusat pemerintahannya diduga berada di sekitar Kintamani, di wilayah yang dalam cerita rakyat dikenal sebagai Balingkang.",
      L3: "Para ahli bertanya mengapa Jayapangus mengeluarkan begitu banyak prasasti dalam waktu singkat. Salah satu dugaan menyebut bahwa Bali saat itu baru saja mengalami bencana atau kekacauan, sehingga raja perlu menegaskan kembali aturan-aturan lama dan memulihkan ketertiban. Sebagian prasasti memang menyebut adanya masalah di desa, seperti penduduk yang meninggalkan desanya atau sengketa tentang batas wilayah. Dugaan lain menyebut bahwa Jayapangus ingin memperkuat kekuasaannya atas desa-desa pegunungan yang sebelumnya cukup mandiri. Kajian oleh Roelof Goris, ahli Belanda yang menghimpun prasasti-prasasti Bali, menjadi dasar penelitian tentang masa Jayapangus. Kemudian para peneliti Indonesia seperti I Wayan Ardika dan para ahli epigrafi Bali melanjutkan kajian itu. Legenda Kang Cing Wie juga menarik untuk dibahas. Dalam cerita rakyat, Jayapangus menikah dengan putri Tiongkok, sehingga dimarahi para pendeta dan menimbulkan bencana. Kisah ini dihubungkan dengan pertunjukan Barong Landung, yang menampilkan sepasang boneka besar, satu laki-laki berwajah gelap dan satu perempuan berwajah pucat bergaya Tiongkok. Kisah ini juga dikaitkan dengan Pura Dalem Balingkang di Kintamani, tempat pemujaan yang memadukan unsur Bali dan Tiongkok. Para sejarawan menganggap legenda ini sebagai cermin hubungan panjang antara Bali dan pedagang Tiongkok, bukan sebagai catatan sejarah yang tepat. Prasasti-prasasti Jayapangus sendiri tidak menyebut putri Tiongkok secara langsung. Karena itu, para peneliti membedakan dengan cermat antara isi prasasti yang dapat diperiksa dan kisah rakyat yang tumbuh kemudian, meskipun keduanya sama-sama berharga bagi masyarakat Bali.",
    },
    catatan: "Kisah Kang Cing Wie adalah legenda dan tidak disebut dalam prasasti. Jumlah prasasti Jayapangus berbeda menurut hitungan para peneliti.",
    sumber: ["Prasasti-prasasti tembaga Jayapangus (1181)", "Roelof Goris, Prasasti Bali I–II (1954)", "Tradisi Barong Landung dan Pura Dalem Balingkang"],
    kuis: {
      tanya: "Legenda apa yang dikaitkan dengan Raja Jayapangus dalam cerita rakyat Bali?",
      pilihan: ["Pernikahannya dengan putri Tiongkok Kang Cing Wie", "Perjalanannya ke India", "Pertarungannya dengan naga laut"],
      benar: 0,
      penjelasan: "Cerita rakyat Bali mengaitkan Jayapangus dengan Kang Cing Wie, putri Tiongkok, yang dikenang dalam pertunjukan Barong Landung."
    },
    keputusan: {
      peran: "Raja Jayapangus",
      situasi: "Banyak desa di pegunungan Bali mengeluh tentang pajak yang berat dan aturan yang tidak jelas setelah masa sulit.",
      pilihan: [
        { id: "a", teks: "Keluarkan prasasti tembaga untuk setiap desa yang menegaskan hak dan kewajibannya.", konsekuensi: "Desa-desa mendapat kepastian, dan prasasti-prasasti itu disimpan sebagai benda suci sampai sekarang.", historis: true },
        { id: "b", teks: "Hapus semua pajak untuk sementara waktu.", konsekuensi: "Skenario alternatif: rakyat senang, tetapi kerajaan kekurangan dana untuk memelihara pura." },
        { id: "c", teks: "Kirim pejabat untuk menarik pajak dengan paksa.", konsekuensi: "Skenario alternatif: kas kerajaan terisi, tetapi desa-desa bisa memberontak." }
      ],
      hasilHistoris: "Jayapangus mengeluarkan lebih dari tiga puluh prasasti tembaga yang mengatur desa-desa di Bali."
    }
  },
  {
    id: "evt0-086",
    judul: "Candi Kedulan dan prasasti bendungan",
    tahun: "869",
    mulai: 869,
    akhir: 869,
    lokasi: { nama: "Tirtomartani, Kalasan, Sleman", lat: -7.74, lng: 110.47, presisi: "situs" },
    kategori: "budaya",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ce/Candi_Kedulan.JPG/960px-Candi_Kedulan.JPG", alt: "Candi Kedulan di Kalasan, Sleman, yang ditemukan terkubur endapan lahar", sumber: "Wikimedia Commons · CC BY-SA 3.0" },
    ringkas: "Candi yang terkubur lahar Merapi hingga tujuh meter ini menyimpan dua prasasti tentang pembangunan bendungan dan saluran air pada 869.",
    cerita: {
      L1: "Candi Kedulan ditemukan pada 1993 oleh penambang pasir di Kalasan, Sleman. Candi Hindu ini terkubur endapan lahar Merapi sampai sekitar tujuh meter. Pada 2003, di dekatnya ditemukan dua prasasti, Sumundul dan Pananggaran, berangka tahun 869. Keduanya menceritakan pembangunan bendungan dan saluran air untuk mengairi sawah. Penemuan ini memperlihatkan bahwa masyarakat Medang sudah pandai mengatur air.",
      L2: "Penemuan Candi Kedulan bermula ketika penambang pasir menemukan batu-batu berukir di dalam tanah. Penggalian oleh lembaga pelestarian purbakala Yogyakarta kemudian mengungkap candi induk dan sisa candi-candi pendamping yang terkubur lapisan pasir dan batu dari letusan Merapi. Lapisan itu menunjukkan bahwa candi ini tertimbun oleh beberapa kali aliran lahar setelah ditinggalkan. Candi Kedulan bercorak Hindu dengan yoni di bilik utama dan hiasan kala-makara di pintu. Pada 2003, para pekerja menemukan dua prasasti batu di sekitar candi. Prasasti Sumundul dan Prasasti Pananggaran sama-sama berangka tahun 791 Saka, atau 869 Masehi. Keduanya menceritakan pembangunan bendungan di sebuah sungai dan saluran air untuk mengairi sawah di desa-desa sekitarnya. Prasasti ini juga menyebut penetapan sima untuk bangunan suci, yang diduga adalah Candi Kedulan sendiri. Dengan demikian, prasasti ini memperlihatkan hubungan erat antara bangunan suci, pengaturan air, dan pertanian di Jawa Tengah pada abad ke-9. Penggalian dan pemugaran Candi Kedulan berlangsung bertahun-tahun karena candi berada di bawah permukaan air tanah, sehingga lubang galian sering tergenang air.",
      L3: "Prasasti Sumundul dan Pananggaran termasuk sedikit prasasti Jawa Kuno yang secara khusus membahas pembangunan bendungan. Bagi para ahli, prasasti ini membuktikan bahwa sistem pengairan di Jawa Tengah tidak hanya bergantung pada hujan, tetapi juga dikelola dengan bangunan air yang dibiayai dan diatur oleh penguasa. Perdebatan muncul tentang siapa yang mengelola air. Sebagian ahli berpendapat bahwa pengaturan air dilakukan oleh desa-desa sendiri, sementara raja hanya mengesahkan. Yang lain melihat prasasti ini sebagai bukti campur tangan penguasa yang cukup besar. Model terkenal tentang masyarakat hidrolik, yang menyatakan bahwa pengaturan air besar membutuhkan pemerintahan yang terpusat, sering dibantah dengan bukti dari Jawa dan Bali, karena di sana pengaturan air banyak dilakukan desa. Candi Kedulan juga penting bagi penelitian tentang letusan Merapi. Lapisan lahar yang menimbunnya memberi bukti tentang beberapa kali bencana yang melanda daerah Prambanan setelah abad ke-9. Sebagian ahli menghubungkan bencana semacam ini dengan perpindahan pusat kerajaan Medang ke Jawa Timur pada abad ke-10, walaupun hubungan itu masih diperdebatkan. Penemuan Candi Kedulan juga menunjukkan bahwa masih banyak candi yang terkubur di lereng selatan Merapi. Penambangan pasir di daerah itu kadang menemukan sisa-sisa bangunan kuno, sehingga kerja sama antara penambang, masyarakat, dan lembaga pelestarian sangat penting. Candi yang tersembunyi di bawah pasir ini membuktikan bahwa tanah di sekitar Prambanan masih menyimpan banyak bab sejarah yang belum terbaca.",
    },
    catatan: "Hubungan antara bencana Merapi dan perpindahan pusat Medang ke Jawa Timur masih diperdebatkan. Bendungan yang disebut dalam prasasti belum ditemukan.",
    sumber: ["Prasasti Sumundul dan Pananggaran (869)", "Laporan ekskavasi Candi Kedulan, lembaga pelestarian purbakala Yogyakarta", "Riboet Darmosoetopo, Sima dan Bangunan Keagamaan di Jawa Abad IX–X (2003)"],
    kuis: {
      tanya: "Apa isi utama Prasasti Sumundul dan Pananggaran tahun 869?",
      pilihan: ["Pembangunan bendungan dan saluran air", "Kemenangan perang melawan Sriwijaya", "Pernikahan raja"],
      benar: 0,
      penjelasan: "Kedua prasasti mencatat pembangunan bendungan dan saluran air untuk mengairi sawah, serta penetapan sima untuk bangunan suci."
    },
    keputusan: {
      peran: "Pemuka desa di lereng selatan Merapi",
      situasi: "Sawah-sawah di desamu sering kekeringan di musim kemarau. Sungai di dekat desa memiliki air yang cukup.",
      pilihan: [
        { id: "a", teks: "Bangun bendungan dan saluran air, lalu catat aturannya dalam prasasti bersama penetapan sima.", konsekuensi: "Sawah terairi sepanjang tahun, dan aturannya diingat lintas generasi.", historis: true },
        { id: "b", teks: "Tunggu musim hujan saja seperti biasa.", konsekuensi: "Skenario alternatif: tidak perlu kerja besar, tetapi panen tetap tidak menentu." },
        { id: "c", teks: "Pindahkan desa ke dekat sungai.", konsekuensi: "Skenario alternatif: air dekat, tetapi desa lebih rawan banjir dan lahar." }
      ],
      hasilHistoris: "Pada 869, pembangunan bendungan dan saluran air di sekitar Candi Kedulan dicatat dalam Prasasti Sumundul dan Pananggaran."
    }
  },
  {
    id: "evt0-087",
    judul: "Haji Sumatrabhumi: nama Sumatra pertama kali tercatat",
    tahun: "1017",
    mulai: 1017,
    akhir: 1017,
    lokasi: { nama: "Sanfoqi (Sumatra bagian tenggara)", lat: -1.6, lng: 103.6, presisi: "kawasan" },
    kategori: "diplomasi",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/06/Sumatra_Topography.png/960px-Sumatra_Topography.png", alt: "Peta topografi Pulau Sumatra", sumber: "Wikimedia Commons · CC BY-SA 3.0" },
    ringkas: "Catatan Song tahun 1017 menyebut raja Sanfoqi bernama Haji Sumatrabhumi, bentuk tertua nama Sumatra yang diketahui.",
    cerita: {
      L1: "Pada 1017, raja Sanfoqi mengirim utusan ke istana Song dengan surat yang ditulis pada lembaran emas, mutiara, gading, dan kitab-kitab berbahasa Sanskerta. Dalam catatan Tiongkok, nama raja itu ditulis dengan bunyi yang dibaca para ahli sebagai Haji Sumatrabhumi, artinya raja negeri Sumatra. Ini adalah bentuk tertua nama Sumatra yang pernah tercatat.",
      L2: "Song Shi mencatat kedatangan utusan Sanfoqi pada 1017. Nama raja yang mengirim utusan itu ditulis dengan beberapa aksara Tiongkok yang bunyinya kira-kira Xia-chi Su-wu-zha-pu-mi. Para ahli seperti Paul Pelliot dan George Coedès membaca bunyi itu sebagai Haji Sumatrabhumi. Kata haji berarti raja dalam bahasa Melayu Kuno dan Jawa Kuno, sedangkan Sumatrabhumi berarti tanah Sumatra. Dengan demikian, nama itu sebenarnya adalah gelar yang berarti raja negeri Sumatra. Utusan itu membawa surat yang ditulis pada lembaran emas, mutiara, gading, dan kitab-kitab dalam bahasa Sanskerta, yang menunjukkan kemakmuran dan kedudukan Sanfoqi sebagai pusat agama Buddha. Kaisar Zhenzong menerima utusan itu dengan baik dan memberi mereka hadiah. Peristiwa ini terjadi beberapa tahun sebelum serangan besar Chola ke Sriwijaya pada 1025. Nama Sumatra sendiri sebelumnya tidak dikenal dalam sumber tertulis. Pulau ini biasa disebut Suwarnadwipa, artinya pulau emas, dalam sumber-sumber Sanskerta, atau dengan nama-nama lain dalam sumber Arab. Nama Sumatra baru menjadi umum jauh kemudian, setelah dipakai untuk menyebut Kerajaan Samudra Pasai di Aceh dan akhirnya untuk seluruh pulau.",
      L3: "Bacaan Haji Sumatrabhumi diterima luas, tetapi tetap merupakan rekonstruksi dari bunyi aksara Tiongkok. Para ahli mengingatkan bahwa penulisan nama asing dengan aksara Tiongkok sering tidak tepat, sehingga bacaan itu bisa saja keliru. Meskipun begitu, kecocokan antara bunyi aksara dan kata-kata Melayu Kuno cukup meyakinkan. Pertanyaan berikutnya adalah dari mana nama Sumatra berasal. Ada beberapa pendapat. Sebagian ahli menghubungkannya dengan kata Sanskerta samudra, yang berarti laut, sehingga Sumatrabhumi dapat berarti tanah di tepi laut. Yang lain menduga nama itu berasal dari nama tempat tertentu di Sumatra yang kemudian diperluas. Kerajaan Samudra di pesisir utara Aceh, yang berkembang pada abad ke-13, sering dianggap sebagai sumber nama Sumatra yang dipakai para pelancong seperti Marco Polo dan Ibnu Battuta. Namun catatan tahun 1017 menunjukkan bahwa nama serupa sudah dipakai jauh lebih awal di wilayah Sanfoqi, yang biasanya ditempatkan di Sumatra bagian tenggara. Ini membuat sebagian ahli menduga bahwa nama Sumatra mungkin sudah lama dipakai di berbagai tempat sebelum menjadi nama seluruh pulau. Kasus ini juga memperlihatkan pentingnya sumber Tiongkok untuk sejarah Nusantara. Banyak nama tempat dan tokoh hanya diketahui dari catatan Tiongkok, yang harus dibaca dengan hati-hati karena ditulis dari sudut pandang istana Tiongkok. Nama pulau yang kita pakai sekarang ternyata menyimpan jejak sejarah diplomasi seribu tahun yang lalu.",
    },
    catatan: "Bacaan Haji Sumatrabhumi adalah rekonstruksi dari aksara Tiongkok. Asal-usul nama Sumatra masih diperdebatkan.",
    sumber: ["Song Shi, catatan utusan Sanfoqi 1017", "George Coedès, The Indianized States of Southeast Asia (1968)", "O.W. Wolters, The Fall of Srivijaya in Malay History (1970)"],
    kuis: {
      tanya: "Apa arti gelar Haji Sumatrabhumi?",
      pilihan: ["Raja negeri Sumatra", "Pendeta dari India", "Kapal emas"],
      benar: 0,
      penjelasan: "Haji berarti raja, dan Sumatrabhumi berarti tanah Sumatra, sehingga gelar itu berarti raja negeri Sumatra."
    },
    keputusan: {
      peran: "Juru tulis istana Sanfoqi",
      situasi: "Raja ingin mengirim surat ke kaisar Song. Kamu harus menentukan bagaimana raja memperkenalkan dirinya.",
      pilihan: [
        { id: "a", teks: "Tulis gelar raja sebagai penguasa negeri Sumatra pada lembaran emas.", konsekuensi: "Gelar itu tercatat dalam sejarah Song dan menjadi jejak tertua nama Sumatra.", historis: true },
        { id: "b", teks: "Tulis nama pribadi raja saja.", konsekuensi: "Skenario alternatif: raja dikenal secara pribadi, tetapi nama negerinya tidak tercatat." },
        { id: "c", teks: "Sebut raja sebagai penguasa pulau emas.", konsekuensi: "Skenario alternatif: terdengar megah, tetapi nama Sumatra tidak muncul dalam catatan." }
      ],
      hasilHistoris: "Pada 1017, raja Sanfoqi yang bergelar Haji Sumatrabhumi mengirim utusan ke istana Song."
    }
  },
  {
    id: "evt0-088",
    judul: "Prasasti Gandasuli berbahasa Melayu Kuno di Kedu",
    tahun: "sekitar 827–832",
    mulai: 827,
    akhir: 832,
    lokasi: { nama: "Gondosuli, Bulu, Temanggung", lat: -7.25, lng: 110.12, presisi: "situs" },
    kategori: "budaya",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f4/Reruntuhan_candi_di_Situs_Gondosuli_di_Temanggung.jpg/960px-Reruntuhan_candi_di_Situs_Gondosuli_di_Temanggung.jpg", alt: "Reruntuhan candi di Gondosuli, Temanggung", sumber: "Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Dua prasasti di lereng Gunung Sindoro ditulis dalam bahasa Melayu Kuno, bukti bahwa bahasa itu dipakai di Jawa Tengah pada abad ke-9.",
    cerita: {
      L1: "Di Desa Gondosuli, lereng Gunung Sindoro, Temanggung, ditemukan dua prasasti batu dari sekitar tahun 827 sampai 832. Uniknya, prasasti-prasasti ini tidak ditulis dalam bahasa Jawa Kuno, melainkan dalam bahasa Melayu Kuno, bahasa yang biasanya dipakai di Sumatra. Di sekitarnya juga terdapat reruntuhan candi. Prasasti ini menunjukkan hubungan erat antara Jawa Tengah dan Sumatra pada masa Syailendra.",
      L2: "Prasasti Gandasuli terdiri dari dua batu yang ditemukan di sekitar reruntuhan candi di Gondosuli. Prasasti pertama memuat beberapa baris tulisan yang menyebut seorang tokoh bangsawan dan bangunan suci. Prasasti kedua lebih panjang dan memuat pujian serta penetapan yang berkaitan dengan tempat suci. Keduanya ditulis dengan aksara Kawi atau Jawa Kuno, tetapi bahasanya adalah Melayu Kuno, dengan banyak kata Sanskerta. J.G. de Casparis membaca dan menerbitkan prasasti-prasasti ini, dan memperkirakan tarikhnya pada sekitar 827 sampai 832 berdasarkan isi dan bentuk aksaranya. Kehadiran bahasa Melayu Kuno di Jawa Tengah bukan satu-satunya. Prasasti Sojomerto dari Batang, yang lebih tua, juga ditulis dalam bahasa Melayu Kuno dan menyebut nama Dapunta Selendra. Prasasti Manjusrigrha dan beberapa prasasti lain juga memperlihatkan pengaruh bahasa Melayu. Reruntuhan candi di Gondosuli kini berupa tumpukan batu dan beberapa arca, termasuk yoni dan bagian-bagian bangunan yang menunjukkan corak Hindu. Situs ini dilindungi sebagai cagar budaya dan terletak di tengah perkebunan dan permukiman di dataran tinggi Temanggung.",
      L3: "Pemakaian bahasa Melayu Kuno di Jawa Tengah menjadi salah satu bukti utama dalam perdebatan tentang asal-usul wangsa Syailendra. Sebagian ahli, seperti Boechari, berpendapat bahwa Syailendra berasal dari Jawa, dan pemakaian bahasa Melayu Kuno hanya menunjukkan hubungan erat dengan Sriwijaya atau kebiasaan kalangan istana. Yang lain, termasuk para ahli yang mengikuti pandangan Coedès, melihat bahasa Melayu Kuno sebagai tanda bahwa Syailendra berasal dari Sumatra atau memiliki hubungan keluarga dengan penguasa Sriwijaya. Prasasti Gandasuli menarik karena berasal dari masa ketika Syailendra dan penguasa Jawa lainnya hidup berdampingan, tidak lama sebelum masa Rakai Pikatan. Sebagian peneliti menduga bahwa tokoh yang disebut dalam prasasti adalah bangsawan yang berhubungan dengan Syailendra, tetapi bacaan nama-nama itu belum disepakati. Bahasa Melayu Kuno pada masa itu mungkin juga berfungsi sebagai bahasa pergaulan di kalangan bangsawan dan pedagang di Nusantara, seperti bahasa Melayu di masa-masa kemudian. Jika demikian, pemakaiannya di Jawa tidak harus menunjukkan asal-usul keluarga, tetapi lebih menunjukkan jaringan hubungan yang luas. Kajian bahasa terhadap prasasti ini juga memperlihatkan campuran kata Melayu, Jawa, dan Sanskerta. Ini menggambarkan suasana budaya Jawa Tengah abad ke-9 yang terbuka dan beragam. Prasasti Gandasuli mengingatkan bahwa bahasa Indonesia, yang berakar dari bahasa Melayu, memiliki sejarah panjang yang juga melibatkan tanah Jawa. Penelitian lanjutan di situs Gondosuli, termasuk pembacaan ulang kedua batu dengan teknik modern, diharapkan dapat menjernihkan nama-nama tokoh yang masih samar.",
    },
    catatan: "Penanggalan sekitar 827–832 adalah perkiraan de Casparis. Nama-nama tokoh dalam prasasti dan hubungannya dengan Syailendra belum disepakati.",
    sumber: ["Prasasti Gandasuli I dan II (abad ke-9)", "J.G. de Casparis, Prasasti Indonesia I (1950)", "Boechari, Melacak Sejarah Kuno Indonesia Lewat Prasasti (2012)"],
    kuis: {
      tanya: "Dalam bahasa apa Prasasti Gandasuli ditulis?",
      pilihan: ["Melayu Kuno", "Jawa Kuno", "Tamil"],
      benar: 0,
      penjelasan: "Prasasti Gandasuli ditulis dalam bahasa Melayu Kuno, meskipun ditemukan di Jawa Tengah."
    },
    keputusan: {
      peran: "Juru tulis di Kedu pada abad ke-9",
      situasi: "Seorang bangsawan memintamu menulis prasasti untuk bangunan suci. Ia biasa berbicara dengan para pedagang dan bangsawan dari Sumatra.",
      pilihan: [
        { id: "a", teks: "Tulis prasasti dalam bahasa Melayu Kuno dengan aksara Kawi.", konsekuensi: "Prasasti dapat dipahami kalangan bangsawan dan pedagang dari berbagai pulau.", historis: true },
        { id: "b", teks: "Tulis dalam bahasa Jawa Kuno agar penduduk setempat paham.", konsekuensi: "Skenario alternatif: penduduk desa mengerti, tetapi hubungan dengan Sumatra tidak tergambar." },
        { id: "c", teks: "Tulis seluruhnya dalam bahasa Sanskerta.", konsekuensi: "Skenario alternatif: terdengar agung, tetapi hanya dipahami kaum terpelajar." }
      ],
      hasilHistoris: "Prasasti Gandasuli ditulis dalam bahasa Melayu Kuno di lereng Gunung Sindoro."
    }
  },
  {
    id: "evt0-089",
    judul: "Bhatara Da Tonta dan Prasasti Trunyan",
    tahun: "911",
    mulai: 911,
    akhir: 911,
    lokasi: { nama: "Trunyan, Kintamani, Bangli", lat: -8.24, lng: 115.42, presisi: "situs" },
    kategori: "agama",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b5/Trunyan_200507.jpg/960px-Trunyan_200507.jpg", alt: "Desa Trunyan di tepi Danau Batur, Bali", sumber: "Wikimedia Commons · CC BY-SA 3.0" },
    ringkas: "Prasasti tahun 911 mengizinkan penduduk Trunyan membangun tempat suci untuk Bhatara Da Tonta, dewa setempat yang masih dipuja sampai sekarang.",
    cerita: {
      L1: "Desa Trunyan terletak di tepi Danau Batur, Bali. Pada 911, raja Bali mengeluarkan prasasti yang mengizinkan penduduk Trunyan membangun tempat suci untuk Bhatara Da Tonta, dewa pelindung setempat. Arca Bhatara Da Tonta setinggi sekitar empat meter masih disimpan di Pura Pancering Jagat di Trunyan. Penduduk Trunyan dikenal sebagai Bali Aga, yaitu masyarakat Bali asli yang mempertahankan adat lama.",
      L2: "Prasasti Trunyan ditulis dalam bahasa Bali Kuno pada lempeng tembaga, dan berangka tahun 833 Saka, atau 911 Masehi. Isinya menyebut bahwa penduduk desa Turunan, yang diduga adalah Trunyan sekarang, diizinkan membangun bangunan suci untuk Bhatara Da Tonta. Raja juga menetapkan aturan tentang pajak dan kewajiban penduduk terhadap tempat suci itu. Bhatara Da Tonta adalah dewa setempat yang tidak dikenal dalam ajaran Hindu dari India. Penduduk Trunyan memujanya sebagai dewa leluhur dan pelindung desa. Arca Bhatara Da Tonta, yang disebut juga Ratu Gede Pancering Jagat, berupa sosok besar yang disimpan dalam bangunan tertutup dan hanya diperlihatkan pada upacara tertentu. Trunyan juga terkenal karena adat pemakamannya yang unik. Jenazah tidak dikubur atau dibakar, melainkan diletakkan di bawah pohon taru menyan, yang dipercaya menghilangkan bau. Adat ini berbeda dengan kebiasaan masyarakat Bali pada umumnya. Prasasti Trunyan termasuk prasasti Bali tertua yang diketahui, dan menunjukkan bahwa kerajaan Bali sudah mengakui dan mengatur tempat-tempat suci desa pada awal abad ke-10. Penduduk Trunyan masih menyimpan prasasti ini sebagai benda suci.",
      L3: "Prasasti Trunyan memberi gambaran tentang hubungan antara agama dari India dan kepercayaan setempat di Bali. Para ahli seperti Roelof Goris melihat Bhatara Da Tonta sebagai dewa leluhur yang sudah dipuja sebelum pengaruh Hindu dan Buddha, kemudian diberi gelar bhatara mengikuti kebiasaan baru. Pengakuan raja terhadap tempat suci itu menunjukkan bahwa penguasa Bali tidak menghapus kepercayaan setempat, tetapi memasukkannya ke dalam aturan kerajaan. Hal ini berbeda dengan anggapan lama bahwa agama Hindu menggantikan kepercayaan asli secara menyeluruh. Masyarakat Bali Aga, seperti penduduk Trunyan, Tenganan, dan beberapa desa pegunungan lain, sering dianggap sebagai pewaris tradisi Bali sebelum pengaruh Majapahit. Namun para antropolog mengingatkan bahwa masyarakat Bali Aga juga berubah sepanjang waktu, sehingga adat mereka sekarang tidak bisa dianggap sama persis dengan adat seribu tahun yang lalu. Prasasti seperti Trunyan membantu membandingkan adat yang tercatat pada masa lalu dengan adat yang masih dijalankan sekarang. Nama Da Tonta sendiri belum dapat dijelaskan dengan pasti. Sebagian ahli menghubungkannya dengan kata-kata dalam bahasa Austronesia untuk leluhur atau orang tua, tetapi pendapat ini masih dugaan. Ukuran arca yang sangat besar juga menarik, karena arca setempat semacam ini jarang ditemukan. Trunyan kini menjadi tujuan wisata, terutama karena adat pemakamannya, sehingga penduduk harus menjaga keseimbangan antara kehormatan adat dan kunjungan wisatawan. Dengan begitu, prasasti kecil dari tepi danau ini menjadi jembatan antara catatan kerajaan dan kehidupan adat yang masih berlangsung.",
    },
    catatan: "Penyamaan desa Turunan dalam prasasti dengan Trunyan sekarang diterima umum, tetapi arti nama Da Tonta masih dugaan.",
    sumber: ["Prasasti Trunyan (911)", "Roelof Goris, Prasasti Bali I–II (1954)", "James Danandjaja, Kebudayaan Petani Desa Trunyan di Bali (1980)"],
    kuis: {
      tanya: "Siapa Bhatara Da Tonta?",
      pilihan: ["Dewa pelindung setempat yang dipuja penduduk Trunyan", "Raja Majapahit", "Pendeta dari India"],
      benar: 0,
      penjelasan: "Bhatara Da Tonta adalah dewa setempat di Trunyan. Prasasti tahun 911 mengizinkan penduduk membangun tempat suci untuknya."
    },
    keputusan: {
      peran: "Raja Bali pada 911",
      situasi: "Penduduk desa di tepi Danau Batur memohon izin membangun tempat suci untuk dewa leluhur mereka, yang tidak dikenal dalam kitab-kitab India.",
      pilihan: [
        { id: "a", teks: "Berikan izin dan tetapkan aturan pajak untuk tempat suci itu dalam prasasti.", konsekuensi: "Kepercayaan setempat diakui kerajaan dan bertahan lebih dari seribu tahun.", historis: true },
        { id: "b", teks: "Tolak karena dewa itu tidak ada dalam ajaran Hindu.", konsekuensi: "Skenario alternatif: ajaran resmi terjaga, tetapi penduduk desa merasa diabaikan." },
        { id: "c", teks: "Ganti dewa itu dengan arca Siwa.", konsekuensi: "Skenario alternatif: tempat suci tampak resmi, tetapi penduduk kehilangan dewa leluhurnya." }
      ],
      hasilHistoris: "Prasasti Trunyan tahun 911 mengizinkan pembangunan tempat suci untuk Bhatara Da Tonta."
    }
  },
  {
    id: "evt0-090",
    judul: "Cengkih Maluku dalam perdagangan jarak jauh",
    tahun: "abad ke-9–12",
    mulai: 850,
    akhir: 1200,
    lokasi: { nama: "Ternate dan Tidore, Maluku Utara", lat: 0.79, lng: 127.38, presisi: "kawasan" },
    kategori: "perdagangan",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/4/4b/Syzygium_aromaticum_-_K%C3%B6hler%E2%80%93s_Medizinal-Pflanzen-030.jpg", alt: "Gambar botani tanaman cengkih (Syzygium aromaticum) dari buku tanaman obat Köhler", sumber: "Wikimedia Commons · domain publik" },
    ringkas: "Cengkih yang hanya tumbuh di pulau-pulau kecil Maluku Utara sudah sampai ke Sri Lanka, Tiongkok, dan dunia Arab jauh sebelum kedatangan bangsa Eropa.",
    cerita: {
      L1: "Sebelum abad ke-16, pohon cengkih hanya tumbuh di beberapa pulau kecil di Maluku Utara, seperti Ternate, Tidore, Moti, Makian, dan Bacan. Meskipun begitu, cengkih sudah dikenal di Tiongkok, India, dan dunia Arab. Pada abad ke-9 sampai ke-12, cengkih dibawa melalui jaringan pedagang Nusantara ke bandar-bandar di Jawa dan Sumatra, lalu ke seluruh Samudra Hindia.",
      L2: "Cengkih adalah kuncup bunga pohon Syzygium aromaticum yang dikeringkan. Aromanya kuat dan dipakai untuk bumbu masakan, obat, dan wewangian. Catatan Tiongkok dari masa Dinasti Han sudah menyebut kebiasaan para pejabat mengunyah cengkih agar napasnya harum ketika menghadap kaisar. Para penulis Arab abad ke-9 dan ke-10, seperti Ibnu Khurradadhbih, menyebut cengkih sebagai salah satu barang dagangan dari negeri-negeri di timur. Bukti arkeologi juga ditemukan. Di Mantai, bandar kuno di Sri Lanka, para arkeolog menemukan butiran cengkih yang terbakar dari lapisan yang diperkirakan berasal dari sekitar abad ke-9 sampai ke-11. Temuan ini dilaporkan oleh tim peneliti internasional pada 2018. Cengkih itu kemungkinan besar dibawa dari Maluku melalui bandar-bandar di Jawa dan Sumatra, lalu ke Sri Lanka, sebelum diteruskan ke India dan Timur Tengah. Di Jawa, beberapa prasasti dan naskah Jawa Kuno juga menyebut rempah-rempah sebagai barang dagangan yang dikenai pajak. Pedagang Jawa dan Bugis kemudian menjadi perantara penting dalam membawa cengkih dari Maluku ke barat. Pertukaran ini membuat penduduk Maluku memperoleh beras, kain, dan barang logam dari luar.",
      L3: "Sejarah awal perdagangan cengkih sering ditulis berdasarkan sumber Eropa dari abad ke-16, ketika bangsa Portugis dan Belanda datang ke Maluku. Namun para sejarawan seperti Anthony Reid dan Leonard Andaya menekankan bahwa perdagangan cengkih sudah berlangsung berabad-abad sebelumnya, dikelola oleh pedagang dan penguasa Nusantara. Masalahnya, bukti tertulis dari Maluku sendiri untuk masa sebelum abad ke-14 hampir tidak ada. Para ahli harus menyusun gambaran dari sumber luar, seperti catatan Tiongkok dan Arab, serta temuan arkeologi di tempat-tempat jauh. Temuan di Mantai sangat penting karena merupakan salah satu bukti fisik tertua cengkih di luar Asia Tenggara yang tanggalnya cukup jelas. Sebelumnya ada laporan tentang cengkih di Terqa, Suriah, dari masa yang jauh lebih tua, tetapi laporan itu kemudian diragukan karena kemungkinan kesalahan dalam penentuan lapisan tanah. Arkeolog seperti Peter Lape juga meneliti situs-situs di Maluku untuk mencari bukti awal perdagangan. Mereka menemukan keramik Tiongkok dan barang dari luar yang menunjukkan hubungan dagang sejak akhir milenium pertama. Para ahli juga membahas siapa yang membawa cengkih dari Maluku ke barat. Kemungkinan besar perdagangan itu berlangsung secara bertahap, dari pulau ke pulau, melalui banyak perantara. Jaringan semacam ini menunjukkan bahwa pulau-pulau kecil di timur Nusantara memiliki peran besar dalam ekonomi dunia jauh sebelum zaman penjelajahan Eropa.",
    },
    catatan: "Bukti tertulis dari Maluku sebelum abad ke-14 hampir tidak ada. Penanggalan cengkih di Mantai berdasarkan lapisan tanah dan radiokarbon.",
    sumber: ["Eleanor Kingwell-Banham dkk., temuan cengkih di Mantai, Sri Lanka (2018)", "Leonard Andaya, The World of Maluku (1993)", "Anthony Reid, Southeast Asia in the Age of Commerce (1988–1993)"],
    kuis: {
      tanya: "Di mana ditemukan bukti arkeologi cengkih dari sekitar abad ke-9 sampai ke-11?",
      pilihan: ["Mantai, Sri Lanka", "Roma, Italia", "Kairo, Mesir"],
      benar: 0,
      penjelasan: "Butiran cengkih yang terbakar ditemukan di bandar kuno Mantai di Sri Lanka, dari lapisan sekitar abad ke-9 sampai ke-11."
    },
    keputusan: {
      peran: "Pedagang di Ternate",
      situasi: "Pedagang dari Jawa datang dengan beras dan kain, ingin menukarnya dengan cengkih yang baru dipanen.",
      pilihan: [
        { id: "a", teks: "Tukar cengkih dengan beras, kain, dan barang logam.", konsekuensi: "Cengkih berlayar ke barat melalui banyak bandar, dan pulaumu mendapat barang yang tidak dihasilkan sendiri.", historis: true },
        { id: "b", teks: "Simpan cengkih dan tunggu pembeli yang menawarkan harga lebih tinggi.", konsekuensi: "Skenario alternatif: mungkin untung lebih besar, tetapi cengkih bisa rusak jika disimpan terlalu lama." },
        { id: "c", teks: "Berlayar sendiri membawa cengkih ke Jawa.", konsekuensi: "Skenario alternatif: keuntungan lebih besar, tetapi perjalanan panjang dan berbahaya." }
      ],
      hasilHistoris: "Cengkih Maluku dibawa melalui jaringan pedagang Nusantara sampai ke Sri Lanka, Tiongkok, dan dunia Arab."
    }
  },
  {
    id: "evt0-091",
    judul: "Uang emas dan perak: masa, kupang, dan suwarna",
    tahun: "abad ke-9–11",
    mulai: 820,
    akhir: 1100,
    lokasi: { nama: "Jawa Tengah dan Jawa Timur", lat: -7.6, lng: 110.8, presisi: "pulau" },
    kategori: "perdagangan",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/4/4e/Silver_coins_from_the_Shailendra_Dynasty_%28800-950_AD%29_-_Scott_Semans.jpg", alt: "Uang perak Jawa Kuno dari masa Syailendra", sumber: "Wikimedia Commons · CC BY 3.0" },
    ringkas: "Prasasti Jawa Kuno mencatat satuan uang emas dan perak seperti suwarna, masa, dan kupang, sementara uang perak kecil berhias huruf ta beredar di Jawa.",
    cerita: {
      L1: "Masyarakat Jawa Kuno sudah memakai uang emas dan perak. Prasasti-prasasti menyebut satuan seperti suwarna, masa, kupang, dan dharana untuk menghitung pajak, denda, dan hadiah. Uang emas dan perak kecil, sebagian berhias huruf ta atau gambar bunga cendana, ditemukan di banyak tempat di Jawa. Uang ini dipakai berdampingan dengan barang tukaran, seperti beras dan kain.",
      L2: "Satuan uang dalam prasasti Jawa Kuno didasarkan pada berat logam. Satu suwarna emas setara dengan enam belas masa, dan satu masa setara dengan empat kupang. Untuk perak, satuan dharana sering dipakai. Prasasti mencatat jumlah emas dan perak yang diberikan dalam upacara penetapan sima, denda bagi pelanggar aturan, dan pajak yang harus dibayar desa. Uang emas Jawa Kuno biasanya berbentuk butiran kecil atau kepingan dengan cap huruf ta, yang diduga singkatan dari kata tahil atau nama satuan berat. Uang perak berbentuk keping kecil dengan cap gambar bunga empat kelopak yang sering disebut bunga cendana. Uang-uang ini ditemukan dalam penggalian di banyak tempat, termasuk dalam timbunan harta di Wonoboyo, Klaten. Selain uang dari Jawa, uang logam tembaga dari Tiongkok juga mulai banyak beredar, terutama sejak abad ke-10 dan ke-11. Penggunaan uang memudahkan perdagangan di pasar dan pembayaran pajak. Namun barang tukaran seperti beras, kain, kerbau, dan peralatan logam tetap penting, terutama di desa-desa. Prasasti sering menyebut pembayaran dalam bentuk campuran, sebagian dengan uang dan sebagian dengan barang.",
      L3: "Para ahli seperti Robert Wicks, yang menulis kajian tentang uang di Asia Tenggara awal, menunjukkan bahwa Jawa memiliki sistem uang yang cukup maju pada abad ke-9 dan ke-10. Wicks membandingkan uang Jawa dengan uang dari Sumatra, Semenanjung Malaya, dan daratan Asia Tenggara, dan menemukan bahwa masing-masing wilayah memiliki ciri sendiri. Uang emas dengan huruf ta, misalnya, hanya ditemukan di Jawa dan beberapa tempat yang berhubungan dengannya. Perdebatan muncul tentang seberapa luas uang dipakai dalam kehidupan sehari-hari. Sebagian ahli berpendapat bahwa uang emas dan perak hanya dipakai kalangan bangsawan dan pedagang besar, sementara rakyat biasa lebih banyak bertukar barang. Jan Wisseman Christie meneliti prasasti-prasasti Jawa Kuno dan menemukan bahwa penggunaan uang meningkat dari abad ke-9 ke abad ke-11, sejalan dengan pertumbuhan pasar dan perdagangan. Ia juga menunjukkan bahwa masuknya uang tembaga Tiongkok secara besar-besaran pada abad ke-11 dan seterusnya mengubah sistem uang Jawa, karena uang tembaga lebih cocok untuk pembelian kecil di pasar. Kajian ini membantu menjelaskan mengapa uang emas dan perak Jawa perlahan digantikan oleh uang tembaga Tiongkok, yang kemudian dikenal sebagai picis. Satuan-satuan uang Jawa Kuno juga meninggalkan jejak dalam bahasa. Kata kupang, misalnya, masih dikenal di beberapa daerah sebagai satuan uang kecil. Kepingan logam kecil itu menjadi saksi bahwa pasar, pajak, dan hitungan nilai sudah menjadi bagian dari kehidupan Jawa sejak lama.",
    },
    catatan: "Arti huruf ta pada uang emas belum dipastikan. Nilai tukar antarsatuan dapat berbeda menurut masa dan tempat.",
    sumber: ["Prasasti-prasasti Jawa Kuno abad ke-9–11", "Robert S. Wicks, Money, Markets, and Trade in Early Southeast Asia (1992)", "Jan Wisseman Christie, kajian tentang uang dan pasar di Jawa Kuno"],
    kuis: {
      tanya: "Berapa masa yang setara dengan satu suwarna emas?",
      pilihan: ["Enam belas masa", "Dua masa", "Seratus masa"],
      benar: 0,
      penjelasan: "Dalam sistem uang Jawa Kuno, satu suwarna setara dengan enam belas masa, dan satu masa setara dengan empat kupang."
    },
    keputusan: {
      peran: "Pedagang di pasar Jawa Kuno",
      situasi: "Pembeli datang membawa kepingan perak, beras, dan uang tembaga Tiongkok. Kamu harus memutuskan alat bayar yang diterima.",
      pilihan: [
        { id: "a", teks: "Terima semua alat bayar, dengan nilai yang disepakati menurut berat dan kebiasaan pasar.", konsekuensi: "Daganganmu laku, dan kamu ikut menjalankan sistem pembayaran campuran yang umum di Jawa.", historis: true },
        { id: "b", teks: "Hanya terima emas dan perak.", konsekuensi: "Skenario alternatif: nilai daganganmu terjaga, tetapi pembeli dari desa sulit berbelanja." },
        { id: "c", teks: "Hanya terima barang tukaran.", konsekuensi: "Skenario alternatif: cocok untuk penduduk desa, tetapi pedagang besar beralih ke tempat lain." }
      ],
      hasilHistoris: "Masyarakat Jawa Kuno memakai uang emas, perak, dan tembaga berdampingan dengan barang tukaran."
    }
  },
  {
    id: "evt0-092",
    judul: "Prasasti Palepangan dan sengketa pajak tanah",
    tahun: "906",
    mulai: 906,
    akhir: 906,
    lokasi: { nama: "Sekitar Borobudur, Magelang", lat: -7.6, lng: 110.22, presisi: "kawasan" },
    kategori: "politik",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/dc/Palepangan_Inscription_20180620_142520.jpg/960px-Palepangan_Inscription_20180620_142520.jpg", alt: "Prasasti Palepangan, koleksi Museum Nasional Indonesia", sumber: "Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Prasasti tahun 906 mencatat keberatan penduduk desa terhadap hitungan pajak tanah dan penyelesaiannya oleh pejabat kerajaan.",
    cerita: {
      L1: "Prasasti Palepangan dari tahun 906 ditemukan di sekitar Borobudur dan kini disimpan di Museum Nasional, Jakarta. Prasasti ini mencatat bahwa penduduk sebuah desa merasa pajak tanah mereka dihitung terlalu tinggi. Mereka mengajukan keberatan, lalu pejabat kerajaan mengukur ulang tanah dan menetapkan pajak baru. Ini adalah salah satu catatan tertua tentang sengketa pajak di Nusantara.",
      L2: "Prasasti Palepangan ditulis dalam bahasa Jawa Kuno pada lempeng tembaga dan berangka tahun 828 Saka, atau 906 Masehi, pada masa Raja Balitung. Isinya menceritakan sengketa antara penduduk desa dan para pemungut pajak. Penduduk merasa bahwa luas sawah mereka dihitung berlebihan, sehingga pajak yang harus dibayar terlalu besar. Mereka menyampaikan keberatan kepada pejabat yang lebih tinggi. Pejabat kerajaan kemudian memerintahkan pengukuran ulang dan menetapkan jumlah pajak yang lebih sesuai. Keputusan itu dicatat dalam prasasti agar menjadi pegangan bagi kedua pihak. Prasasti seperti ini memperlihatkan bahwa sistem pajak di Kerajaan Medang cukup teratur. Luas tanah diukur dengan satuan tertentu, seperti tampah, dan pajaknya dihitung berdasarkan luas tersebut. Para pemungut pajak, yang disebut mangilala drawya haji, bertugas mengumpulkan pajak dari desa-desa. Dalam beberapa prasasti lain dari masa yang sama, terdapat daftar kelompok orang yang termasuk wargga kilalan, yaitu orang-orang yang dikenai pajak khusus. Daftar itu menyebut orang Kling, Aryya, Singhala, Campa, Kmir, dan lain-lain, yang menunjukkan kehadiran orang asing di Jawa. Prasasti Palepangan menjadi bukti bahwa rakyat desa dapat menyampaikan keberatan dan mendapat penyelesaian.",
      L3: "Prasasti Palepangan sering dibahas dalam kajian tentang hubungan antara rakyat dan negara di Jawa Kuno. Boechari, ahli epigrafi Indonesia, memakai prasasti ini untuk menunjukkan bahwa penguasa Medang tidak memerintah dengan sewenang-wenang, tetapi memiliki cara untuk menyelesaikan sengketa secara tertulis. Jan Wisseman Christie juga meneliti sistem pajak Jawa Kuno dan menunjukkan bahwa pajak tanah dihitung dengan cara yang rumit, mempertimbangkan luas, jenis tanah, dan kewajiban kerja. Pengukuran ulang dalam Prasasti Palepangan memperlihatkan bahwa satuan ukur tanah dipakai dengan cukup ketat. Namun arti beberapa istilah, seperti tampah dan satuan-satuan lain, masih diperdebatkan, sehingga sulit menghitung luas tanah dalam ukuran sekarang. Para ahli juga membahas daftar wargga kilalan yang muncul dalam prasasti-prasasti lain. Daftar ini penting karena menunjukkan bahwa orang asing, seperti pedagang dari India, Sri Lanka, Champa, dan Kamboja, cukup banyak di Jawa sehingga perlu diatur pajaknya secara khusus. Sebagian ahli berpendapat bahwa kata-kata dalam daftar itu tidak selalu menunjukkan asal-usul bangsa, tetapi bisa juga menunjukkan pekerjaan atau golongan tertentu. Perdebatan ini belum selesai. Prasasti Palepangan juga menarik karena ditemukan di sekitar Borobudur, sehingga memperlihatkan bahwa daerah di sekitar candi besar itu masih menjadi wilayah pertanian dan pemerintahan yang ramai pada awal abad ke-10. Kisah sengketa pajak ini mengingatkan bahwa urusan pajak dan keadilan sudah menjadi perhatian masyarakat sejak lebih dari seribu tahun yang lalu.",
    },
    catatan: "Arti satuan ukur tanah seperti tampah masih diperdebatkan. Daftar wargga kilalan berasal dari prasasti-prasasti lain sezaman, bukan dari Prasasti Palepangan saja.",
    sumber: ["Prasasti Palepangan (906), Museum Nasional Indonesia", "Boechari, Melacak Sejarah Kuno Indonesia Lewat Prasasti (2012)", "Jan Wisseman Christie, kajian tentang pajak di Jawa Kuno"],
    kuis: {
      tanya: "Apa yang dilakukan pejabat kerajaan setelah penduduk mengajukan keberatan dalam Prasasti Palepangan?",
      pilihan: ["Mengukur ulang tanah dan menetapkan pajak baru", "Menghukum seluruh penduduk desa", "Menghapus desa dari peta"],
      benar: 0,
      penjelasan: "Pejabat kerajaan memerintahkan pengukuran ulang tanah dan menetapkan pajak yang lebih sesuai, lalu mencatatnya dalam prasasti."
    },
    keputusan: {
      peran: "Tetua desa pada 906",
      situasi: "Pemungut pajak menghitung sawah desamu jauh lebih luas dari kenyataan. Penduduk resah karena pajaknya terlalu berat.",
      pilihan: [
        { id: "a", teks: "Ajukan keberatan resmi kepada pejabat yang lebih tinggi dan minta pengukuran ulang.", konsekuensi: "Tanah diukur ulang, pajak disesuaikan, dan keputusan dicatat dalam prasasti.", historis: true },
        { id: "b", teks: "Bayar saja agar tidak berurusan dengan pejabat.", konsekuensi: "Skenario alternatif: tidak ada keributan, tetapi penduduk menderita karena pajak berat." },
        { id: "c", teks: "Tolak membayar pajak sama sekali.", konsekuensi: "Skenario alternatif: penduduk lega sementara, tetapi desa bisa dihukum kerajaan." }
      ],
      hasilHistoris: "Prasasti Palepangan mencatat pengukuran ulang tanah dan penetapan pajak baru setelah penduduk mengajukan keberatan."
    }
  },
  {
    id: "evt0-093",
    judul: "Candi Kimpulan di bawah perpustakaan kampus",
    tahun: "abad ke-9–10",
    mulai: 850,
    akhir: 950,
    lokasi: { nama: "Kampus UII, Sleman", lat: -7.69, lng: 110.41, presisi: "situs" },
    kategori: "agama",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/Candi_Kimpulan_di_Sleman.jpg/960px-Candi_Kimpulan_di_Sleman.jpg", alt: "Candi Kimpulan di Sleman, Yogyakarta", sumber: "Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Candi Hindu kecil yang ditemukan terkubur lahar pada 2009 ketika sebuah universitas menggali fondasi gedung perpustakaan.",
    cerita: {
      L1: "Pada Desember 2009, pekerja yang menggali fondasi gedung perpustakaan Universitas Islam Indonesia di Sleman menemukan batu-batu candi di kedalaman sekitar lima meter. Penggalian lanjutan mengungkap sebuah candi Hindu kecil yang terkubur endapan lahar Merapi. Candi ini dinamai Candi Kimpulan, sesuai nama dusun di sekitarnya. Universitas lalu mengubah rancangan gedungnya agar candi tetap terlihat.",
      L2: "Candi Kimpulan terdiri dari candi induk dan sisa candi pendamping. Di dalam candi induk terdapat lingga dan yoni, sementara di depannya ditemukan arca Nandi, lembu tunggangan Siwa. Arca Ganesha juga ditemukan di kompleks ini. Hal yang menarik adalah candi induk tidak memiliki tubuh dan atap batu. Para arkeolog menduga bagian atasnya dulu dibuat dari kayu atau bahan lain yang mudah lapuk, sehingga yang tersisa hanya kaki candi dari batu. Candi ini terkubur lapisan pasir dan batu dari aliran lahar Merapi, yang justru membuatnya terlindung dan cukup utuh. Penggalian dilakukan oleh lembaga pelestarian purbakala Yogyakarta bersama para arkeolog dari universitas. Berdasarkan gaya arca dan susunan bangunan, Candi Kimpulan diperkirakan berasal dari abad ke-9 sampai ke-10, pada masa Kerajaan Medang di Jawa Tengah. Universitas Islam Indonesia kemudian memutuskan untuk melestarikan candi di tempatnya. Gedung perpustakaan dibangun di sekitarnya, dan candi dapat dilihat oleh mahasiswa dan pengunjung. Langkah ini sering dipuji sebagai contoh kerja sama yang baik antara pembangunan modern dan pelestarian warisan budaya.",
      L3: "Penemuan Candi Kimpulan menambah daftar candi yang ditemukan secara kebetulan di lereng selatan Merapi, bersama Candi Sambisari, Kedulan, dan Morangan. Para arkeolog menyebut daerah ini sebagai kawasan yang kaya situs terkubur, karena aliran lahar berulang kali menimbun bangunan-bangunan kuno. Temuan seperti ini membantu menyusun peta permukiman Kerajaan Medang yang lebih lengkap. Candi Kimpulan juga memicu pembahasan tentang candi dengan bagian atas dari kayu. Bukti tentang bangunan kayu jarang bertahan, sehingga para ahli harus menyimpulkannya dari tidak adanya batu-batu atap dan dari lubang-lubang tiang. Jika dugaan itu benar, banyak bangunan suci di Jawa Kuno mungkin lebih sederhana dan lebih banyak memakai kayu daripada yang biasa dibayangkan dari candi-candi batu besar. Keputusan universitas untuk melestarikan candi di tempatnya juga menjadi bahan diskusi tentang pelestarian. Di banyak tempat, temuan arkeologi dipindahkan atau dikubur kembali demi pembangunan. Di Kimpulan, candi justru menjadi bagian dari bangunan modern, yang memberi kesempatan belajar bagi mahasiswa. Namun pelestarian di tengah gedung juga menghadapi tantangan, seperti air tanah, kelembapan, dan getaran dari kegiatan sekitar. Lembaga pelestarian bekerja sama dengan universitas untuk memantau keadaan candi. Bagi para mahasiswa, Candi Kimpulan menjadi pengingat bahwa tanah tempat mereka belajar menyimpan jejak sejarah lebih dari seribu tahun. Kisah ini juga menunjukkan bahwa penemuan arkeologi penting masih bisa terjadi di tempat yang paling tidak terduga.",
    },
    catatan: "Dugaan bahwa bagian atas candi dibuat dari kayu berdasarkan tidak ditemukannya batu tubuh dan atap. Penanggalan berdasarkan gaya arca.",
    sumber: ["Laporan ekskavasi Candi Kimpulan, lembaga pelestarian purbakala Yogyakarta (2009–2011)", "Universitas Islam Indonesia, dokumentasi pelestarian Candi Kimpulan", "Sejarah Nasional Indonesia II"],
    kuis: {
      tanya: "Bagaimana Candi Kimpulan ditemukan?",
      pilihan: ["Saat menggali fondasi gedung perpustakaan universitas", "Saat membangun jalan tol", "Saat menyelam di laut"],
      benar: 0,
      penjelasan: "Candi Kimpulan ditemukan pada 2009 ketika pekerja menggali fondasi perpustakaan Universitas Islam Indonesia di Sleman."
    },
    keputusan: {
      peran: "Pimpinan universitas pada 2009",
      situasi: "Pekerja menemukan candi di lokasi pembangunan gedung perpustakaan baru. Pembangunan sudah dijadwalkan dan dananya tersedia.",
      pilihan: [
        { id: "a", teks: "Hentikan pembangunan, izinkan penggalian, lalu ubah rancangan gedung agar candi tetap di tempatnya.", konsekuensi: "Candi terlestarikan dan menjadi bagian dari kampus.", historis: true },
        { id: "b", teks: "Pindahkan batu-batu candi ke tempat lain.", konsekuensi: "Skenario alternatif: pembangunan lebih cepat, tetapi candi kehilangan konteks aslinya." },
        { id: "c", teks: "Lanjutkan pembangunan dan kubur kembali candi.", konsekuensi: "Skenario alternatif: gedung selesai tepat waktu, tetapi warisan budaya tersembunyi lagi." }
      ],
      hasilHistoris: "Universitas Islam Indonesia melestarikan Candi Kimpulan di tempatnya dan membangun perpustakaan di sekitarnya."
    }
  },
  {
    id: "evt0-094",
    judul: "Candi Selogriyo di lereng Gunung Sumbing",
    tahun: "abad ke-9",
    mulai: 800,
    akhir: 900,
    lokasi: { nama: "Kembangkuning, Windusari, Magelang", lat: -7.43, lng: 110.2, presisi: "situs" },
    kategori: "agama",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/14/Candi_Selogriyo_Hindu_Temple_of_Java_2013.jpg/960px-Candi_Selogriyo_Hindu_Temple_of_Java_2013.jpg", alt: "Candi Selogriyo di lereng bukit, Magelang", sumber: "Wikimedia Commons · CC BY-SA 3.0" },
    ringkas: "Candi Hindu tunggal di tengah sawah berundak di lereng pegunungan Magelang, dengan arca-arca dewa di relung dindingnya.",
    cerita: {
      L1: "Candi Selogriyo berdiri sendiri di lereng bukit di Kecamatan Windusari, Magelang, dikelilingi sawah berundak dan perbukitan. Candi Hindu ini diperkirakan dibangun pada abad ke-9. Di relung-relung dindingnya terdapat arca dewa-dewa, seperti Durga, Ganesha, dan Agastya. Untuk mencapainya, pengunjung harus berjalan kaki melewati jalan setapak di antara sawah.",
      L2: "Candi Selogriyo menghadap ke timur dan berdiri di atas sebuah teras di lereng bukit antara Gunung Sumbing dan perbukitan Menoreh. Bangunannya terdiri dari kaki, tubuh, dan atap, dengan bilik utama yang dulu berisi arca atau lingga. Di dinding luar terdapat lima relung berisi arca: Durga di utara, Ganesha di barat, Agastya di selatan, serta Nandiswara dan Mahakala di kiri dan kanan pintu masuk. Susunan arca seperti ini umum pada candi Siwa di Jawa Tengah. Atap candi berbentuk bertingkat dengan hiasan kecil di setiap sudut. Nama Selogriyo berarti rumah batu dalam bahasa Jawa, nama yang diberikan penduduk setempat. Candi ini pertama kali dilaporkan pada awal abad ke-19 dan pernah diteliti pada masa kolonial. Pada akhir 1990-an, tanah longsor di lereng bukit mengancam candi, sehingga candi dibongkar dan dipugar kembali pada awal 2000-an. Pemugaran itu juga memperkuat lereng di sekitarnya agar candi tidak tergelincir. Kini Candi Selogriyo menjadi tujuan wisata yang tenang, dan pemandangan sawah berundak di sekitarnya sering dipotret pengunjung. Letaknya yang terpencil membuatnya berbeda dengan candi-candi besar di dataran Kedu dan Prambanan.",
      L3: "Candi Selogriyo menarik karena letaknya yang terpencil di lereng bukit. Para ahli bertanya mengapa sebuah candi dibangun jauh dari permukiman besar. Salah satu jawaban adalah bahwa candi ini mungkin berfungsi sebagai tempat pertapaan atau tempat suci bagi para pendeta yang ingin menyendiri. Tempat tinggi dan tenang sering dipilih untuk kegiatan semacam itu. Jawaban lain menghubungkannya dengan pemujaan gunung, karena candi menghadap ke arah lembah dan dikelilingi gunung-gunung. Penanggalan Candi Selogriyo berdasarkan gaya arca dan bentuk bangunan, yang mirip dengan candi-candi Jawa Tengah abad ke-9 seperti Candi Gunung Wukir dan Candi Gedong Songo. Tidak ada prasasti yang ditemukan di candi ini, sehingga nama aslinya dan siapa pembangunnya tidak diketahui. Pemugaran Candi Selogriyo juga menjadi contoh tantangan pelestarian candi di lereng bukit. Tanah longsor, erosi, dan air hujan dapat merusak bangunan, sehingga pemugaran harus mencakup penguatan lereng dan pengaturan air. Para ahli pelestarian mencatat bahwa sebagian batu asli rusak dan harus diganti dengan batu baru, yang diberi tanda agar dapat dibedakan. Penduduk sekitar juga berperan dalam menjaga candi, misalnya dengan menjaga kebersihan dan mengatur kunjungan wisatawan. Candi Selogriyo memperlihatkan bahwa di luar candi-candi besar yang terkenal, Jawa Tengah memiliki banyak candi kecil yang tersebar di pegunungan, masing-masing dengan kisah dan suasana tersendiri.",
    },
    catatan: "Tidak ada prasasti di Candi Selogriyo. Penanggalan dan fungsinya hanya dapat diperkirakan dari gaya bangunan dan letaknya.",
    sumber: ["Laporan pemugaran Candi Selogriyo (awal 2000-an)", "N.J. Krom, Inleiding tot de Hindoe-Javaansche Kunst (1923)", "Jacques Dumarçay, The Temples of Java (1986)"],
    kuis: {
      tanya: "Apa arti nama Selogriyo?",
      pilihan: ["Rumah batu", "Gunung suci", "Air terjun"],
      benar: 0,
      penjelasan: "Selogriyo berarti rumah batu dalam bahasa Jawa, nama yang diberikan penduduk setempat untuk candi ini."
    },
    keputusan: {
      peran: "Pendeta Siwa pada abad ke-9",
      situasi: "Kamu ingin membangun tempat suci untuk bersamadi. Ada pilihan antara dataran ramai dan lereng bukit yang sunyi.",
      pilihan: [
        { id: "a", teks: "Bangun candi kecil di lereng bukit yang tenang dengan pemandangan lembah.", konsekuensi: "Candi menjadi tempat suci yang sunyi dan bertahan di tengah sawah berundak.", historis: true },
        { id: "b", teks: "Bangun di dataran dekat pasar agar mudah dikunjungi.", konsekuensi: "Skenario alternatif: banyak pengunjung, tetapi suasana untuk bersamadi hilang." },
        { id: "c", teks: "Bersamadi di gua tanpa membangun candi.", konsekuensi: "Skenario alternatif: tidak perlu biaya, tetapi tidak ada bangunan yang diwariskan." }
      ],
      hasilHistoris: "Candi Selogriyo dibangun di lereng bukit yang sunyi di Magelang pada abad ke-9."
    }
  },
  {
    id: "evt0-095",
    judul: "Arca-arca perunggu mandala dari Nganjuk",
    tahun: "abad ke-10",
    mulai: 900,
    akhir: 1000,
    lokasi: { nama: "Nganjuk, Jawa Timur", lat: -7.6, lng: 111.9, presisi: "kawasan" },
    kategori: "agama",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/d/df/Javanese_-_Vajra_Deity_From_a_Mandala_-_Walters_542655.jpg", alt: "Arca perunggu dewa Wajrayana dari sebuah mandala Jawa, koleksi Walters Art Museum", sumber: "Wikimedia Commons · domain publik" },
    ringkas: "Puluhan arca perunggu kecil yang ditemukan di Nganjuk pada 1913 membentuk mandala Buddha Wajrayana, bukti berkembangnya ajaran esoterik di Jawa Timur.",
    cerita: {
      L1: "Pada 1913, penduduk di daerah Nganjuk, Jawa Timur, menemukan sekitar sembilan puluh arca perunggu kecil yang tertimbun di dalam tanah. Arca-arca itu menggambarkan Buddha, Bodhisattwa, dan dewa-dewi Buddha. Para ahli menyimpulkan bahwa arca-arca itu dulu disusun membentuk mandala, yaitu susunan suci yang menggambarkan alam semesta menurut ajaran Buddha Wajrayana.",
      L2: "Arca-arca perunggu Nganjuk berukuran kecil, umumnya hanya belasan sentimeter, tetapi dibuat dengan sangat halus. Setiap arca menggambarkan tokoh tertentu dengan sikap tangan, benda yang dipegang, dan tempat duduk yang khas. Para ahli seperti F.D.K. Bosch dan kemudian para peneliti lain mempelajari arca-arca ini dan menyimpulkan bahwa mereka berasal dari mandala Wajradhatu, susunan yang dijelaskan dalam kitab-kitab Wajrayana. Dalam mandala itu, Buddha Wairocana berada di tengah, dikelilingi empat Buddha lain dan banyak dewa-dewi pendamping. Arca-arca Nganjuk diperkirakan berasal dari abad ke-10, masa ketika pusat Kerajaan Medang sudah pindah ke Jawa Timur. Setelah ditemukan, arca-arca itu tersebar ke berbagai tempat. Sebagian disimpan di Museum Nasional Indonesia di Jakarta, sebagian dibawa ke Belanda, dan sebagian lagi kini berada di museum-museum lain, termasuk Walters Art Museum di Baltimore, Amerika Serikat. Penyebaran ini membuat para ahli harus mengumpulkan foto dan catatan dari banyak museum untuk menyusun kembali gambaran mandala aslinya. Arca-arca Nganjuk menunjukkan kemahiran para pengrajin perunggu Jawa Timur dan berkembangnya ajaran Buddha esoterik di sana.",
      L3: "Arca-arca Nganjuk menjadi salah satu bukti terpenting tentang ajaran Buddha Wajrayana di Jawa. Para ahli seperti Lokesh Chandra dan Jan Fontein membandingkannya dengan mandala-mandala di India, Tibet, dan Jepang, serta dengan uraian dalam kitab Sang Hyang Kamahayanikan dari Jawa Timur. Hasilnya menunjukkan bahwa ajaran Wajrayana di Jawa memiliki hubungan dengan ajaran yang berkembang di India timur, terutama di biara-biara Benggala, tetapi juga memiliki ciri setempat. Ada perdebatan tentang bagaimana arca-arca itu dulu disusun dan dipakai. Sebagian ahli menduga arca-arca itu diletakkan di atas sebuah panggung kayu atau di dalam bangunan suci, membentuk mandala tiga dimensi yang dipakai dalam upacara. Yang lain berpendapat bahwa arca-arca itu mungkin dipakai berpindah-pindah, misalnya dalam upacara penahbisan. Karena arca-arca ditemukan tanpa catatan penggalian yang teliti, susunan aslinya tidak dapat dipastikan. Jumlah tepat arca yang ditemukan juga tidak diketahui, karena sebagian mungkin hilang atau dijual sebelum dicatat. Penyebaran arca ke berbagai museum di dunia menjadi bahan pembicaraan tentang warisan budaya yang terpisah dari tempat asalnya. Beberapa peneliti mengusulkan agar arca-arca itu ditampilkan bersama, setidaknya secara digital, untuk memulihkan gambaran mandala. Arca-arca kecil dari Nganjuk mengingatkan bahwa kehidupan agama Buddha di Jawa tidak berakhir dengan selesainya pembangunan Borobudur, tetapi terus berkembang di Jawa Timur. Setiap arca kecil itu menyimpan jejak tangan pengrajin yang memahami ajaran rumit dan menuangkannya ke dalam logam.",
    },
    catatan: "Jumlah tepat arca yang ditemukan dan susunan aslinya tidak diketahui karena tidak ada catatan penggalian yang teliti. Penanggalan berdasarkan gaya.",
    sumber: ["Laporan temuan arca perunggu Nganjuk (1913)", "Jan Fontein, The Sculpture of Indonesia (1990)", "Lokesh Chandra, kajian mandala Nganjuk"],
    kuis: {
      tanya: "Apa yang dibentuk oleh arca-arca perunggu Nganjuk?",
      pilihan: ["Sebuah mandala Buddha Wajrayana", "Sebuah pasukan perang", "Sebuah perahu"],
      benar: 0,
      penjelasan: "Arca-arca perunggu Nganjuk diperkirakan disusun membentuk mandala Wajradhatu, susunan suci dalam ajaran Buddha Wajrayana."
    },
    keputusan: {
      peran: "Pendeta Buddha di Jawa Timur pada abad ke-10",
      situasi: "Kamu ingin membuat mandala untuk upacara. Ada pilihan antara lukisan di kain atau arca-arca perunggu.",
      pilihan: [
        { id: "a", teks: "Pesan puluhan arca perunggu kecil untuk disusun menjadi mandala.", konsekuensi: "Mandala tiga dimensi tercipta, dan arca-arcanya bertahan lebih dari seribu tahun.", historis: true },
        { id: "b", teks: "Lukis mandala di atas kain.", konsekuensi: "Skenario alternatif: lebih murah, tetapi kain cepat rusak di udara lembap." },
        { id: "c", teks: "Pahat mandala di dinding candi.", konsekuensi: "Skenario alternatif: tahan lama, tetapi tidak dapat dipindahkan untuk upacara." }
      ],
      hasilHistoris: "Puluhan arca perunggu kecil yang membentuk mandala ditemukan di Nganjuk pada 1913."
    }
  },
  {
    id: "evt0-096",
    judul: "Utusan Jawa diterima istana Song pada 1109",
    tahun: "1109",
    mulai: 1109,
    akhir: 1109,
    lokasi: { nama: "Kediri, Jawa Timur", lat: -7.82, lng: 112.01, presisi: "kawasan" },
    kategori: "diplomasi",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/Huizong.jpg/960px-Huizong.jpg", alt: "Lukisan potret Kaisar Song Huizong", sumber: "Wikimedia Commons · domain publik" },
    ringkas: "Kaisar Song Huizong memerintahkan agar utusan Shepo dari Jawa diterima dengan upacara setara utusan Jiaozhi, tanda naiknya kedudukan Jawa di mata Tiongkok.",
    cerita: {
      L1: "Pada 1109, utusan dari Shepo, sebutan Tiongkok untuk Jawa, tiba di istana Kaisar Song Huizong. Kaisar memerintahkan agar utusan Jawa diterima dengan upacara yang sama seperti utusan Jiaozhi, kerajaan di Vietnam utara yang dianggap penting. Keputusan ini menunjukkan bahwa kerajaan di Jawa Timur, pada masa Kadiri, semakin dihormati sebagai mitra dagang dan diplomasi.",
      L2: "Song Shi mencatat bahwa pada tahun ketiga masa Daguan, atau 1109, Shepo mengirim utusan dengan upeti. Kaisar Huizong memerintahkan agar utusan itu diperlakukan dengan upacara yang setara dengan utusan Jiaozhi. Bagi istana Song, urutan kehormatan utusan asing sangat penting, karena menunjukkan kedudukan negeri itu dalam pandangan Tiongkok. Jiaozhi, yaitu kerajaan Dai Viet di Vietnam utara, adalah tetangga dekat dan sering berhubungan dengan Tiongkok, sehingga disamakan dengan Jiaozhi berarti kehormatan yang tinggi. Pada masa itu, Jawa Timur diperintah oleh raja-raja Kadiri setelah pembagian kerajaan Airlangga. Catatan Tiongkok lain, seperti Lingwai Daida karya Zhou Qufei tahun 1178 dan Zhufan Zhi karya Zhao Rugua tahun 1225, menggambarkan Jawa sebagai negeri yang kaya, dengan rakyat yang menanam padi, memelihara ulat sutra, dan berdagang lada, kayu cendana, dan barang lain. Zhou Qufei bahkan menyebut Jawa sebagai negeri asing terkaya kedua, hanya di bawah negeri Arab dan di atas Sanfoqi. Utusan tahun 1109 menjadi bagian dari hubungan panjang antara Jawa dan Tiongkok yang semakin erat pada abad ke-12.",
      L3: "Para sejarawan memakai catatan tentang utusan tahun 1109 untuk menilai perubahan kedudukan Jawa dalam perdagangan Asia. Derek Heng dan Wang Gungwu menunjukkan bahwa pada abad ke-11 dan ke-12, Jawa Timur semakin penting sebagai penghasil beras dan perantara rempah-rempah, sementara Sanfoqi mulai kehilangan sebagian pengaruhnya setelah serangan Chola. Keputusan Kaisar Huizong untuk menyamakan utusan Jawa dengan Jiaozhi dapat dibaca sebagai pengakuan atas perubahan ini. Namun para ahli juga mengingatkan bahwa catatan Tiongkok tentang upacara dan kedudukan utusan sering mencerminkan kepentingan istana Song sendiri, misalnya keinginan untuk memperluas perdagangan atau menunjukkan kebesaran kaisar. Huizong dikenal sebagai kaisar yang mencintai seni dan kemewahan, sehingga istananya mungkin senang menerima barang-barang langka dari negeri jauh. Pertanyaan lain adalah siapa raja Jawa yang mengirim utusan itu. Catatan Tiongkok tidak menyebut namanya, dan sumber Jawa dari awal abad ke-12 sangat sedikit. Sebagian ahli menduga utusan itu dikirim oleh raja Kadiri yang memerintah sebelum Bameswara, tetapi dugaan ini sulit dibuktikan. Prasasti-prasasti Jawa dari masa itu juga tidak menyebut hubungan dengan Tiongkok secara langsung. Catatan Tiongkok tentang Jawa pada abad ke-12 menjadi sumber penting untuk mengisi kekosongan ini. Kisah utusan tahun 1109 menunjukkan bahwa diplomasi bukan hanya urusan perang dan perjanjian, tetapi juga soal kehormatan dan pengakuan. Bagi Jawa, kehormatan di istana Song juga berarti kemudahan bagi kapal-kapal dagangnya di bandar-bandar Tiongkok.",
    },
    catatan: "Nama raja Jawa yang mengirim utusan tahun 1109 tidak disebut dalam catatan Tiongkok. Penilaian tentang kedudukan Jawa berdasarkan sudut pandang istana Song.",
    sumber: ["Song Shi, bab tentang Shepo", "Zhou Qufei, Lingwai Daida (1178)", "Derek Heng, Sino-Malay Trade and Diplomacy (2009)"],
    kuis: {
      tanya: "Utusan Jawa pada 1109 diterima dengan upacara setara utusan dari negeri mana?",
      pilihan: ["Jiaozhi (Vietnam utara)", "Jepang", "Persia"],
      benar: 0,
      penjelasan: "Kaisar Song Huizong memerintahkan agar utusan Shepo dari Jawa diterima dengan upacara setara utusan Jiaozhi."
    },
    keputusan: {
      peran: "Pejabat urusan tamu asing di istana Song",
      situasi: "Utusan dari Jawa tiba dengan barang-barang mewah. Kamu harus menentukan upacara penyambutannya.",
      pilihan: [
        { id: "a", teks: "Usulkan agar utusan Jawa diterima setara dengan utusan Jiaozhi.", konsekuensi: "Hubungan dengan Jawa semakin erat, dan Jawa dihormati sebagai mitra penting.", historis: true },
        { id: "b", teks: "Terima mereka dengan upacara biasa.", konsekuensi: "Skenario alternatif: tidak ada perubahan, tetapi Jawa mungkin merasa kurang dihargai." },
        { id: "c", teks: "Tolak kedatangan mereka karena tidak terjadwal.", konsekuensi: "Skenario alternatif: aturan istana terjaga, tetapi perdagangan dengan Jawa bisa terganggu." }
      ],
      hasilHistoris: "Pada 1109, Kaisar Huizong memerintahkan agar utusan Jawa diterima dengan upacara setara utusan Jiaozhi."
    }
  },
  {
    id: "evt0-097",
    judul: "Candi Barong, tempat pemujaan Wisnu dan Sri",
    tahun: "abad ke-9–10",
    mulai: 850,
    akhir: 950,
    lokasi: { nama: "Sambirejo, Prambanan, Sleman", lat: -7.771, lng: 110.497, presisi: "situs" },
    kategori: "agama",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f9/Barong_Temple_%28gate_and_two_buildings%29_2014-05-31.jpg/960px-Barong_Temple_%28gate_and_two_buildings%29_2014-05-31.jpg", alt: "Gapura dan dua bangunan Candi Barong di Prambanan", sumber: "Wikimedia Commons · CC BY-SA 3.0" },
    ringkas: "Kompleks candi berteras di bukit selatan Prambanan yang diduga dipersembahkan untuk Wisnu dan Dewi Sri, pelindung kesuburan dan padi.",
    cerita: {
      L1: "Candi Barong berdiri di lereng bukit di selatan Prambanan, tidak jauh dari Situs Ratu Boko. Kompleks ini terdiri dari teras-teras bertingkat dengan dua candi utama di teras paling atas. Para ahli menduga candi ini dipersembahkan untuk Dewa Wisnu dan Dewi Sri, yang dipuja sebagai pelindung kesuburan dan padi. Nama Barong berasal dari hiasan kala di pintunya yang menyerupai wajah barong.",
      L2: "Kompleks Candi Barong dibangun di atas tiga teras yang semakin tinggi ke arah timur, mirip dengan susunan punden berundak. Di teras teratas berdiri dua candi berdampingan yang menghadap ke barat. Kedua candi itu tidak memiliki bilik, sehingga para ahli menduga arca-arca dewa dulu diletakkan di relung-relung luar. Temuan arca Wisnu dan arca Dewi Sri di sekitar kompleks memperkuat dugaan bahwa candi ini dipersembahkan untuk kedua dewa itu. Dewi Sri, yang dalam ajaran Hindu adalah istri Wisnu, di Jawa dipuja sebagai dewi padi dan kesuburan. Pemujaan ini sangat penting bagi masyarakat petani di dataran Prambanan yang subur. Candi Barong juga dikelilingi pagar batu dan memiliki gapura di bagian bawah. Nama Barong diberikan penduduk setempat karena hiasan kala di atas relung candi yang tampak seperti wajah barong, makhluk mitos dalam kesenian Jawa dan Bali. Candi ini dipugar oleh lembaga pelestarian purbakala Yogyakarta pada awal abad ke-21, setelah lama runtuh. Pemugaran itu juga menata kembali teras-teras dan jalan masuk. Dari teras atas, pengunjung dapat melihat dataran Prambanan yang luas, dengan Gunung Merapi di kejauhan.",
      L3: "Candi Barong menarik karena memadukan bentuk punden berundak dengan candi Hindu. Para ahli seperti Soekmono telah lama menunjukkan bahwa punden berundak adalah bentuk tempat suci yang sudah dikenal di Nusantara sebelum pengaruh India. Kehadiran bentuk ini pada Candi Barong dapat dibaca sebagai bukti perpaduan antara tradisi setempat dan ajaran Hindu. Hal yang sama terlihat di Candi Ijo yang letaknya tidak jauh. Pemujaan Wisnu dan Sri di Candi Barong juga dibahas dalam kaitannya dengan pertanian. Di Jawa, Dewi Sri menjadi tokoh yang sangat penting dalam cerita rakyat dan upacara pertanian, seperti upacara panen dan penanaman padi. Kisah Dewi Sri dalam tradisi Jawa dan Sunda berbeda dengan kisah Laksmi atau Sri dalam kitab-kitab India, karena sudah bercampur dengan kepercayaan setempat tentang asal-usul padi. Candi Barong mungkin menjadi salah satu bukti tertua pemujaan Dewi Sri sebagai dewi padi di Jawa. Namun dugaan bahwa candi ini dipersembahkan untuk Wisnu dan Sri berdasarkan temuan arca di sekitarnya, yang tidak selalu ditemukan di tempat aslinya. Sebagian ahli mengingatkan bahwa arca bisa saja dipindahkan dari tempat lain. Letak Candi Barong di dekat Ratu Boko juga memunculkan pertanyaan tentang hubungannya dengan kompleks istana atau biara di bukit itu. Kawasan perbukitan selatan Prambanan ternyata memiliki banyak candi kecil yang saling berdekatan, yang menunjukkan bahwa kawasan ini merupakan pusat kegiatan keagamaan yang ramai.",
    },
    catatan: "Dugaan bahwa candi ini dipersembahkan untuk Wisnu dan Sri berdasarkan arca yang ditemukan di sekitarnya, yang belum tentu berada di tempat aslinya.",
    sumber: ["Laporan pemugaran Candi Barong, lembaga pelestarian purbakala Yogyakarta", "R. Soekmono, Pengantar Sejarah Kebudayaan Indonesia 2 (1973)", "Jacques Dumarçay, The Temples of Java (1986)"],
    kuis: {
      tanya: "Untuk dewa-dewi siapa Candi Barong diduga dipersembahkan?",
      pilihan: ["Wisnu dan Dewi Sri", "Siwa dan Parwati", "Buddha dan Tara"],
      benar: 0,
      penjelasan: "Temuan arca Wisnu dan Dewi Sri di sekitar Candi Barong menunjukkan bahwa candi ini diduga dipersembahkan untuk kedua dewa itu."
    },
    keputusan: {
      peran: "Pemuka petani di dataran Prambanan",
      situasi: "Panen padi beberapa tahun terakhir kurang baik. Para pendeta mengusulkan pembangunan tempat suci.",
      pilihan: [
        { id: "a", teks: "Bangun candi berteras di bukit untuk memuja Wisnu dan Dewi Sri.", konsekuensi: "Petani memiliki tempat pemujaan bagi pelindung padi, dan candinya bertahan hingga kini.", historis: true },
        { id: "b", teks: "Gunakan dana untuk memperbaiki saluran air.", konsekuensi: "Skenario alternatif: sawah lebih terairi, tetapi tidak ada tempat suci untuk upacara panen." },
        { id: "c", teks: "Adakan upacara di sawah tanpa membangun candi.", konsekuensi: "Skenario alternatif: upacara tetap berjalan, tetapi tidak ada bangunan yang diwariskan." }
      ],
      hasilHistoris: "Candi Barong dibangun di bukit selatan Prambanan dan diduga dipersembahkan untuk Wisnu dan Dewi Sri."
    }
  },
  {
    id: "evt0-098",
    judul: "Candi Banyunibo, candi Buddha di lembah sawah",
    tahun: "abad ke-9",
    mulai: 800,
    akhir: 900,
    lokasi: { nama: "Cepit, Bokoharjo, Prambanan", lat: -7.776, lng: 110.49, presisi: "situs" },
    kategori: "agama",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/52/Banyunibo_Temple%2C_2014-05-31_02.jpg/960px-Banyunibo_Temple%2C_2014-05-31_02.jpg", alt: "Candi Banyunibo di tengah sawah dekat Prambanan", sumber: "Wikimedia Commons · CC BY-SA 3.0" },
    ringkas: "Candi Buddha bercungkup stupa di tengah sawah di kaki bukit Ratu Boko, salah satu dari sedikit candi Buddha di kawasan selatan Prambanan.",
    cerita: {
      L1: "Candi Banyunibo berdiri sendiri di tengah sawah di kaki bukit Ratu Boko, sebelah selatan Prambanan. Nama Banyunibo berarti air yang jatuh atau menetes dalam bahasa Jawa. Candi ini bercorak Buddha, dengan atap berbentuk stupa yang khas. Dindingnya dihiasi relief yang halus. Banyunibo menunjukkan bahwa agama Buddha dan Hindu berkembang berdampingan di kawasan Prambanan pada abad ke-9.",
      L2: "Candi Banyunibo menghadap ke barat dan berdiri di atas kaki yang tinggi. Tubuh candinya memiliki bilik tunggal, sedangkan atapnya dimahkotai sebuah stupa besar, ciri khas candi Buddha. Di sekitar candi induk terdapat sisa-sisa enam candi perwara atau stupa kecil yang tersusun berderet. Dinding candi dihiasi relief tumbuhan, burung, dan tokoh-tokoh. Salah satu relief yang terkenal menggambarkan sosok perempuan yang dikelilingi anak-anak, yang oleh banyak ahli dianggap sebagai Hariti, dewi pelindung anak dalam ajaran Buddha. Relief pasangannya diduga menggambarkan Pancika atau Kuwera, dewa kekayaan. Penggambaran Hariti dan Pancika juga ditemukan di Candi Mendut, yang menunjukkan bahwa pasangan dewa ini cukup populer di Jawa Tengah. Candi Banyunibo ditemukan dalam keadaan runtuh pada awal abad ke-20, lalu dipugar oleh dinas purbakala Hindia Belanda dan kemudian disempurnakan oleh pemerintah Indonesia pada 1970-an. Letaknya di lembah yang dikelilingi sawah dan bukit membuat suasananya tenang. Dari candi ini, bukit Ratu Boko terlihat di sebelah utara, dan beberapa candi lain seperti Candi Barong dan Candi Ijo berada tidak jauh.",
      L3: "Candi Banyunibo menarik karena merupakan candi Buddha di kawasan yang sebagian besar candinya bercorak Hindu, seperti Candi Ijo, Barong, dan kompleks Siwa Prambanan. Para ahli menggunakan Banyunibo sebagai bukti bahwa kedua agama hidup berdampingan pada abad ke-9. Kawasan Ratu Boko sendiri memiliki peninggalan Buddha dan Hindu, termasuk prasasti yang menyebut pembangunan biara Buddha dan prasasti yang berkaitan dengan pemujaan Siwa. Perdebatan muncul tentang hubungan antara Banyunibo dan kompleks Ratu Boko. Sebagian ahli menduga Banyunibo adalah bagian dari kompleks biara atau tempat suci yang lebih luas di sekitar Ratu Boko. Yang lain melihatnya sebagai candi yang berdiri sendiri, dibangun oleh keluarga bangsawan Buddha di daerah itu. Penanggalan candi ini berdasarkan gaya relief dan bentuk bangunan, yang mirip dengan candi-candi Buddha akhir abad ke-8 dan abad ke-9, seperti Candi Sari dan Candi Plaosan. Relief Hariti di Banyunibo juga menarik untuk kajian tentang peran perempuan dan anak dalam agama Buddha di Jawa. Hariti dalam kisah Buddha adalah raksasa perempuan pemakan anak yang kemudian bertobat dan menjadi pelindung anak-anak. Kisahnya populer di seluruh dunia Buddha, dari India sampai Jepang. Di Jawa, penggambaran Hariti yang lembut dan dikelilingi anak-anak menunjukkan bahwa kisah itu diterima sebagai lambang perlindungan dan kesuburan. Candi kecil di tengah sawah ini mengingatkan bahwa kawasan Prambanan bukan hanya milik satu agama.",
    },
    catatan: "Identifikasi relief sebagai Hariti dan Pancika adalah tafsiran umum para ahli. Hubungan Banyunibo dengan kompleks Ratu Boko belum dipastikan.",
    sumber: ["Laporan pemugaran Candi Banyunibo", "N.J. Krom, Inleiding tot de Hindoe-Javaansche Kunst (1923)", "Jacques Dumarçay, The Temples of Java (1986)"],
    kuis: {
      tanya: "Apa ciri khas atap Candi Banyunibo yang menunjukkan coraknya?",
      pilihan: ["Dimahkotai stupa, ciri candi Buddha", "Berbentuk meru bertingkat sebelas", "Terbuat dari ijuk"],
      benar: 0,
      penjelasan: "Atap Candi Banyunibo dimahkotai stupa besar, ciri khas candi Buddha."
    },
    keputusan: {
      peran: "Bangsawan Buddha di kawasan Prambanan",
      situasi: "Di sekitarmu banyak candi Siwa sedang dibangun. Kamu ingin membangun tempat suci sesuai agamamu.",
      pilihan: [
        { id: "a", teks: "Bangun candi Buddha bercungkup stupa di lembah sawah, berdampingan dengan candi-candi Hindu.", konsekuensi: "Candi Buddha berdiri di tengah kawasan Hindu, bukti kerukunan dua agama.", historis: true },
        { id: "b", teks: "Pindah ke daerah yang mayoritas Buddha.", konsekuensi: "Skenario alternatif: lingkungan seagama, tetapi kamu meninggalkan tanah leluhur." },
        { id: "c", teks: "Bangun candi Hindu agar sesuai dengan lingkungan.", konsekuensi: "Skenario alternatif: kamu diterima tetangga, tetapi tidak menjalankan keyakinanmu sendiri." }
      ],
      hasilHistoris: "Candi Banyunibo dibangun sebagai candi Buddha di kawasan Prambanan yang banyak candi Hindunya."
    }
  },
  {
    id: "evt0-099",
    judul: "Pulau-pulau Nusantara dalam peta al-Idrisi",
    tahun: "1154",
    mulai: 1154,
    akhir: 1154,
    lokasi: { nama: "Kepulauan Nusantara dalam peta al-Idrisi", lat: -2.5, lng: 112, presisi: "pulau" },
    kategori: "perdagangan",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/db/Al-Idrisi%27s_world_map.JPG/960px-Al-Idrisi%27s_world_map.JPG", alt: "Salinan peta dunia al-Idrisi", sumber: "Wikimedia Commons · domain publik" },
    ringkas: "Ahli geografi al-Idrisi menyusun peta dan buku geografi untuk Raja Roger II dari Sisilia, yang memuat keterangan tentang pulau-pulau penghasil rempah di timur.",
    cerita: {
      L1: "Pada 1154, ahli geografi Muslim al-Idrisi menyelesaikan peta dunia dan buku geografi untuk Raja Roger II dari Sisilia. Buku itu, yang dikenal sebagai Kitab Rujar, mengumpulkan keterangan dari para pelaut dan pedagang. Di bagian timur peta terdapat pulau-pulau di Samudra Hindia dan Laut Tiongkok, termasuk negeri-negeri penghasil rempah yang kini menjadi bagian Indonesia.",
      L2: "Abu Abdullah Muhammad al-Idrisi lahir di Ceuta, Afrika Utara, dan belajar di Kordoba, Spanyol. Ia diundang oleh Roger II, raja Norman di Sisilia, untuk menyusun gambaran dunia yang paling lengkap pada masanya. Selama sekitar lima belas tahun, al-Idrisi mengumpulkan keterangan dari buku-buku geografi Arab dan Yunani, serta dari wawancara dengan pelaut, pedagang, dan pelancong yang singgah di Sisilia. Hasilnya adalah sebuah buku berjudul Nuzhat al-Mushtaq fi Ikhtiraq al-Afaq, atau Hiburan bagi yang Ingin Menjelajahi Dunia, yang juga disebut Kitab Rujar. Buku ini disertai peta dunia yang terdiri dari puluhan lembar, serta sebuah peta dunia berbentuk bulat. Dalam peta al-Idrisi, arah selatan berada di atas, sesuai kebiasaan para ahli geografi Arab pada masa itu. Di bagian timur, al-Idrisi menyebut pulau-pulau seperti Jawa, negeri Zabaj, dan pulau-pulau penghasil rempah, kapur barus, dan kayu wangi. Ia juga menyebut pulau Waqwaq dan negeri-negeri lain yang sebagian bercampur dengan legenda. Keterangannya tentang Nusantara tidak selalu tepat, tetapi memperlihatkan bahwa dunia Arab dan Eropa sudah mengenal kekayaan pulau-pulau di timur.",
      L3: "Peta al-Idrisi sering disebut sebagai salah satu peta dunia paling maju pada abad pertengahan. Para ahli sejarah peta, seperti S. Maqbul Ahmad dan Gerald Tibbetts, meneliti keterangan al-Idrisi tentang Asia Tenggara dan menemukan bahwa sebagian besar berasal dari sumber-sumber Arab yang lebih tua, seperti tulisan Ibnu Khurradadhbih dan para pelaut abad ke-9 dan ke-10. Karena itu, keterangan al-Idrisi tentang Nusantara mungkin tidak menggambarkan keadaan tahun 1154, tetapi keadaan beberapa abad sebelumnya. Para ahli juga kesulitan mencocokkan nama-nama pulau dalam peta al-Idrisi dengan pulau-pulau sebenarnya. Bentuk dan letak pulau-pulau di timur sangat berbeda dengan kenyataan, karena para penyusun peta hanya mengandalkan cerita, bukan pengukuran langsung. Misalnya, sebagian pulau digambarkan terlalu besar atau terlalu dekat dengan daratan Asia. Meskipun demikian, peta al-Idrisi penting karena menunjukkan bagaimana dunia Mediterania memandang pulau-pulau di timur. Keterangan tentang rempah-rempah, kapur barus, dan emas memperlihatkan bahwa kekayaan Nusantara sudah dikenal sampai ke Eropa jauh sebelum para pelaut Portugis datang. Peta ini juga menjadi contoh kerja sama antara ilmuwan Muslim dan penguasa Kristen pada masa itu, karena dibuat di istana Norman di Sisilia. Salinan-salinan peta al-Idrisi masih tersimpan di berbagai perpustakaan, dan beberapa di antaranya dibuat berabad-abad setelah aslinya, sehingga ada perbedaan antara satu salinan dan yang lain.",
    },
    catatan: "Keterangan al-Idrisi tentang Nusantara sebagian besar diambil dari sumber Arab yang lebih tua dan bercampur legenda. Gambar adalah salinan, bukan peta asli.",
    sumber: ["Al-Idrisi, Nuzhat al-Mushtaq fi Ikhtiraq al-Afaq (1154)", "S. Maqbul Ahmad, India and the Neighbouring Territories in the Kitab Nuzhat al-Mushtaq (1960)", "G.R. Tibbetts, A Study of the Arabic Texts Containing Material on South-East Asia (1979)"],
    kuis: {
      tanya: "Untuk siapa al-Idrisi menyusun peta dunianya pada 1154?",
      pilihan: ["Raja Roger II dari Sisilia", "Kaisar Song Huizong", "Raja Airlangga"],
      benar: 0,
      penjelasan: "Al-Idrisi menyusun peta dunia dan buku geografinya untuk Raja Roger II, raja Norman di Sisilia."
    },
    keputusan: {
      peran: "Al-Idrisi di istana Sisilia",
      situasi: "Kamu harus menggambarkan pulau-pulau jauh di timur yang belum pernah kamu kunjungi.",
      pilihan: [
        { id: "a", teks: "Kumpulkan keterangan dari buku-buku lama dan wawancara dengan pelaut serta pedagang.", konsekuensi: "Peta menjadi yang paling lengkap pada masanya, walaupun bagian timurnya tidak selalu tepat.", historis: true },
        { id: "b", teks: "Kosongkan bagian timur peta karena tidak ada keterangan pasti.", konsekuensi: "Skenario alternatif: peta lebih jujur, tetapi kehilangan gambaran tentang negeri-negeri rempah." },
        { id: "c", teks: "Kirim utusan untuk berlayar ke timur dan melihat sendiri.", konsekuensi: "Skenario alternatif: keterangan lebih tepat, tetapi butuh waktu bertahun-tahun dan biaya besar." }
      ],
      hasilHistoris: "Al-Idrisi menyelesaikan peta dan bukunya pada 1154 dengan mengumpulkan keterangan dari banyak sumber."
    }
  },
  {
    id: "evt0-100",
    judul: "Sanggramawijaya, putri mahkota Airlangga",
    tahun: "sekitar 1021–1035",
    mulai: 1021,
    akhir: 1035,
    lokasi: { nama: "Ngusikan, Jombang (tradisi Pucangan)", lat: -7.43, lng: 112.33, presisi: "kawasan" },
    kategori: "politik",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ef/Pucangan_Ngusikan.jpg/960px-Pucangan_Ngusikan.jpg", alt: "Situs petilasan Dewi Kili Suci di Ngusikan, Jombang", sumber: "Wikimedia Commons · domain publik" },
    ringkas: "Putri Airlangga yang menjabat rakryan mahamantri i hino dalam prasasti-prasasti, yang kemudian dikenang dalam tradisi sebagai Dewi Kili Suci, sang pertapa.",
    cerita: {
      L1: "Dalam prasasti-prasasti Raja Airlangga, pejabat tertinggi setelah raja adalah seorang perempuan bernama Sanggramawijaya Dharmaprasadottunggadewi. Ia menjabat rakryan mahamantri i hino, jabatan yang biasanya dipegang putra mahkota. Banyak ahli menduga ia adalah putri Airlangga. Tradisi Jawa kemudian mengenangnya sebagai Dewi Kili Suci, putri yang menolak takhta dan memilih menjadi pertapa.",
      L2: "Nama Sanggramawijaya muncul dalam beberapa prasasti dari masa Airlangga, seperti Prasasti Cane tahun 1021 dan prasasti-prasasti lain sampai sekitar 1035. Dalam prasasti-prasasti itu, ia selalu disebut setelah raja dengan jabatan rakryan mahamantri i hino, jabatan tertinggi dalam pemerintahan Jawa Kuno. Kedudukan ini menunjukkan bahwa ia dipersiapkan sebagai pewaris takhta. Namun dalam prasasti-prasasti akhir masa Airlangga, nama Sanggramawijaya tidak lagi muncul, dan jabatan itu dipegang orang lain. Para ahli menduga ia mengundurkan diri dari kehidupan istana. Tradisi Jawa yang tercatat dalam naskah-naskah kemudian menyebut bahwa putri Airlangga menolak takhta dan memilih menjadi pertapa di Gunung Pucangan. Dalam cerita rakyat ia dikenal sebagai Dewi Kili Suci, dan beberapa tempat di Jawa Timur dikaitkan dengannya, termasuk petilasan di Ngusikan, Jombang, dan gua Selomangleng di Kediri. Pengunduran diri putri mahkota ini diduga menjadi salah satu sebab Airlangga membagi kerajaannya menjadi dua, Janggala dan Panjalu, untuk kedua putranya dari istri lain. Pembagian itu kemudian menjadi awal masa Kadiri di Jawa Timur.",
      L3: "Sanggramawijaya menjadi tokoh penting dalam kajian tentang peran perempuan dalam politik Jawa Kuno. Jabatan rakryan mahamantri i hino yang dipegangnya menunjukkan bahwa perempuan dapat menduduki kedudukan tertinggi dalam pemerintahan, setidaknya dalam keadaan tertentu. Para ahli seperti Boechari dan Jan Wisseman Christie membahas posisi ini dan membandingkannya dengan tokoh-tokoh perempuan lain, seperti Pramodawardhani dari masa Syailendra dan Tribhuwana Tunggadewi dari masa Majapahit. Namun identitas Sanggramawijaya sebagai putri Airlangga hanyalah dugaan yang kuat, bukan kepastian, karena prasasti tidak menyebut hubungan keluarganya secara jelas. Sebagian ahli bahkan menduga ia mungkin permaisuri atau kerabat dekat Airlangga. Kaitan antara Sanggramawijaya dan Dewi Kili Suci dalam tradisi juga perlu dibaca dengan hati-hati. Tradisi tentang Kili Suci berkembang berabad-abad kemudian dan bercampur dengan cerita Panji, tempat Kili Suci muncul sebagai tokoh bijak yang membantu para pahlawan. Hubungan itu memperlihatkan bagaimana tokoh sejarah dapat berubah menjadi tokoh legenda. Tempat-tempat petilasan seperti di Ngusikan tidak dapat dibuktikan sebagai tempat tinggal Sanggramawijaya, tetapi menunjukkan penghormatan masyarakat terhadap tokoh ini. Pertanyaan tentang mengapa ia meninggalkan istana juga belum terjawab. Mungkin alasan keagamaan, mungkin tekanan politik dari pihak lain, atau mungkin keinginan pribadi. Kisah Sanggramawijaya mengingatkan bahwa di balik pembagian kerajaan Airlangga yang terkenal, ada tokoh perempuan yang pernah berada di puncak kekuasaan.",
    },
    catatan: "Identitas Sanggramawijaya sebagai putri Airlangga dan kaitannya dengan Dewi Kili Suci adalah tafsiran. Petilasan di Ngusikan berasal dari tradisi setempat.",
    sumber: ["Prasasti Cane (1021) dan prasasti-prasasti Airlangga lainnya", "Boechari, Melacak Sejarah Kuno Indonesia Lewat Prasasti (2012)", "Ninie Susanti, Airlangga: Biografi Raja Pembaru Jawa Abad XI (2010)"],
    kuis: {
      tanya: "Jabatan apa yang dipegang Sanggramawijaya dalam prasasti-prasasti Airlangga?",
      pilihan: ["Rakryan mahamantri i hino", "Panglima armada laut", "Kepala pasar"],
      benar: 0,
      penjelasan: "Sanggramawijaya menjabat rakryan mahamantri i hino, jabatan tertinggi setelah raja yang biasanya dipegang putra mahkota."
    },
    keputusan: {
      peran: "Sanggramawijaya",
      situasi: "Kamu adalah pejabat tertinggi setelah raja dan dipersiapkan sebagai pewaris takhta. Namun hatimu tertarik pada kehidupan bertapa.",
      pilihan: [
        { id: "a", teks: "Mundur dari istana dan memilih jalan keagamaan.", konsekuensi: "Kamu dikenang dalam tradisi sebagai pertapa bijak, dan takhta kemudian dibagi untuk saudara-saudaramu.", historis: true },
        { id: "b", teks: "Tetap di istana dan naik takhta.", konsekuensi: "Skenario alternatif: kerajaan mungkin tetap utuh di bawah seorang ratu." },
        { id: "c", teks: "Memerintah bersama salah satu saudaramu.", konsekuensi: "Skenario alternatif: kekuasaan terbagi, tetapi persaingan bisa muncul di istana." }
      ],
      hasilHistoris: "Nama Sanggramawijaya hilang dari prasasti akhir masa Airlangga, dan tradisi mengenangnya sebagai pertapa Dewi Kili Suci."
    }
  },
  ...EVENTS_MELAYU_0,
];
