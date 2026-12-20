import type { Era, SejarahEvent } from "../types";
import { EVENTS_MELAYU_KUNO } from "./eventsMelayuA";

/* Peristiwa era kuno (400–800), sebelum era awal. Isi belum ditinjau sejarawan; periksa sumber sebelum dipakai mengajar.
   Hampir semua tahun berasal dari bentuk aksara prasasti atau dari catatan Tiongkok, jadi banyak yang hanya perkiraan.
   mulai/akhir adalah rentang tampil di peta. */
export const ERA_KUNO: Era = { id: "era-kuno", nama: "Dari Yupa Kutai ke Sriwijaya", mulai: 400, akhir: 800, tahunAwal: 690 };

export const EVENTS_KUNO: SejarahEvent[] = [
  {
    id: "evt4-001",
    judul: "Yupa Mulawarman berdiri di tepi Mahakam",
    tahun: "sekitar 400",
    mulai: 400,
    akhir: 460,
    lokasi: { nama: "Muara Kaman, Kutai Kartanegara, Kalimantan Timur", lat: -0.3, lng: 116.72, presisi: "situs" },
    kategori: "politik",
    penting: true,
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/b/b2/Prasasti-Yupa02.jpg", alt: "Salah satu yupa Mulawarman dari Muara Kaman", sumber: "Meursault2004 via Wikimedia Commons · CC BY-SA 3.0" },
    ringkas: "Tujuh tiang batu bertulis dari Muara Kaman menjadi tulisan tertua yang pernah ditemukan di Indonesia.",
    cerita: {
      L1: "Di Muara Kaman, di tepi Sungai Mahakam, ditemukan tujuh tiang batu bertulis yang disebut yupa. Tulisannya memakai aksara Pallawa dan bahasa Sanskerta, dan diperkirakan dibuat sekitar tahun 400. Yupa memuji Raja Mulawarman, cucu Kudungga, yang memberi hadiah besar kepada para brahmana. Inilah tulisan tertua yang sejauh ini ditemukan di Indonesia, sehingga sering dipakai sebagai penanda awal masa sejarah.",
      L2: "Yupa adalah tiang tempat mengikat hewan kurban dalam upacara Weda. Di Kutai, tiang semacam itu dibuat dari batu dan sekaligus dipakai untuk mencatat jasa raja. Empat yupa ditemukan pada 1879 di sekitar Bukit Brubus, Muara Kaman, dan tiga lagi pada 1940. Semuanya kini disimpan di Museum Nasional di Jakarta. Isinya pendek dan berbentuk syair. Salah satu yupa menyebut silsilah tiga generasi. Kudungga adalah raja pertama yang disebut, Aswawarman putranya digelari pendiri wangsa, dan Mulawarman adalah cucu yang paling dipuji. Nama Kudungga tidak berbunyi Sanskerta, sedangkan anak dan cucunya memakai nama berakhiran warman. Perbedaan ini biasanya dibaca sebagai tanda bahwa keluarga penguasa setempat mengambil gelar dan upacara dari India dalam satu atau dua generasi. Yupa lain menyebut sedekah dua puluh ribu ekor sapi kepada para brahmana di tempat suci bernama Waprakeswara. Ada pula yang mencatat pemberian minyak, lampu, dan hadiah lain. Angka sebesar itu mungkin dibesar-besarkan, tetapi tujuannya jelas, yaitu menunjukkan kemurahan dan kemakmuran raja. Letak Muara Kaman di pertemuan Sungai Mahakam dan Sungai Kedang Rantau memberi akses ke hasil hutan pedalaman, seperti damar, rotan, dan kayu wangi, yang dapat dibawa ke pesisir. Karena itu para ahli menduga kekuasaan Mulawarman bertumpu pada pengaturan sungai dan perdagangan. Tidak ada keterangan tentang luas wilayahnya atau ibu kotanya. Para brahmana yang disebut dalam yupa kemungkinan berasal dari India Selatan atau dididik dalam tradisi yang sama, karena bentuk aksaranya mirip tulisan dinasti Pallawa. Bersama prasasti Purnawarman di Jawa bagian barat, yupa memperlihatkan bahwa pada abad ke-5 beberapa penguasa di Nusantara sudah memakai bahasa Sanskerta untuk membenarkan kedudukannya. Penemuan manik-manik, pecahan keramik, dan benda logam di sekitar Muara Kaman menunjukkan bahwa tempat itu dihuni dan dikunjungi lama setelah masa yupa. Bagi penduduk sungai, upacara besar semacam ini juga menjadi kesempatan berkumpul, bertukar barang, dan melihat kekayaan penguasa dengan mata sendiri. Tiang batu yang berdiri di tempat terbuka terus mengingatkan orang yang lewat tentang kemurahan raja yang memerintah di hulu.",
      L3: "Semua tanggal untuk yupa Kutai berasal dari perbandingan bentuk huruf, karena tidak satu pun yupa menyebut tahun. J.Ph. Vogel, yang menerbitkan pembacaan lengkap pada 1918, menempatkannya sekitar 400 berdasarkan kemiripan dengan aksara Pallawa awal di India Selatan. Sebagian ahli lain lebih suka rentang yang lebih longgar, yaitu akhir abad ke-4 sampai pertengahan abad ke-5. Angka tahun 400 yang populer di buku pelajaran adalah pembulatan, bukan tanggal yang tertulis. Nama Kerajaan Kutai Martadipura juga tidak muncul di yupa. Nama itu berasal dari Salasilah Kutai, naskah berbahasa Melayu yang ditulis jauh kemudian di istana Kutai Kartanegara. Menurut salasilah, Kutai Martadipura bertahan sampai ditaklukkan Kutai Kartanegara pada abad ke-17. Hubungan antara Mulawarman dan raja-raja yang disebut naskah itu tidak dapat dibuktikan, sehingga banyak sejarawan memisahkan keduanya. Pertanyaan lain menyangkut asal pengaruh India. Teori lama menganggap orang India datang sebagai penjajah atau pendatang besar-besaran. Pandangan ini sudah lama ditinggalkan. J.C. van Leur dan F.D.K. Bosch berpendapat bahwa penguasa setempat sendiri mengundang brahmana karena membutuhkan upacara dan gelar yang dihormati di jaringan dagang. Nama Kudungga yang asli setempat sering dipakai sebagai bukti untuk pandangan itu. Ada pula perdebatan tentang Waprakeswara. Sebagian peneliti menganggapnya tempat pemujaan Siwa, sebagian lain membaca istilah itu lebih umum sebagai tempat suci bagi dewa-dewa utama. Tidak ada sisa bangunan batu di Muara Kaman yang jelas sezaman dengan yupa. Kemungkinan besar bangunan suci dan istana dibuat dari kayu yang sudah lama lapuk. Penelitian arkeologi di sekitar Bukit Brubus menemukan sisa permukiman, tetapi penanggalannya belum cukup untuk menyusun urutan waktu yang rinci. Jadi yupa memberi gambaran sekejap tentang satu keluarga penguasa, bukan sejarah kerajaan yang utuh. Kehati-hatian ini penting ketika buku menyebut Kutai sebagai kerajaan tertua, karena yang tertua sebenarnya adalah bukti tertulisnya. Masyarakat di tepi Mahakam tentu sudah lama hidup teratur sebelum ada yang memahat tulisan di batu. Karena itu sebagian arkeolog mengusulkan agar Muara Kaman dipandang sebagai salah satu pusat sungai di antara banyak pusat lain yang tidak meninggalkan tulisan. Perbandingan dengan prasasti dari tempat lain juga membantu. Prasasti Sanskerta di Vietnam selatan dan Semenanjung Melayu dari masa yang berdekatan memakai bentuk syair dan gelar yang mirip, sehingga Kutai tampak menjadi bagian dari jaringan istana yang saling meniru. Para ahli bahasa juga mencatat bahwa syair yupa disusun dengan aturan matra Sanskerta yang benar, tanda bahwa penyusunnya terlatih. Hal ini memperkuat dugaan bahwa ada kelompok brahmana yang cukup terpelajar di lingkungan istana. Siapa mereka, dari mana mereka datang, dan berapa lama mereka tinggal di tepi Mahakam tetap belum diketahui."
    },
    catatan: "Yupa tidak bertanggal. Tahun sekitar 400 adalah perkiraan dari bentuk huruf, dan nama Kutai Martadipura berasal dari naskah yang jauh lebih muda.",
    sumber: ["J.Ph. Vogel, The Yupa Inscriptions of King Mulavarman (1918)", "Sejarah Nasional Indonesia II", "Kenneth R. Hall, A History of Early Southeast Asia", "Museum Nasional Indonesia"],
    kuis: {
      tanya: "Apa fungsi asli yupa dalam upacara Weda?",
      pilihan: ["Tiang untuk mengikat hewan kurban", "Batu nisan para raja", "Penanda batas sawah"],
      benar: 0,
      penjelasan: "Yupa adalah tiang kurban. Di Kutai tiang itu dibuat dari batu dan dipahat dengan syair yang memuji Mulawarman."
    },
    keputusan: {
      peran: "Mulawarman, penguasa di Muara Kaman",
      situasi: "Para brahmana baru saja memimpin upacara besar untukmu. Kamu ingin semua orang yang datang ke tepi Mahakam tahu kemurahan dan kekuasaanmu.",
      pilihan: [
        { id: "a", teks: "Pahat syair pujian di tiang batu dan berikan sedekah besar kepada brahmana.", konsekuensi: "Namamu tercatat di batu dan menjadi tulisan tertua yang ditemukan di Nusantara.", historis: true },
        { id: "b", teks: "Cukup adakan pesta untuk rakyat tanpa membuat tanda.", konsekuensi: "Skenario alternatif: rakyat senang, tetapi tidak ada bukti yang bertahan sampai sekarang." },
        { id: "c", teks: "Usir para brahmana dan kembali ke upacara leluhur saja.", konsekuensi: "Skenario alternatif: gelar Sanskerta tidak dipakai, dan pedagang dari jauh mungkin kurang mengenal istanamu." }
      ],
      hasilHistoris: "Mulawarman mendirikan yupa bertulis dan mencatat sedekah kepada para brahmana di Waprakeswara."
    }
  },
  {
    id: "evt4-002",
    judul: "Purnawarman menggali Sungai Gomati",
    tahun: "abad ke-5",
    mulai: 430,
    akhir: 500,
    lokasi: { nama: "Tugu, Koja, Jakarta Utara", lat: -6.13, lng: 106.93, presisi: "situs" },
    kategori: "politik",
    penting: true,
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/35/Prasasti_Tugu_Musnas.jpg/960px-Prasasti_Tugu_Musnas.jpg", alt: "Prasasti Tugu di Museum Nasional", sumber: "Muhamad Abdu via Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Prasasti Tugu mencatat penggalian saluran sepanjang belasan kilometer oleh Raja Purnawarman dari Tarumanagara.",
    cerita: {
      L1: "Di daerah Tugu, Jakarta Utara, ditemukan batu bulat bertulis yang disebut Prasasti Tugu. Isinya bercerita bahwa Raja Purnawarman dari Tarumanagara memerintahkan penggalian Sungai Gomati. Saluran sepanjang kira-kira dua belas kilometer itu selesai dalam 21 hari. Setelah itu raja memberi seribu ekor sapi kepada para brahmana. Prasasti ini adalah yang terpanjang di antara peninggalan Purnawarman.",
      L2: "Prasasti Tugu berupa batu bulat telur yang tulisannya melingkar mengelilingi permukaan batu. Aksaranya Pallawa dan bahasanya Sanskerta, sama seperti prasasti Purnawarman lain di Bogor dan Banten. Batu ini ditemukan di Kampung Batutumbuh, Tugu, lalu dipindahkan ke Museum Nasional di Jakarta. Isinya dibuka dengan kisah lama. Dahulu sebuah sungai bernama Candrabhaga digali oleh seorang raja besar dan dialirkan sampai ke laut. Kemudian, pada tahun ke-22 pemerintahan Purnawarman, dibuat saluran baru bernama Gomati. Panjangnya disebut 6.122 busur, yang biasanya dihitung sekitar 11 sampai 12 kilometer. Pekerjaan dimulai pada bulan Phalguna dan selesai pada bulan Caitra, kira-kira tiga minggu. Untuk merayakannya raja memberi seribu ekor sapi kepada para brahmana. Saluran sepanjang itu tidak mungkin digali tanpa banyak tenaga. Raja harus mengumpulkan penduduk dari desa-desa, menyediakan makanan, dan mengatur pembagian kerja. Karena itu Prasasti Tugu sering dipakai sebagai bukti bahwa Tarumanagara sudah mampu mengerahkan tenaga dalam jumlah besar. Untuk apa saluran itu dibuat juga menjadi bahan diskusi. Dataran rendah di sekitar Jakarta dan Bekasi sering tergenang pada musim hujan. Saluran baru dapat membuang air banjir ke laut, mengairi sawah pada musim kemarau, atau mempermudah perahu masuk dari pesisir. Mungkin ketiga fungsi itu berjalan bersama. Kalender yang dipakai dalam prasasti mengikuti nama bulan India, sedangkan musim yang dimaksud jatuh pada awal tahun Masehi, ketika curah hujan di pesisir Jawa bagian barat masih tinggi. Penyebutan sapi sebagai hadiah juga menunjukkan bahwa ternak itu bernilai tinggi dan dimiliki dalam jumlah banyak oleh istana. Nama Tarumanagara sendiri biasanya dikaitkan dengan Sungai Citarum, walaupun pusat istananya belum pernah ditemukan. Situs-situs di Bekasi, Karawang, dan Bogor memperlihatkan bahwa daerah antara Cisadane dan Citarum dihuni padat pada masa itu. Prasasti Tugu juga dihias dengan gambar tongkat yang ujungnya seperti trisula. Hiasan itu sering dianggap lambang kekuasaan atau pemujaan Wisnu, dewa yang juga disebut dalam prasasti Purnawarman yang lain. Bagi para petani, saluran yang mengalir lancar juga berarti panen yang lebih pasti dari tahun ke tahun.",
      L3: "Prasasti Tugu tidak bertanggal, sehingga penempatannya pada abad ke-5 bergantung pada bentuk huruf. Para ahli umumnya menganggap aksaranya sedikit lebih muda dari yupa Kutai. Tahun pemerintahan ke-22 yang tertulis di batu tidak dapat dihubungkan dengan tahun Masehi yang pasti, karena tahun naik takhta Purnawarman tidak diketahui. Beberapa buku memberi angka 395 sampai 434 untuk masa pemerintahannya, tetapi angka itu berasal dari naskah Wangsakerta, kumpulan naskah Cirebon yang keasliannya ditolak oleh banyak sejarawan. Karena itu tahun-tahun tersebut sebaiknya tidak dipakai sebagai fakta. Letak Candrabhaga dan Gomati juga diperdebatkan. Poerbatjaraka mengusulkan bahwa Candrabhaga berubah menjadi Bhagasasi, lalu menjadi Bekasi. Usulan ini menarik, tetapi hanya berdasar kemiripan bunyi dan tidak didukung bukti lain. Sungai Gomati dan Candrabhaga juga merupakan nama sungai suci di India utara, sehingga pemakaiannya di Jawa mungkin meniru geografi suci India dan tidak menunjuk sungai yang namanya bertahan. Panjang saluran juga dihitung dengan cara berbeda, karena ukuran busur tidak sama di semua daerah. Perkiraan dari sebelas sampai hampir dua belas kilometer muncul karena itu. Ada pula pertanyaan apakah Gomati benar-benar digali dari awal atau merupakan perbaikan alur sungai yang sudah ada. Pekerjaan tiga minggu lebih masuk akal jika yang dikerjakan adalah pelurusan dan pendalaman. Penggalian arkeologi di sekitar Tugu menemukan pecahan gerabah dan benda dari berbagai masa, tetapi belum menemukan sisa saluran yang dapat dipastikan sebagai Gomati. Garis pantai Jakarta juga sudah maju beberapa kilometer sejak abad ke-5 karena endapan sungai, sehingga bentang alam saat prasasti dibuat sulit direkonstruksi. Prasasti Tugu juga menyebut seorang tokoh yang disebut rajadhiraja guru, yang menggali Candrabhaga. Sebagian peneliti menganggapnya kakek atau leluhur Purnawarman, sedangkan yang lain melihatnya sebagai gelar kehormatan bagi pendeta istana. Ketidakpastian semacam ini membuat Tarumanagara dikenal lebih banyak lewat beberapa kalimat yang dipahat di batu daripada lewat bangunan atau naskah. Meski begitu, kesesuaian isi antarprasasti Purnawarman cukup kuat untuk menunjukkan adanya satu penguasa yang wilayah pengaruhnya membentang dari Banten sampai Bekasi. Penelitian geologi pantai utara Jakarta pada masa depan mungkin dapat membantu memastikan bekas aliran air kuno di sekitar Tugu. Sebagian ahli juga menekankan bahwa kalimat dalam prasasti disusun untuk memuliakan raja, sehingga kecepatan 21 hari mungkin sengaja ditonjolkan. Angka yang mengesankan membuat pembaca mengagumi kemampuan raja mengerahkan rakyat. Meski demikian, catatan seperti ini tetap jarang ditemukan, karena sebagian besar prasasti kuno di Nusantara berbicara tentang upacara dan silsilah, bukan pekerjaan umum. Prasasti Tugu dengan demikian menjadi salah satu catatan tertua tentang pengelolaan air oleh sebuah kerajaan di Asia Tenggara. Peneliti sejarah lingkungan memakainya untuk membahas hubungan antara penguasa, banjir, dan pertanian di pesisir Jawa."
    },
    catatan: "Prasasti Tugu tidak bertanggal. Tahun pemerintahan Purnawarman yang sering dikutip berasal dari naskah Wangsakerta yang keasliannya diragukan.",
    sumber: ["J.Ph. Vogel, The Earliest Sanskrit Inscriptions of Java (1925)", "Poerbatjaraka, Riwayat Indonesia I", "Sejarah Nasional Indonesia II", "Hasan Djafar, Kompleks Percandian Batujaya (2010)"],
    kuis: {
      tanya: "Pekerjaan apa yang dicatat dalam Prasasti Tugu?",
      pilihan: ["Pembangunan candi Buddha", "Penggalian saluran bernama Gomati", "Pembuatan kapal perang"],
      benar: 1,
      penjelasan: "Prasasti Tugu mencatat bahwa Purnawarman menggali Sungai Gomati sepanjang 6.122 busur dalam 21 hari, lalu memberi seribu ekor sapi kepada brahmana."
    },
    keputusan: {
      peran: "Purnawarman, raja Tarumanagara",
      situasi: "Dataran di dekat pantai sering tergenang dan perahu sulit masuk. Penduduk desa bisa dikerahkan, tetapi musim tanam segera datang.",
      pilihan: [
        { id: "a", teks: "Tunggu sampai musim tanam selesai, lalu gali sedikit demi sedikit.", konsekuensi: "Skenario alternatif: panen aman, tetapi banjir berikutnya bisa merusak desa sebelum saluran jadi." },
        { id: "b", teks: "Kerahkan banyak orang dan selesaikan saluran dalam beberapa minggu.", konsekuensi: "Saluran Gomati selesai dalam 21 hari, dan raja merayakannya dengan sedekah besar.", historis: true },
        { id: "c", teks: "Pindahkan penduduk ke dataran tinggi.", konsekuensi: "Skenario alternatif: banjir tidak lagi menjadi masalah, tetapi akses ke laut dan pedagang hilang." }
      ],
      hasilHistoris: "Menurut Prasasti Tugu, saluran Gomati digali dalam 21 hari dan diresmikan dengan pemberian seribu ekor sapi."
    }
  },
  {
    id: "evt4-003",
    judul: "Ratu Sima memerintah Kalingga",
    tahun: "674",
    mulai: 670,
    akhir: 700,
    lokasi: { nama: "Keling, Jepara, Jawa Tengah (perkiraan)", lat: -6.47, lng: 110.88, presisi: "kawasan" },
    kategori: "politik",
    penting: true,
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/34/Imperial_Encyclopaedia_-_Borders_-_pic102_-_%E5%A4%A7%E9%97%8D%E5%A9%86%E5%9C%8B.png/960px-Imperial_Encyclopaedia_-_Borders_-_pic102_-_%E5%A4%A7%E9%97%8D%E5%A9%86%E5%9C%8B.png", alt: "Gambar negeri Jawa (Shepo) dalam ensiklopedia Tiongkok", sumber: "Wikimedia Commons · domain publik" },
    ringkas: "Catatan Dinasti Tang menyebut seorang ratu yang memerintah Holing dengan sangat adil sejak 674.",
    cerita: {
      L1: "Catatan resmi Dinasti Tang di Tiongkok menyebut negeri Holing di Jawa, yang biasanya disebut Kalingga. Pada tahun 674 rakyat Holing mengangkat seorang ratu bernama Sima. Ia terkenal sangat adil dan tegas. Konon tidak ada orang yang berani mengambil barang yang tercecer di jalan. Letak pasti Kalingga belum diketahui, tetapi banyak orang mengaitkannya dengan daerah Jepara.",
      L2: "Kisah Ratu Sima berasal dari Xin Tangshu, sejarah baru Dinasti Tang yang disusun pada abad ke-11 dari catatan yang lebih tua. Catatan itu menggambarkan Holing sebagai negeri di pulau di laut selatan, dengan tembok kota dari kayu, raja yang tinggal di rumah bertingkat beratap daun palem, dan penduduk yang sudah mengenal tulisan serta perhitungan bintang. Holing mengirim utusan ke istana Tang beberapa kali pada abad ke-7. Tentang Sima, catatan itu bercerita bahwa pada 674 rakyat mengangkat seorang perempuan sebagai raja. Pemerintahannya begitu tertib sehingga barang yang jatuh di jalan tidak dipungut orang. Seorang penguasa dari negeri Ta-shih, nama yang dalam sumber Tiongkok biasanya dipakai untuk orang Arab, ingin menguji kabar itu. Ia menaruh sekantong emas di jalan. Selama tiga tahun kantong itu dibiarkan. Suatu hari putra mahkota melangkahinya dan kakinya menyentuh kantong tersebut. Sima marah dan hendak menghukum mati anaknya. Para menteri memohon ampun, sehingga hukuman diganti dengan memotong kaki. Mereka memohon lagi, dan akhirnya yang dipotong hanya jari kakinya. Cerita ini terdengar seperti kisah teladan, dan memang tujuannya memperlihatkan ketegasan hukum. Namun catatan Tiongkok tentang Holing juga berisi keterangan praktis, seperti hasil bumi berupa kulit penyu, emas, perak, cula badak, dan gading. Keterangan itu memberi gambaran negeri pesisir yang terlibat dalam perdagangan laut. Pada masa yang sama, biksu Tiongkok bernama Huining datang ke Holing untuk menerjemahkan kitab Buddha. Jadi Holing bukan hanya tempat berdagang, tetapi juga tempat belajar agama. Tradisi setempat di Jepara menyimpan cerita tentang Ratu Shima dan menunjuk beberapa situs sebagai peninggalannya. Di lereng Gunung Muria ditemukan arca dan batu berukir dari masa Hindu-Buddha, misalnya Candi Angin dan Candi Bubrah di Desa Tempur, Kecamatan Keling. Nama kecamatan Keling sering dianggap gema dari nama Kalingga, walaupun hubungan itu belum terbukti. Wilayah pesisir utara Jawa Tengah memang strategis karena menghadap Laut Jawa, jalur yang dilalui kapal dari Selat Malaka menuju kepulauan rempah di timur.",
      L3: "Hampir semua yang diketahui tentang Ratu Sima berasal dari satu bagian pendek dalam Xin Tangshu. Sumber yang lebih tua, Jiu Tangshu, juga memuat keterangan tentang Holing, tetapi kisah ratu dan kantong emas dikenal terutama dari Xin Tangshu. Karena itu sebagian sejarawan menduga cerita tersebut sudah mengalami penambahan ketika disalin ke sejarah yang lebih baru. Kisah barang tercecer yang tidak dipungut juga muncul dalam tulisan Tiongkok tentang negeri lain sebagai pujian bagi penguasa yang baik. Kemiripan itu membuat sebagian peneliti menganggapnya rumusan sastra, bukan laporan pengamatan langsung. Nama Sima sendiri merupakan bentuk yang diturunkan dari aksara Tiongkok, sehingga ucapan aslinya tidak pasti. Letak Holing paling banyak diperdebatkan. W.P. Groeneveldt dan banyak penulis setelahnya menempatkan Holing di Jawa Tengah. Catatan Tang menyebut gunung bernama Lang-pi-ya yang sering didaki raja untuk memandang laut, dan gunung ini kadang dikaitkan dengan Muria atau dengan Dataran Tinggi Dieng. Penulis lain mengusulkan bahwa Holing berada di Semenanjung Melayu atau di Sumatra, karena nama Kalinga juga dipakai untuk daerah di India timur yang penduduknya berlayar ke berbagai pelabuhan. Pendapat yang paling umum tetap menempatkannya di pantai utara Jawa Tengah. Kaitan dengan kerajaan Mataram Kuno juga dibicarakan. Ada penulis yang menganggap Sanjaya adalah keturunan Sima, berdasarkan cerita dalam Carita Parahyangan, naskah Sunda abad ke-16. Naskah itu menyebut tokoh bernama Sanna dan Sanjaya, tetapi tidak menyebut Sima secara jelas, dan isinya bercampur legenda. Silsilah yang menghubungkan Sima dengan Sanjaya lebih banyak muncul dalam naskah Wangsakerta, yang keasliannya diragukan. Situs-situs di Keling dan Jepara belum menghasilkan prasasti yang menyebut Sima. Arca dan bangunan yang ditemukan di lereng Muria kebanyakan berasal dari abad yang lebih muda. Penelitian arkeologi di kawasan ini masih terbatas, sehingga gambaran Kalingga dapat berubah jika kelak ditemukan prasasti bertanggal. Sampai saat itu, Ratu Sima lebih tepat dipahami sebagai tokoh yang dikenal lewat catatan Tiongkok dan tradisi lisan Jepara. Perhatian terhadap tokoh perempuan ini juga dipengaruhi kebutuhan masa kini akan contoh pemimpin perempuan. Hal itu wajar, asalkan pembaca tetap membedakan isi sumber kuno dari penafsiran yang ditambahkan kemudian. Pertanyaan lain menyangkut kedudukan perempuan dalam politik Jawa kuno. Catatan Tang menyebut bahwa Sima diangkat oleh rakyat, sebuah keterangan yang jarang muncul dalam sumber Tiongkok. Sebagian peneliti membacanya sebagai tanda bahwa perempuan dapat memimpin di Holing tanpa dianggap luar biasa. Prasasti Jawa dari abad-abad berikutnya memang menyebut beberapa ratu dan putri yang memiliki hak atas tanah dan jabatan, misalnya Pramodawardhani pada abad ke-9. Perbandingan ini menunjukkan bahwa kepemimpinan perempuan bukan hal asing dalam sejarah Jawa, walaupun rinciannya berbeda dari satu masa ke masa lain."
    },
    catatan: "Kisah Ratu Sima hanya tercatat dalam Xin Tangshu. Letak Kalingga di Jepara adalah dugaan yang paling umum, tetapi belum dibuktikan oleh prasasti.",
    sumber: ["Xin Tangshu (Sejarah Baru Dinasti Tang), bab tentang Holing", "W.P. Groeneveldt, Notes on the Malay Archipelago and Malacca (1880)", "Sejarah Nasional Indonesia II", "O.W. Wolters, Early Indonesian Commerce"],
    kuis: {
      tanya: "Dari mana sebagian besar keterangan tentang Ratu Sima berasal?",
      pilihan: ["Prasasti batu di Jepara", "Catatan Dinasti Tang di Tiongkok", "Kitab Negarakertagama"],
      benar: 1,
      penjelasan: "Kisah Ratu Sima dan kantong emas tercatat dalam Xin Tangshu. Belum ada prasasti di Jawa yang menyebut namanya."
    },
    keputusan: {
      peran: "Ratu Sima dari Holing",
      situasi: "Kantong emas yang diletakkan pedagang asing di jalan tersentuh kaki putra mahkota. Seluruh negeri menunggu apakah hukum juga berlaku bagi keluarga ratu.",
      pilihan: [
        { id: "a", teks: "Maafkan putra mahkota karena ia tidak sengaja.", konsekuensi: "Skenario alternatif: keluarga istana tenang, tetapi rakyat dan pedagang asing mungkin meragukan keadilan hukum." },
        { id: "b", teks: "Jatuhkan hukuman berat, lalu dengarkan permohonan para menteri.", konsekuensi: "Menurut catatan Tang, hukuman diringankan sampai pemotongan jari kaki, dan nama ratu dikenal sebagai penguasa yang tegas.", historis: true },
        { id: "c", teks: "Usir pedagang asing yang menaruh emas itu.", konsekuensi: "Skenario alternatif: masalah dianggap selesai, tetapi hubungan dagang dengan negeri jauh bisa terganggu." }
      ],
      hasilHistoris: "Xin Tangshu mencatat bahwa Sima hendak menghukum mati putranya, lalu menguranginya menjadi pemotongan jari kaki atas permohonan para menteri."
    }
  },
  {
    id: "evt4-004",
    judul: "Dapunta Hyang memulai perjalanan suci Sriwijaya",
    tahun: "682",
    mulai: 682,
    akhir: 720,
    lokasi: { nama: "Kedukan Bukit, Palembang, Sumatera Selatan", lat: -2.99, lng: 104.74, presisi: "situs" },
    kategori: "politik",
    penting: true,
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/Prasasti_Kedukan_Bukit_3.jpg/960px-Prasasti_Kedukan_Bukit_3.jpg", alt: "Prasasti Kedukan Bukit", sumber: "Gunawan Kartapranata via Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Prasasti Kedukan Bukit mencatat perjalanan Dapunta Hyang bersama ribuan pengikut dan kemenangan Sriwijaya.",
    cerita: {
      L1: "Pada tahun 682 seorang pemimpin bergelar Dapunta Hyang naik perahu untuk melakukan perjalanan suci. Ia membawa ribuan pengikut melalui sungai dan darat, lalu tiba di suatu tempat dan membangun permukiman. Peristiwa ini dicatat dalam Prasasti Kedukan Bukit yang ditemukan di Palembang. Prasasti itu menutup ceritanya dengan seruan bahwa Sriwijaya jaya dan makmur. Inilah awal kerajaan maritim yang kemudian menguasai Selat Malaka.",
      L2: "Prasasti Kedukan Bukit ditemukan pada 1920 di tepi Sungai Tatang, anak Sungai Musi, di kawasan Kedukan Bukit, Palembang. Batunya berukuran kecil, kurang dari satu meter, dan kini disimpan di Museum Nasional. Tulisannya memakai aksara Pallawa, tetapi bahasanya Melayu Kuno, bukan Sanskerta. Pilihan bahasa ini penting karena memperlihatkan bahwa bahasa setempat sudah dipakai untuk urusan resmi. Prasasti itu bertanggal tahun 604 Saka, yang sama dengan 682 Masehi. Isinya disusun seperti catatan perjalanan. Pada hari kesebelas paruh terang bulan Waisakha, Dapunta Hyang naik perahu untuk mengambil siddhayatra, kata yang biasanya diterjemahkan sebagai perjalanan suci yang membawa keberhasilan. Pada hari ketujuh paruh terang bulan Jyestha ia berangkat dari Minanga dengan bala tentara sekitar dua puluh ribu orang. Sebagian membawa perbekalan dengan perahu, dan lebih dari seribu orang berjalan kaki. Pada bulan Asadha rombongan sampai di suatu tempat, lalu mendirikan wanua, yaitu permukiman. Kalimat terakhir menyebut Sriwijaya menang, berhasil, dan makmur. Dua prasasti lain dari dua tahun berikutnya, yaitu Talang Tuwo dan Kota Kapur, melanjutkan cerita tentang penguasa yang sama dan wilayah yang dikuasainya. Para ahli menggabungkan ketiganya untuk menggambarkan lahirnya kerajaan baru di Sumatra bagian selatan. Kerajaan ini memanfaatkan letak di dekat Selat Malaka dan Selat Bangka, jalur yang harus dilewati kapal antara India dan Tiongkok. Pedagang yang menunggu angin musim dapat singgah di pelabuhannya, dan penguasa Sriwijaya memungut keuntungan dari layanan pelabuhan, perbekalan, dan hasil hutan Sumatra. Biksu Yijing, yang singgah pada 671, sudah menyebut negeri Foshi atau Shilifoshi sebagai tempat belajar agama Buddha. Jadi pada saat Kedukan Bukit ditulis, Sriwijaya sudah dikenal oleh pelaut dan peziarah asing. Perjalanan Dapunta Hyang tampaknya bukan pendirian kerajaan dari nol, melainkan langkah yang memperkuat atau memperluas kekuasaan yang sudah ada. Gelar Dapunta Hyang juga muncul di Prasasti Talang Tuwo bersama nama Sri Jayanasa, sehingga banyak buku menganggap keduanya orang yang sama. Bagi para pengikutnya, perjalanan itu juga menjadi upacara bersama yang mengikat kesetiaan kepada pemimpin.",
      L3: "Hampir setiap kata penting dalam Prasasti Kedukan Bukit pernah ditafsirkan berbeda. Kata siddhayatra dibaca sebagai perjalanan ziarah untuk memperoleh kekuatan gaib oleh G. Coedès, tetapi ada juga yang membacanya sebagai ekspedisi militer yang diberi restu keagamaan. Angka pasukan juga tidak pasti. Bagian prasasti yang menyebut jumlah orang di perahu dan di darat sudah aus, sehingga pembacaan dua ratus atau seribu tiga ratus dua belas tidak sepenuhnya disepakati. Perdebatan terbesar menyangkut tempat asal rombongan, yaitu Minanga atau Minanga Tamwan. Sebagian penulis menghubungkannya dengan Minangkabau. Usulan lain menunjuk Binanga di Padang Lawas, Sumatera Utara, daerah yang kaya peninggalan percandian. Ada pula yang menempatkannya di pertemuan sungai di Jambi atau di hulu Sungai Musi. Semua usulan bertumpu pada kemiripan nama dan belum dikuatkan bukti arkeologi. Pertanyaan lain adalah apakah pusat Sriwijaya memang berada di Palembang. Pada 1970-an beberapa peneliti meragukannya karena sedikitnya temuan bangunan di kota itu. Ekskavasi di Bukit Siguntang, Karanganyar, dan tempat lain sejak 1980-an menemukan sisa kanal, manik-manik, keramik Tiongkok, dan arca Buddha, sehingga kini kebanyakan ahli kembali menempatkan pusat awal Sriwijaya di Palembang. Meski begitu, ada pendapat bahwa pusatnya pernah berpindah, misalnya ke Jambi pada masa kemudian. Penafsiran nama Dapunta Hyang dan Sri Jayanasa juga tidak sepenuhnya tuntas. Kedua gelar muncul bersama hanya di Talang Tuwo, dan tidak ada daftar raja Sriwijaya awal yang lengkap. Pertanyaan tentang siapa yang dikalahkan dalam perjalanan ini juga tidak terjawab oleh teks. Prasasti hanya mencatat kemenangan tanpa menyebut lawan. Para ahli menduga perjalanan itu menundukkan penguasa sungai setempat, tetapi itu dugaan. Kedukan Bukit juga penting bagi sejarah bahasa. Prasasti ini menjadi salah satu bukti tertua bahasa Melayu tertulis. Karena itu prasasti ini sering disebut dalam pembahasan asal-usul bahasa Indonesia. Tetapi bahasa Melayu Kuno dalam prasasti berbeda cukup jauh dari bahasa Melayu modern, dan banyak kata Sanskerta yang dipinjam. Membacanya membutuhkan pengetahuan khusus, sehingga terjemahan populer sering menyederhanakan kalimat aslinya. Tanggal-tanggal bulan dalam prasasti telah dihitung para ahli kalender kuno, yang menyusun padanan Masehinya dengan teliti. Perhitungan itulah yang membuat tahun 682 dapat dipakai dengan yakin, berbeda dari banyak prasasti lain pada masa yang sama. Kesamaan gaya bahasa antara Kedukan Bukit dan prasasti Sriwijaya lain menunjukkan adanya juru tulis istana yang terlatih. Mereka memakai urutan tanggal, nama, dan peristiwa yang tetap, mirip catatan resmi. Hal ini memberi kesan bahwa Sriwijaya sejak awal sudah memiliki tata cara pencatatan yang teratur. Para peneliti juga memperhatikan bahwa prasasti kecil seperti ini mudah dipindahkan, sehingga tempat penemuannya belum tentu sama dengan tempat aslinya. Kehati-hatian semacam ini diperlukan sebelum menarik kesimpulan tentang letak permukiman yang didirikan Dapunta Hyang."
    },
    catatan: "Letak Minanga dan angka jumlah pasukan masih diperdebatkan. Tahun 682 dapat dipercaya karena prasasti ini bertanggal.",
    sumber: ["G. Coedès, Les inscriptions malaises de Çrīvijaya (1930)", "O.W. Wolters, Early Indonesian Commerce (1967)", "Pierre-Yves Manguin, Palembang and Sriwijaya: an early Malay harbour-city rediscovered", "Sejarah Nasional Indonesia II"],
    kuis: {
      tanya: "Bahasa apa yang dipakai dalam Prasasti Kedukan Bukit?",
      pilihan: ["Melayu Kuno", "Jawa Kuno", "Tamil"],
      benar: 0,
      penjelasan: "Kedukan Bukit ditulis dengan aksara Pallawa dalam bahasa Melayu Kuno. Ini salah satu bukti tertua bahasa Melayu tertulis."
    },
    keputusan: {
      peran: "Dapunta Hyang, pemimpin Sriwijaya",
      situasi: "Kapal-kapal asing mulai sering singgah di Selat Bangka. Para penguasa sungai di sekitarmu bisa memungut keuntungan sendiri dan menjadi saingan.",
      pilihan: [
        { id: "a", teks: "Tetap di pusat dan biarkan penguasa sungai lain berdagang bebas.", konsekuensi: "Skenario alternatif: tidak ada perang, tetapi pelabuhan saingan bisa merebut kapal yang lewat." },
        { id: "b", teks: "Kirim utusan ke Tiongkok saja tanpa memperluas kekuasaan.", konsekuensi: "Skenario alternatif: namamu dikenal di istana jauh, tetapi kekuatan di Selat Malaka tetap terbagi." },
        { id: "c", teks: "Pimpin perjalanan suci dengan ribuan pengikut dan dirikan permukiman baru.", konsekuensi: "Sriwijaya mengumumkan kemenangan dan mulai menguasai jalur sungai serta selat di sekitarnya.", historis: true }
      ],
      hasilHistoris: "Prasasti Kedukan Bukit mencatat perjalanan Dapunta Hyang pada 682 dan menutupnya dengan seruan bahwa Sriwijaya jaya dan makmur."
    }
  },
  {
    id: "evt4-005",
    judul: "Prasasti Kota Kapur dan rencana menyerang Bhumi Jawa",
    tahun: "686",
    mulai: 686,
    akhir: 720,
    lokasi: { nama: "Kota Kapur, Mendo Barat, Pulau Bangka", lat: -2.06, lng: 105.86, presisi: "situs" },
    kategori: "perang",
    penting: true,
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/b/b4/Prasasti_Kota_Kapur.jpg", alt: "Prasasti Kota Kapur", sumber: "Martijn via Wikimedia Commons · CC BY-SA 3.0 nl" },
    ringkas: "Sriwijaya memasang prasasti kutukan di Bangka dan mencatat keberangkatan tentaranya ke Bhumi Jawa.",
    cerita: {
      L1: "Pada tahun 686 Sriwijaya memasang sebuah tiang batu bertulis di Kota Kapur, Pulau Bangka. Isinya berupa kutukan bagi siapa saja yang memberontak atau tidak setia kepada Sriwijaya. Di bagian akhir prasasti tertulis bahwa tentara Sriwijaya baru berangkat untuk menyerang Bhumi Jawa, karena negeri itu tidak mau tunduk. Prasasti ini menunjukkan bahwa Sriwijaya mulai memperluas kekuasaannya ke luar Sumatra.",
      L2: "Prasasti Kota Kapur ditemukan pada 1892 oleh J.K. van der Meulen di Desa Kota Kapur, di pantai barat Pulau Bangka. Batu ini berbentuk tiang bersegi dengan tulisan aksara Pallawa dalam bahasa Melayu Kuno, dan bertanggal hari pertama paruh terang bulan Waisakha tahun 608 Saka, atau 686 Masehi. H. Kern adalah orang pertama yang membacanya. Pada awalnya ia mengira Sriwijaya adalah nama seorang raja, karena belum ada pembanding. Baru setelah G. Coedès menghubungkan prasasti ini dengan catatan Tiongkok tentang Shilifoshi pada 1918, nama Sriwijaya dipahami sebagai nama kerajaan. Isi prasasti dibuka dengan seruan kepada dewa-dewa penjaga Sriwijaya. Lalu muncul rangkaian kutukan bagi orang yang berkhianat, menghasut pemberontakan, bersekongkol dengan musuh, atau meracuni orang lain. Mereka akan dibunuh oleh kutukan, sedangkan yang setia akan diberi berkah, kesehatan, dan hasil panen yang baik. Kalimat penutup menyebut bahwa prasasti dipahat ketika bala tentara Sriwijaya baru berangkat ke Bhumi Jawa yang tidak berbakti kepada Sriwijaya. Rumusan kutukan yang hampir sama juga ditemukan di Karang Brahi di Jambi, Palas Pasemah di Lampung, dan Telaga Batu di Palembang. Sebaran itu memperlihatkan cara Sriwijaya mengikat daerah taklukan, yaitu dengan sumpah setia yang dipasang di tempat terbuka dan dibacakan dalam upacara. Letak Kota Kapur sangat penting. Pulau Bangka mengawasi Selat Bangka, jalan masuk dari Laut Jawa ke muara Sungai Musi. Siapa pun yang menguasai Bangka dapat mengatur kapal yang menuju Palembang. Penggalian di Kota Kapur menemukan tanggul tanah yang mengelilingi permukiman, sisa bangunan suci, dan arca Wisnu. Sebagian temuan itu lebih tua dari prasasti, sehingga tempat ini rupanya sudah menjadi pusat penting sebelum Sriwijaya datang. Kehadiran arca Wisnu di pulau ini juga menunjukkan bahwa pemujaan Hindu dan Buddha berjalan berdampingan di Sumatra bagian selatan. Tidak ada keterangan langsung tentang hasil serangan ke Jawa. Prasasti hanya mencatat keberangkatan tentara, bukan kemenangan, sehingga akhir ceritanya tidak diketahui. Bangka kelak juga terkenal karena timahnya, tetapi tidak ada bukti bahwa timah sudah ditambang secara besar pada abad ke-7.",
      L3: "Pertanyaan utama tentang Prasasti Kota Kapur adalah arti Bhumi Jawa. Banyak ahli, termasuk N.J. Krom, menganggapnya Tarumanagara di Jawa bagian barat, karena kerajaan itu paling dekat dengan Selat Sunda dan berita tentang utusan To-lo-mo ke Tiongkok berhenti setelah 669. Sebagian ahli lain menunjuk Holing atau Kalingga di Jawa Tengah, yang pada masa itu juga aktif mengirim utusan. Ada pula pendapat bahwa Bhumi Jawa tidak menunjuk Pulau Jawa sama sekali, melainkan daerah lain di Sumatra atau Semenanjung. Pendapat ini kurang banyak pengikutnya, tetapi mengingatkan bahwa nama Jawa dalam sumber kuno kadang dipakai lebih luas. Akibat serangan tersebut juga diperdebatkan. Hilangnya Tarumanagara dari catatan Tiongkok sering dihubungkan dengan serangan Sriwijaya. Namun hubungan sebab dan akibat ini hanya dugaan. Kekosongan sumber tidak selalu berarti sebuah kerajaan runtuh, karena negeri yang tetap ada pun bisa berhenti mengirim utusan. Prasasti Sojomerto di Batang, yang memakai bahasa Melayu Kuno, kadang dikaitkan dengan pengaruh Sriwijaya di Jawa Tengah, tetapi kaitan itu juga tidak pasti. Penafsiran fungsi kutukan berkembang dari waktu ke waktu. Kern dan para sarjana awal membacanya sebagai pengumuman kekuasaan yang keras. O.W. Wolters dan peneliti setelahnya menekankan bahwa sumpah itu juga menjanjikan berkah dan perlindungan, sehingga hubungan Sriwijaya dengan daerah taklukan lebih mirip perjanjian kesetiaan daripada pendudukan. Kekuasaan Sriwijaya kemudian digambarkan sebagai jaringan pelabuhan yang diikat oleh sumpah, hadiah, dan keuntungan dagang, bukan sebagai wilayah daratan yang dijaga pasukan tetap. Ekskavasi di Kota Kapur oleh Pusat Penelitian Arkeologi Nasional pada 1990-an menemukan bahwa tanggul tanah di situs itu mungkin dibangun pada masa yang berbeda dengan prasasti. Arca Wisnu dari situs ini diperkirakan berasal dari abad ke-6 atau ke-7, sehingga ada kemungkinan Kota Kapur dikuasai oleh komunitas Hindu sebelum Sriwijaya menjadikannya pos pengawasan. Penanggalan prasasti dapat dipercaya karena tahunnya tertulis lengkap, sesuatu yang jarang pada masa itu. Menurut perhitungan para ahli, tanggal tersebut jatuh pada akhir Februari 686. Batu aslinya dibawa ke Belanda pada masa kolonial dan disimpan di Rijksmuseum Amsterdam. Bagi sejarah bahasa, Kota Kapur juga penting karena merupakan prasasti Melayu Kuno pertama yang dibaca oleh sarjana modern. Kesalahan Kern menganggap Sriwijaya sebagai nama raja memperlihatkan betapa sulitnya membaca prasasti tanpa sumber pembanding. Kesalahan itu baru diperbaiki setelah catatan para musafir Tiongkok dibandingkan dengan prasasti. Pengalaman ini sering dijadikan contoh bahwa sejarah awal Nusantara hanya dapat disusun dengan menggabungkan sumber dari berbagai bahasa. Penemuan prasasti baru di Sumatra atau Jawa pada masa depan masih mungkin mengubah pemahaman tentang serangan ke Bhumi Jawa. Perdebatan ini juga mendorong penelitian baru di pesisir barat Jawa yang belum banyak digali."
    },
    catatan: "Bhumi Jawa paling sering ditafsirkan sebagai Tarumanagara, tetapi ada juga yang menunjuk Kalingga. Hasil serangan tidak tercatat.",
    sumber: ["H. Kern, De inscriptie van Kota Kapur (1913)", "G. Coedès, Le royaume de Çrīvijaya (1918)", "O.W. Wolters, Early Indonesian Commerce (1967)", "Sejarah Nasional Indonesia II"],
    kuis: {
      tanya: "Apa yang dicatat di bagian akhir Prasasti Kota Kapur?",
      pilihan: ["Pernikahan raja Sriwijaya", "Keberangkatan tentara Sriwijaya ke Bhumi Jawa", "Pembangunan candi di Bangka"],
      benar: 1,
      penjelasan: "Prasasti Kota Kapur (686) mencatat bahwa tentara Sriwijaya baru berangkat menyerang Bhumi Jawa yang tidak berbakti kepada Sriwijaya."
    },
    keputusan: {
      peran: "Panglima Sriwijaya di Pulau Bangka",
      situasi: "Pulau Bangka baru saja tunduk. Penduduknya belum tentu setia, dan tentara sebentar lagi berangkat ke Jawa sehingga pulau ini akan dijaga sedikit orang.",
      pilihan: [
        { id: "a", teks: "Pasang batu sumpah yang mengutuk pengkhianat dan memberkati yang setia.", konsekuensi: "Kesetiaan diikat dengan upacara, dan prasasti itu bertahan sampai sekarang sebagai bukti kekuasaan Sriwijaya.", historis: true },
        { id: "b", teks: "Tinggalkan separuh tentara untuk menjaga Bangka.", konsekuensi: "Skenario alternatif: pulau aman, tetapi serangan ke Jawa menjadi lemah." },
        { id: "c", teks: "Bawa para pemimpin Bangka sebagai sandera ke Palembang.", konsekuensi: "Skenario alternatif: pemberontakan dicegah sementara, tetapi dendam bisa tumbuh di pulau itu." }
      ],
      hasilHistoris: "Sriwijaya memasang Prasasti Kota Kapur berisi kutukan dan berkah, lalu tentaranya berangkat menuju Bhumi Jawa."
    }
  },
  {
    id: "evt4-006",
    judul: "Sanjaya mendirikan lingga di Gunung Wukir",
    tahun: "732",
    mulai: 732,
    akhir: 770,
    lokasi: { nama: "Candi Gunung Wukir, Salam, Magelang", lat: -7.63, lng: 110.29, presisi: "situs" },
    kategori: "politik",
    penting: true,
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Gunung_Wukir_Canggal_Main_Temple.jpg/960px-Gunung_Wukir_Canggal_Main_Temple.jpg", alt: "Candi induk Gunung Wukir, tempat ditemukannya Prasasti Canggal", sumber: "Gunawan Kartapranata via Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Prasasti Canggal mencatat Raja Sanjaya mendirikan lingga Siwa dan memerintah Pulau Jawa yang makmur.",
    cerita: {
      L1: "Pada tahun 732 Raja Sanjaya mendirikan sebuah lingga, lambang Dewa Siwa, di atas bukit di daerah Magelang. Peristiwa ini dicatat dalam Prasasti Canggal yang ditemukan di Candi Gunung Wukir. Prasasti itu memuji Pulau Jawa sebagai pulau yang kaya padi dan emas. Sanjaya kemudian dikenang sebagai raja pertama Mataram Kuno, kerajaan yang kelak membangun Prambanan.",
      L2: "Prasasti Canggal ditemukan di halaman Candi Gunung Wukir di Desa Kadiluwih, Kecamatan Salam, Magelang. Tulisannya memakai aksara Pallawa dan bahasa Sanskerta dalam bentuk syair. Tanggalnya ditulis dengan kalimat sandi yang menunjuk tahun 654 Saka, yaitu 732 Masehi. Isi prasasti dibuka dengan pujian kepada Siwa, Brahma, dan Wisnu, dengan bagian terpanjang untuk Siwa. Kemudian prasasti menggambarkan sebuah pulau bernama Yawadwipa, yang berlimpah padi, jewawut, dan tambang emas. Pulau itu pernah diperintah oleh Raja Sanna, yang memerintah dengan adil seperti seorang ayah. Setelah Sanna wafat, negeri itu kehilangan pelindung. Lalu tampillah Sanjaya, putra Sannaha, saudara perempuan Sanna. Sanjaya digambarkan sebagai raja yang menaklukkan banyak penguasa di sekitarnya dan membawa kemakmuran sehingga rakyat dapat tidur di jalan tanpa takut. Untuk merayakan kekuasaannya, Sanjaya mendirikan lingga di atas bukit yang disebut Sthirangga. Lingga adalah tiang batu lambang Siwa yang dipuja dalam bangunan suci. Candi Gunung Wukir yang sekarang tersisa berupa candi induk dan tiga candi perwara yang sudah runtuh, dan di dalamnya ditemukan yoni tempat lingga berdiri. Letaknya di lereng barat Gunung Merapi, dekat Sungai Progo, menghadap Dataran Kedu yang subur. Tempat ini kelak dikelilingi banyak candi lain, termasuk Borobudur, Mendut, dan Pawon, yang berjarak hanya belasan kilometer. Nama Sanjaya muncul lagi dalam Prasasti Mantyasih tahun 907, yang dikeluarkan Raja Balitung. Prasasti itu menyebut Rakai Mataram sang Ratu Sanjaya sebagai raja pertama dalam daftar leluhur yang dihormati. Sejak itu Sanjaya dianggap pendiri kerajaan Medang atau Mataram Kuno. Pujian tentang padi dan emas dalam Prasasti Canggal juga memberi petunjuk tentang dasar ekonomi kerajaan ini. Berbeda dari Sriwijaya yang bertumpu pada pelabuhan dan selat, kekuasaan di Jawa Tengah bertumpu pada sawah di lembah gunung api dan tenaga desa. Raja memperoleh beras, tenaga kerja, dan pajak dari desa-desa, lalu mengembalikan sebagian dalam bentuk bangunan suci dan upacara yang menyatukan mereka. Hubungan timbal balik inilah yang membuat pembangunan candi dapat terus berlangsung selama beberapa generasi.",
      L3: "Prasasti Canggal menimbulkan beberapa perdebatan besar. Yang pertama menyangkut tempat bernama Kunjarakunja, yang disebut dalam prasasti sebagai asal tempat suci yang ditiru. Sebagian ahli membacanya sebagai nama daerah di India Selatan, sehingga mereka menduga para pendeta Sanjaya mengikuti tradisi dari sana. Ahli lain membacanya sebagai nama tempat di Jawa sendiri. Perdebatan kedua menyangkut hubungan keluarga Sanna dan Sanjaya. Prasasti hanya menyebut bahwa Sanjaya adalah anak Sannaha, saudara perempuan Sanna. Carita Parahyangan, naskah Sunda dari abad ke-16, mempunyai kisah tentang Sena dan Sanjaya yang berperang merebut takhta Galuh, tetapi naskah itu ditulis delapan abad kemudian dan banyak bagiannya bersifat legenda. Banyak penulis populer menggabungkan dua sumber ini dengan bebas, sehingga lahir cerita yang tampak utuh padahal didasarkan pada penafsiran. Perdebatan ketiga, yang paling berpengaruh, menyangkut istilah Wangsa Sanjaya. Istilah ini tidak pernah tertulis di prasasti mana pun. Istilah itu dibuat oleh para sarjana abad ke-20, terutama untuk membedakan raja-raja Hindu di Jawa Tengah dari Wangsa Syailendra yang beragama Buddha. F.D.K. Bosch dan J.G. de Casparis mengembangkan teori dua wangsa yang bersaing atau berbagi kekuasaan. R.M. Poerbatjaraka sudah sejak 1950-an berpendapat bahwa hanya ada satu wangsa, yaitu Syailendra, dan Sanjaya adalah salah satu anggotanya yang beragama Siwa. Pendapat ini kemudian didukung oleh Boechari dan diperkuat setelah ditemukannya Prasasti Wanua Tengah III pada 1983, yang memuat daftar raja yang lebih lengkap. Saat ini banyak ahli lebih suka menyebut raja-raja Medang tanpa membaginya ke dalam dua wangsa yang tegas. Ada pula yang tetap mempertahankan pembagian itu karena memudahkan penjelasan tentang perbedaan candi Hindu dan Buddha. Perdebatan keempat menyangkut letak bukit Sthirangga. Kebanyakan ahli menganggapnya sama dengan Gunung Wukir, karena prasasti ditemukan di sana. Namun prasasti dapat saja dipindahkan, sehingga kesimpulan itu tetap perkiraan yang paling masuk akal, bukan kepastian. Tanggal 6 Oktober 732 yang sering dikutip berasal dari perhitungan kalender yang dilakukan para ahli dari unsur-unsur penanggalan dalam prasasti. Karena memakai sandi angka, pembacaan awalnya sempat berbeda, tetapi kini hampir semua sepakat pada tahun 654 Saka. Pemugaran Candi Gunung Wukir belum dilakukan sepenuhnya, sehingga bentuk asli bangunannya juga masih diperkirakan. Perlu diingat pula bahwa daftar raja dalam Mantyasih dibuat hampir dua abad setelah Sanjaya. Balitung mungkin menyusun daftar itu untuk menguatkan kedudukannya sendiri dengan menghubungkan diri kepada pendiri yang dihormati. Dengan demikian, Sanjaya sebagai pendiri kerajaan adalah gambaran yang dibentuk oleh istana Medang sendiri. Hal ini tidak berarti gambaran itu salah, tetapi menunjukkan bahwa ingatan tentang pendiri kerajaan juga dibentuk oleh kepentingan politik pada masa kemudian. Bagi pembelajaran, Canggal tetap menjadi titik awal yang berguna untuk memahami lahirnya kerajaan agraris di pedalaman Jawa Tengah."
    },
    catatan: "Istilah Wangsa Sanjaya tidak tertulis di prasasti. Kisah Sanna dan Sanjaya dalam Carita Parahyangan bercampur legenda.",
    sumber: ["H. Kern, Sanskrit-inscriptie van Canggal (1885)", "R.M. Poerbatjaraka, Riwayat Indonesia I (1952)", "Boechari, Melacak Sejarah Kuno Indonesia Lewat Prasasti", "Sejarah Nasional Indonesia II"],
    kuis: {
      tanya: "Lambang dewa apa yang didirikan Sanjaya menurut Prasasti Canggal?",
      pilihan: ["Stupa Buddha", "Lingga Siwa", "Arca Ganesha"],
      benar: 1,
      penjelasan: "Prasasti Canggal (732) mencatat Sanjaya mendirikan lingga, lambang Siwa, di atas bukit yang disebut Sthirangga."
    },
    keputusan: {
      peran: "Sanjaya, raja baru di Jawa Tengah",
      situasi: "Raja Sanna sudah wafat dan para penguasa daerah belum tentu mengakuimu. Kamu ingin kekuasaanmu dianggap sah oleh rakyat dan para dewa.",
      pilihan: [
        { id: "a", teks: "Bagi wilayah kepada para penguasa daerah agar tidak ada perang.", konsekuensi: "Skenario alternatif: damai sementara, tetapi kerajaan tidak pernah bersatu." },
        { id: "b", teks: "Dirikan lingga Siwa di atas bukit dan umumkan kemenanganmu dalam prasasti.", konsekuensi: "Kekuasaanmu diberi makna suci, dan namamu kelak dihormati sebagai pendiri kerajaan.", historis: true },
        { id: "c", teks: "Pindahkan istana ke pesisir utara untuk mengejar perdagangan.", konsekuensi: "Skenario alternatif: kerajaan lebih dekat ke laut, tetapi jauh dari sawah subur di Kedu." }
      ],
      hasilHistoris: "Sanjaya mendirikan lingga pada 732 dan namanya kemudian ditempatkan di urutan pertama daftar raja dalam Prasasti Mantyasih."
    }
  },
  {
    id: "evt4-007",
    judul: "Biksu Yijing belajar di Sriwijaya",
    tahun: "671–695",
    mulai: 671,
    akhir: 700,
    lokasi: { nama: "Palembang, Sumatera Selatan", lat: -2.97, lng: 104.76, presisi: "kota" },
    kategori: "agama",
    penting: true,
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2b/Yi_Jing_Srivijaya_1.jpg/960px-Yi_Jing_Srivijaya_1.jpg", alt: "Penggambaran perjalanan Yijing ke Sriwijaya", sumber: "Gunawan Kartapranata via Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Musafir Tiongkok Yijing tinggal di Sriwijaya bertahun-tahun dan menyebutnya pusat belajar agama Buddha.",
    cerita: {
      L1: "Pada tahun 671 seorang biksu dari Tiongkok bernama Yijing naik kapal menuju India. Dalam perjalanan ia singgah di Sriwijaya selama enam bulan untuk belajar bahasa Sanskerta. Setelah belajar di India, ia kembali ke Sriwijaya dan tinggal bertahun-tahun untuk menyalin dan menulis kitab. Yijing menulis bahwa di Sriwijaya ada lebih dari seribu biksu. Ia menyarankan biksu Tiongkok belajar dulu di sana sebelum ke India.",
      L2: "Yijing lahir pada 635 dan sejak muda bercita-cita mengikuti jejak Xuanzang, biksu yang pergi ke India lewat jalan darat. Ia memilih jalan laut. Pada akhir 671 ia berangkat dari Guangzhou dengan kapal milik pedagang Persia. Setelah kurang dari dua puluh hari berlayar, ia tiba di Foshi, nama yang ia pakai untuk Sriwijaya. Di sana ia tinggal enam bulan untuk mempelajari tata bahasa Sanskerta. Raja Sriwijaya membantunya dan mengirimnya ke Malayu, lalu ke Kedah, sebelum ia berlayar ke India. Di India ia belajar sekitar sepuluh tahun, terutama di Nalanda, pusat pendidikan Buddha yang terkenal. Pada 687 ia kembali ke Sriwijaya membawa ratusan ribu bait naskah Sanskerta. Ia menetap di sana untuk menyalin dan menerjemahkan naskah. Pada 689 ia naik kapal di pelabuhan untuk menitipkan surat permintaan kertas dan tinta ke Guangzhou, tetapi angin baik membuat kapal berangkat sebelum ia turun, sehingga ia ikut terbawa. Di Guangzhou ia memanfaatkan kesempatan itu untuk mencari pembantu, lalu kembali ke Sriwijaya bersama beberapa biksu. Ia baru pulang ke Tiongkok pada 695. Dari Sriwijaya ia mengirim dua karya penting ke Tiongkok. Yang pertama adalah catatan tentang aturan hidup biksu di negeri-negeri laut selatan, yang membandingkan kebiasaan di India dan di Nusantara. Yang kedua adalah riwayat para biksu yang pergi ke negeri barat untuk mencari ajaran. Di dalamnya ia menceritakan banyak biksu Tiongkok dan Korea yang singgah di Sriwijaya, Malayu, dan Holing, sebagian meninggal di perjalanan. Yijing memuji ketertiban di Sriwijaya. Ia menulis bahwa para biksu di sana mempelajari ajaran sama seperti di India, dan bahwa aturan serta upacaranya tidak berbeda. Ia menyebut seorang guru terkenal bernama Sakyakirti yang mengajar di Sriwijaya. Ia juga mencatat bahwa raja Sriwijaya memiliki kapal yang berlayar ke India. Keterangan ini menunjukkan bahwa kerajaan itu tidak hanya menunggu pedagang, tetapi juga ikut berlayar. Catatan Yijing termasuk sumber tertulis paling awal yang menggambarkan Sriwijaya dari dalam, karena ia tinggal lama dan belajar bersama penduduknya. Keterangannya ditulis tepat pada masa ketika prasasti Kedukan Bukit, Talang Tuwo, dan Kota Kapur dipahat, sehingga kedua jenis sumber dapat saling menguatkan.",
      L3: "Catatan Yijing banyak dipakai untuk menempatkan Sriwijaya di Palembang. Ia menyebut bahwa di Foshi bayangan matahari pada pertengahan bulan kedelapan dan bulan kedua hampir tidak ada, dan orang yang berdiri tengah hari tidak berbayang. Keterangan ini cocok dengan letak dekat garis khatulistiwa. Para ahli abad ke-20 menghitungnya dengan berbagai cara. Ada yang menyimpulkan Palembang, ada yang menunjuk Jambi, karena keduanya tidak jauh dari khatulistiwa dan keterangan Yijing tidak cukup tepat untuk membedakannya. Keterangan Yijing tentang Malayu juga diperdebatkan. Dalam salah satu tulisannya ia menyebut negeri Malayu yang kini telah menjadi Shilifoshi. Kebanyakan ahli membacanya sebagai tanda bahwa Malayu di Jambi telah ditundukkan Sriwijaya antara kunjungan pertama dan keduanya. Pembacaan lain menganggap kalimat itu hanya menyamakan dua nama untuk satu wilayah. Sejarawan juga memperhatikan bahwa Yijing menulis untuk pembaca Tiongkok yang ingin menjadi biksu yang taat. Karena itu ia memuji tempat yang menjaga aturan dengan baik dan mengkritik kebiasaan biksu di Tiongkok yang menurutnya longgar. Pujian terhadap Sriwijaya sebagian berfungsi sebagai contoh bagi pembacanya. Para ahli tidak menganggap Yijing tidak jujur, tetapi menyadari bahwa catatannya mempunyai tujuan tertentu. Mazhab Buddha di Sriwijaya juga dibahas. Yijing menyebut sebagian besar biksu di laut selatan mengikuti aliran Mulasarvastivada, salah satu aliran Hinayana, sementara ada juga yang mengikuti Mahayana. Prasasti Talang Tuwo dari 684 justru memuat istilah-istilah Mahayana, sehingga para ahli menyimpulkan bahwa di Sriwijaya kedua aliran hidup berdampingan. Ada pula yang menduga bahwa ajaran Vajrayana sudah mulai masuk pada akhir abad ke-7. Jumlah seribu biksu yang ia sebut mungkin pembulatan, tetapi tetap menunjukkan komunitas yang besar. Sampai sekarang tidak ditemukan bangunan wihara dari abad ke-7 di Palembang yang dapat dihubungkan langsung dengan catatan Yijing. Kemungkinan besar wihara itu dibangun dari kayu dan bata yang tidak bertahan di tanah rawa. Arca Buddha dari Bukit Siguntang dan temuan manik-manik di sekitar Sungai Musi memberi petunjuk tidak langsung. Karya Yijing diterjemahkan ke bahasa Inggris oleh J. Takakusu pada 1896 dan ke bahasa Prancis oleh É. Chavannes pada 1894. Terjemahan itulah yang memungkinkan sarjana Eropa, terutama G. Coedès, menyusun kembali sejarah Sriwijaya pada awal abad ke-20. Tanpa Yijing, nama Sriwijaya dalam prasasti mungkin tetap disangka nama raja. Dengan demikian, satu biksu yang tinggal di Sumatra lebih dari 1.300 tahun lalu menjadi salah satu tokoh terpenting dalam penulisan sejarah kerajaan itu. Pengalaman Yijing juga menunjukkan bahwa Nusantara sudah menjadi bagian dari jaringan belajar lintas Asia jauh sebelum kedatangan orang Eropa. Para biksu dari Korea, Tiongkok, dan India bertemu di pelabuhan yang sama, menunggu angin, dan bertukar naskah."
    },
    catatan: "Letak Foshi di Palembang didukung banyak ahli, tetapi perhitungan bayangan matahari dalam catatan Yijing juga cocok untuk Jambi.",
    sumber: ["Yijing, Nanhai Jigui Neifa Zhuan, terj. J. Takakusu (1896)", "Yijing, Riwayat Biksu yang Mencari Ajaran ke Barat, terj. É. Chavannes (1894)", "G. Coedès, The Indianized States of Southeast Asia", "O.W. Wolters, Early Indonesian Commerce"],
    kuis: {
      tanya: "Apa saran Yijing bagi biksu Tiongkok yang ingin belajar ke India?",
      pilihan: ["Belajar dulu di Sriwijaya", "Pergi lewat jalan darat saja", "Belajar bahasa Arab lebih dulu"],
      benar: 0,
      penjelasan: "Yijing menulis bahwa di Sriwijaya ada lebih dari seribu biksu dengan ajaran seperti di India, sehingga baik untuk belajar sebelum melanjutkan ke India."
    },
    keputusan: {
      peran: "Yijing, biksu dari Tiongkok",
      situasi: "Kapal yang kamu naiki untuk menitipkan surat tiba-tiba berangkat dan membawamu ke Guangzhou. Naskah-naskahmu masih tertinggal di Sriwijaya, dan kertas, tinta, serta pembantu tidak cukup.",
      pilihan: [
        { id: "a", teks: "Tetap di Tiongkok dan minta naskah dikirim menyusul.", konsekuensi: "Skenario alternatif: naskah sampai di Tiongkok, tetapi hubungan dengan guru di Sriwijaya terputus." },
        { id: "b", teks: "Manfaatkan waktu di Guangzhou untuk mencari bahan dan pembantu, lalu kembali ke Sriwijaya.", konsekuensi: "Pekerjaan menyalin dapat diteruskan, dan catatan tentang Sriwijaya terkirim ke Tiongkok.", historis: true },
        { id: "c", teks: "Tulis ulang naskah dari ingatan saja tanpa menyalin.", konsekuensi: "Skenario alternatif: pekerjaan cepat selesai, tetapi banyak kesalahan masuk ke terjemahan." }
      ],
      hasilHistoris: "Pada 689 Yijing terbawa kapal ke Guangzhou, mencari pembantu di sana, lalu kembali ke Sriwijaya dan tinggal sampai 695."
    }
  },
  {
    id: "evt4-008",
    judul: "Telapak kaki Purnawarman di Ciaruteun",
    tahun: "abad ke-5",
    mulai: 430,
    akhir: 500,
    lokasi: { nama: "Ciaruteun Ilir, Cibungbulang, Bogor", lat: -6.53, lng: 106.69, presisi: "situs" },
    kategori: "budaya",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Ciaruteun_Inscription_as_it_is.jpg/960px-Ciaruteun_Inscription_as_it_is.jpg", alt: "Prasasti Ciaruteun dengan pahatan telapak kaki", sumber: "RXerself, Creutzen via Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Batu besar di tepi Sungai Ciaruteun dipahat sepasang telapak kaki dan syair tentang Raja Purnawarman.",
    cerita: {
      L1: "Di tepi Sungai Ciaruteun, Bogor, ada batu besar yang dipahat sepasang telapak kaki. Di dekatnya tertulis syair Sanskerta yang menyebut bahwa telapak itu milik Purnawarman, raja Tarumanagara yang gagah berani. Telapak kakinya diibaratkan telapak kaki Dewa Wisnu. Prasasti ini menjadi salah satu bukti terpenting tentang kerajaan Tarumanagara di Jawa bagian barat.",
      L2: "Prasasti Ciaruteun dilaporkan pada 1863 di aliran Sungai Ciaruteun, tidak jauh dari pertemuannya dengan Sungai Cisadane. Batunya berupa bongkahan andesit besar. Tulisannya terdiri atas empat baris aksara Pallawa berbahasa Sanskerta yang disusun sebagai syair. Isinya menyatakan bahwa kedua jejak kaki itu adalah milik raja yang perkasa, Purnawarman, penguasa negeri Taruma, dan bahwa jejaknya seperti jejak Wisnu. Selain telapak kaki, batu itu memuat pahatan berbentuk ikal dan sulur yang belum dapat dibaca. Sebagian orang menganggapnya hiasan, sebagian lain menduga itu tanda tangan atau lambang raja. Memahat jejak kaki adalah cara menandai kehadiran penguasa di suatu tempat, mirip dengan kebiasaan di India yang memahat jejak kaki dewa atau orang suci. Pada 1893 banjir besar menggeser batu itu beberapa meter dan membalikkan posisinya. Batu itu kemudian dikembalikan, dan pada 1981 dipindahkan ke tempat yang lebih tinggi dan diberi cungkup pelindung. Di sekitarnya terdapat prasasti lain, termasuk Kebon Kopi I yang memuat pahatan jejak kaki gajah. Gajah itu disamakan dengan Airawata, kendaraan Dewa Indra. Kumpulan prasasti di sekitar Ciampea dan Cibungbulang memperlihatkan bahwa daerah pertemuan sungai ini penting bagi Tarumanagara.",
      L3: "Jejak kaki di Ciaruteun sering dipakai untuk menggambarkan Purnawarman sebagai raja yang disamakan dengan Wisnu. Para ahli seperti J.Ph. Vogel membaca perbandingan itu sebagai bagian dari gagasan raja sebagai titisan dewa. Namun perlu dicatat bahwa syair itu hanya menyebut jejak kaki yang mirip jejak Wisnu, bukan menyatakan raja sama dengan dewa. Penafsiran tentang tingkat pemujaan raja karena itu tidak boleh dilebih-lebihkan. Ada juga perdebatan tentang fungsi batu. Sebagian peneliti menganggapnya penanda batas wilayah atau tanda kemenangan, sebagian lain menganggapnya tempat ziarah. Letaknya di pertemuan sungai mendukung dugaan bahwa tempat itu dianggap suci, karena pertemuan dua sungai sering dihormati dalam tradisi Hindu. Penanggalan prasasti sepenuhnya didasarkan pada bentuk aksara, yang sama dengan Prasasti Tugu, sehingga keduanya dianggap dibuat pada masa pemerintahan yang sama. Pemindahan batu pada 1981 juga membuat konteks aslinya sebagian hilang. Kini letak batu tidak lagi sama dengan saat dipahat, sehingga hubungannya dengan aliran sungai sulit diteliti. Karena prasasti ini sering ditampilkan dalam buku pelajaran, masyarakat sekitar mengenalnya sebagai situs penting. Pada abad ke-21 situs ini dijaga sebagai cagar budaya dan dikunjungi pelajar dari berbagai daerah. Penelitian arkeologi di Ciampea juga menemukan sisa bangunan dan pecahan tembikar dari masa yang berbeda, sehingga kawasan ini rupanya dihuni dalam waktu yang panjang. Pahatan ikal yang belum terbaca tetap menjadi teka-teki yang menarik bagi ahli epigrafi."
    },
    catatan: "Tahun prasasti hanya diperkirakan dari bentuk aksara. Arti pahatan ikal di samping tulisan belum diketahui.",
    sumber: ["J.Ph. Vogel, The Earliest Sanskrit Inscriptions of Java (1925)", "Sejarah Nasional Indonesia II", "Balai Pelestarian Kebudayaan Wilayah IX"],
    kuis: {
      tanya: "Dengan jejak kaki siapa telapak kaki Purnawarman dibandingkan dalam Prasasti Ciaruteun?",
      pilihan: ["Jejak kaki Buddha", "Jejak kaki Wisnu", "Jejak kaki gajah Airawata"],
      benar: 1,
      penjelasan: "Syair di Ciaruteun menyebut jejak kaki Purnawarman seperti jejak kaki Dewa Wisnu. Jejak gajah Airawata ada di prasasti lain, yaitu Kebon Kopi I."
    },
    keputusan: {
      peran: "Pemahat istana Tarumanagara",
      situasi: "Raja ingin kehadirannya di pertemuan sungai diingat oleh setiap orang yang lewat. Batu besar di tepi Ciaruteun siap dipahat.",
      pilihan: [
        { id: "a", teks: "Pahat telapak kaki raja dan syair yang membandingkannya dengan Wisnu.", konsekuensi: "Tanda itu bertahan lebih dari 1.500 tahun dan menjadi bukti kekuasaan Purnawarman.", historis: true },
        { id: "b", teks: "Bangun tugu kayu yang dihias warna-warni.", konsekuensi: "Skenario alternatif: indah dipandang, tetapi cepat lapuk di tepi sungai." },
        { id: "c", teks: "Tulis nama raja saja tanpa gambar.", konsekuensi: "Skenario alternatif: pesan tetap ada, tetapi orang yang tidak bisa membaca tidak mengerti maknanya." }
      ],
      hasilHistoris: "Batu di Ciaruteun dipahat sepasang telapak kaki dan syair yang menyebut Purnawarman, raja Taruma."
    }
  },
  {
    id: "evt4-009",
    judul: "Faxian terdampar di Yepoti",
    tahun: "sekitar 412",
    mulai: 410,
    akhir: 440,
    lokasi: { nama: "Yepoti, pesisir Jawa bagian barat (letak diperdebatkan)", lat: -6.1, lng: 106.15, presisi: "kawasan" },
    kategori: "agama",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/c/c5/Faxian_statue_in_Maritime_Experiential_Museum_%26_Aquarium_Singapore.jpg", alt: "Arca Faxian di museum maritim Singapura", sumber: "Ms Sarah Welch via Wikimedia Commons · CC0" },
    ringkas: "Biksu Tiongkok Faxian terdampar di negeri Yepoti dan mencatat bahwa agama Brahmana lebih kuat daripada Buddha.",
    cerita: {
      L1: "Faxian adalah biksu Tiongkok yang pergi ke India untuk mencari kitab Buddha. Dalam perjalanan pulang lewat laut, kapalnya diterjang badai. Setelah berbulan-bulan di laut, ia sampai di negeri bernama Yepoti dan tinggal di sana lima bulan. Ia menulis bahwa di negeri itu agama Brahmana berkembang, sedangkan ajaran Buddha hampir tidak ada. Catatannya adalah salah satu berita tertua tentang Nusantara.",
      L2: "Faxian berangkat dari Chang'an pada 399 melalui jalan darat ke India. Setelah bertahun-tahun belajar dan mengumpulkan naskah, ia pergi ke Sri Lanka lalu menumpang kapal dagang besar yang membawa sekitar dua ratus orang untuk pulang. Di tengah laut kapal itu bocor dan diterjang badai. Para penumpang membuang barang ke laut, dan Faxian berdoa agar naskahnya selamat. Setelah sekitar sembilan puluh hari, kapal tiba di Yepoti. Faxian mencatat bahwa di sana banyak penganut agama Brahmana dan ajaran Buddha tidak berarti. Ia tinggal lima bulan menunggu angin, lalu naik kapal lain menuju Guangzhou. Kapal kedua juga diterjang badai dan para penumpang yang beragama Brahmana sempat ingin menurunkan Faxian karena menganggapnya pembawa sial. Seorang penumpang membelanya. Akhirnya kapal mendarat jauh di utara, di pesisir Shandong, dan Faxian menulis kisah perjalanannya yang dikenal sebagai Foguoji, catatan tentang negeri-negeri Buddha. Keterangan singkat tentang Yepoti cocok dengan gambaran prasasti Purnawarman dan yupa Kutai, yang memperlihatkan kuatnya tradisi Brahmana pada abad ke-5. Catatan ini juga memperlihatkan bahwa kapal besar sudah menghubungkan Sri Lanka, Nusantara, dan Tiongkok, walaupun pelayarannya penuh bahaya.",
      L3: "Letak Yepoti menjadi bahan perdebatan panjang. Nama itu biasanya dianggap tiruan bunyi Yawadwipa, nama Sanskerta untuk Jawa, sehingga banyak penulis menempatkannya di Jawa bagian barat, daerah Tarumanagara. Sebagian peneliti, terutama yang memperhitungkan arah angin dan lama pelayaran, mengusulkan Kalimantan bagian barat atau Sumatra. Nama Yawadwipa dalam sumber India dan Yunani kuno, seperti Iabadiou dalam karya Ptolemaios, juga tidak selalu menunjuk pulau yang sama. Tahun persinggahan Faxian dihitung dari catatan bulan dalam kisahnya. Kebanyakan ahli menempatkan kedatangannya di Yepoti pada 412 dan pendaratannya di Shandong pada tahun yang sama, tetapi ada juga yang menghitung setahun lebih lambat. Catatan Faxian sering dipakai untuk menyimpulkan bahwa Buddha belum berkembang di Jawa pada awal abad ke-5. Kesimpulan itu perlu hati-hati, karena Faxian hanya tinggal di satu tempat dan hanya beberapa bulan. Beberapa tahun kemudian, catatan tentang Gunawarman menunjukkan bahwa ajaran Buddha mulai mendapat dukungan istana di negeri Shepo. Penemuan di Batujaya juga memperlihatkan adanya bangunan Buddha di Jawa bagian barat, walaupun kebanyakan lebih muda. Terjemahan Foguoji ke bahasa Eropa, misalnya oleh James Legge pada 1886, membuat kisah ini dikenal luas. Bagi sejarah pelayaran, kisah Faxian sangat berharga karena menggambarkan ukuran kapal, jumlah penumpang, dan ketergantungan pada angin musim. Kisah ini juga memperlihatkan bahwa penumpang kapal berasal dari berbagai agama dan bangsa."
    },
    catatan: "Yepoti biasanya dianggap Jawa, tetapi Kalimantan dan Sumatra juga pernah diusulkan. Penanda di peta hanya perkiraan.",
    sumber: ["Faxian, Foguoji, terj. James Legge, A Record of Buddhistic Kingdoms (1886)", "W.P. Groeneveldt, Notes on the Malay Archipelago and Malacca (1880)", "Sejarah Nasional Indonesia II"],
    kuis: {
      tanya: "Apa yang dicatat Faxian tentang agama di negeri Yepoti?",
      pilihan: ["Agama Buddha sangat kuat", "Agama Brahmana berkembang dan Buddha hampir tidak ada", "Penduduknya belum mengenal agama apa pun"],
      benar: 1,
      penjelasan: "Faxian menulis bahwa di Yepoti banyak penganut agama Brahmana, sedangkan ajaran Buddha tidak berarti."
    },
    keputusan: {
      peran: "Faxian, biksu yang terdampar",
      situasi: "Kapalmu rusak dan kamu terdampar di negeri yang tidak banyak mengenal ajaran Buddha. Naskah dari India masih kamu bawa.",
      pilihan: [
        { id: "a", teks: "Menetap dan mendirikan wihara di negeri itu.", konsekuensi: "Skenario alternatif: ajaran Buddha mungkin tersebar lebih awal, tetapi naskah tidak pernah sampai ke Tiongkok." },
        { id: "b", teks: "Tunggu angin yang baik lalu naik kapal dagang menuju Tiongkok.", konsekuensi: "Setelah badai lagi, kamu mendarat di Shandong dan menulis catatan perjalanan yang terkenal.", historis: true },
        { id: "c", teks: "Kembali ke Sri Lanka untuk mencari kapal yang lebih aman.", konsekuensi: "Skenario alternatif: perjalanan lebih aman, tetapi pulang tertunda bertahun-tahun." }
      ],
      hasilHistoris: "Faxian tinggal lima bulan di Yepoti, lalu berlayar lagi dan akhirnya mendarat di pesisir Shandong."
    }
  },
  {
    id: "evt4-010",
    judul: "Gunawarman mengajarkan Buddha di negeri Shepo",
    tahun: "sekitar 420-an",
    mulai: 420,
    akhir: 450,
    lokasi: { nama: "Shepo, Jawa (letak pasti tidak diketahui)", lat: -6.9, lng: 109.6, presisi: "kawasan" },
    kategori: "agama",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/Liu_Song_Division.png/960px-Liu_Song_Division.png", alt: "Peta wilayah Dinasti Song Selatan (Liu Song), tujuan Gunawarman", sumber: "SY via Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Pangeran biksu dari Kashmir mengajarkan ajaran Buddha kepada keluarga raja di Jawa sebelum diundang ke Tiongkok.",
    cerita: {
      L1: "Gunawarman adalah pangeran dari Kashmir yang memilih menjadi biksu. Sekitar tahun 420-an ia datang ke negeri Shepo, yang biasanya dianggap berada di Jawa. Di sana ia mengajarkan ajaran Buddha kepada ibu raja, lalu kepada raja sendiri. Kabar tentang kebijaksanaannya sampai ke Tiongkok, dan kaisar mengundangnya ke ibu kota Jiankang pada 431.",
      L2: "Kisah Gunawarman tercatat dalam Gaoseng zhuan, kumpulan riwayat biksu terkemuka yang disusun Huijiao di Tiongkok pada abad ke-6. Menurut riwayat itu, Gunawarman lahir dalam keluarga raja Kashmir, menolak takhta, dan berkelana sebagai biksu ke Sri Lanka sebelum berlayar ke Shepo. Pada malam sebelum ia tiba, ibu raja Shepo bermimpi seorang biksu datang naik perahu. Keesokan harinya Gunawarman benar-benar datang, dan ibu raja menjadi pengikutnya. Ia lalu membujuk putranya, sang raja, untuk menerima ajaran Buddha. Tidak lama kemudian negeri itu diserang musuh. Raja bertanya kepada Gunawarman apakah melawan musuh melanggar larangan membunuh. Gunawarman menjawab bahwa melindungi negeri dari perampok adalah kewajiban, tetapi harus dilakukan dengan hati yang penuh belas kasih. Raja berperang dan menang. Setelah itu ajaran Buddha disebut menyebar ke seluruh negeri. Biksu-biksu di Tiongkok mendengar kabar ini dan memohon kepada Kaisar Wen dari Dinasti Song agar mengundangnya. Pada 431 Gunawarman tiba di Jiankang, kota yang kini bernama Nanjing. Di sana ia menerjemahkan beberapa kitab aturan biksu, tetapi meninggal pada tahun yang sama.",
      L3: "Riwayat Gunawarman ditulis lebih dari satu abad setelah peristiwanya dan dipenuhi unsur ajaib, seperti mimpi ibu raja dan kesembuhan ajaib. Para sejarawan tidak menolak seluruh kisah, tetapi menganggap bagian-bagian itu sebagai bentuk penulisan riwayat orang suci. Inti yang lebih dapat dipercaya adalah bahwa seorang biksu dari India utara tinggal di sebuah negeri di laut selatan dan mendapat dukungan istana sebelum ke Tiongkok. Letak Shepo menjadi soal tersendiri. Sumber Tiongkok dari masa Song dan Tang memakai nama Shepo untuk Jawa, tetapi pada abad ke-5 nama itu bisa saja menunjuk tempat lain. Sebagian ahli mengusulkan bahwa Shepo yang dikunjungi Gunawarman adalah Jawa bagian barat, berdekatan dengan Tarumanagara. Ada pula yang mengusulkan Jawa Tengah. Kisah ini sering dibandingkan dengan catatan Faxian, yang beberapa tahun sebelumnya menyebut Buddha hampir tidak ada di Yepoti. Jika keduanya menunjuk pulau yang sama, maka ajaran Buddha mendapat dukungan istana dalam waktu yang relatif singkat. Tetapi tidak ada prasasti di Jawa dari abad ke-5 yang menyebut Gunawarman atau raja Shepo. Karena itu, pengaruhnya pada perkembangan agama Buddha di Nusantara sulit diukur. Riwayat ini tetap berharga sebagai bukti bahwa pada awal abad ke-5 para biksu sudah bergerak bolak-balik antara India, Nusantara, dan Tiongkok melalui jalur laut, sama seperti para pedagang yang mereka tumpangi."
    },
    catatan: "Riwayat Gunawarman ditulis di Tiongkok lebih dari seabad kemudian dan memuat unsur ajaib. Letak Shepo tidak dapat dipastikan.",
    sumber: ["Huijiao, Gaoseng zhuan (Riwayat Biksu Terkemuka)", "W.P. Groeneveldt, Notes on the Malay Archipelago and Malacca (1880)", "Sejarah Nasional Indonesia II"],
    kuis: {
      tanya: "Siapa yang pertama kali menerima ajaran Gunawarman di negeri Shepo menurut riwayatnya?",
      pilihan: ["Ibu raja", "Para pedagang Persia", "Panglima perang"],
      benar: 0,
      penjelasan: "Menurut Gaoseng zhuan, ibu raja Shepo menjadi pengikut Gunawarman lebih dulu, lalu membujuk putranya, sang raja."
    },
    keputusan: {
      peran: "Raja negeri Shepo",
      situasi: "Musuh menyerang negerimu, padahal kamu baru saja berjanji mengikuti ajaran Buddha yang melarang membunuh.",
      pilihan: [
        { id: "a", teks: "Menyerah agar tidak melanggar larangan membunuh.", konsekuensi: "Skenario alternatif: tidak ada pertumpahan darah, tetapi rakyat jatuh ke tangan penyerang." },
        { id: "b", teks: "Tanyakan kepada Gunawarman, lalu lindungi negeri dengan hati penuh belas kasih.", konsekuensi: "Menurut riwayatnya, raja menang dan ajaran Buddha menyebar di negeri itu.", historis: true },
        { id: "c", teks: "Tinggalkan ajaran Buddha dan berperang sepenuhnya.", konsekuensi: "Skenario alternatif: perang dimenangkan, tetapi hubunganmu dengan para biksu putus." }
      ],
      hasilHistoris: "Gaoseng zhuan mencatat bahwa raja Shepo berperang atas nasihat Gunawarman, menang, dan kemudian mendukung ajaran Buddha."
    }
  },
  {
    id: "evt4-011",
    judul: "Utusan To-lo-mo datang ke istana Tiongkok",
    tahun: "528–669",
    mulai: 528,
    akhir: 670,
    lokasi: { nama: "Pesisir utara Jawa bagian barat", lat: -6.0, lng: 107.15, presisi: "kawasan" },
    kategori: "diplomasi",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/52/Zhigongtu_full.jpg/960px-Zhigongtu_full.jpg", alt: "Lukisan utusan negeri asing di istana Liang (Zhigongtu)", sumber: "Wikimedia Commons · domain publik" },
    ringkas: "Catatan Tiongkok menyebut utusan dari negeri To-lo-mo, yang biasanya disamakan dengan Tarumanagara.",
    cerita: {
      L1: "Catatan Tiongkok menyebut negeri bernama To-lo-mo yang mengirim utusan ke istana kaisar. Utusan itu tercatat pada tahun 528 dan 535, lalu lagi pada 666 dan 669. Para ahli menduga To-lo-mo adalah Tarumanagara di Jawa bagian barat. Kunjungan semacam ini penting bagi kerajaan kecil, karena hubungan baik dengan Tiongkok membuka jalan bagi perdagangan.",
      L2: "Istana Tiongkok mencatat setiap negeri asing yang datang membawa hadiah. Bagi Tiongkok, kedatangan itu dianggap tanda penghormatan kepada kaisar. Bagi negeri pengirim, kunjungan ini lebih mirip hubungan dagang dan diplomasi, karena utusan pulang membawa hadiah balasan seperti kain sutra dan izin berdagang di pelabuhan Tiongkok. Nama To-lo-mo muncul dalam catatan Dinasti Liang pada 528 dan 535. Setelah itu tidak terdengar lama, lalu muncul lagi dalam catatan Dinasti Tang pada 666 dan 669. Para ahli membaca To-lo-mo sebagai tiruan bunyi Taruma. Jika benar, Tarumanagara masih ada dan cukup kuat untuk mengirim utusan sampai paruh kedua abad ke-7, lebih dari dua abad setelah Purnawarman. Utusan dari Nusantara biasanya membawa hasil hutan dan laut, seperti kayu wangi, kapur barus, kulit penyu, dan burung berbulu indah. Perjalanan ke Tiongkok dilakukan dengan angin musim, sehingga satu kunjungan dapat memakan waktu lebih dari setahun pergi dan pulang. Setelah 669 nama To-lo-mo tidak muncul lagi. Tidak lama kemudian, pada 686, Prasasti Kota Kapur mencatat serangan Sriwijaya ke Bhumi Jawa.",
      L3: "Penyamaan To-lo-mo dengan Tarumanagara hanya berdasar kemiripan bunyi, tetapi diterima luas karena tidak ada calon lain yang lebih cocok. Masalahnya, sumber Tiongkok tidak memberi letak yang jelas. Catatan itu hanya menyebut negeri di laut selatan. Para ahli juga berbeda pendapat tentang hubungan antara To-lo-mo pada abad ke-6 dan To-lo-mo pada abad ke-7. Mungkin keduanya negeri yang sama, tetapi mungkin pula nama itu dipakai untuk penguasa yang berbeda di wilayah serupa. Berhentinya utusan setelah 669 sering dihubungkan dengan serangan Sriwijaya. Hubungan ini masuk akal tetapi tidak dapat dibuktikan, karena berhentinya catatan juga bisa disebabkan oleh perubahan di istana Tang atau oleh hilangnya arsip. Sejarawan Tiongkok sendiri menyusun catatan resmi dari arsip yang sudah disaring. Beberapa sejarawan, seperti O.W. Wolters, membaca daftar utusan ini sebagai petunjuk persaingan antara pelabuhan-pelabuhan Nusantara untuk mendapatkan pengakuan dan akses dagang dari Tiongkok. Negeri yang paling sering diterima di istana kaisar dapat menarik lebih banyak kapal. Dari sudut pandang ini, munculnya Sriwijaya sebagai pengirim utusan utama pada akhir abad ke-7 menunjukkan perubahan peta kekuatan di kawasan barat Nusantara. Nama To-lo-mo yang lenyap dari catatan dengan demikian lebih aman dipahami sebagai berakhirnya peran Tarumanagara dalam jaringan diplomasi, bukan sebagai tanggal runtuhnya kerajaan. Daftar utusan semacam ini juga tidak lengkap, karena sebagian arsip istana hilang dalam perang."
    },
    catatan: "To-lo-mo dianggap Tarumanagara karena kemiripan bunyi. Letak dan hubungan antara utusan abad ke-6 dan abad ke-7 belum pasti.",
    sumber: ["Liangshu dan Xin Tangshu, bab negeri-negeri laut selatan", "O.W. Wolters, Early Indonesian Commerce (1967)", "Sejarah Nasional Indonesia II"],
    kuis: {
      tanya: "Mengapa negeri To-lo-mo biasanya disamakan dengan Tarumanagara?",
      pilihan: ["Karena ada prasasti di Tiongkok yang menyebut Purnawarman", "Karena bunyi namanya mirip Taruma", "Karena utusannya membawa peta Jawa"],
      benar: 1,
      penjelasan: "To-lo-mo dibaca sebagai tiruan bunyi Taruma. Tidak ada keterangan lain yang menunjukkan letaknya secara pasti."
    },
    keputusan: {
      peran: "Penguasa To-lo-mo",
      situasi: "Pedagang dari Tiongkok jarang singgah di pelabuhanmu. Pelabuhan saingan di Sumatra mulai lebih dikenal di istana kaisar.",
      pilihan: [
        { id: "a", teks: "Kirim utusan dengan hadiah hasil hutan ke istana kaisar.", konsekuensi: "Namamu tercatat di istana Tiongkok, dan pedagang mendapat alasan untuk singgah.", historis: true },
        { id: "b", teks: "Tutup pelabuhan bagi pedagang asing.", konsekuensi: "Skenario alternatif: tidak ada saingan masuk, tetapi kekayaan dari perdagangan juga hilang." },
        { id: "c", teks: "Serang pelabuhan saingan di Sumatra.", konsekuensi: "Skenario alternatif: mungkin berhasil, tetapi biayanya besar dan hasilnya tidak pasti." }
      ],
      hasilHistoris: "Catatan Tiongkok mencatat utusan To-lo-mo pada 528, 535, 666, dan 669."
    }
  },
  {
    id: "evt4-012",
    judul: "Kompleks bata Batujaya di Karawang",
    tahun: "abad ke-5–8",
    mulai: 450,
    akhir: 800,
    lokasi: { nama: "Batujaya, Karawang, Jawa Barat", lat: -6.05, lng: 107.15, presisi: "situs" },
    kategori: "agama",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Candi_Blandongan.JPG/960px-Candi_Blandongan.JPG", alt: "Candi Blandongan di kompleks Batujaya", sumber: "Kandar via Wikimedia Commons · CC BY-SA 3.0" },
    ringkas: "Puluhan bangunan bata di persawahan Karawang menjadi salah satu kompleks Buddha tertua di Jawa.",
    cerita: {
      L1: "Di tengah sawah di Batujaya, Karawang, terdapat puluhan gundukan tanah yang ternyata menyimpan bangunan dari bata. Penduduk menyebutnya unur. Setelah digali, sebagian ternyata candi Buddha, seperti Candi Jiwa dan Candi Blandongan. Kompleks ini diperkirakan dibangun sejak sekitar abad ke-5 sampai ke-8, sehingga termasuk bangunan keagamaan tertua di Jawa. Tempat ini kini menjadi kawasan cagar budaya.",
      L2: "Situs Batujaya mulai diteliti pada 1984 oleh tim arkeologi Universitas Indonesia setelah ada laporan tentang gundukan bata di persawahan. Sejak itu lebih dari tiga puluh unur tercatat di sekitar Desa Segaran dan Telagajaya. Bangunannya dibuat dari bata yang direkatkan dengan lumpur dan dilapisi semacam plester kapur. Candi Jiwa berbentuk seperti bunga teratai dengan bagian atas yang membulat, tanpa tangga. Candi Blandongan lebih besar dan memiliki tangga di keempat sisinya. Di sekitar bangunan ditemukan tablet tanah liat berhias gambar Buddha dan tulisan mantra, serta pecahan tembikar, manik-manik, dan benda logam. Lapisan tanah di bawah bangunan memperlihatkan kubur dan tembikar dari budaya Buni yang lebih tua, sehingga tempat ini sudah dihuni sebelum agama Buddha datang. Letak Batujaya tidak jauh dari muara Citarum, yang dahulu lebih dekat ke garis pantai. Karena itu tempat ini mudah dicapai dari laut. Banyak ahli mengaitkan Batujaya dengan masa Tarumanagara, walaupun belum ada prasasti yang menyebut nama raja di situs ini.",
      L3: "Penanggalan Batujaya didasarkan pada beberapa sumber, yaitu pertanggalan karbon dari bahan organik di lapisan tanah, bentuk aksara pada tablet tanah liat, dan perbandingan gaya bangunan. Hasilnya tidak seragam. Sebagian hasil karbon menunjuk abad ke-5 sampai ke-7, sedangkan sebagian bangunan tampaknya diperbaiki atau ditambah sampai abad ke-10. Hasan Djafar, yang lama meneliti situs ini, berpendapat bahwa tahap awalnya sezaman dengan Tarumanagara. Pendapat ini menantang anggapan lama bahwa Tarumanagara hanya memuja dewa Hindu, karena prasasti Purnawarman memuji Wisnu. Bila Batujaya memang sezaman, maka penganut Buddha dan pemuja Wisnu hidup di wilayah yang sama. Ada pula yang menganggap bagian Buddha di Batujaya baru tumbuh setelah pengaruh Sriwijaya masuk ke Jawa bagian barat pada akhir abad ke-7. Pemugaran beberapa candi, terutama Blandongan, juga menimbulkan perdebatan. Sebagian pengamat menilai penambahan bata baru terlalu banyak sehingga bentuk aslinya sulit dibedakan. Selain itu, banyak unur belum digali karena berada di tanah milik petani. Batujaya memperlihatkan bahwa candi tidak selalu dibuat dari batu andesit seperti di Jawa Tengah. Di dataran rendah yang tidak memiliki batu, bata menjadi bahan utama. Pola ini juga terlihat di Muaro Jambi dan Trowulan pada masa kemudian. Penelitian berikutnya diharapkan dapat menjelaskan siapa yang membangun dan menyumbang kompleks ini. Sebagian unur bahkan masih dipakai sebagai tempat ziarah oleh penduduk setempat."
    },
    catatan: "Penanggalan Batujaya berasal dari karbon, bentuk aksara, dan gaya bangunan, dengan hasil yang berbeda-beda. Hubungannya dengan Tarumanagara belum didukung prasasti.",
    sumber: ["Hasan Djafar, Kompleks Percandian Batujaya (2010)", "Pusat Penelitian Arkeologi Nasional, laporan ekskavasi Batujaya", "Sejarah Nasional Indonesia II"],
    kuis: {
      tanya: "Dari bahan apa candi-candi di Batujaya dibangun?",
      pilihan: ["Batu andesit", "Bata", "Kayu jati"],
      benar: 1,
      penjelasan: "Batujaya berada di dataran rendah tanpa batu andesit, sehingga candi-candinya dibangun dari bata."
    },
    keputusan: {
      peran: "Pemimpin komunitas biksu di dekat muara Citarum",
      situasi: "Kamu ingin membangun tempat ibadah yang tahan lama, tetapi di dataran rendah ini tidak ada batu gunung. Tanah liat melimpah di sawah sekitar.",
      pilihan: [
        { id: "a", teks: "Datangkan batu andesit dari pegunungan jauh.", konsekuensi: "Skenario alternatif: bangunan kuat, tetapi biaya angkut sangat besar." },
        { id: "b", teks: "Bangun dari kayu dan bambu saja.", konsekuensi: "Skenario alternatif: cepat jadi, tetapi cepat lapuk di tanah lembap." },
        { id: "c", teks: "Cetak bata dari tanah liat setempat dan lapisi dengan plester kapur.", konsekuensi: "Bangunan bata bertahan berabad-abad di bawah gundukan tanah dan ditemukan kembali pada 1984.", historis: true }
      ],
      hasilHistoris: "Candi-candi Batujaya dibangun dari bata dan plester, lalu tertimbun menjadi unur di tengah sawah."
    }
  },
  {
    id: "evt4-013",
    judul: "Prasasti Cidanghiang memuji Purnawarman di Banten",
    tahun: "abad ke-5",
    mulai: 440,
    akhir: 500,
    lokasi: { nama: "Lebak, Munjul, Pandeglang, Banten", lat: -6.62, lng: 105.84, presisi: "situs" },
    kategori: "politik",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/6/6f/Prasasti_Munjul_%2815%29.jpg", alt: "Prasasti Cidanghiang (Munjul) di Pandeglang", sumber: "Arif Permana Putra via Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Batu bertulis di tepi Sungai Cidanghiang menunjukkan bahwa nama Purnawarman dikenal sampai Banten.",
    cerita: {
      L1: "Di tepi Sungai Cidanghiang, Pandeglang, Banten, ada batu besar dengan dua baris tulisan Sanskerta. Tulisan itu memuji Purnawarman sebagai raja yang agung dan menjadi panji bagi semua raja di dunia. Batu ini membuktikan bahwa nama Purnawarman dikenal jauh dari Bogor dan Jakarta. Karena itu wilayah pengaruh Tarumanagara diperkirakan mencapai Banten bagian selatan.",
      L2: "Prasasti Cidanghiang, yang juga disebut Prasasti Lebak atau Munjul, dilaporkan pada 1947 oleh Toebagus Roesjan, seorang pegawai kepurbakalaan. Batunya berada di dasar Sungai Cidanghiang di Desa Lebak, Kecamatan Munjul. Tulisannya hanya dua baris, tetapi disusun dalam bentuk syair yang rapi. Aksaranya Pallawa dan bentuknya mirip dengan prasasti Purnawarman lain, sehingga para ahli menganggapnya berasal dari masa yang sama. Isinya menyebut keberanian, keagungan, dan kebenaran raja, serta menyebut Purnawarman sebagai panji para penguasa dunia. Tidak ada keterangan tentang perang atau pembangunan, sehingga prasasti ini lebih mirip pernyataan kehadiran raja di daerah itu. Letaknya penting karena berada di ujung barat Pulau Jawa, tidak jauh dari Selat Sunda. Siapa pun yang menguasai daerah ini dapat mengawasi kapal yang lewat antara Jawa dan Sumatra. Prasasti ini menjadi satu-satunya prasasti Purnawarman yang ditemukan di Banten, sedangkan lima lainnya berada di sekitar Bogor dan satu di Jakarta. Tulisannya menjadi bukti bahwa juru tulis istana dikirim sampai ke daerah yang jauh dari pusat kerajaan.",
      L3: "Bagi para sejarawan, Prasasti Cidanghiang adalah salah satu dasar untuk memperkirakan luas pengaruh Tarumanagara. Jika prasasti dianggap tanda kekuasaan langsung, maka Tarumanagara membentang dari Banten sampai Bekasi. Jika prasasti hanya tanda pengakuan atau kunjungan raja, maka daerah di antaranya mungkin diperintah penguasa setempat yang mengakui Purnawarman. Pendapat kedua lebih sesuai dengan gambaran umum kerajaan awal di Asia Tenggara, yang kekuasaannya kuat di pusat dan melemah di pinggiran. Penanggalan Cidanghiang juga bergantung pada perbandingan aksara, sehingga urutannya terhadap Tugu dan Ciaruteun tidak dapat ditentukan. Ada yang menduga prasasti ini dibuat lebih akhir, setelah wilayah barat ditundukkan, tetapi itu hanya dugaan. Karena letaknya di dasar sungai, batu ini sering terendam saat air naik. Keadaan itu membuat tulisannya aus dan menyulitkan pembacaan ulang. Upaya pelestarian dilakukan dengan membangun pelindung di sekitarnya. Penemuan prasasti di tempat yang jauh dari pusat juga mengingatkan bahwa masih mungkin ada prasasti lain yang belum ditemukan di Jawa bagian barat. Setiap temuan baru dapat mengubah peta pengaruh Tarumanagara yang selama ini digambar dari tujuh batu saja. Pemilihan batu di dasar sungai juga menarik, karena tulisan itu hanya dapat dibaca dengan jelas pada musim kemarau. Sebagian peneliti menduga tempat itu dianggap suci, seperti pertemuan sungai di Ciaruteun. Dugaan ini memperlihatkan pola yang sama, yaitu raja menandai tempat-tempat air yang penting bagi penduduk."
    },
    catatan: "Prasasti tidak bertanggal. Apakah Banten dikuasai langsung atau hanya mengakui Purnawarman tidak dapat dipastikan.",
    sumber: ["Sejarah Nasional Indonesia II", "Balai Pelestarian Kebudayaan Wilayah VIII", "J.G. de Casparis, Indonesian Palaeography (1975)"],
    kuis: {
      tanya: "Apa arti penting Prasasti Cidanghiang?",
      pilihan: ["Membuktikan nama Purnawarman dikenal sampai Banten", "Mencatat kedatangan pedagang Arab", "Mencatat pembangunan Borobudur"],
      benar: 0,
      penjelasan: "Cidanghiang adalah satu-satunya prasasti Purnawarman di Banten, sehingga menunjukkan jangkauan pengaruh Tarumanagara ke ujung barat Jawa."
    },
    keputusan: {
      peran: "Utusan Purnawarman di ujung barat Jawa",
      situasi: "Penguasa setempat di tepi Cidanghiang mengakui raja, tetapi tetap ingin memerintah sendiri. Kapal-kapal lewat di Selat Sunda.",
      pilihan: [
        { id: "a", teks: "Pahat syair pujian raja di batu sungai sebagai tanda pengakuan.", konsekuensi: "Nama Purnawarman tercatat di Banten dan bertahan sampai sekarang.", historis: true },
        { id: "b", teks: "Ganti penguasa setempat dengan pejabat dari pusat.", konsekuensi: "Skenario alternatif: kekuasaan pusat lebih kuat, tetapi penduduk bisa memberontak." },
        { id: "c", teks: "Biarkan saja tanpa tanda apa pun.", konsekuensi: "Skenario alternatif: tidak ada masalah, tetapi tidak ada yang mengingat pengaruh raja di daerah ini." }
      ],
      hasilHistoris: "Sebuah syair pujian bagi Purnawarman dipahat pada batu di Sungai Cidanghiang."
    }
  },
  {
    id: "evt4-014",
    judul: "Huining menerjemahkan kitab Buddha di Holing",
    tahun: "664–667",
    mulai: 664,
    akhir: 690,
    lokasi: { nama: "Holing, pesisir utara Jawa Tengah (perkiraan)", lat: -6.75, lng: 110.75, presisi: "kawasan" },
    kategori: "agama",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/db/Four_Scenes_from_the_Life_of_the_Buddha_-_Parinirvana_-_Kushan_dynasty%2C_late_2nd_to_early_3rd_century_AD%2C_Gandhara%2C_schist_-_Freer_Gallery_of_Art_-_DSC04578.jpg/960px-Four_Scenes_from_the_Life_of_the_Buddha_-_Parinirvana_-_Kushan_dynasty%2C_late_2nd_to_early_3rd_century_AD%2C_Gandhara%2C_schist_-_Freer_Gallery_of_Art_-_DSC04578.jpg", alt: "Relief wafatnya Buddha (parinirwana) dari Gandhara", sumber: "Wikimedia Commons · domain publik" },
    ringkas: "Biksu Tiongkok Huining tinggal tiga tahun di Holing dan menerjemahkan bagian kitab Nirwana bersama biksu setempat.",
    cerita: {
      L1: "Sekitar tahun 664 seorang biksu Tiongkok bernama Huining berlayar ke Holing di Jawa. Di sana ia bertemu biksu setempat yang pandai bernama Jnanabhadra. Bersama-sama mereka menerjemahkan bagian kitab Buddha tentang wafatnya Sang Buddha. Terjemahan itu dikirim ke Tiongkok. Kisah ini menunjukkan bahwa Holing sudah menjadi tempat belajar agama Buddha pada abad ke-7.",
      L2: "Kisah Huining dicatat oleh Yijing dalam riwayat para biksu yang mencari ajaran ke negeri barat. Huining berasal dari Chengdu dan berangkat melalui laut pada pertengahan 660-an. Ia tinggal sekitar tiga tahun di Holing. Di sana ia bekerja dengan Jnanabhadra, biksu yang disebut ahli kitab-kitab Buddha. Mereka menerjemahkan bagian dari kitab Agama yang menceritakan saat-saat terakhir Buddha dan pembakaran jenazahnya. Terjemahan itu dititipkan kepada biksu muda bernama Yunqi untuk dibawa ke Tiongkok, lalu diserahkan ke istana. Yunqi kemudian kembali ke laut selatan dan tinggal di Sriwijaya. Huining sendiri melanjutkan perjalanan ke India, dan tidak ada kabar tentang kepulangannya. Kisah ini menunjukkan bahwa di Holing ada biksu setempat yang menguasai bahasa Sanskerta dan naskah-naskah Buddha. Kerja sama antara biksu asing dan setempat ini juga memperlihatkan peran Nusantara sebagai tempat persinggahan ilmu, bukan hanya tempat persinggahan kapal. Pada masa itu Holing juga mengirim utusan ke istana Tang, sehingga hubungan agama dan diplomasi berjalan bersamaan.",
      L3: "Kitab yang diterjemahkan Huining dan Jnanabhadra menarik perhatian para ahli karena isinya berbeda dari kitab Nirwana yang dikenal dalam aliran Mahayana. Yijing menyebut bahwa terjemahan itu berasal dari kitab Agama, kumpulan ajaran yang dipakai aliran-aliran awal. Karena itu sebagian peneliti menyimpulkan bahwa di Holing pada abad ke-7 berkembang aliran yang dekat dengan Hinayana, sebelum Mahayana menjadi kuat di Jawa Tengah pada masa Syailendra. Ada juga yang meragukan kesimpulan itu, karena satu kitab tidak cukup untuk menggambarkan seluruh komunitas. Letak Holing tempat Huining tinggal juga tidak pasti, sama seperti dalam kisah Ratu Sima. Nama Jnanabhadra hanya dikenal dari catatan Yijing, sehingga tidak dapat dicocokkan dengan sumber lain. Kisah ini juga memperlihatkan kesulitan menerjemahkan istilah India ke bahasa Tiongkok, karena para penerjemah harus memilih kata yang tepat untuk konsep yang belum dikenal. Kerja sama dua biksu dari latar berbeda menjadi contoh bagaimana pengetahuan agama berpindah melalui jalur laut. Tanpa catatan Yijing, keberadaan pusat belajar di Holing mungkin tidak pernah diketahui. Bagi sejarah agama Buddha di Indonesia, peristiwa ini termasuk bukti tertua tentang biksu setempat yang namanya tercatat. Kerja penerjemahan pada masa itu biasanya dilakukan berdua, satu orang membacakan teks asli dan yang lain menuliskannya dalam bahasa sasaran. Cara kerja ini juga dipakai di biara-biara besar di Tiongkok."
    },
    catatan: "Kisah Huining hanya dikenal dari catatan Yijing. Letak Holing dan aliran Buddha yang berkembang di sana masih diperdebatkan.",
    sumber: ["Yijing, Riwayat Biksu yang Mencari Ajaran ke Barat, terj. É. Chavannes (1894)", "Sejarah Nasional Indonesia II", "Kenneth R. Hall, A History of Early Southeast Asia"],
    kuis: {
      tanya: "Siapa biksu setempat yang bekerja sama dengan Huining di Holing?",
      pilihan: ["Jnanabhadra", "Gunawarman", "Sakyakirti"],
      benar: 0,
      penjelasan: "Menurut Yijing, Huining menerjemahkan bagian kitab Buddha bersama Jnanabhadra, biksu terpelajar di Holing."
    },
    keputusan: {
      peran: "Huining, biksu dari Chengdu",
      situasi: "Kamu menemukan biksu setempat yang menguasai kitab yang belum ada dalam bahasa Tiongkok. Rencanamu semula adalah langsung ke India.",
      pilihan: [
        { id: "a", teks: "Lanjutkan perjalanan ke India tanpa singgah lama.", konsekuensi: "Skenario alternatif: kamu sampai lebih cepat, tetapi kitab itu tidak diterjemahkan." },
        { id: "b", teks: "Tinggal beberapa tahun dan terjemahkan kitab itu bersama Jnanabhadra.", konsekuensi: "Terjemahan dikirim ke Tiongkok dan Holing tercatat sebagai tempat belajar agama.", historis: true },
        { id: "c", teks: "Bawa Jnanabhadra ke Tiongkok.", konsekuensi: "Skenario alternatif: penerjemahan bisa dilakukan di Tiongkok, tetapi komunitas di Holing kehilangan gurunya." }
      ],
      hasilHistoris: "Huining tinggal sekitar tiga tahun di Holing dan menerjemahkan bagian kitab Agama bersama Jnanabhadra."
    }
  },
  {
    id: "evt4-015",
    judul: "Prasasti Sojomerto menyebut Dapunta Selendra",
    tahun: "abad ke-7",
    mulai: 650,
    akhir: 720,
    lokasi: { nama: "Sojomerto, Reban, Batang, Jawa Tengah", lat: -7.03, lng: 109.88, presisi: "situs" },
    kategori: "politik",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/21/Sojomerto_inscription.jpg/960px-Sojomerto_inscription.jpg", alt: "Prasasti Sojomerto", sumber: "Nubamuba via Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Prasasti berbahasa Melayu Kuno di Batang menyebut tokoh bernama Dapunta Selendra, yang dikaitkan dengan Wangsa Syailendra.",
    cerita: {
      L1: "Di Desa Sojomerto, Batang, Jawa Tengah, ditemukan prasasti yang menyebut tokoh bernama Dapunta Selendra. Ia disebut pemuja Siwa, dan namanya disertai nama ayah, ibu, dan istrinya. Banyak ahli menduga Selendra adalah leluhur Wangsa Syailendra, keluarga raja yang kelak membangun Borobudur. Yang menarik, prasasti ini memakai bahasa Melayu Kuno, bukan bahasa Jawa Kuno.",
      L2: "Prasasti Sojomerto ditemukan di Desa Sojomerto, Kecamatan Reban, Kabupaten Batang, dan diterbitkan oleh Boechari pada 1966. Batunya berupa andesit dengan sebelas baris tulisan yang sebagian sudah aus. Aksaranya Kawi awal dan bahasanya Melayu Kuno. Prasasti ini tidak bertanggal, tetapi bentuk hurufnya menunjukkan akhir abad ke-7 atau awal abad ke-8. Isinya dimulai dengan penghormatan kepada Siwa. Kemudian disebut seorang tokoh bernama Dapunta Selendra, anak dari Santanu dan Bhadrawati, dan suami dari Sampula. Gelar Dapunta juga dipakai oleh penguasa Sriwijaya dalam Prasasti Kedukan Bukit. Boechari berpendapat bahwa Selendra adalah bentuk setempat dari kata Sailendra, yang berarti raja gunung. Jika benar, maka keluarga Syailendra berasal dari Jawa sendiri dan pada mulanya memuja Siwa sebelum beralih ke Buddha. Letak prasasti di pesisir utara Jawa Tengah juga dekat dengan daerah yang diduga sebagai Holing, sehingga keduanya sering dikaitkan. Gelar Dapunta sendiri tampaknya merupakan gelar kehormatan bagi pemimpin yang dihormati di kalangan penutur Melayu. Kehadirannya di Jawa Tengah memperlihatkan pertukaran gelar di antara kedua pulau.",
      L3: "Asal-usul Wangsa Syailendra adalah salah satu perdebatan terpanjang dalam sejarah kuno Indonesia, dan Prasasti Sojomerto menjadi bukti penting di dalamnya. G. Coedès pernah mengusulkan bahwa Syailendra berasal dari Funan di daratan Asia Tenggara, karena raja-raja Funan juga disebut raja gunung. R.C. Majumdar mengusulkan asal dari Kalinga di India. Ada pula pendapat bahwa Syailendra berasal dari Sumatra dan berkerabat dengan Sriwijaya, karena memakai bahasa Melayu Kuno dan gelar Dapunta. Boechari menolak teori asal luar dan memakai Sojomerto untuk menunjukkan bahwa Syailendra adalah keluarga Jawa yang mula-mula beragama Siwa. Pemakaian bahasa Melayu Kuno dijelaskan sebagai bahasa pergaulan yang dipakai di pesisir pada masa itu. Teorinya banyak diterima di Indonesia, tetapi tidak semua ahli setuju. Sebagian peneliti menunjukkan bahwa nama Selendra dan Sailendra tidak harus sama, dan bahwa prasasti ini tidak menyebut kata wangsa. Hubungan antara Selendra dan raja-raja Syailendra pada akhir abad ke-8 juga tidak dapat dibuktikan dengan silsilah. Karena itu Sojomerto lebih tepat dipandang sebagai petunjuk penting daripada bukti tuntas. Prasasti ini juga memperlihatkan bahwa bahasa Melayu Kuno dipakai di Jawa, tidak hanya di Sumatra, sehingga hubungan antara kedua pulau sudah erat sejak abad ke-7. Perdebatan tentang Sojomerto juga memperlihatkan bagaimana satu temuan dapat mengubah teori yang sudah lama dipegang. Pertanyaan tentang asal Syailendra karena itu tetap terbuka bagi penelitian berikutnya."
    },
    catatan: "Penyamaan Selendra dengan Sailendra diajukan Boechari dan banyak diterima, tetapi tidak semua ahli setuju. Tahun prasasti hanya perkiraan dari bentuk huruf.",
    sumber: ["Boechari, Preliminary report on the discovery of an Old Malay inscription at Sojomerto (1966)", "Boechari, Melacak Sejarah Kuno Indonesia Lewat Prasasti", "G. Coedès, The Indianized States of Southeast Asia", "Sejarah Nasional Indonesia II"],
    kuis: {
      tanya: "Bahasa apa yang dipakai dalam Prasasti Sojomerto?",
      pilihan: ["Jawa Kuno", "Melayu Kuno", "Sanskerta murni"],
      benar: 1,
      penjelasan: "Walaupun ditemukan di Jawa Tengah, Prasasti Sojomerto memakai bahasa Melayu Kuno, seperti prasasti-prasasti Sriwijaya."
    },
    keputusan: {
      peran: "Juru tulis Dapunta Selendra",
      situasi: "Tuanmu ingin nama keluarganya diingat. Kamu harus memilih bahasa untuk prasasti yang akan dibaca pedagang dan pejabat dari berbagai pulau.",
      pilihan: [
        { id: "a", teks: "Pakai bahasa Melayu Kuno yang dipahami orang di pesisir dan di Sumatra.", konsekuensi: "Prasasti dapat dibaca banyak orang, dan kelak menjadi bukti penting tentang asal keluarga Syailendra.", historis: true },
        { id: "b", teks: "Pakai bahasa Sanskerta saja seperti prasasti para raja lama.", konsekuensi: "Skenario alternatif: terdengar agung, tetapi hanya dipahami pendeta." },
        { id: "c", teks: "Jangan membuat prasasti, cukup ceritakan silsilah secara lisan.", konsekuensi: "Skenario alternatif: silsilah mungkin bertahan dalam cerita, tetapi tidak ada bukti tertulis." }
      ],
      hasilHistoris: "Prasasti Sojomerto ditulis dalam bahasa Melayu Kuno dan mencatat nama Dapunta Selendra serta keluarganya."
    }
  },
  {
    id: "evt4-016",
    judul: "Taman Sriksetra dalam Prasasti Talang Tuwo",
    tahun: "684",
    mulai: 684,
    akhir: 720,
    lokasi: { nama: "Talang Tuwo, Palembang", lat: -2.95, lng: 104.7, presisi: "situs" },
    kategori: "budaya",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/1/1a/Talang_Tuwo.jpg/960px-Talang_Tuwo.jpg", alt: "Prasasti Talang Tuwo", sumber: "Wikimedia Commons · domain publik" },
    ringkas: "Sri Jayanasa membuat taman berisi pohon buah dan kolam untuk kebaikan semua makhluk, dan mencatatnya di prasasti.",
    cerita: {
      L1: "Pada tahun 684 penguasa Sriwijaya bernama Sri Jayanasa membuat sebuah taman bernama Sriksetra. Di taman itu ditanam kelapa, pinang, aren, sagu, bambu, dan pohon buah lain. Ada juga kolam dan bendungan. Menurut Prasasti Talang Tuwo, taman itu dibuat untuk kebaikan semua makhluk. Prasasti ini juga memuat doa-doa agama Buddha. Taman itu terletak di dekat pusat Sriwijaya.",
      L2: "Prasasti Talang Tuwo ditemukan pada 1920 oleh L.C. Westenenk, residen Palembang, di daerah Talang Tuwo, sebelah barat kota. Prasasti berbentuk lempeng batu dengan empat belas baris tulisan Pallawa berbahasa Melayu Kuno. Tanggalnya tertulis lengkap, yaitu hari kedua paruh terang bulan Caitra tahun 606 Saka, atau 23 Maret 684. Isinya mencatat bahwa Dapunta Hyang Sri Jayanasa membuat taman Sriksetra. Hasil taman itu boleh dimakan oleh semua orang. Pohon-pohon yang disebut antara lain kelapa, pinang, aren, sagu, bambu, dan berbagai pohon buah. Raja juga membuat bendungan dan kolam supaya tanaman mendapat air. Setelah daftar tanaman, prasasti berisi doa yang panjang. Raja berharap semua makhluk mendapat kebahagiaan, terhindar dari penyakit, tidak kekurangan makanan, dan akhirnya mencapai pencerahan. Istilah-istilah dalam doa itu, seperti bodhicitta dan vajrasarira, berasal dari ajaran Mahayana. Talang Tuwo adalah satu-satunya prasasti Sriwijaya awal yang tidak berisi ancaman atau kutukan. Karena itu prasasti ini memberi gambaran lain tentang cara penguasa membangun nama baik.",
      L3: "Talang Tuwo sering dikutip sebagai bukti bahwa Sriwijaya sudah menganut Buddha Mahayana pada akhir abad ke-7. Sebagian ahli bahkan melihat unsur Vajrayana dalam beberapa istilahnya, sehingga ajaran itu mungkin sudah dikenal di Sumatra lebih awal dari dugaan lama. Pendapat ini tidak disepakati semua orang, karena beberapa istilah juga dipakai dalam Mahayana umum. Keterangan Yijing yang menyebut kebanyakan biksu mengikuti aliran Mulasarvastivada menambah kerumitan. Para ahli kini cenderung melihat Sriwijaya sebagai tempat berbagai aliran hidup bersama. Penamaan taman Sriksetra juga menarik. Kata itu berarti tanah yang mulia atau tanah yang berbahagia, dan juga dipakai sebagai nama kota kuno di Myanmar. Sebagian peneliti melihatnya sebagai gambaran tanah suci Buddha di dunia nyata. Penyebutan sagu, aren, dan bambu memperlihatkan pengetahuan tentang tanaman yang penting bagi kehidupan di rawa dan dataran rendah Sumatra. Karena itu prasasti ini juga dipakai dalam penelitian sejarah lingkungan dan pertanian. Ada pula yang menafsirkan taman ini sebagai bagian dari upaya raja mengatur lahan di sekitar pusat kota, bukan sekadar amal. Penggalian di Talang Tuwo belum menemukan sisa taman atau bendungan, sehingga letak dan luasnya tidak diketahui. Meski begitu, prasasti ini sangat penting karena memuat nama Jayanasa, satu-satunya nama pribadi penguasa Sriwijaya abad ke-7 yang tercatat dalam prasasti. Penanggalannya juga termasuk yang paling pasti di antara prasasti Sriwijaya."
    },
    catatan: "Tanggal prasasti dapat dipercaya. Pengaruh Vajrayana dalam doa-doanya masih diperdebatkan.",
    sumber: ["G. Coedès, Les inscriptions malaises de Çrīvijaya (1930)", "Sejarah Nasional Indonesia II", "Museum Nasional Indonesia"],
    kuis: {
      tanya: "Untuk apa taman Sriksetra dibuat menurut Prasasti Talang Tuwo?",
      pilihan: ["Untuk kebaikan semua makhluk", "Untuk tempat latihan perang", "Untuk taman pribadi raja saja"],
      benar: 0,
      penjelasan: "Prasasti Talang Tuwo (684) menyebut bahwa taman Sriksetra dibuat untuk kebaikan semua makhluk dan hasilnya boleh dinikmati semua orang."
    },
    keputusan: {
      peran: "Sri Jayanasa, penguasa Sriwijaya",
      situasi: "Kamu baru saja memperluas kekuasaan dengan perjalanan suci. Sekarang kamu ingin dikenal bukan hanya sebagai penakluk.",
      pilihan: [
        { id: "a", teks: "Buat taman berisi pohon buah dan kolam untuk semua orang, lalu catat dengan doa Buddha.", konsekuensi: "Namamu diingat sebagai penguasa yang murah hati, dan prasastinya menjadi bukti Buddha Mahayana di Sriwijaya.", historis: true },
        { id: "b", teks: "Bangun benteng besar di sekitar istana.", konsekuensi: "Skenario alternatif: istana lebih aman, tetapi rakyat merasa diawasi." },
        { id: "c", teks: "Adakan pesta besar untuk para pemimpin daerah.", konsekuensi: "Skenario alternatif: para pemimpin senang, tetapi rakyat biasa tidak merasakan manfaatnya." }
      ],
      hasilHistoris: "Sri Jayanasa membuat taman Sriksetra pada 684 dan mencatatnya dalam Prasasti Talang Tuwo."
    }
  },
  {
    id: "evt4-017",
    judul: "Sumpah setia pejabat di batu Telaga Batu",
    tahun: "akhir abad ke-7",
    mulai: 680,
    akhir: 740,
    lokasi: { nama: "Sabokingking, 3 Ilir, Palembang", lat: -2.98, lng: 104.78, presisi: "situs" },
    kategori: "politik",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/2/2c/Telaga_Batu_inscription.JPG/960px-Telaga_Batu_inscription.JPG", alt: "Prasasti Telaga Batu dengan hiasan kepala naga", sumber: "Gunawan Kartapranata via Wikimedia Commons · CC BY-SA 3.0" },
    ringkas: "Batu sumpah berkepala tujuh naga mencatat daftar panjang pejabat Sriwijaya dan kutukan bagi yang berkhianat.",
    cerita: {
      L1: "Di Palembang ditemukan batu besar yang bagian atasnya dihias tujuh kepala ular naga. Di bagian bawahnya ada pancuran kecil. Saat upacara sumpah, air disiramkan ke batu itu, mengalir melewati tulisan, lalu diminum oleh para pejabat. Tulisannya berisi kutukan bagi siapa saja yang tidak setia kepada raja. Batu ini disebut Prasasti Telaga Batu.",
      L2: "Prasasti Telaga Batu ditemukan di kawasan Sabokingking, Kelurahan 3 Ilir, Palembang, dan kini disimpan di Museum Nasional. Batunya cukup besar, dengan hiasan tujuh kepala naga di bagian atas dan cerat air di bagian bawah. Tulisannya panjang, dalam aksara Pallawa dan bahasa Melayu Kuno, tetapi tidak bertanggal. Bentuk huruf dan isinya mirip dengan prasasti Kota Kapur dan Karang Brahi, sehingga diperkirakan berasal dari akhir abad ke-7. Yang membuat prasasti ini istimewa adalah daftar orang yang terkena sumpah. Daftar itu mencakup putra raja, menteri, bupati, panglima, pejabat pengadilan, juru tulis, ahli bangunan, nakhoda kapal, pedagang, tukang cuci istana, sampai budak raja. Semuanya diancam kutukan jika berkhianat, membocorkan rahasia, atau bersekongkol dengan musuh. Daftar ini menjadi sumber terbaik tentang susunan pemerintahan Sriwijaya. Dari daftar itu terlihat bahwa kerajaan sudah memiliki pembagian tugas yang rinci, dan bahwa orang-orang yang bekerja di laut, seperti nakhoda dan pedagang, dianggap penting bagi keamanan negara. Upacara sumpah ini mungkin diulang setiap kali ada pejabat baru yang diangkat.",
      L3: "Penafsiran istilah-istilah jabatan dalam Telaga Batu menjadi pekerjaan rumit bagi para ahli epigrafi. J.G. de Casparis menerbitkan pembacaan lengkap pada 1956 dan mencoba menjelaskan setiap jabatan. Sebagian istilah berasal dari bahasa Sanskerta, seperti rajaputra dan senapati, sedangkan yang lain berasal dari bahasa Melayu, seperti puhawang untuk nakhoda. Arti sejumlah istilah masih diperdebatkan. Penempatan putra raja di urutan awal daftar orang yang mungkin berkhianat juga menarik perhatian. Sebagian sejarawan membacanya sebagai tanda bahwa perebutan takhta di dalam keluarga raja merupakan ancaman nyata. Batu ini juga dipakai dalam perdebatan tentang letak pusat Sriwijaya. Karena prasasti yang memuat daftar pejabat tingkat tinggi biasanya dipasang di dekat pusat kekuasaan, temuannya di Palembang menguatkan pendapat bahwa ibu kota awal berada di kota ini. Di sekitar Sabokingking juga ditemukan puluhan batu kecil bertuliskan kata siddhayatra, yang mungkin dipakai dalam upacara yang sama. O.W. Wolters memakai Telaga Batu untuk menjelaskan bagaimana kerajaan maritim mengikat orang-orangnya dengan sumpah, bukan hanya dengan kekuatan senjata. Sebagian ahli lain menekankan bahwa ancaman kutukan juga menunjukkan rasa tidak aman, karena kerajaan merasa perlu mengancam begitu banyak orang. Batu sumpah dengan pancuran semacam ini tidak ditemukan di tempat lain di Nusantara, sehingga bentuknya sangat khas. Hiasan tujuh kepala naga mungkin dimaksudkan sebagai penjaga sumpah, karena naga dalam banyak tradisi Asia dianggap penguasa air dan pelindung harta."
    },
    catatan: "Prasasti tidak bertanggal; akhir abad ke-7 diperkirakan dari bentuk aksara dan kemiripan dengan prasasti Sriwijaya lain. Arti beberapa jabatan belum pasti.",
    sumber: ["J.G. de Casparis, Prasasti Indonesia II (1956)", "O.W. Wolters, Early Indonesian Commerce (1967)", "Sejarah Nasional Indonesia II"],
    kuis: {
      tanya: "Mengapa Prasasti Telaga Batu penting bagi sejarah Sriwijaya?",
      pilihan: ["Memuat daftar rinci pejabat dan pekerja kerajaan", "Mencatat tahun berdirinya Sriwijaya", "Berisi peta wilayah Sriwijaya"],
      benar: 0,
      penjelasan: "Telaga Batu memuat daftar panjang orang yang terikat sumpah, dari putra raja sampai nakhoda dan pedagang, sehingga menggambarkan susunan pemerintahan Sriwijaya."
    },
    keputusan: {
      peran: "Penasihat raja Sriwijaya",
      situasi: "Kerajaan makin luas dan banyak orang bekerja untuk istana. Raja khawatir ada yang membocorkan rahasia kepada musuh.",
      pilihan: [
        { id: "a", teks: "Adakan upacara sumpah dengan air yang mengalir di batu bertulis kutukan.", konsekuensi: "Setiap pejabat terikat sumpah, dan daftar jabatan itu menjadi sumber sejarah berharga.", historis: true },
        { id: "b", teks: "Ganti semua pejabat dengan keluarga raja sendiri.", konsekuensi: "Skenario alternatif: lebih mudah dipercaya, tetapi keluarga raja juga bisa berebut takhta." },
        { id: "c", teks: "Bayar mata-mata untuk mengawasi semua pejabat.", konsekuensi: "Skenario alternatif: pengkhianat mungkin tertangkap, tetapi suasana istana penuh curiga." }
      ],
      hasilHistoris: "Sriwijaya memakai batu sumpah Telaga Batu, yang airnya diminum para pejabat sebagai tanda kesetiaan."
    }
  },
  {
    id: "evt4-018",
    judul: "Malayu menjadi bagian dari Sriwijaya",
    tahun: "sekitar 672–692",
    mulai: 672,
    akhir: 720,
    lokasi: { nama: "Tepi Batanghari, Jambi", lat: -1.6, lng: 103.62, presisi: "kawasan" },
    kategori: "politik",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/9/96/Prasasti_Karang_Berahi.jpg", alt: "Prasasti Karang Brahi", sumber: "Roby diery via Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Negeri Malayu di Jambi, yang pernah mengirim utusan sendiri ke Tiongkok, masuk ke dalam kekuasaan Sriwijaya.",
    cerita: {
      L1: "Malayu adalah negeri di tepi Sungai Batanghari, Jambi. Pada 644 negeri ini mengirim utusan sendiri ke Tiongkok. Biksu Yijing singgah di Malayu pada 672. Namun dalam tulisannya yang lebih kemudian, Yijing menyebut bahwa Malayu sudah menjadi bagian dari Sriwijaya. Prasasti Karang Brahi di hulu Batanghari, yang berisi kutukan seperti Kota Kapur, menguatkan bahwa Sriwijaya menguasai daerah ini.",
      L2: "Catatan Tiongkok menyebut utusan dari negeri Mo-lo-yu yang datang ke istana Tang pada 644 atau 645. Ini adalah penyebutan tertua nama Malayu. Pada 672 Yijing tinggal dua bulan di Malayu dalam perjalanannya ke India. Ketika kembali dan menulis catatan pada awal 690-an, ia menyebut Malayu sebagai negeri yang kini telah menjadi Shilifoshi. Kebanyakan ahli menyimpulkan bahwa antara kedua kunjungan itu Malayu ditundukkan atau bergabung dengan Sriwijaya. Bukti dari dalam negeri datang dari Prasasti Karang Brahi, yang ditemukan pada 1904 di tepi Sungai Merangin, anak Sungai Batanghari. Isinya hampir sama dengan Prasasti Kota Kapur, yaitu kutukan bagi orang yang tidak setia kepada Sriwijaya. Bagi Sriwijaya, menguasai Batanghari berarti menguasai jalan ke pedalaman Sumatra yang kaya emas dan hasil hutan. Sungai itu juga bermuara di pantai timur Sumatra, dekat jalur kapal menuju Selat Malaka. Dengan menguasai dua sungai besar, Musi dan Batanghari, Sriwijaya dapat mengatur dua jalan utama dari pedalaman ke laut.",
      L3: "Kalimat Yijing tentang Malayu yang telah menjadi Shilifoshi dibaca dengan beberapa cara. Pembacaan yang paling umum menganggapnya bukti penaklukan. Pembacaan lain menyatakan bahwa Yijing hanya menyamakan dua nama, misalnya karena Malayu menjadi bagian dari jaringan Sriwijaya tanpa perang. Prasasti Karang Brahi sendiri tidak menyebut perang, hanya sumpah setia. Pembahasan ini berkaitan dengan perdebatan tentang letak pusat Sriwijaya. Beberapa ahli, terutama sejak 1970-an, pernah mengusulkan bahwa ibu kota Sriwijaya justru berada di Jambi. Pendapat ini mendapat dukungan dari temuan kompleks Muaro Jambi yang luas, tetapi sebagian besar bangunan di sana berasal dari abad ke-9 sampai ke-13. Kebanyakan ahli kini menganggap Palembang sebagai pusat awal dan Jambi sebagai pusat penting pada masa kemudian. Nama Malayu sendiri tidak hilang. Pada abad ke-11 dan ke-13 nama itu muncul lagi sebagai kerajaan yang kuat, dan kelak menjadi nama suku bangsa dan bahasa Melayu. Dengan demikian, masuknya Malayu ke dalam Sriwijaya pada abad ke-7 tidak menghapus identitasnya. Kesinambungan nama ini menjadi salah satu contoh bagaimana identitas lokal bertahan di bawah kekuasaan yang lebih besar. Muaro Jambi kemudian menjadi kompleks percandian bata terluas di Asia Tenggara, dengan puluhan bangunan di sepanjang Batanghari. Kebesaran kompleks itu memperlihatkan bahwa daerah Malayu tetap makmur selama berabad-abad di dalam maupun di luar kekuasaan Sriwijaya."
    },
    catatan: "Waktu dan cara Malayu bergabung dengan Sriwijaya disimpulkan dari catatan Yijing dan Prasasti Karang Brahi. Tidak ada sumber yang menyebut perang secara langsung.",
    sumber: ["Yijing, Nanhai Jigui Neifa Zhuan, terj. J. Takakusu (1896)", "O.W. Wolters, Early Indonesian Commerce (1967)", "Sejarah Nasional Indonesia II"],
    kuis: {
      tanya: "Prasasti apa yang menguatkan bahwa Sriwijaya menguasai daerah hulu Batanghari?",
      pilihan: ["Prasasti Karang Brahi", "Prasasti Canggal", "Prasasti Tugu"],
      benar: 0,
      penjelasan: "Prasasti Karang Brahi di tepi Sungai Merangin berisi kutukan Sriwijaya yang mirip dengan Kota Kapur."
    },
    keputusan: {
      peran: "Penguasa Malayu di tepi Batanghari",
      situasi: "Kekuatan Sriwijaya makin besar dan kapal-kapalnya menguasai selat. Kamu harus memilih sikap terhadap tetangga yang kuat itu.",
      pilihan: [
        { id: "a", teks: "Bergabung dengan Sriwijaya dan bersumpah setia.", konsekuensi: "Malayu menjadi bagian dari Sriwijaya, tetapi namanya tetap bertahan dan kelak bangkit lagi.", historis: true },
        { id: "b", teks: "Cari bantuan dari Tiongkok untuk melawan Sriwijaya.", konsekuensi: "Skenario alternatif: Tiongkok jauh dan tidak mungkin mengirim tentara." },
        { id: "c", teks: "Pindahkan istana ke hulu sungai yang sulit dicapai.", konsekuensi: "Skenario alternatif: kamu aman, tetapi kehilangan perdagangan di pesisir." }
      ],
      hasilHistoris: "Menurut catatan Yijing, Malayu sudah menjadi bagian dari Sriwijaya pada awal 690-an."
    }
  },
  {
    id: "evt4-019",
    judul: "Prasasti Palas Pasemah dan Sriwijaya di Lampung",
    tahun: "akhir abad ke-7",
    mulai: 686,
    akhir: 740,
    lokasi: { nama: "Palas Pasemah, Lampung Selatan", lat: -5.62, lng: 105.6, presisi: "situs" },
    kategori: "politik",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/4/45/Srivijaya_Empire.svg", alt: "Peta perkiraan jangkauan Sriwijaya", sumber: "Gunawan Kartapranata via Wikimedia Commons · CC BY-SA 3.0" },
    ringkas: "Batu kutukan Sriwijaya di Lampung Selatan menunjukkan kekuasaan kerajaan itu sampai ke tepi Selat Sunda.",
    cerita: {
      L1: "Di Desa Palas Pasemah, Lampung Selatan, ditemukan batu bertulis yang isinya mirip Prasasti Kota Kapur. Batu itu berisi kutukan bagi siapa saja yang tidak setia kepada Sriwijaya. Temuan ini menunjukkan bahwa pada akhir abad ke-7 kekuasaan Sriwijaya sudah sampai ke ujung selatan Sumatra, dekat Selat Sunda. Dari sana kapal-kapal yang lewat antara Sumatra dan Jawa dapat diawasi.",
      L2: "Prasasti Palas Pasemah ditemukan di tepi Way Pisang, di Desa Palas Pasemah, Kecamatan Palas, Lampung Selatan. Batunya tidak besar, dan tulisannya terdiri atas tiga belas baris aksara Pallawa dalam bahasa Melayu Kuno. Prasasti ini tidak bertanggal, tetapi isinya hampir sama dengan Prasasti Kota Kapur dan Karang Brahi, sehingga diperkirakan dibuat pada masa yang sama. Isinya diawali dengan seruan kepada dewa-dewa penjaga, lalu kutukan bagi orang yang berkhianat, menghasut pemberontakan, atau tidak mau tunduk. Orang yang setia dijanjikan keselamatan. Letak Palas Pasemah di Lampung Selatan sangat strategis. Dari pesisir ini kapal yang melewati Selat Sunda dapat diawasi. Pada masa itu Selat Sunda menjadi jalan alternatif bagi kapal yang tidak ingin melewati Selat Malaka. Dengan menguasai kedua selat, Sriwijaya dapat mengatur hampir semua lalu lintas laut antara Samudra Hindia dan Laut Jawa. Di Lampung juga ditemukan Prasasti Bungkuk di Jabung dengan isi serupa, sehingga kehadiran Sriwijaya di daerah ini tampaknya cukup kuat.",
      L3: "Sebaran prasasti kutukan Sriwijaya di Bangka, Jambi, Palembang, dan Lampung sering dipakai untuk menggambar peta kekuasaan kerajaan itu pada akhir abad ke-7. Namun para ahli mengingatkan bahwa prasasti hanya menunjukkan titik-titik tempat sumpah dipasang, bukan batas wilayah. Daerah di antara titik-titik itu mungkin dikuasai penguasa setempat yang terikat sumpah, atau mungkin tidak terpengaruh sama sekali. Palas Pasemah juga dihubungkan dengan serangan ke Bhumi Jawa yang dicatat di Kota Kapur. Letaknya yang paling dekat dengan Jawa membuat beberapa peneliti menduga Lampung menjadi tempat berkumpulnya pasukan sebelum menyeberang. Dugaan ini menarik tetapi tidak didukung keterangan tertulis. Penelitian arkeologi di Lampung masih terbatas dibandingkan Palembang dan Jambi, sehingga belum banyak temuan permukiman dari masa Sriwijaya di sana. Prasasti ini juga menjadi bahan bagi sejarah lokal Lampung, yang ingin menunjukkan bahwa daerahnya sudah menjadi bagian dari jaringan besar sejak abad ke-7. Hal itu benar, tetapi bentuk hubungan antara penguasa setempat dan Sriwijaya tidak diketahui secara rinci. Hubungan itu mungkin berubah-ubah dari satu generasi ke generasi berikutnya. Lampung juga dikenal sebagai penghasil lada pada masa yang jauh kemudian, tetapi tidak ada bukti bahwa lada sudah menjadi hasil penting pada abad ke-7. Daya tarik daerah ini pada masa Sriwijaya lebih mungkin terletak pada letaknya di tepi selat dan pada hasil hutan dari pedalaman. Batu sumpah di Palas Pasemah dengan demikian menandai kepentingan Sriwijaya terhadap jalur laut, bukan hanya terhadap tanahnya."
    },
    catatan: "Prasasti tidak bertanggal; perkiraannya didasarkan pada kemiripan dengan Kota Kapur. Peta kekuasaan Sriwijaya yang digambar dari sebaran prasasti hanya perkiraan kasar.",
    sumber: ["Boechari, Melacak Sejarah Kuno Indonesia Lewat Prasasti", "Sejarah Nasional Indonesia II", "Museum Negeri Lampung"],
    kuis: {
      tanya: "Selat mana yang dapat diawasi dari daerah Palas Pasemah?",
      pilihan: ["Selat Sunda", "Selat Makassar", "Selat Bali"],
      benar: 0,
      penjelasan: "Palas Pasemah berada di Lampung Selatan, dekat Selat Sunda yang menjadi jalur kapal antara Sumatra dan Jawa."
    },
    keputusan: {
      peran: "Penguasa setempat di Lampung Selatan",
      situasi: "Utusan Sriwijaya datang membawa batu bertulis dan meminta kamu bersumpah setia. Kapal-kapal Sriwijaya terlihat di Selat Sunda.",
      pilihan: [
        { id: "a", teks: "Terima sumpah dan biarkan batu itu dipasang di tepi sungai.", konsekuensi: "Daerahmu masuk ke jaringan Sriwijaya dan mendapat perlindungan.", historis: true },
        { id: "b", teks: "Tolak dan siapkan perlawanan.", konsekuensi: "Skenario alternatif: kamu mempertahankan kebebasan, tetapi menghadapi kekuatan laut yang besar." },
        { id: "c", teks: "Mengungsi ke Jawa.", konsekuensi: "Skenario alternatif: kamu selamat, tetapi kehilangan tanah dan pengikut." }
      ],
      hasilHistoris: "Sriwijaya memasang Prasasti Palas Pasemah, dan daerah itu tercatat sebagai bagian dari jaringan kekuasaannya."
    }
  },
  {
    id: "evt4-020",
    judul: "Perahu kuno Punjulharjo di Rembang",
    tahun: "abad ke-7–8",
    mulai: 660,
    akhir: 790,
    lokasi: { nama: "Punjulharjo, Rembang, Jawa Tengah", lat: -6.67, lng: 111.41, presisi: "situs" },
    kategori: "perdagangan",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/08/Perahu_Punjulharjo.jpg/960px-Perahu_Punjulharjo.jpg", alt: "Sisa perahu kuno Punjulharjo", sumber: "Purnawibawa via Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Perahu kayu berusia lebih dari seribu tahun ditemukan utuh di tambak garam Rembang.",
    cerita: {
      L1: "Pada 2008 warga Desa Punjulharjo, Rembang, sedang menggali tambak garam. Mereka menemukan papan-papan kayu yang ternyata bagian dari perahu kuno. Setelah diteliti, perahu itu diperkirakan berasal dari abad ke-7 atau ke-8. Panjangnya sekitar 15 meter. Perahu ini termasuk perahu kuno paling utuh yang pernah ditemukan di Asia Tenggara. Kini perahu itu dilindungi di tempat penemuannya.",
      L2: "Perahu Punjulharjo ditemukan tidak jauh dari garis pantai sekarang, terkubur lumpur yang menjaganya dari kerusakan. Panjangnya sekitar 15 meter dan lebarnya sekitar 4,6 meter. Papan-papannya disambung dengan pasak kayu dan diikat dengan tali ijuk melalui tonjolan papan yang disebut tambuku. Teknik ini dikenal sebagai teknik papan ikat dan kupingan pengikat, khas perahu Asia Tenggara sebelum paku besi dipakai luas. Pertanggalan karbon pada kayu dan tali menunjukkan usia antara akhir abad ke-7 dan akhir abad ke-8. Di dalam perahu ditemukan pecahan tembikar, tulang hewan, sisa tali, dan benda lain, tetapi tidak ditemukan muatan dagang yang besar. Karena itu sebagian peneliti menduga perahu ini dipakai untuk pelayaran pesisir, mengangkut barang dari satu pelabuhan ke pelabuhan lain di pantai utara Jawa. Perahu ini dibiarkan di tempat penemuannya dan dilindungi bangunan beratap, supaya kayunya tidak rusak karena perubahan suhu dan kelembapan. Penemuan ini memberikan bukti nyata tentang teknologi perahu Nusantara pada masa Kalingga dan awal Mataram Kuno.",
      L3: "Sebelum Punjulharjo, pengetahuan tentang perahu Nusantara abad ke-7 dan ke-8 sebagian besar berasal dari relief candi, terutama Borobudur, dan dari sisa papan yang tidak utuh di Sumatra. Penemuan ini memungkinkan para arkeolog, termasuk Pierre-Yves Manguin, memeriksa langsung teknik papan ikat yang selama ini hanya dikenal dari potongan kecil. Manguin dan peneliti lain berpendapat bahwa teknik ini dipakai luas di Asia Tenggara dari awal Masehi sampai sekitar abad ke-13. Ada perbedaan pendapat tentang fungsi perahu. Sebagian peneliti menganggapnya perahu dagang pesisir, sebagian lain menduga perahu penangkap ikan atau pengangkut garam. Tidak adanya muatan besar membuat pertanyaan ini sulit dijawab. Kondisi kayu yang basah juga menimbulkan masalah pelestarian. Kayu kuno yang lama terendam bisa retak dan menyusut jika mengering terlalu cepat. Para ahli konservasi terus mencari cara terbaik untuk menjaganya, dan perdebatan tentang perlunya pengangkatan atau tetap di tempat masih berlangsung. Bagi sejarah maritim Indonesia, Punjulharjo menjadi bukti bahwa masyarakat pesisir Jawa sudah memiliki kemampuan membuat perahu besar jauh sebelum datangnya kapal-kapal Eropa. Temuan ini juga mengingatkan bahwa banyak sumber sejarah masih tersembunyi di bawah tambak, sawah, dan lumpur pesisir. Perahu ini juga memperkaya pengetahuan tentang pelabuhan-pelabuhan pantai utara Jawa sebelum masa Majapahit, yang selama ini lebih dikenal dari catatan asing daripada dari benda nyata."
    },
    catatan: "Pertanggalan berasal dari uji karbon dan menunjukkan rentang akhir abad ke-7 sampai akhir abad ke-8. Fungsi perahu belum dapat dipastikan.",
    sumber: ["Balai Arkeologi Yogyakarta, laporan penelitian perahu Punjulharjo", "Pierre-Yves Manguin, The Southeast Asian Ship: An Historical Approach (1980)", "Kementerian Pendidikan dan Kebudayaan, Cagar Budaya Nasional"],
    kuis: {
      tanya: "Bagaimana papan-papan perahu Punjulharjo disambung?",
      pilihan: ["Dengan paku besi", "Dengan pasak kayu dan tali ijuk", "Dengan lem dari getah karet"],
      benar: 1,
      penjelasan: "Perahu Punjulharjo memakai teknik papan ikat: papan disambung dengan pasak kayu dan diikat tali ijuk melalui tonjolan papan."
    },
    keputusan: {
      peran: "Kepala tim arkeolog di Punjulharjo",
      situasi: "Perahu kuno yang hampir utuh baru saja ditemukan di tambak garam. Kayunya basah dan bisa rusak jika dibiarkan kering.",
      pilihan: [
        { id: "a", teks: "Angkat perahu dan pindahkan ke museum di kota besar.", konsekuensi: "Skenario alternatif: lebih banyak orang bisa melihatnya, tetapi risiko kayu patah saat dipindahkan sangat besar." },
        { id: "b", teks: "Biarkan di tempat dan bangun pelindung di atasnya.", konsekuensi: "Perahu tetap di lokasi penemuan dan dapat dikunjungi, walaupun pelestariannya tetap menjadi tantangan.", historis: true },
        { id: "c", teks: "Kubur kembali agar tetap terlindung lumpur.", konsekuensi: "Skenario alternatif: kayu aman, tetapi tidak ada yang dapat meneliti atau melihatnya." }
      ],
      hasilHistoris: "Perahu Punjulharjo dibiarkan di tempat penemuannya dan dilindungi bangunan beratap."
    }
  },
  {
    id: "evt4-021",
    judul: "Prasasti Tuk Mas memuji mata air seperti Sungai Gangga",
    tahun: "sekitar 650",
    mulai: 630,
    akhir: 700,
    lokasi: { nama: "Dakawu, Lebak, Grabag, Magelang", lat: -7.37, lng: 110.33, presisi: "situs" },
    kategori: "agama",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/5/59/Gunung_Merbabu_view.jpg/960px-Gunung_Merbabu_view.jpg", alt: "Gunung Merbabu, tempat mata air Tuk Mas berada", sumber: "Win.ther story via Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Prasasti Sanskerta tertua di Jawa Tengah memuji mata air suci dan dihiasi lambang-lambang dewa.",
    cerita: {
      L1: "Di lereng Gunung Merbabu, di Dusun Dakawu, Magelang, ada batu bertulis di dekat mata air. Tulisannya memuji mata air itu, yang airnya jernih dan suci seperti Sungai Gangga di India. Di batu itu juga dipahat gambar trisula, kendi, kapak, kerang, cakra, dan bunga teratai. Prasasti Tuk Mas dianggap sebagai prasasti tertua di Jawa Tengah.",
      L2: "Prasasti Tuk Mas dipahat langsung pada batu alam di dekat sumber air, sehingga tidak pernah dipindahkan. Tulisannya hanya beberapa baris dalam aksara Pallawa dan bahasa Sanskerta. Isinya menyatakan bahwa mata air yang keluar dari gunung itu sejuk, jernih, dan bermanfaat, serupa dengan Sungai Gangga yang suci. Prasasti tidak bertanggal, tetapi bentuk hurufnya lebih muda dari prasasti Purnawarman dan lebih tua dari Prasasti Canggal, sehingga diperkirakan berasal dari pertengahan abad ke-7. Gambar-gambar yang dipahat di sekelilingnya, seperti trisula, kendi, kapak, kerang, cakra, dan teratai, adalah lambang dewa-dewa Hindu. Trisula biasanya dikaitkan dengan Siwa, sedangkan cakra dan kerang dengan Wisnu. Pemujaan mata air dan sungai sangat penting dalam kehidupan petani. Mata air memberi air untuk sawah dan minum, sehingga tempatnya dianggap suci. Dengan menyamakan mata air setempat dengan Gangga, para pendeta menghubungkan tempat suci di Jawa dengan geografi suci India. Kebiasaan ini juga terlihat di Prasasti Tugu, yang memakai nama sungai India untuk saluran di Jawa.",
      L3: "Prasasti Tuk Mas penting karena menunjukkan bahwa agama Hindu dengan bahasa Sanskerta sudah hadir di pedalaman Jawa Tengah sebelum masa Sanjaya. Sebelumnya, bukti tertulis di Jawa hanya ditemukan di bagian barat. Hal ini membuat para ahli berpendapat bahwa tradisi tulis menyebar ke timur antara abad ke-5 dan ke-7. Penanggalan pertengahan abad ke-7 berasal dari analisis aksara, terutama oleh J.G. de Casparis, dan masih dapat bergeser beberapa puluh tahun. Ada juga perdebatan apakah lambang-lambang di batu itu dipahat bersamaan dengan tulisan atau ditambahkan kemudian. Sebagian lambang memang tampak dibuat dengan gaya yang sedikit berbeda. Letak Tuk Mas di lereng Merbabu juga dekat dengan dataran Kedu, wilayah yang kelak menjadi pusat Mataram Kuno. Karena itu prasasti ini sering dianggap penanda awal tumbuhnya pusat-pusat keagamaan di daerah tersebut. Mata air Tuk Mas sampai sekarang masih dipakai penduduk, sehingga situs ini menjadi contoh tempat suci kuno yang tetap berfungsi dalam kehidupan sehari-hari. Hal itu juga menjadi tantangan pelestarian, karena batu prasasti terus terkena air dan lumut. Kebiasaan menghormati mata air juga bertahan dalam berbagai tradisi Jawa sampai masa modern. Lambang-lambang yang dipahat di sekeliling tulisan juga memperlihatkan bahwa para pendeta ingin pesan itu dipahami tanpa harus bisa membaca. Petani yang tidak mengenal aksara tetap dapat mengenali tanda dewa dan menghormati tempat itu."
    },
    catatan: "Prasasti tidak bertanggal. Pertengahan abad ke-7 adalah perkiraan dari bentuk aksara.",
    sumber: ["J.G. de Casparis, Indonesian Palaeography (1975)", "Sejarah Nasional Indonesia II", "Balai Pelestarian Kebudayaan Wilayah X"],
    kuis: {
      tanya: "Mata air di Tuk Mas disamakan dengan sungai apa?",
      pilihan: ["Sungai Nil", "Sungai Gangga", "Sungai Mekong"],
      benar: 1,
      penjelasan: "Prasasti Tuk Mas memuji mata air di lereng Merbabu yang airnya suci seperti Sungai Gangga."
    },
    keputusan: {
      peran: "Pendeta di lereng Merbabu",
      situasi: "Penduduk desa bergantung pada mata air di lereng gunung. Kamu ingin mata air itu dijaga dan dihormati.",
      pilihan: [
        { id: "a", teks: "Pahat tulisan yang menyamakan mata air dengan Gangga dan tambahkan lambang dewa.", konsekuensi: "Mata air dianggap suci dan dijaga, dan prasastinya menjadi yang tertua di Jawa Tengah.", historis: true },
        { id: "b", teks: "Bangun pagar dan larang orang mengambil air.", konsekuensi: "Skenario alternatif: air terjaga, tetapi sawah dan penduduk kekurangan air." },
        { id: "c", teks: "Biarkan mata air tanpa tanda.", konsekuensi: "Skenario alternatif: tidak ada perubahan, tetapi mata air bisa rusak karena tidak ada yang menjaganya." }
      ],
      hasilHistoris: "Prasasti Tuk Mas dipahat di dekat mata air dan menyamakan airnya dengan Sungai Gangga."
    }
  },
  {
    id: "evt4-022",
    judul: "Prasasti Plumpungan menetapkan desa Hampra",
    tahun: "750",
    mulai: 750,
    akhir: 790,
    lokasi: { nama: "Plumpungan, Kauman Kidul, Salatiga", lat: -7.35, lng: 110.51, presisi: "situs" },
    kategori: "politik",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d8/Plumpungan_Inscription_%2812%29.jpg/960px-Plumpungan_Inscription_%2812%29.jpg", alt: "Prasasti Plumpungan di Salatiga", sumber: "Fandy Aprianto Rohman via Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Prasasti bertanggal 750 mencatat pemberian status istimewa kepada desa Hampra dan kini menjadi dasar hari jadi Kota Salatiga.",
    cerita: {
      L1: "Di Salatiga, Jawa Tengah, ada batu besar bertulis yang disebut Prasasti Plumpungan. Prasasti ini mencatat bahwa pada tahun 750 desa bernama Hampra diberi status istimewa oleh seorang penguasa bernama Bhanu. Desa itu dibebaskan dari kewajiban tertentu dan diminta merawat tempat suci. Kota Salatiga sekarang memakai tanggal dalam prasasti ini sebagai hari jadinya.",
      L2: "Prasasti Plumpungan dipahat pada batu andesit besar di Dukuh Plumpungan, Kelurahan Kauman Kidul, Salatiga. Tulisannya memakai aksara Kawi awal. Isinya mencatat penetapan desa Hampra sebagai daerah perdikan, yaitu desa yang dibebaskan dari sebagian pajak dan kewajiban kepada penguasa, dengan syarat tertentu. Penetapan ini dilakukan oleh seorang tokoh bernama Bhanu. Prasasti ini memuat tanggal dalam tahun Saka yang biasanya disamakan dengan tahun 750 Masehi. Penetapan desa perdikan merupakan cara penguasa memberi penghargaan sekaligus memastikan tempat suci dirawat. Kebiasaan ini kelak menjadi sangat umum pada masa Mataram Kuno, dan dikenal sebagai sima. Plumpungan termasuk contoh awalnya. Pemerintah Kota Salatiga menetapkan 24 Juli 750 sebagai hari jadi kota berdasarkan tafsiran tanggal prasasti ini. Batu prasasti kini dilindungi dalam sebuah cungkup dan menjadi tujuan wisata sejarah. Letak Salatiga di antara Gunung Merbabu dan Telomoyo juga memperlihatkan bahwa kawasan pedalaman Jawa Tengah sudah memiliki desa-desa yang teratur pada pertengahan abad ke-8. Batu itu berukuran besar sehingga tidak mudah dipindahkan dari tempat aslinya.",
      L3: "Pembacaan Prasasti Plumpungan tidak sepenuhnya disepakati. Sebagian kata sudah aus, sehingga ada beberapa versi terjemahan. Penetapan tanggal 24 Juli 750 sebagai hari jadi Salatiga juga berasal dari perhitungan kalender yang dilakukan berdasarkan unsur penanggalan dalam prasasti. Perhitungan semacam ini bisa berbeda tergantung metode yang dipakai. Tokoh Bhanu tidak dikenal dari prasasti lain. Ada yang menduga ia seorang penguasa daerah di bawah raja Mataram Kuno, dan ada pula yang menganggapnya raja kecil yang berdiri sendiri. Pertanyaan ini penting karena berkaitan dengan luas kekuasaan Sanjaya dan penerusnya pada pertengahan abad ke-8. Prasasti ini juga dipakai dalam pembahasan tentang asal-usul sistem sima. Para ahli seperti Boechari menunjukkan bahwa penetapan desa perdikan memperlihatkan hubungan timbal balik antara penguasa, pendeta, dan desa. Penguasa mendapat dukungan agama, pendeta mendapat penghasilan untuk tempat suci, dan desa mendapat keringanan pajak. Hubungan semacam ini menjadi dasar ekonomi kerajaan-kerajaan Jawa selama berabad-abad. Penggunaan prasasti kuno sebagai dasar hari jadi kota juga memperlihatkan bagaimana sejarah lama dipakai untuk membangun identitas daerah pada masa kini. Penetapan sima pada masa kemudian biasanya disertai upacara yang rumit, dengan saksi dari desa-desa tetangga, pemotongan hewan, dan kutukan bagi siapa saja yang melanggar. Plumpungan belum memuat rincian sebanyak itu, sehingga para ahli melihatnya sebagai bentuk awal yang lebih sederhana. Perbandingan ini membantu menelusuri bagaimana tata cara penetapan tanah berkembang dari abad ke-8 sampai abad ke-10."
    },
    catatan: "Bacaan prasasti dan perhitungan tanggal 24 Juli 750 masih diperdebatkan. Kedudukan tokoh Bhanu tidak diketahui.",
    sumber: ["Sejarah Nasional Indonesia II", "Boechari, Melacak Sejarah Kuno Indonesia Lewat Prasasti", "Pemerintah Kota Salatiga, sejarah hari jadi kota"],
    kuis: {
      tanya: "Apa yang ditetapkan dalam Prasasti Plumpungan?",
      pilihan: ["Desa Hampra menjadi desa perdikan", "Salatiga menjadi ibu kota kerajaan", "Pembangunan Candi Borobudur"],
      benar: 0,
      penjelasan: "Prasasti Plumpungan mencatat penetapan desa Hampra sebagai desa perdikan, yaitu desa dengan keringanan pajak."
    },
    keputusan: {
      peran: "Bhanu, penguasa di sekitar Hampra",
      situasi: "Tempat suci di desa Hampra perlu dirawat, tetapi penduduk desa terbebani pajak dan kewajiban kerja.",
      pilihan: [
        { id: "a", teks: "Tetapkan desa sebagai perdikan, bebaskan dari sebagian pajak, dan wajibkan merawat tempat suci.", konsekuensi: "Tempat suci terawat, desa lebih makmur, dan prasastinya kelak menjadi hari jadi Salatiga.", historis: true },
        { id: "b", teks: "Naikkan pajak untuk membayar penjaga tempat suci.", konsekuensi: "Skenario alternatif: tempat suci terawat, tetapi penduduk makin miskin." },
        { id: "c", teks: "Biarkan tempat suci terbengkalai.", konsekuensi: "Skenario alternatif: pajak tetap, tetapi dukungan pendeta dan dewa hilang." }
      ],
      hasilHistoris: "Desa Hampra ditetapkan sebagai desa perdikan dalam Prasasti Plumpungan."
    }
  },
  {
    id: "evt4-023",
    judul: "Raja Gajayana membuat arca Agastya di Kanjuruhan",
    tahun: "760",
    mulai: 760,
    akhir: 800,
    lokasi: { nama: "Dinoyo, Malang, Jawa Timur", lat: -7.94, lng: 112.61, presisi: "situs" },
    kategori: "agama",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/41/Prasasti_Dinoyo_Kanjuruhan.jpg/960px-Prasasti_Dinoyo_Kanjuruhan.jpg", alt: "Prasasti Dinoyo", sumber: "Sastrawan via Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Prasasti Dinoyo mencatat Raja Gajayana mengganti arca Agastya dari kayu dengan arca batu hitam.",
    cerita: {
      L1: "Di Dinoyo, Malang, ditemukan prasasti dari tahun 760. Prasasti itu bercerita tentang Raja Gajayana dari kerajaan Kanjuruhan. Ia membangun tempat suci untuk Resi Agastya, seorang tokoh suci dalam agama Hindu. Arca Agastya yang semula dibuat dari kayu cendana diganti dengan arca batu hitam yang lebih tahan lama. Prasasti ini adalah prasasti tertua di Jawa Timur.",
      L2: "Prasasti Dinoyo ditulis dalam bahasa Sanskerta dengan aksara Kawi. Tanggalnya ditulis dengan sandi angka yang menunjuk tahun 682 Saka, atau 760 Masehi. Isinya menceritakan Raja Dewasimha, yang memerintah di Kanjuruhan, dan putranya Limwa, yang kemudian bergelar Gajayana. Gajayana dikenal sebagai raja yang menghormati para resi. Ia memerintahkan pembuatan arca Agastya dari batu hitam untuk menggantikan arca kayu cendana yang dibuat leluhurnya, mungkin karena arca kayu itu sudah rusak. Ia juga memberikan tanah, ternak, dan pelayan kepada para pendeta untuk merawat tempat suci tersebut. Agastya adalah resi yang dalam tradisi India selatan dianggap membawa ajaran Weda ke selatan. Pemujaan kepadanya juga ditemukan di beberapa tempat di Jawa. Candi Badut di dekat Dinoyo sering dikaitkan dengan tempat suci yang disebut dalam prasasti, walaupun hubungan itu masih dugaan. Prasasti ini menunjukkan bahwa di Jawa Timur sudah ada kerajaan dengan tradisi tulis Sanskerta pada pertengahan abad ke-8, sebelum pusat Mataram Kuno pindah ke timur pada abad ke-10.",
      L3: "Prasasti Dinoyo ditemukan dalam beberapa pecahan. Sebagian ditemukan pada awal abad ke-20, dan sebagian lain baru ditemukan kemudian, sehingga pembacaan lengkapnya membutuhkan waktu. Penafsiran sandi angka nayana vasu rasa, yang berarti dua, delapan, dan enam dibaca terbalik menjadi 682, kini diterima luas. Hubungan Kanjuruhan dengan kerajaan di Jawa Tengah diperdebatkan. Sebagian ahli menduga Kanjuruhan adalah kerajaan yang berdiri sendiri. Sebagian lain menganggapnya terhubung dengan keluarga Sanjaya, karena kedua prasasti sama-sama memuja dewa Hindu dan berasal dari masa yang berdekatan. Ada pula yang mengaitkan Kanjuruhan dengan nama Kanuruhan yang muncul dalam prasasti-prasasti Jawa Timur abad ke-10 sebagai gelar pejabat. Candi Badut sendiri diperkirakan dibangun pada abad ke-8, tetapi pemugarannya pada 1920-an menunjukkan bahwa sebagian bangunan mungkin diperbaiki pada masa kemudian. Di dalam candi ditemukan lingga dan yoni, sementara arca Agastya yang disebut prasasti tidak ditemukan di tempat itu. Kabupaten Malang menetapkan hari jadinya pada 28 November 760 dengan berpegang pada prasasti ini. Prasasti Dinoyo memperlihatkan bahwa lembah di antara Gunung Arjuno, Kawi, dan Semeru sudah menjadi pusat permukiman dan keagamaan jauh sebelum Singhasari. Pemujaan Agastya juga terlihat di candi-candi Jawa Tengah, misalnya pada arca Agastya di relung candi Siwa Prambanan. Kesamaan ini menunjukkan bahwa tradisi pemujaan yang sama dikenal di kedua daerah, walaupun hubungan politiknya belum jelas."
    },
    catatan: "Hubungan Kanjuruhan dengan Mataram Kuno dan kaitan Candi Badut dengan prasasti belum dapat dipastikan.",
    sumber: ["Museum Mpu Purwa, Malang", "Sejarah Nasional Indonesia II", "Museum Nasional Indonesia"],
    kuis: {
      tanya: "Arca siapa yang dibuat Raja Gajayana menurut Prasasti Dinoyo?",
      pilihan: ["Arca Agastya", "Arca Buddha", "Arca Ganesha"],
      benar: 0,
      penjelasan: "Prasasti Dinoyo (760) mencatat Gajayana membuat arca Agastya dari batu hitam untuk menggantikan arca kayu cendana."
    },
    keputusan: {
      peran: "Gajayana, raja Kanjuruhan",
      situasi: "Arca Agastya dari kayu cendana yang dibuat leluhurmu sudah rapuh. Para resi berharap tempat suci itu tetap dihormati.",
      pilihan: [
        { id: "a", teks: "Perbaiki arca kayu dengan cat dan ukiran baru.", konsekuensi: "Skenario alternatif: arca tampak baru, tetapi akan rusak lagi dalam beberapa tahun." },
        { id: "b", teks: "Buat arca baru dari batu hitam dan beri tanah serta ternak kepada para pendeta.", konsekuensi: "Tempat suci lebih kokoh, para pendeta terjamin, dan prasastinya menjadi bukti tertua di Jawa Timur.", historis: true },
        { id: "c", teks: "Pindahkan pemujaan ke kuil lain yang lebih besar.", konsekuensi: "Skenario alternatif: pemujaan berlanjut, tetapi tempat suci leluhur ditinggalkan." }
      ],
      hasilHistoris: "Gajayana mengganti arca Agastya dari kayu cendana dengan arca batu hitam pada 760."
    }
  },
  {
    id: "evt4-024",
    judul: "Armada dari Jawa menyerang pesisir Champa",
    tahun: "774 dan 787",
    mulai: 774,
    akhir: 800,
    lokasi: { nama: "Po Nagar, Nha Trang, Vietnam", lat: 12.27, lng: 109.2, presisi: "situs" },
    kategori: "perang",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/0/03/Champa_Po_Nagar_Nha_Trang.jpg/960px-Champa_Po_Nagar_Nha_Trang.jpg", alt: "Kuil Po Nagar di Nha Trang", sumber: "Petr & Bara Ruzicka via Wikimedia Commons · CC BY 2.0" },
    ringkas: "Prasasti Champa mencatat serangan pasukan dari seberang laut, yang pada 787 disebut sebagai tentara Jawa.",
    cerita: {
      L1: "Di pesisir Vietnam bagian tengah dahulu ada kerajaan bernama Champa. Prasasti-prasasti Champa mencatat bahwa pada tahun 774 kapal-kapal dari negeri asing datang menyerang kuil Po Nagar di Nha Trang dan membawa lari lingga suci. Pada tahun 787 serangan lain dilakukan oleh pasukan yang disebut datang dari Jawa. Mereka membakar sebuah kuil di daerah Panduranga.",
      L2: "Prasasti dari Po Nagar, yang dipahat atas perintah Raja Satyavarman, menggambarkan penyerang tahun 774 sebagai orang-orang berkulit gelap dan bertubuh kurus dari negeri lain, yang datang dengan kapal dan bengis seperti maut. Mereka merusak kuil, mengambil lingga yang dihiasi permata, lalu melarikan diri ke laut. Raja Satyavarman mengejar mereka dengan kapal dan mengalahkan mereka dalam pertempuran laut, tetapi lingga itu hilang dan kemudian diganti dengan yang baru. Serangan kedua pada 787 dicatat dalam prasasti Raja Indravarman I. Prasasti ini secara jelas menyebut pasukan dari Jawa yang datang dengan kapal dan membakar kuil Bhadradhipatisvara di daerah Panduranga, sekitar Phan Rang sekarang. Kuil itu kemudian dibangun kembali. Kedua serangan ini terjadi pada masa ketika Wangsa Syailendra sedang naik di Jawa dan Sriwijaya menguasai Selat Malaka. Peristiwa ini menunjukkan bahwa kekuatan laut dari Nusantara mampu menjangkau daratan Asia Tenggara. Serangan semacam ini mungkin bertujuan merampas harta kuil, menunjukkan kekuatan, atau memaksa penguasa setempat mengakui kekuasaan penyerang.",
      L3: "Identitas para penyerang menjadi bahan perdebatan. Prasasti tahun 787 menyebut tentara Jawa, sehingga banyak ahli menghubungkannya dengan Syailendra. Namun kata Jawa dalam prasasti Champa bisa saja dipakai untuk orang dari Nusantara pada umumnya, termasuk Sumatra. Karena itu sebagian peneliti menduga penyerangnya adalah pasukan Sriwijaya atau gabungan keduanya. Penyerang tahun 774 tidak disebut berasal dari mana, sehingga anggapan bahwa mereka juga dari Jawa hanya berdasar kemiripan peristiwa. G. Coedès menghubungkan serangan-serangan ini dengan perluasan pengaruh Syailendra ke daratan Asia Tenggara, yang juga terlihat dalam Prasasti Ligor tahun 775. Pendapat ini menarik tetapi bergantung pada anggapan bahwa Syailendra dan Sriwijaya bergerak bersama, yang juga masih diperdebatkan. Ada pula teori bahwa serangan ini berkaitan dengan bajak laut yang tidak terkait dengan kerajaan mana pun. Kisah serangan Jawa juga sering dikaitkan dengan cerita dari catatan Arab tentang raja Zabaj yang menyerang Khmer, tetapi cerita itu ditulis jauh kemudian dan bercampur legenda. Kuil Po Nagar di Nha Trang masih berdiri dan dipakai untuk pemujaan sampai sekarang, meskipun bangunan yang tersisa sebagian besar berasal dari abad-abad sesudah serangan itu. Peristiwa ini mengingatkan bahwa hubungan antara Nusantara dan daratan Asia Tenggara tidak selalu damai. Perdagangan, pernikahan, dan peperangan berjalan bersama di jalur laut yang sama. Sumber Champa ini menjadi salah satu dari sedikit catatan luar tentang kekuatan laut Jawa pada abad ke-8."
    },
    catatan: "Prasasti 787 menyebut tentara Jawa, tetapi istilah itu mungkin dipakai untuk orang Nusantara pada umumnya. Asal penyerang tahun 774 tidak disebut.",
    sumber: ["R.C. Majumdar, Champa: History and Culture of an Indian Colonial Kingdom in the Far East (1927)", "G. Coedès, The Indianized States of Southeast Asia", "Sejarah Nasional Indonesia II"],
    kuis: {
      tanya: "Kuil apa di Nha Trang yang diserang pada 774?",
      pilihan: ["Po Nagar", "Angkor Wat", "My Son"],
      benar: 0,
      penjelasan: "Prasasti Champa mencatat bahwa pada 774 penyerang dari seberang laut merusak kuil Po Nagar di Nha Trang dan mengambil lingga sucinya."
    },
    keputusan: {
      peran: "Satyavarman, raja Champa",
      situasi: "Kapal-kapal asing baru saja merampas lingga suci dari kuil Po Nagar dan berlayar pergi. Rakyat menunggu tindakanmu.",
      pilihan: [
        { id: "a", teks: "Kejar penyerang dengan kapal dan bangun kembali kuil.", konsekuensi: "Penyerang dikalahkan di laut, walaupun lingga yang dicuri tidak kembali, dan kuil dipulihkan dengan lingga baru.", historis: true },
        { id: "b", teks: "Kirim utusan untuk berdamai dengan negeri penyerang.", konsekuensi: "Skenario alternatif: perang dihindari, tetapi rakyat menganggap raja lemah." },
        { id: "c", teks: "Pindahkan kuil ke pedalaman yang jauh dari laut.", konsekuensi: "Skenario alternatif: kuil lebih aman, tetapi jauh dari pusat perdagangan dan penduduk." }
      ],
      hasilHistoris: "Satyavarman mengejar dan mengalahkan penyerang di laut, lalu memasang lingga baru di kuil Po Nagar."
    }
  },
  {
    id: "evt4-025",
    judul: "Prasasti Ligor dan raja Sriwijaya di Semenanjung",
    tahun: "775",
    mulai: 775,
    akhir: 800,
    lokasi: { nama: "Nakhon Si Thammarat, Thailand selatan", lat: 8.43, lng: 99.96, presisi: "kota" },
    kategori: "agama",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/6/64/Wat_Phra_Mahathat_Woramahawihan%2C_Nakhon_Si_Thammarat.jpg/960px-Wat_Phra_Mahathat_Woramahawihan%2C_Nakhon_Si_Thammarat.jpg", alt: "Wat Phra Mahathat di Nakhon Si Thammarat (Ligor)", sumber: "Preecha.MJ via Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Prasasti dari Ligor mencatat raja Sriwijaya membangun tiga bangunan suci Buddha di Semenanjung Melayu.",
    cerita: {
      L1: "Di Nakhon Si Thammarat, Thailand selatan, yang dahulu disebut Ligor, ditemukan prasasti bertahun 775. Prasasti itu mencatat bahwa raja Sriwijaya memerintahkan pembangunan tiga bangunan suci untuk Buddha dan dua bodhisattwa. Di sisi lain batu yang sama ada tulisan yang menyebut seorang raja dari Wangsa Syailendra. Prasasti ini menunjukkan bahwa Sriwijaya berkuasa sampai ke Semenanjung Melayu.",
      L2: "Prasasti Ligor ditemukan di Wat Sema Muang, sebuah kuil di Nakhon Si Thammarat. Batunya ditulis di dua sisi. Sisi pertama, yang biasa disebut Ligor A, berbahasa Sanskerta dan bertahun 697 Saka, atau 775 Masehi. Isinya memuji raja Sriwijaya sebagai penguasa semua raja di sekitarnya, lalu mencatat bahwa ia memerintahkan pendetanya, Jayanta, membangun tiga bangunan dari bata untuk Buddha, Padmapani, dan Vajrapani. Setelah Jayanta wafat, muridnya, Adhimukti, membangun dua stupa lagi. Sisi kedua, Ligor B, tidak bertanggal. Isinya memuji seorang raja bernama Wisnu yang disebut berasal dari Wangsa Syailendra dan bergelar Sri Maharaja. Kedua sisi itu membuat Prasasti Ligor menjadi kunci dalam perdebatan tentang hubungan Sriwijaya dan Syailendra. Letak Ligor di pantai timur Semenanjung, dekat Tanah Genting Kra, sangat strategis. Barang yang diangkut melalui darat dari pantai barat ke pantai timur Semenanjung dapat dikumpulkan di sini sebelum dikirim ke Tiongkok. Dengan menguasai tempat ini, Sriwijaya dapat mengawasi jalur alternatif selain Selat Malaka.",
      L3: "Hubungan antara Ligor A dan Ligor B adalah salah satu teka-teki terbesar dalam sejarah Asia Tenggara kuno. G. Coedès semula berpendapat bahwa kedua sisi ditulis pada masa yang sama dan menunjukkan bahwa raja Sriwijaya berasal dari Wangsa Syailendra. Pendapat ini membuat banyak buku menyatukan Sriwijaya dan Syailendra. Kemudian para ahli seperti J.G. de Casparis dan Boechari mencatat bahwa aksara kedua sisi berbeda. Ligor B memakai aksara yang mirip dengan prasasti Jawa, sehingga mungkin ditambahkan kemudian oleh raja Syailendra dari Jawa yang menguasai daerah itu. Jika demikian, Sriwijaya dan Syailendra adalah dua kekuatan yang berbeda, dan Syailendra pernah menguasai atau mempengaruhi Ligor setelah 775. Ada juga pendapat bahwa Ligor B ditulis sebagai kelanjutan Ligor A pada masa yang tidak jauh, oleh keluarga raja yang sama. Nama raja Wisnu di Ligor B juga dicocokkan dengan nama dalam prasasti-prasasti Jawa, misalnya dengan Dharanindra atau Panangkaran, tetapi tidak ada kesepakatan. Selain itu, ada keraguan apakah Prasasti Ligor memang berasal dari Nakhon Si Thammarat, karena sebagian peneliti menduga batunya dibawa dari tempat lain, seperti Chaiya. Semua perdebatan ini memperlihatkan bahwa satu batu dengan dua sisi dapat melahirkan teori sejarah yang sangat berbeda. Ketidakpastian ini membuat Ligor tetap menjadi bahan diskusi dalam setiap buku sejarah tentang Sriwijaya dan Syailendra."
    },
    catatan: "Hubungan antara sisi A (775) dan sisi B (tidak bertanggal) masih diperdebatkan. Asal pasti batu juga pernah diragukan.",
    sumber: ["G. Coedès, Le royaume de Çrīvijaya (1918)", "Boechari, Melacak Sejarah Kuno Indonesia Lewat Prasasti", "Kenneth R. Hall, A History of Early Southeast Asia", "Sejarah Nasional Indonesia II"],
    kuis: {
      tanya: "Mengapa Prasasti Ligor penting dalam perdebatan tentang Syailendra?",
      pilihan: ["Karena satu sisinya menyebut Sriwijaya dan sisi lainnya menyebut raja Syailendra", "Karena berisi daftar raja Majapahit", "Karena ditulis dalam bahasa Arab"],
      benar: 0,
      penjelasan: "Sisi A Prasasti Ligor menyebut raja Sriwijaya (775), sedangkan sisi B menyebut raja dari Wangsa Syailendra. Hubungan keduanya masih diperdebatkan."
    },
    keputusan: {
      peran: "Jayanta, pendeta raja Sriwijaya di Ligor",
      situasi: "Raja memerintahkanmu membangun tempat suci di pelabuhan Semenanjung. Penduduk setempat belum terbiasa dengan kehadiran Sriwijaya.",
      pilihan: [
        { id: "a", teks: "Bangun tiga bangunan suci Buddha dan catat dengan prasasti Sanskerta.", konsekuensi: "Kehadiran Sriwijaya diberi makna keagamaan, dan prasastinya menjadi bukti kekuasaan di Semenanjung.", historis: true },
        { id: "b", teks: "Bangun benteng untuk menjaga pelabuhan.", konsekuensi: "Skenario alternatif: pelabuhan aman, tetapi penduduk melihat Sriwijaya sebagai penjajah." },
        { id: "c", teks: "Serahkan pengelolaan kepada penguasa setempat.", konsekuensi: "Skenario alternatif: penduduk senang, tetapi pengaruh Sriwijaya melemah." }
      ],
      hasilHistoris: "Jayanta membangun tiga bangunan suci, dan muridnya Adhimukti menambah dua stupa, seperti dicatat di Ligor A."
    }
  },
  {
    id: "evt4-026",
    judul: "Candi Kalasan dibangun untuk Dewi Tara",
    tahun: "778",
    mulai: 778,
    akhir: 800,
    lokasi: { nama: "Kalasan, Sleman, Yogyakarta", lat: -7.767, lng: 110.473, presisi: "situs" },
    kategori: "agama",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Kalasan_Temple_from_the_north-east%2C_23_November_2013.jpg/960px-Kalasan_Temple_from_the_north-east%2C_23_November_2013.jpg", alt: "Candi Kalasan dari arah timur laut", sumber: "Crisco 1492 via Wikimedia Commons · CC BY-SA 3.0" },
    ringkas: "Prasasti Kalasan mencatat Rakai Panangkaran membangun candi untuk Dewi Tara atas permintaan guru-guru Syailendra.",
    cerita: {
      L1: "Pada tahun 778, Raja Panangkaran membangun sebuah candi untuk Dewi Tara, dewi Buddha yang dipuja sebagai pelindung. Candi itu sekarang dikenal sebagai Candi Kalasan, di Sleman, Yogyakarta. Prasasti Kalasan menyebut bahwa pembangunan dilakukan atas permintaan para guru raja Syailendra. Raja juga memberikan desa Kalasa kepada para biksu. Candi Kalasan adalah salah satu candi Buddha tertua di Jawa Tengah.",
      L2: "Prasasti Kalasan ditemukan di dekat Candi Kalasan. Tulisannya memakai aksara pra-Nagari dan bahasa Sanskerta, dan bertahun 700 Saka, atau 778 Masehi. Isinya menceritakan bahwa para guru dari raja Syailendra berhasil membujuk Maharaja Dyah Pancapana Panangkaran untuk mendirikan bangunan suci bagi Dewi Tara, yang disebut Tarabhavana, dan sebuah wihara untuk para biksu. Untuk itu raja menyerahkan desa Kalasa kepada sangha, komunitas biksu, agar hasilnya dipakai merawat bangunan tersebut. Candi Kalasan sendiri berdiri di atas batur persegi dengan bilik utama yang kini kosong. Di dalamnya diduga pernah ada arca Tara dari perunggu yang sangat besar. Permukaan candi dilapisi bajralepa, plester putih yang dibuat dari campuran kapur dan bahan lain, sehingga candi tampak putih bercahaya. Hiasan kala di atas pintu selatan terkenal sangat halus. Tidak jauh dari Kalasan terdapat Candi Sari, yang diduga merupakan wihara yang disebut dalam prasasti. Pembangunan Candi Kalasan menandai mulainya masa pembangunan candi Buddha besar di Jawa Tengah, yang berpuncak pada Borobudur.",
      L3: "Prasasti Kalasan menjadi pusat perdebatan tentang hubungan antara Panangkaran dan Wangsa Syailendra. Karena prasasti ini menyebut guru-guru raja Syailendra yang membujuk Panangkaran, sebagian ahli menafsirkan bahwa Panangkaran bukan anggota Syailendra, melainkan raja dari keluarga lain, yang sering disebut keturunan Sanjaya, yang tunduk kepada Syailendra. Penafsiran ini mendukung teori dua wangsa. Ahli lain, terutama Poerbatjaraka, membaca kalimat itu sebagai keterangan bahwa Panangkaran sendiri adalah raja Syailendra, dan guru-gurunya adalah guru istananya sendiri. Penafsiran ini mendukung teori satu wangsa. Nama Rakai Panangkaran juga muncul dalam Prasasti Mantyasih sebagai raja kedua setelah Sanjaya, sehingga ia diakui sebagai bagian dari garis raja Mataram Kuno. Sementara itu, sebagian peneliti menganggap Dyah Pancapana dan Rakai Panangkaran adalah dua orang yang berbeda, walaupun pendapat ini kurang banyak pengikutnya. Pemugaran Candi Kalasan oleh pemerintah kolonial pada 1927 sampai 1929 menemukan bahwa candi ini dibangun dalam tiga tahap, sehingga bentuk yang sekarang terlihat mungkin bukan bentuk pada tahun 778. Arca Tara yang diduga pernah ada juga tidak pernah ditemukan. Candi Kalasan tetap menjadi contoh penting tentang perpaduan dukungan raja, peran pendeta, dan pemberian tanah dalam pembangunan candi. Prasasti Kalasan juga memperlihatkan peran para guru agama sebagai penghubung antara istana dan komunitas biksu. Mereka bukan hanya pemimpin upacara, tetapi juga penasihat yang mampu mempengaruhi keputusan raja tentang pembangunan dan pemberian tanah."
    },
    catatan: "Hubungan Panangkaran dengan Wangsa Syailendra diperdebatkan. Bentuk candi sekarang mungkin hasil beberapa tahap pembangunan setelah 778.",
    sumber: ["Boechari, Melacak Sejarah Kuno Indonesia Lewat Prasasti", "R.M. Poerbatjaraka, Riwayat Indonesia I (1952)", "Jacques Dumarçay, Candi Sewu and Buddhist Architecture of Central Java (1981)", "Sejarah Nasional Indonesia II"],
    kuis: {
      tanya: "Untuk dewi siapa Candi Kalasan dibangun?",
      pilihan: ["Dewi Tara", "Dewi Sri", "Dewi Durga"],
      benar: 0,
      penjelasan: "Prasasti Kalasan (778) mencatat pembangunan Tarabhavana, bangunan suci untuk Dewi Tara, atas permintaan guru-guru raja Syailendra."
    },
    keputusan: {
      peran: "Rakai Panangkaran, raja di Jawa Tengah",
      situasi: "Para guru dari lingkungan Syailendra memintamu membangun bangunan suci untuk Dewi Tara. Kamu juga harus memastikan bangunan itu dirawat setelah selesai.",
      pilihan: [
        { id: "a", teks: "Bangun candi dan serahkan desa Kalasa kepada para biksu untuk merawatnya.", konsekuensi: "Candi Kalasan berdiri dan dirawat dari hasil desa, dan prasastinya menjadi bukti penting masa Syailendra.", historis: true },
        { id: "b", teks: "Tolak permintaan dan bangun candi Siwa saja.", konsekuensi: "Skenario alternatif: hubungan dengan para guru Syailendra bisa memburuk." },
        { id: "c", teks: "Bangun candi tetapi tanpa memberi tanah.", konsekuensi: "Skenario alternatif: candi selesai, tetapi tidak ada yang membiayai perawatannya." }
      ],
      hasilHistoris: "Panangkaran membangun Tarabhavana pada 778 dan menyerahkan desa Kalasa kepada sangha."
    }
  },
  {
    id: "evt4-027",
    judul: "Arca Buddha raksasa di Bukit Siguntang",
    tahun: "abad ke-7–8",
    mulai: 680,
    akhir: 800,
    lokasi: { nama: "Bukit Siguntang, Palembang", lat: -2.99, lng: 104.73, presisi: "situs" },
    kategori: "agama",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/3/3c/Buddha_Seguntang_Palembang.jpg/960px-Buddha_Seguntang_Palembang.jpg", alt: "Arca Buddha dari Bukit Siguntang", sumber: "Gunawan Kartapranata; Anon. via Wikimedia Commons · CC BY-SA 3.0" },
    ringkas: "Pecahan arca Buddha setinggi hampir tiga meter di Bukit Siguntang menjadi salah satu bukti Palembang sebagai pusat Buddha Sriwijaya.",
    cerita: {
      L1: "Bukit Siguntang adalah bukit kecil di sebelah barat kota Palembang. Di sana ditemukan pecahan-pecahan arca Buddha yang sangat besar. Setelah disusun kembali, tinggi arca itu hampir tiga meter. Arca ini diperkirakan dibuat pada abad ke-7 atau ke-8, ketika Sriwijaya menjadi pusat agama Buddha. Bukit Siguntang juga dianggap tempat suci dalam cerita-cerita Melayu.",
      L2: "Arca Buddha Bukit Siguntang dipahat dari batu granit dan ditemukan dalam beberapa potongan pada awal abad ke-20. Kepala dan badannya terpisah, dan sebagian tangan serta kakinya hilang. Setelah disusun, tingginya sekitar 2,77 meter. Arca ini menggambarkan Buddha berdiri dengan jubah tipis yang menempel di badan, gaya yang mirip dengan arca-arca dari Amarawati di India selatan dan dari Sri Lanka. Karena gaya ini, para ahli memperkirakan arca dibuat antara abad ke-7 dan ke-8. Di Bukit Siguntang juga ditemukan sisa bangunan bata, pecahan keramik, manik-manik, dan arca-arca lain yang lebih kecil. Semua itu menunjukkan bahwa bukit ini menjadi tempat suci penting pada masa Sriwijaya. Letaknya yang sedikit lebih tinggi dari rawa-rawa di sekitarnya membuat bukit ini kering sepanjang tahun, cocok untuk bangunan suci. Kini Bukit Siguntang menjadi taman purbakala dan tempat ziarah. Di puncaknya terdapat beberapa makam yang dikeramatkan masyarakat, termasuk makam yang dihubungkan dengan tokoh-tokoh dari cerita Melayu. Bukit ini juga menjadi salah satu titik tertinggi di kota Palembang.",
      L3: "Arca Buddha Bukit Siguntang menjadi salah satu bukti terpenting dalam perdebatan tentang letak pusat Sriwijaya. Ketika beberapa peneliti meragukan Palembang sebagai ibu kota pada 1970-an, arca ini dan temuan lain di Bukit Siguntang dipakai untuk membela pendapat bahwa Palembang adalah pusat keagamaan yang penting. Penanggalan arca bergantung pada perbandingan gaya, sehingga ada perbedaan pendapat. Sebagian ahli mengusulkan abad ke-6 berdasarkan kemiripan dengan arca India, sedangkan yang lain mengusulkan abad ke-8 atau ke-9. Bahan granit juga menarik, karena batu jenis ini tidak ditemukan di sekitar Palembang. Arca itu mungkin dipahat di tempat lain, misalnya Bangka, lalu dibawa ke Palembang, atau batunya didatangkan dari jauh. Bukit Siguntang juga muncul dalam Sejarah Melayu, kitab yang ditulis di Melaka berabad-abad kemudian. Menurut kitab itu, tiga pangeran keturunan Iskandar Zulkarnain turun di bukit ini, dan salah satunya menjadi leluhur raja-raja Melayu. Cerita ini menunjukkan bahwa ingatan tentang Bukit Siguntang sebagai tempat suci tetap hidup lama setelah Sriwijaya runtuh, walaupun isinya berupa legenda. Penelitian di bukit ini masih berlangsung, dan setiap penggalian baru dapat menambah pengetahuan tentang kehidupan keagamaan di pusat Sriwijaya. Pada masa kemudian Bukit Siguntang juga dikunjungi peziarah dari Semenanjung Melayu, yang menganggapnya tempat asal leluhur mereka. Kunjungan semacam ini membuat bukit tersebut menjadi penghubung ingatan antara Palembang dan dunia Melayu yang lebih luas."
    },
    catatan: "Penanggalan arca berdasarkan gaya, sehingga perkiraannya berkisar dari abad ke-6 sampai ke-9. Asal batu granitnya tidak diketahui.",
    sumber: ["Pierre-Yves Manguin, Palembang and Sriwijaya: an early Malay harbour-city rediscovered (1993)", "Satyawati Suleiman, Sculptures of Ancient Sumatra (1981)", "Sejarah Nasional Indonesia II"],
    kuis: {
      tanya: "Kitab Melayu apa yang menyebut Bukit Siguntang sebagai tempat turunnya leluhur raja-raja Melayu?",
      pilihan: ["Sejarah Melayu", "Negarakertagama", "Pararaton"],
      benar: 0,
      penjelasan: "Sejarah Melayu, yang ditulis di Melaka berabad-abad kemudian, menyebut tiga pangeran turun di Bukit Siguntang. Kisah itu legenda, tetapi memperlihatkan bukit ini tetap dianggap suci."
    },
    keputusan: {
      peran: "Pemahat arca di Sriwijaya",
      situasi: "Raja ingin arca Buddha yang sangat besar untuk tempat suci di bukit dekat istana. Di sekitar Palembang hanya ada tanah rawa tanpa batu keras.",
      pilihan: [
        { id: "a", teks: "Buat arca dari kayu yang mudah didapat.", konsekuensi: "Skenario alternatif: cepat selesai, tetapi arca akan lapuk di udara lembap." },
        { id: "b", teks: "Datangkan batu granit dari jauh dan pahat arca setinggi hampir tiga meter.", konsekuensi: "Arca bertahan berabad-abad dan menjadi bukti Palembang sebagai pusat Buddha.", historis: true },
        { id: "c", teks: "Buat arca kecil dari perunggu saja.", konsekuensi: "Skenario alternatif: arca indah dan tahan lama, tetapi tidak semegah yang diinginkan raja." }
      ],
      hasilHistoris: "Arca Buddha dari granit setinggi sekitar 2,77 meter didirikan di Bukit Siguntang."
    }
  },
  {
    id: "evt4-028",
    judul: "Stupika tanah liat di Pejeng, Bali",
    tahun: "abad ke-8",
    mulai: 720,
    akhir: 800,
    lokasi: { nama: "Pejeng, Tampaksiring, Gianyar, Bali", lat: -8.5, lng: 115.29, presisi: "situs" },
    kategori: "agama",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4c/Stupika_and_artifacts_Bali_8th_century.jpg/960px-Stupika_and_artifacts_Bali_8th_century.jpg", alt: "Stupika dan meterai tanah liat dari Bali", sumber: "PHGCOM via Wikimedia Commons · CC BY-SA 3.0" },
    ringkas: "Ribuan stupa mini dari tanah liat berisi mantra Buddha menjadi tulisan tertua yang ditemukan di Bali.",
    cerita: {
      L1: "Di sekitar Pejeng, Bali, ditemukan ribuan stupa kecil dari tanah liat yang disebut stupika. Di dalam stupika itu ada lempeng tanah liat kecil bercap mantra Buddha. Mantra itu ditulis dalam aksara Pranagari dan bahasa Sanskerta. Stupika ini diperkirakan dibuat pada abad ke-8. Inilah tulisan tertua yang ditemukan di Bali, lebih tua dari prasasti-prasasti raja Bali.",
      L2: "Stupika adalah stupa mini yang dibuat dengan cetakan, biasanya setinggi beberapa sentimeter saja. Di dalamnya disimpan meterai tanah liat kecil yang dicap dengan mantra Buddha, termasuk rumusan ye dharma hetu, ringkasan ajaran Buddha tentang sebab-akibat. Benda-benda ini dibuat oleh para peziarah atau biksu sebagai bentuk kebajikan, lalu disimpan di dalam stupa yang lebih besar atau di tempat suci. Di Bali, stupika ditemukan dalam jumlah besar di beberapa tempat di sekitar Pejeng, termasuk Pura Pegulingan di Tampaksiring, tempat ditemukan pula sisa dasar stupa berbentuk segi delapan. Aksara pada meterai menyerupai aksara yang dipakai di India utara pada abad ke-8, sehingga para ahli memperkirakan masanya. Penemuan ini memperlihatkan bahwa agama Buddha sudah hadir di Bali sebelum raja-raja Bali mengeluarkan prasasti pada akhir abad ke-9. Pejeng sendiri adalah kawasan yang kaya peninggalan kuno, termasuk Nekara Pejeng yang terkenal, yang jauh lebih tua dari stupika. Cetakan untuk membuat stupika juga ditemukan, sehingga benda-benda ini dibuat di tempat.",
      L3: "Stupika Pejeng penting karena menunjukkan bahwa agama Buddha masuk ke Bali bukan hanya melalui Jawa, tetapi mungkin juga melalui jaringan yang lebih luas. Aksara pada meterai mirip dengan aksara di India utara dan di Asia Tenggara daratan, sehingga sebagian ahli menduga para peziarah dari luar Nusantara pernah singgah di Bali. Pendapat lain menyatakan bahwa aksara itu dipakai luas oleh komunitas Buddha di berbagai tempat dan tidak harus menunjukkan kedatangan orang asing secara langsung. Penanggalan abad ke-8 juga bergantung pada perbandingan aksara, sehingga ada yang mengusulkan abad ke-9. Kerajaan Bali Kuno yang dikenal dari prasasti tahun 882 dan sesudahnya memiliki unsur Buddha dan Siwa, dan stupika Pejeng menjadi bukti bahwa unsur Buddha sudah ada lebih dulu. Pemugaran stupa di Pura Pegulingan juga menemukan arca dan benda-benda Buddha lain, yang memperkuat gambaran tentang komunitas Buddha di daerah ini. Penemuan seperti ini mengingatkan bahwa sejarah Bali sebelum masa Warmadewa masih banyak yang belum diketahui. Para peneliti berharap penggalian lanjutan dapat menemukan sisa wihara atau permukiman yang lebih jelas. Cara membuat stupika dengan cetakan memungkinkan banyak orang ikut serta, karena tidak memerlukan keahlian pemahat. Kebiasaan ini dikenal di berbagai tempat di Asia, dari India sampai Tiongkok, dan memperlihatkan bahwa umat Buddha di Bali mengikuti praktik keagamaan yang sama dengan komunitas Buddha di negeri lain."
    },
    catatan: "Penanggalan stupika berasal dari bentuk aksara pada meterai, sehingga bisa bergeser ke abad ke-9.",
    sumber: ["W.F. Stutterheim, Oudheden van Bali (1929)", "Sejarah Nasional Indonesia II", "Balai Pelestarian Kebudayaan Wilayah XV"],
    kuis: {
      tanya: "Apa isi meterai tanah liat di dalam stupika Pejeng?",
      pilihan: ["Mantra Buddha", "Daftar pajak desa", "Silsilah raja Bali"],
      benar: 0,
      penjelasan: "Meterai di dalam stupika dicap dengan mantra Buddha, termasuk rumusan ye dharma hetu."
    },
    keputusan: {
      peran: "Biksu di Pejeng",
      situasi: "Umat ingin berbuat kebajikan, tetapi tidak semua mampu membangun stupa besar.",
      pilihan: [
        { id: "a", teks: "Buat ribuan stupa kecil dari tanah liat berisi mantra.", konsekuensi: "Banyak orang dapat ikut berbuat kebajikan, dan stupika itu menjadi tulisan tertua di Bali.", historis: true },
        { id: "b", teks: "Kumpulkan sumbangan untuk satu stupa batu besar.", konsekuensi: "Skenario alternatif: stupa besar berdiri, tetapi hanya sedikit orang yang ikut berperan langsung." },
        { id: "c", teks: "Cukup ajarkan mantra secara lisan.", konsekuensi: "Skenario alternatif: ajaran tersebar, tetapi tidak ada bukti fisik yang tersisa." }
      ],
      hasilHistoris: "Ribuan stupika tanah liat berisi meterai mantra dibuat dan disimpan di sekitar Pejeng."
    }
  },
  {
    id: "evt4-029",
    judul: "Utusan Kantoli ke istana Liang",
    tahun: "441–563",
    mulai: 441,
    akhir: 570,
    lokasi: { nama: "Pesisir timur Sumatra bagian selatan (perkiraan)", lat: -2.4, lng: 104.9, presisi: "kawasan" },
    kategori: "diplomasi",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/3/32/Zhigongtu_%28Malaysia%29.jpg", alt: "Utusan dari Semenanjung Melayu dalam lukisan istana Liang", sumber: "Wikimedia Commons · domain publik" },
    ringkas: "Negeri Kantoli di Sumatra mengirim utusan ke Tiongkok selama lebih dari satu abad sebelum Sriwijaya muncul.",
    cerita: {
      L1: "Sebelum Sriwijaya muncul, catatan Tiongkok menyebut negeri bernama Kantoli di laut selatan. Negeri ini mengirim utusan ke istana kaisar beberapa kali antara tahun 441 dan 563. Salah satu rajanya bermimpi bertemu biksu yang menyuruhnya mengirim utusan ke Tiongkok. Banyak ahli menduga Kantoli terletak di Sumatra bagian selatan, dan mungkin menjadi pendahulu Sriwijaya.",
      L2: "Kantoli disebut dalam beberapa catatan dinasti di Tiongkok selatan, terutama Liangshu, sejarah Dinasti Liang. Catatan itu menyebut utusan dari Kantoli pada 441, 455, 502, 518, 520, dan 563. Pada 502, rajanya, yang namanya ditulis dalam aksara Tiongkok dan sering dibaca Gautama Subhadra, disebut bermimpi bertemu seorang biksu. Biksu itu mengatakan bahwa di Tiongkok ada kaisar yang saleh, dan bahwa negeri Kantoli akan makmur jika mengirim utusan. Raja lalu mengirim utusan dengan hadiah. Pada 518 putranya, yang namanya sering dibaca Vijayavarman, juga mengirim utusan dengan surat yang memuji kaisar Liang. Kisah ini memperlihatkan bahwa ajaran Buddha sudah dikenal di istana Kantoli, dan bahwa hubungan dengan Tiongkok dibangun dengan bahasa agama. Letak Kantoli tidak disebut jelas, tetapi beberapa keterangan menempatkannya di pulau di laut selatan. Para ahli mengusulkan daerah Jambi atau Palembang. Kunjungan semacam ini juga memberi kesempatan bagi utusan Kantoli untuk melihat sendiri kemegahan istana Tiongkok dan membawa pulang kabar tentang keadaan di sana. Pengetahuan itu berguna bagi raja untuk mengatur hubungan dagang berikutnya.",
      L3: "O.W. Wolters dalam Early Indonesian Commerce menempatkan Kantoli di Sumatra bagian tenggara dan menganggapnya pendahulu Sriwijaya. Menurutnya, Kantoli memanfaatkan perdagangan langsung antara Nusantara dan Tiongkok pada abad ke-5 dan ke-6, ketika kapal-kapal mulai berlayar langsung tanpa singgah di pelabuhan-pelabuhan di daratan Asia Tenggara. Setelah Kantoli tidak terdengar lagi pada akhir abad ke-6, peran itu diambil alih oleh Malayu dan Sriwijaya. Pendapat ini berpengaruh, tetapi bergantung pada pembacaan nama dan letak yang tidak pasti. Sebagian peneliti lain menempatkan Kantoli di Semenanjung Melayu atau di Jawa. Nama-nama raja yang dibaca sebagai Gautama Subhadra dan Vijayavarman juga hasil rekonstruksi dari aksara Tiongkok, sehingga ucapan aslinya tidak diketahui. Belum ada temuan arkeologi yang dapat dihubungkan langsung dengan Kantoli. Kisah mimpi raja juga dibaca sebagai cara penulisan yang biasa dalam catatan Tiongkok, untuk menunjukkan bahwa negeri asing datang karena kebajikan kaisar. Meski begitu, keberadaan Kantoli mengingatkan bahwa Sriwijaya tidak muncul dari kekosongan. Sebelum abad ke-7, sudah ada pelabuhan-pelabuhan di Sumatra yang aktif dalam perdagangan dan diplomasi dengan Tiongkok. Pada masa itu kapal-kapal dari Nusantara juga dikenal di pelabuhan Tiongkok selatan sebagai kapal besar yang membawa banyak penumpang. Keterangan semacam ini menunjukkan bahwa pelaut Nusantara sudah berperan aktif dalam perdagangan jarak jauh, bukan hanya menunggu kedatangan kapal asing."
    },
    catatan: "Letak Kantoli dan pembacaan nama rajanya hanya perkiraan. Penanda di peta tidak menunjuk situs yang ditemukan.",
    sumber: ["Liangshu, bab negeri-negeri laut selatan", "O.W. Wolters, Early Indonesian Commerce (1967)", "W.P. Groeneveldt, Notes on the Malay Archipelago and Malacca (1880)"],
    kuis: {
      tanya: "Menurut catatan Tiongkok, apa yang mendorong raja Kantoli mengirim utusan pada 502?",
      pilihan: ["Mimpi bertemu seorang biksu", "Serangan dari Jawa", "Permintaan pedagang Arab"],
      benar: 0,
      penjelasan: "Liangshu mencatat bahwa raja Kantoli bermimpi bertemu biksu yang menyuruhnya mengirim utusan ke kaisar Tiongkok."
    },
    keputusan: {
      peran: "Raja Kantoli",
      situasi: "Kapal-kapal mulai berlayar langsung dari Sumatra ke Tiongkok. Pelabuhanmu ingin dikenal di istana kaisar sebelum pelabuhan lain.",
      pilihan: [
        { id: "a", teks: "Kirim utusan dengan hadiah dan surat yang memuji kaisar dengan bahasa agama Buddha.", konsekuensi: "Kantoli tercatat di istana Tiongkok dan pedagang mendapat alasan untuk singgah.", historis: true },
        { id: "b", teks: "Tunggu sampai pedagang Tiongkok datang sendiri.", konsekuensi: "Skenario alternatif: tidak ada biaya, tetapi pelabuhan lain bisa lebih dulu dikenal." },
        { id: "c", teks: "Larang pedagang Tiongkok masuk agar pedagang setempat tidak tersaingi.", konsekuensi: "Skenario alternatif: pedagang setempat senang, tetapi kekayaan dari perdagangan jauh hilang." }
      ],
      hasilHistoris: "Kantoli mengirim utusan ke istana Tiongkok beberapa kali antara 441 dan 563."
    }
  },
  {
    id: "evt4-030",
    judul: "Surat raja Ho-lo-tan kepada kaisar Song",
    tahun: "430",
    mulai: 430,
    akhir: 460,
    lokasi: { nama: "Ho-lo-tan, Jawa (letak diperdebatkan)", lat: -6.4, lng: 107.5, presisi: "kawasan" },
    kategori: "diplomasi",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/thumb/c/c4/Liu_Yilong_%28Emperor_Wen_of_Liu_Song%29.jpg/960px-Liu_Yilong_%28Emperor_Wen_of_Liu_Song%29.jpg", alt: "Kaisar Wen dari Dinasti Song Selatan", sumber: "Wikimedia Commons · domain publik" },
    ringkas: "Raja negeri Ho-lo-tan di Jawa mengirim surat ke Tiongkok meminta perlindungan dari serangan tetangga.",
    cerita: {
      L1: "Pada tahun 430 sebuah negeri bernama Ho-lo-tan, yang disebut berada di pulau Shepo atau Jawa, mengirim utusan ke istana Dinasti Song di Tiongkok. Rajanya membawa surat yang meminta perlindungan, karena negerinya sering diserang tetangga. Ho-lo-tan mengirim utusan beberapa kali sampai pertengahan abad ke-5. Surat ini termasuk surat diplomatik tertua dari Nusantara yang isinya tercatat.",
      L2: "Kisah Ho-lo-tan tercatat dalam Songshu, sejarah Dinasti Song Selatan (Liu Song) yang disusun pada akhir abad ke-5. Catatan itu menyebut bahwa negeri Ho-lo-tan terletak di pulau Shepo dan mengirim utusan pada 430, lalu beberapa kali lagi sampai 452. Dalam surat pertamanya, raja Ho-lo-tan, yang namanya hanya dikenal dalam tulisan Tiongkok dan sulit dikembalikan ke bentuk aslinya, memuji kaisar sebagai penguasa yang mulia dan saleh. Ia mengeluh bahwa negerinya diserang oleh negeri-negeri tetangga, dan meminta kaisar mengirim perlindungan atau setidaknya mengizinkan kapal-kapalnya berdagang dengan aman. Ia juga meminta agar utusan Tiongkok dikirim untuk membawa kabar. Surat itu ditulis dengan bahasa agama Buddha yang penuh pujian, mirip surat-surat dari negeri lain di laut selatan pada masa itu. Utusan itu juga membawa hadiah berupa hasil negeri di laut selatan. Kisah ini menunjukkan bahwa pada abad ke-5 sudah ada beberapa negeri di Jawa yang bersaing satu sama lain, dan bahwa hubungan dengan Tiongkok dipakai sebagai sumber pengakuan dan perlindungan.",
      L3: "Letak Ho-lo-tan sangat diperdebatkan. Sebagian ahli menempatkannya di Jawa bagian barat dan menganggapnya terkait dengan Tarumanagara, karena masanya berdekatan dengan Purnawarman. Ada pula yang mengusulkan bahwa Ho-lo-tan adalah nama lain atau pendahulu Tarumanagara. Pendapat lain menempatkannya di Jawa Tengah atau bahkan di luar Jawa, karena nama Shepo dalam sumber abad ke-5 belum tentu sama dengan Jawa pada masa kemudian. Pembacaan nama raja juga hanya rekonstruksi. Para ahli juga mempertanyakan seberapa jauh isi surat mencerminkan keadaan sebenarnya. Keluhan tentang serangan tetangga bisa jadi nyata, tetapi bisa juga dipakai untuk menarik simpati kaisar. Surat-surat dari negeri lain pada masa yang sama juga sering memakai keluhan serupa. Meski begitu, surat ini penting karena menunjukkan bahwa penguasa di Nusantara sudah memahami cara berdiplomasi dengan Tiongkok. Mereka memakai bahasa agama, memuji kaisar, dan meminta keamanan dagang. Pola ini berlanjut berabad-abad kemudian, misalnya dalam hubungan Sriwijaya dan Majapahit dengan istana Tiongkok. Ho-lo-tan juga mengingatkan bahwa peta politik Jawa pada abad ke-5 lebih ramai dari yang tergambar dalam prasasti, karena ada negeri-negeri yang hanya dikenal dari catatan asing. Catatan Songshu juga menyebut negeri-negeri lain di laut selatan yang mengirim utusan pada masa yang sama, sehingga Ho-lo-tan hanya salah satu dari banyak pengirim. Persaingan di antara negeri-negeri itu untuk mendapat pengakuan kaisar menjadi latar penting bagi munculnya kerajaan-kerajaan besar sesudahnya."
    },
    catatan: "Letak Ho-lo-tan dan pembacaan nama rajanya tidak pasti. Penanda di peta hanya perkiraan.",
    sumber: ["Songshu, bab negeri-negeri laut selatan", "W.P. Groeneveldt, Notes on the Malay Archipelago and Malacca (1880)", "O.W. Wolters, Early Indonesian Commerce (1967)"],
    kuis: {
      tanya: "Apa yang diminta raja Ho-lo-tan dalam suratnya kepada kaisar Song?",
      pilihan: ["Perlindungan dari serangan tetangga", "Bantuan membangun candi", "Pengiriman guru bahasa Tionghoa"],
      benar: 0,
      penjelasan: "Menurut Songshu, raja Ho-lo-tan mengeluh negerinya sering diserang tetangga dan meminta perlindungan serta keamanan berdagang."
    },
    keputusan: {
      peran: "Raja Ho-lo-tan",
      situasi: "Negeri-negeri tetangga sering menyerang dan mengganggu kapal dagangmu. Kamu tidak cukup kuat untuk melawan mereka semua.",
      pilihan: [
        { id: "a", teks: "Kirim surat ke kaisar Tiongkok meminta perlindungan dan keamanan dagang.", konsekuensi: "Namamu tercatat di istana Song, dan kapalmu mendapat pengakuan di pelabuhan Tiongkok.", historis: true },
        { id: "b", teks: "Bersekutu dengan salah satu tetangga untuk melawan yang lain.", konsekuensi: "Skenario alternatif: kamu lebih kuat sementara, tetapi sekutu bisa berbalik." },
        { id: "c", teks: "Serang tetangga lebih dulu.", konsekuensi: "Skenario alternatif: mungkin berhasil, tetapi negerimu bisa hancur jika kalah." }
      ],
      hasilHistoris: "Raja Ho-lo-tan mengirim surat dan utusan ke istana Song pada 430 dan beberapa kali sesudahnya."
    }
  },
  {
    id: "evt4-031",
    judul: "Prasasti Kelurak dan arca Manjusri",
    tahun: "782",
    mulai: 782,
    akhir: 800,
    lokasi: { nama: "Kelurak, dekat Prambanan", lat: -7.744, lng: 110.488, presisi: "situs" },
    kategori: "agama",
    penting: true,
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Manjusrigrha_Kelurak_Inscription.JPG/960px-Manjusrigrha_Kelurak_Inscription.JPG", alt: "Prasasti batu dari kawasan Prambanan yang menyebut bangunan suci untuk Manjusri", sumber: "Wikimedia Commons · CC BY-SA 3.0" },
    ringkas: "Raja Syailendra bernama Indra mendirikan arca Manjusri yang diberkati seorang guru dari Benggala.",
    cerita: {
      L1: "Pada tahun 782 seorang raja dari Wangsa Syailendra bernama Indra mendirikan arca Manjusri, bodhisattwa kebijaksanaan, di dekat Prambanan. Peristiwa itu dicatat dalam Prasasti Kelurak yang berbahasa Sanskerta. Upacara pentahbisannya dipimpin Kumaraghosa, guru raja yang datang dari Benggala di India. Prasasti ini memperlihatkan betapa eratnya hubungan istana Jawa dengan pusat-pusat agama Buddha di India.",
      L2: "Prasasti Kelurak ditemukan di dekat Candi Lumbung, di Desa Kelurak, tidak jauh dari kompleks Prambanan. Batu itu ditulis dengan aksara Pranagari, aksara dari India utara yang juga dipakai pada Prasasti Kalasan, dan bahasanya Sanskerta. Tahunnya 704 Saka, sama dengan 782 Masehi. Permukaan batunya sudah sangat aus, sehingga sebagian baris tidak terbaca lagi dan isi lengkapnya tidak diketahui. Batu itu kini disimpan di Museum Nasional Indonesia di Jakarta. Isinya memuji seorang raja bernama Indra, yang disebut sebagai permata Wangsa Syailendra dan bergelar Sri Sanggrama Dhananjaya. Raja itu juga dijuluki penghancur para pahlawan musuh, ungkapan yang dalam bahasa Sanskerta berbunyi wairiwarawiramardana. Atas kehendaknya, sebuah arca Manjusri didirikan dan diberkati oleh Kumaraghosa, guru raja yang berasal dari Gaudidwipa, nama lama untuk daerah Benggala. Pada masa itu Benggala diperintah Dinasti Pala, pelindung biara-biara besar seperti Nalanda. Kehadiran seorang guru dari sana menunjukkan bahwa istana Syailendra mengikuti perkembangan ajaran Mahayana terbaru di India. Nama Manjusri berarti yang indah dan mulia. Bodhisattwa ini biasanya digambarkan memegang pedang untuk memotong kebodohan dan sebuah kitab kebijaksanaan, sehingga ia dihormati sebagai pelindung para pelajar. Prasasti ini juga memuat bait yang menarik perhatian. Manjusri disebut sebagai perwujudan Buddha, Dharma, dan Sangha, tetapi sekaligus juga Brahma, Wisnu, dan Maheswara. Dengan kata lain, dewa-dewa utama Hindu dipandang sebagai bagian dari kebijaksanaan sang bodhisattwa. Ungkapan seperti ini cocok dengan suasana dataran Prambanan, tempat bangunan Buddha dan Hindu kelak berdiri berdampingan. Arca Manjusri tentu ditempatkan di sebuah bangunan suci. Karena prasasti ditemukan di dekat Candi Lumbung, bangunan kecil itu dulu dianggap sebagai tempatnya. Kemudian ditemukan Prasasti Manjusrigrha di Candi Sewu yang bertahun 792, sehingga banyak ahli menduga bahwa yang dimaksud adalah kompleks Sewu yang jauh lebih besar. Pembangunan pada masa Indra termasuk gelombang besar pembangunan candi Buddha yang dimulai dengan Kalasan pada 778 dan berpuncak pada Borobudur. Setiap proyek seperti ini menuntut tenaga desa, tukang batu, dan pemahat dalam jumlah besar, sehingga bangunan suci sekaligus menjadi pernyataan kekuasaan raja.",
      L3: "Prasasti Kelurak dibahas secara mendalam oleh F.D.K. Bosch pada 1928. Ia memperhatikan bahwa nama dan julukan raja dalam prasasti ini dapat dihubungkan dengan sumber dari luar Jawa. Kunci utamanya adalah Prasasti Nalanda di India, yang dibuat atas nama Balaputradewa sekitar 860. Prasasti itu menyebut kakek Balaputradewa sebagai raja Jawa yang dijuluki pembinasa pahlawan musuh, mirip sekali dengan julukan Indra di Kelurak. Dari sini banyak ahli menyimpulkan bahwa Indra adalah Dharanindra, kakek Balaputradewa, dan bahwa raja yang sama muncul pada sisi B Prasasti Ligor di Semenanjung. Rangkaian penyamaan itu menghasilkan silsilah Syailendra yang sering dikutip, yaitu Dharanindra, lalu Samaragrawira, kemudian Samaratungga dan Balaputradewa. Namun setiap mata rantai bergantung pada kemiripan gelar, bukan pada pernyataan langsung. Beberapa peneliti, seperti Roy Jordaan, mengusulkan susunan yang berbeda dan mempertanyakan hubungan antara tokoh-tokoh tersebut. Perdebatan lain menyangkut kaitan Indra dengan raja-raja Medang dalam daftar Prasasti Mantyasih dan Wanua Tengah III. Ada yang menyamakan Dharanindra dengan Rakai Panaraban, ada pula yang memisahkan keduanya dan menganggap Syailendra sebagai keluarga tersendiri. Bait tentang Manjusri yang mencakup Brahma, Wisnu, dan Maheswara juga ditafsirkan beragam. Sebagian ahli melihatnya sebagai upaya merangkul bangsawan pemuja Siwa, sedangkan yang lain menganggapnya ajaran Mahayana yang lazim menempatkan dewa-dewa Hindu di bawah bodhisattwa. Letak bangunan Manjusri pun belum tuntas dibahas. Candi Lumbung dianggap terlalu kecil oleh sebagian peneliti, sementara Candi Sewu memiliki prasasti tersendiri. Pendapat bahwa keduanya merujuk pada proyek yang sama, yaitu Sewu yang dimulai pada masa Indra lalu diresmikan pada 792, kini cukup banyak diikuti walaupun belum dapat dibuktikan. Peran guru dari Benggala juga sering dikaitkan dengan hubungan Jawa dan Dinasti Pala, yang terlihat lagi ketika Balaputradewa membangun biara di Nalanda beberapa puluh tahun kemudian. Dengan demikian Prasasti Kelurak menjadi batu penting untuk memahami jaringan agama Buddha antara India timur, Jawa, dan Sumatra pada akhir abad ke-8. Kebingungan antara dua prasasti juga sering terjadi. Prasasti Manjusrigrha dari Candi Sewu bertahun 792 dan menyebut rumah Manjusri, sedangkan Prasasti Kelurak bertahun 782 dan menyebut arca Manjusri. Karena isinya mirip, beberapa terbitan populer dan keterangan foto di internet mencampur keduanya. Bagi peneliti, selisih sepuluh tahun itu penting, sebab menunjukkan bahwa proyek Manjusri mungkin berlangsung lintas pemerintahan. Arca Manjusri yang dimaksud juga belum dapat dikenali di antara temuan yang ada. Pertanyaan-pertanyaan ini membuat Prasasti Kelurak terus dibaca ulang setiap kali ada temuan baru di dataran Prambanan. Pelajaran dari perdebatan ini cukup jelas: silsilah raja yang tampak rapi di buku pelajaran sering disusun dari potongan bukti yang kecil, sehingga selalu terbuka untuk ditinjau ulang.",
    },
    catatan: "Letak bangunan Manjusri yang dimaksud prasasti belum pasti; Candi Lumbung dan Candi Sewu sama-sama pernah diusulkan. Penyamaan Raja Indra dengan Dharanindra masih tafsiran. Keterangan foto di Wikimedia mencampur Prasasti Kelurak (782) dengan Prasasti Manjusrigrha (792).",
    sumber: ["Prasasti Kelurak (782)", "Prasasti Nalanda (sekitar 860)", "F.D.K. Bosch, De inscriptie van Keloerak (1928)", "George Coedès, The Indianized States of Southeast Asia (1968)"],
    kuis: {
      tanya: "Dari mana asal Kumaraghosa, guru raja yang memberkati arca Manjusri menurut Prasasti Kelurak?",
      pilihan: ["Dari Sriwijaya di Sumatra", "Dari Gaudidwipa atau Benggala", "Dari istana Tang di Tiongkok"],
      benar: 1,
      penjelasan: "Prasasti Kelurak menyebut Kumaraghosa berasal dari Gaudidwipa, nama lama untuk Benggala yang saat itu diperintah Dinasti Pala."
    },
    keputusan: {
      peran: "Raja Indra dari Wangsa Syailendra",
      situasi: "Seorang guru Mahayana yang terkenal datang dari Benggala. Kamu ingin kerajaanmu dikenal sebagai pusat agama Buddha, tetapi banyak bangsawanmu memuja Siwa.",
      pilihan: [
        { id: "a", teks: "Dirikan arca Manjusri yang diberkati sang guru, dan catat bahwa Manjusri juga mencakup Brahma, Wisnu, dan Maheswara.", konsekuensi: "Arca itu menjadi tanda kesalehan raja, dan bait tentang dewa-dewa Hindu memberi ruang bagi para bangsawan pemuja Siwa.", historis: true },
        { id: "b", teks: "Kirim sang guru pulang dan bangun kuil Siwa supaya bangsawan senang.", konsekuensi: "Skenario alternatif: bangsawan puas, tetapi hubungan dengan biara-biara di India terputus." },
        { id: "c", teks: "Tunda pembangunan sampai kas kerajaan lebih penuh.", konsekuensi: "Skenario alternatif: tidak ada beban tenaga bagi desa, tetapi kesempatan menjalin hubungan dengan guru Benggala hilang." }
      ],
      hasilHistoris: "Raja Indra mendirikan arca Manjusri pada 782 dengan bimbingan Kumaraghosa, dan peristiwa itu dicatat dalam Prasasti Kelurak."
    }
  },
  {
    id: "evt4-032",
    judul: "Surat seorang maharaja kepada Khalifah Umar bin Abdul Aziz",
    tahun: "sekitar 718",
    mulai: 717,
    akhir: 740,
    lokasi: { nama: "Palembang, pusat Sriwijaya (perkiraan pengirim)", lat: -2.99, lng: 104.76, presisi: "kota" },
    kategori: "diplomasi",
    penting: true,
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4a/Gold_dinar_of_Umar_II.jpg/960px-Gold_dinar_of_Umar_II.jpg", alt: "Dinar emas dari masa Khalifah Umar bin Abdul Aziz", sumber: "Wikimedia Commons · CC0" },
    ringkas: "Sumber Arab mencatat surat seorang maharaja dari timur yang meminta dikirimi guru untuk menjelaskan ajaran Islam.",
    cerita: {
      L1: "Sekitar tahun 718, menurut sumber Arab, seorang maharaja dari negeri timur mengirim surat kepada Umar bin Abdul Aziz, khalifah Bani Umayyah di Damaskus. Dalam surat itu sang maharaja memamerkan kekayaannya, mengirim hadiah, dan meminta dikirimi orang yang dapat menjelaskan ajaran Islam. Banyak sejarawan menduga pengirimnya adalah raja Sriwijaya. Surat ini menunjukkan hubungan awal Nusantara dengan dunia Islam.",
      L2: "Kisah surat ini tercatat dalam al-'Iqd al-Farid, kitab kumpulan riwayat yang disusun Ibn Abd Rabbih di Cordoba, Spanyol, pada awal abad ke-10. Ia mengutipnya dari Nu'aym bin Hammad, perawi yang wafat pada pertengahan abad ke-9. Menurut riwayat tersebut, surat dibuka dengan sebutan raja segala raja, keturunan seribu raja, yang permaisurinya juga putri seribu raja. Di kandangnya ada seribu gajah, dan di negerinya mengalir dua sungai yang mengairi pohon gaharu, rempah, pala, dan kapur barus. Wanginya dikatakan tercium sampai dua belas mil jauhnya. Surat itu ditujukan kepada raja bangsa Arab yang tidak menyekutukan Tuhan. Sang maharaja mengirim hadiah yang ia sebut sekadar salam dan meminta agar khalifah mengutus seseorang untuk mengajarinya Islam serta menjelaskan hukum-hukumnya. Umar bin Abdul Aziz memerintah hanya sekitar tiga tahun, dari 717 sampai 720, dan dikenal sebagai khalifah yang saleh serta rajin menulis surat ajakan kepada raja-raja di luar wilayahnya. Damaskus saat itu menjadi ibu kota kekhalifahan yang membentang dari Spanyol sampai Sind. Pada masa Umar, penduduk yang baru masuk Islam dibebaskan dari pajak kepala, kebijakan yang membuat namanya dipuji dalam riwayat-riwayat sesudahnya. Dinar emas yang dicetak di Damaskus pada masa itu hanya memuat tulisan, tanpa gambar raja, mengikuti pembaruan mata uang sejak Khalifah Abdul Malik. Pada masa itu kapal-kapal dari Teluk Persia sudah lama berlayar ke Asia Tenggara dan Tiongkok. Pedagang Arab dan Persia singgah di pelabuhan Sumatra untuk menunggu angin musim sambil membeli kapur barus, gaharu, dan rempah. Lewat merekalah kabar tentang khalifah baru dapat sampai ke istana di timur, dan kabar tentang maharaja yang kaya dapat sampai ke Damaskus. Daftar kekayaan dalam surat itu cocok dengan gambaran Sriwijaya sebagai penguasa pelabuhan dan hasil hutan. Catatan Tiongkok menyebut seorang raja Sriwijaya bernama Shilituobamo, yang biasanya dibaca Sri Indrawarman, mengirim utusan ke istana Tang pada 724. Masa pemerintahannya berdekatan dengan masa Umar, sehingga ia sering dianggap sebagai pengirim surat tersebut. Tidak ada keterangan tentang balasan khalifah atau tentang guru yang mungkin dikirim, sehingga kelanjutan hubungan ini tidak diketahui.",
      L3: "Riwayat surat maharaja kepada Umar bin Abdul Aziz banyak dibicarakan setelah S.Q. Fatimi menerbitkan kajiannya pada 1963. Fatimi mengumpulkan kutipan dari sumber Arab tentang surat-surat seorang maharaja kepada khalifah Bani Umayyah, satu ditujukan kepada Muawiyah dan satu lagi kepada Umar. Ia berpendapat bahwa sebutan raja al-Hind dalam sumber itu tidak selalu berarti India, karena para penulis Arab memakai kata itu untuk negeri-negeri di sebelah timur Teluk Persia. Ciri-ciri yang disebut, seperti gajah, gaharu, kapur barus, dan sungai yang subur, menurutnya paling cocok dengan Sriwijaya. Pendapat ini diterima banyak sejarawan Indonesia dan Malaysia, tetapi tetap mengandung beberapa masalah. Fatimi juga membahas surat lain kepada Muawiyah yang disebut dalam sumber Arab berbeda, tetapi riwayat surat pertama itu lebih tipis lagi sehingga jarang dipakai. Pertanyaan bahasa pun belum terjawab. Surat itu mungkin ditulis dalam bahasa Melayu Kuno atau Sanskerta lalu diterjemahkan, atau langsung dalam bahasa Arab oleh juru tulis dari kalangan pedagang. Teks yang sampai kepada kita adalah versi Arab yang sudah dihaluskan, sehingga gaya aslinya tidak dapat diketahui. Pertama, surat itu hanya dikenal dari kutipan yang ditulis dua abad sesudah peristiwanya, melalui rantai perawi yang tidak dapat diperiksa. Kedua, ungkapan seribu raja dan seribu gajah adalah gaya pujian yang lazim dalam surat raja-raja Asia, sehingga tidak menunjuk satu negeri secara khusus. Ketiga, sebagian penulis populer melangkah lebih jauh dan menyatakan bahwa raja Sriwijaya kemudian masuk Islam, bahkan memberinya nama Muslim. Klaim itu tidak memiliki dasar dalam sumber mana pun. Prasasti dan catatan Tiongkok dari masa sesudahnya tetap menggambarkan Sriwijaya sebagai pusat agama Buddha. Sejumlah ahli lebih menekankan sisi diplomasi daripada sisi agama. Bagi penguasa pelabuhan, menulis surat ramah kepada penguasa terkuat di barat adalah cara menjaga kelancaran dagang, sama seperti mengirim utusan ke istana Tang di timur. Permintaan akan guru agama dapat dibaca sebagai sopan santun, rasa ingin tahu, atau keinginan memahami adat para pedagang Muslim yang makin sering datang. Kisah-kisah pedagang dari pelabuhan Siraf pada abad ke-9 dan ke-10 juga menggambarkan maharaja Zabaj sebagai raja kaya yang menguasai pulau-pulau penghasil wangi-wangian. Gambaran itu memperkuat kesan bahwa nama penguasa di Sumatra dikenal di dunia Arab, walaupun rincian setiap kisah perlu dibaca hati-hati. Dengan demikian surat ini lebih aman dipahami sebagai bukti bahwa kabar tentang Islam dan tentang Nusantara sudah saling sampai pada awal abad ke-8, bukan sebagai bukti masuknya Islam ke istana Sriwijaya. Pembahasan ini juga mengingatkan bahwa awal Islam di Nusantara sering ditarik ke masa yang sangat tua dengan bukti yang terlalu tipis, sehingga setiap klaim perlu dicocokkan dengan sumbernya.",
    },
    catatan: "Surat ini hanya dikenal dari kutipan Ibn Abd Rabbih pada abad ke-10. Penyamaan pengirimnya dengan raja Sriwijaya adalah tafsiran modern, dan tidak ada bukti bahwa raja itu masuk Islam.",
    sumber: ["Ibn Abd Rabbih, al-'Iqd al-Farid (awal abad ke-10)", "S.Q. Fatimi, Two Letters from the Maharaja to the Khalifah (1963)", "Xin Tangshu, catatan tentang Shilifoshi"],
    kuis: {
      tanya: "Apa yang diminta sang maharaja dalam suratnya kepada Umar bin Abdul Aziz menurut sumber Arab?",
      pilihan: ["Bantuan pasukan untuk menyerang Jawa", "Izin berdagang di pelabuhan Basra", "Seseorang yang dapat menjelaskan ajaran Islam"],
      benar: 2,
      penjelasan: "Menurut kutipan Ibn Abd Rabbih, sang maharaja mengirim hadiah dan meminta khalifah mengutus orang yang dapat mengajarkan dan menjelaskan Islam."
    },
    keputusan: {
      peran: "Maharaja penguasa pelabuhan di Sumatra",
      situasi: "Kapal-kapal Arab dan Persia makin sering singgah. Pedagangnya bercerita tentang khalifah baru di Damaskus yang saleh dan berkuasa atas negeri-negeri yang luas.",
      pilihan: [
        { id: "a", teks: "Kirim surat dan hadiah kepada khalifah, dan minta dikirimi orang yang dapat menjelaskan agamanya.", konsekuensi: "Namamu dikenal di istana Umayyah, dan hubungan baik dengan pedagang dari barat terjaga.", historis: true },
        { id: "b", teks: "Tutup pelabuhan bagi pedagang dari Teluk Persia.", konsekuensi: "Skenario alternatif: tidak ada pengaruh asing baru, tetapi barang dan bea dari kapal-kapal barat hilang." },
        { id: "c", teks: "Abaikan saja kabar dari barat dan fokus pada Tiongkok.", konsekuensi: "Skenario alternatif: hubungan dengan Tang tetap kuat, tetapi pelabuhan lain bisa lebih dulu memikat pedagang Arab." }
      ],
      hasilHistoris: "Menurut sumber Arab, sang maharaja mengirim surat dan hadiah serta meminta dikirimi orang yang dapat menjelaskan Islam. Balasan khalifah tidak tercatat."
    }
  },
  {
    id: "evt4-033",
    judul: "Pelaut Nusantara menetap di Madagaskar",
    tahun: "abad ke-5 sampai ke-8",
    mulai: 450,
    akhir: 800,
    lokasi: { nama: "Lembah Barito, Kalimantan bagian selatan (perkiraan asal)", lat: -2.1, lng: 114.85, presisi: "kawasan" },
    kategori: "budaya",
    penting: true,
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fd/Vezo_fisher.jpg/960px-Vezo_fisher.jpg", alt: "Nelayan Vezo di pesisir Madagaskar", sumber: "Wikimedia Commons · CC BY-SA 2.0" },
    ringkas: "Bahasa dan gen orang Madagaskar menunjukkan bahwa sebagian leluhur mereka datang dari Nusantara, terutama Kalimantan bagian selatan.",
    cerita: {
      L1: "Jauh di seberang Samudra Hindia, di pulau Madagaskar dekat Afrika, orang berbicara dalam bahasa yang berkerabat dengan bahasa-bahasa di Kalimantan. Para ahli menyimpulkan bahwa pelaut dan pemukim dari Nusantara tiba di sana antara abad ke-5 dan ke-8. Mereka bercampur dengan pendatang dari Afrika dan menjadi leluhur bangsa Malagasi. Ini salah satu pelayaran terjauh dalam sejarah kuno.",
      L2: "Bahasa Malagasi, bahasa nasional Madagaskar, termasuk rumpun Austronesia, sama dengan bahasa Indonesia, Jawa, dan Tagalog. Pada 1951 ahli bahasa Norwegia Otto Christian Dahl menunjukkan bahwa kerabat terdekatnya adalah bahasa Ma'anyan, yang dituturkan masyarakat Dayak di lembah Sungai Barito, Kalimantan Tengah dan Kalimantan Selatan. Kesamaan itu terlihat pada kosakata dasar dan aturan bunyi. Selain itu, bahasa Malagasi menyimpan kata-kata pinjaman dari bahasa Melayu dan Jawa, terutama untuk urusan pelayaran, serta beberapa kata Sanskerta yang tampaknya masuk melalui bahasa Melayu. Bilangan Malagasi seperti telo untuk tiga, fito untuk tujuh, dan valo untuk delapan, serta kata lanitra untuk langit, masih mudah dikenali kekerabatannya dengan bahasa-bahasa di Indonesia. Petunjuk ini menunjukkan bahwa pendatang awal bukan hanya orang Ma'anyan, tetapi rombongan campuran yang terbiasa dengan dunia pelabuhan Melayu. Bukti budaya mendukung gambaran itu. Di Madagaskar terdapat perahu bercadik, padi yang ditanam di sawah berteras, alat musik valiha berupa tabung bambu bersenar yang mirip alat musik bambu di Nusantara, dan upacara mengurus kembali tulang leluhur yang mengingatkan pada adat kematian di Kalimantan. Penelitian genetika pada abad ke-21 menemukan bahwa sebagian besar penduduk Madagaskar memiliki campuran leluhur Asia Tenggara dan Afrika Timur. Salah satu kajian bahkan memperkirakan bahwa garis keturunan ibu dari Asia Tenggara berasal dari kelompok kecil, mungkin hanya beberapa puluh perempuan. Waktu kedatangan diperkirakan dari bahasa dan arkeologi. Pinjaman Sanskerta dan Melayu menunjukkan masa sesudah pengaruh India menyebar di Nusantara, dan situs-situs permukiman tertua di pantai Madagaskar juga berasal dari sekitar pertengahan milenium pertama. Jalur pelayarannya masih diperdebatkan. Sebagian ahli membayangkan kapal-kapal mengikuti angin muson melewati pantai India dan Arab, lalu turun menyusuri pantai Afrika Timur. Yang lain mengusulkan pelayaran langsung menyeberangi samudra dengan bantuan arus khatulistiwa selatan. Pelayaran seperti itu menuntut kapal besar, persediaan makanan, dan pengetahuan tentang bintang yang sudah lama dikuasai pelaut Austronesia. Kini penduduk Madagaskar berjumlah lebih dari dua puluh juta orang, dan hampir semuanya berbicara bahasa Malagasi dalam berbagai logat, dari dataran tinggi Merina sampai pesisir Vezo di barat daya.",
      L3: "Perdebatan tentang asal-usul orang Madagaskar sudah berlangsung lama. Pada abad ke-19 para pelancong Eropa melihat kemiripan bahasa Malagasi dengan bahasa Melayu, tetapi banyak yang menganggapnya hasil hubungan dagang yang belakangan. Kajian Dahl pada 1951 mengubah arah pembicaraan karena menunjuk satu kelompok bahasa yang jelas di Kalimantan. Dahl sendiri mengira kedatangan terjadi sekitar abad ke-5, sebelum pengaruh Sanskerta terlalu kuat dalam bahasa-bahasa Nusantara. Alexander Adelaar kemudian meninjau ulang data itu. Ia menemukan bahwa pinjaman dari bahasa Melayu dan Jawa lebih banyak daripada dugaan awal, termasuk istilah pelayaran dan pemerintahan. Menurutnya, para pemukim pertama kemungkinan berangkat pada abad ke-7 atau sesudahnya, ketika Sriwijaya menguasai jalur laut, dan orang Ma'anyan mungkin ikut sebagai awak atau pekerja dalam pelayaran yang dipimpin orang Melayu. Penjelasan ini membantu menerangkan mengapa bahasa dasar Malagasi dekat dengan Ma'anyan, padahal Ma'anyan adalah masyarakat pedalaman. Para arkeolog yang bekerja di Madagaskar, termasuk Robert Dewar dan Chantal Radimilahy, menemukan bahwa bukti permukiman paling awal masih sedikit dan pertanggalannya sering diperdebatkan. Bahkan ada temuan yang menunjukkan pulau itu sudah dikunjungi pemburu-peramu jauh sebelum orang Austronesia datang. Kajian bahasa yang lebih baru juga menemukan pinjaman dari bahasa-bahasa Sulawesi Selatan, sehingga awak kapal mungkin berasal dari beberapa daerah Nusantara. Nelayan Vezo di pantai barat daya masih memakai perahu bercadik, dan bentuknya sering dibandingkan dengan perahu di Nusantara, walaupun perahu bercadik juga dikenal di pantai Afrika Timur. Sisa tanaman seperti padi Asia dan kacang hijau di situs-situs Madagaskar dan Kepulauan Komoro memberi petunjuk tambahan bahwa tanaman dari Asia ikut berpindah. Sebagian peneliti membandingkan famadihana, upacara membungkus ulang jenazah leluhur di dataran tinggi Madagaskar, dengan upacara kematian kedua di Kalimantan seperti ijambe pada orang Ma'anyan, walaupun kemiripan semacam ini sulit dibuktikan sebagai warisan langsung. Data genetika memastikan adanya dua leluhur besar, Asia Tenggara dan Afrika, tetapi tidak dapat menentukan jalur pelayaran. Kajian Murray Cox dan rekan-rekannya pada 2012 memperkirakan kelompok pendiri dari Asia Tenggara hidup sekitar 1.200 tahun lalu, angka yang cocok dengan pendapat Adelaar, walaupun model genetika juga mengandung ketidakpastian. Sebagian peneliti juga menduga ada lebih dari satu gelombang kedatangan, termasuk hubungan yang berlanjut sampai masa kemudian. Alasan keberangkatan pun masih menjadi teka-teki. Ada yang membayangkan perdagangan barang dan budak di Samudra Hindia, ada yang melihat perluasan jaringan dagang, pelarian, atau kapal yang terbawa badai. Karena para pelaut itu tidak meninggalkan catatan tertulis, kisah mereka disusun dari bahasa, gen, tanaman, dan benda. Kasus ini memperlihatkan cara sejarawan bekerja sama dengan ahli bahasa, ahli genetika, dan arkeolog untuk menjawab pertanyaan yang tidak dapat dijawab oleh prasasti. Bagi Indonesia, kisah Madagaskar mengingatkan bahwa kemampuan berlayar nenek moyang Nusantara pernah menjangkau separuh lingkar Samudra Hindia.",
    },
    catatan: "Tidak ada catatan tertulis tentang pelayaran ini. Waktu dan jalur kedatangan hanya disimpulkan dari bahasa, genetika, dan arkeologi, dan perkiraannya berbeda-beda. Penanda di peta menunjuk daerah asal bahasa, bukan pelabuhan keberangkatan.",
    sumber: ["Otto Chr. Dahl, Malgache et Maanjan (1951)", "K. Alexander Adelaar, The Indonesian Migrations to Madagascar (2006)", "Murray P. Cox dkk., A Small Cohort of Island Southeast Asian Women Founded Madagascar (2012)"],
    kuis: {
      tanya: "Bahasa daerah mana di Indonesia yang paling dekat dengan bahasa Malagasi menurut penelitian Dahl?",
      pilihan: ["Bahasa Batak di Sumatra Utara", "Bahasa Ma'anyan di lembah Barito, Kalimantan", "Bahasa Bugis di Sulawesi Selatan"],
      benar: 1,
      penjelasan: "Otto Christian Dahl menunjukkan pada 1951 bahwa bahasa Malagasi paling dekat dengan bahasa Ma'anyan, yang dituturkan di lembah Sungai Barito."
    },
    keputusan: {
      peran: "Nakhoda kapal dagang dari pesisir Nusantara",
      situasi: "Setelah berbulan-bulan berlayar ke barat mengikuti angin muson, kapalmu tiba di sebuah pulau besar yang subur. Pulang berarti menunggu angin berbalik dan menempuh bahaya yang sama.",
      pilihan: [
        { id: "a", teks: "Menetap bersama awak dan penumpang, membuka ladang padi, dan berbaur dengan pendatang dari Afrika.", konsekuensi: "Permukiman baru tumbuh, dan bahasa serta adat dari Nusantara menjadi bagian dari budaya pulau itu.", historis: true },
        { id: "b", teks: "Berdagang sebentar lalu pulang ke Nusantara.", konsekuensi: "Skenario alternatif: kapal membawa pulang barang langka, tetapi tidak ada permukiman yang bertahan." },
        { id: "c", teks: "Meneruskan pelayaran ke utara menyusuri pantai Afrika.", konsekuensi: "Skenario alternatif: kamu mencapai pelabuhan-pelabuhan Arab, tetapi pulau besar itu tetap tidak berpenghuni dari Nusantara." }
      ],
      hasilHistoris: "Sebagian pelaut dan penumpang dari Nusantara menetap di Madagaskar, sehingga bahasa dan sebagian leluhur penduduknya berasal dari Asia Tenggara."
    }
  },
  {
    id: "evt4-034",
    judul: "Jayawarman II pulang dari Jawa",
    tahun: "sekitar 790",
    mulai: 790,
    akhir: 800,
    lokasi: { nama: "Phnom Kulen (Mahendraparwata), Kamboja", lat: 13.55, lng: 104.1, presisi: "situs" },
    kategori: "politik",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/47/Cascade_de_la_rivi%C3%A8re_sacr%C3%A9e_%28Phnom_Kulen%29_%286825025205%29.jpg/960px-Cascade_de_la_rivi%C3%A8re_sacr%C3%A9e_%28Phnom_Kulen%29_%286825025205%29.jpg", alt: "Sungai suci di Phnom Kulen, tempat Jayawarman II dinobatkan sebagai raja semesta", sumber: "Wikimedia Commons · CC BY 2.0" },
    ringkas: "Prasasti Kamboja mencatat bahwa Jayawarman II datang dari Jawa lalu menyatakan negerinya tidak lagi tunduk kepada Jawa.",
    cerita: {
      L1: "Prasasti Kamboja dari abad ke-11 menceritakan bahwa Jayawarman II pernah tinggal di Jawa sebelum pulang ke negerinya. Ia kemudian menyatukan daerah-daerah Khmer di sekitar Danau Tonle Sap. Seorang brahmana lalu menggelar upacara di Gunung Mahendraparwata supaya Kamboja tidak lagi tunduk kepada Jawa. Peristiwa ini dianggap awal Kerajaan Angkor yang kelak membangun Angkor Wat.",
      L2: "Kisah Jayawarman II terutama berasal dari Prasasti Sdok Kak Thom, yang dipahat pada 1052 di sebuah kuil yang kini terletak di Provinsi Sa Kaeo, Thailand, dekat perbatasan Kamboja. Prasasti itu mencatat sejarah satu keluarga pendeta yang turun-temurun melayani raja-raja Khmer. Menurut prasasti tersebut, Jayawarman datang dari Jawa untuk memerintah di kota Indrapura. Ia lalu berpindah-pindah pusat sambil menaklukkan atau merangkul para penguasa kecil di lembah Mekong dan Tonle Sap. Setelah kedudukannya cukup kuat, ia naik ke Mahendraparwata, dataran tinggi yang kini disebut Phnom Kulen. Di sana seorang brahmana bernama Hiranyadama mengajarkan upacara yang menjadikan Jayawarman raja semesta atau chakrawartin, dan menetapkan pemujaan dewaraja. Prasasti menyebut tujuan upacara itu dengan jelas, yaitu agar negeri Kambuja tidak lagi bergantung pada Jawa dan hanya memiliki satu penguasa. Para arkeolog menemukan sisa kota dan candi bata di Phnom Kulen yang sesuai dengan masa ini. Pusat terakhir Jayawarman adalah Hariharalaya di dekat Danau Tonle Sap, tempat ia wafat. Para penerusnya kemudian membangun ibu kota baru di dataran Angkor.",
      L3: "Pernyataan bahwa Jayawarman II datang dari Jawa sudah lama diperdebatkan. Dalam bahasa Khmer kuno kata Jawa dapat merujuk pada Pulau Jawa, tetapi juga dipakai untuk orang Melayu dan kadang untuk Champa. George Coedès menghubungkannya dengan Wangsa Syailendra, yang pada akhir abad ke-8 berpengaruh di Semenanjung Melayu dan menyerang pesisir Champa. Menurut pandangan ini, Jayawarman mungkin pernah menjadi tawanan atau tamu di istana Syailendra, lalu pulang membawa pengalaman tentang upacara kerajaan Jawa. Michael Vickery dan beberapa peneliti lain lebih berhati-hati. Mereka mengingatkan bahwa Prasasti Sdok Kak Thom ditulis dua setengah abad kemudian oleh keluarga pendeta yang berkepentingan memuliakan leluhurnya sendiri. Tahun 802 yang sering dikutip untuk upacara di Mahendraparwata juga tidak tertulis dalam prasasti itu, melainkan hasil perhitungan para ahli, dan ada peneliti yang mengusulkan tahun yang berbeda. Sebagian ahli bahkan menafsirkan Jawa sebagai negeri Melayu di Semenanjung, bukan pulau di selatan. Penelitian di Phnom Kulen dengan pemindaian laser dari udara sejak 2012 memperlihatkan kota yang luas dengan jalan, kanal, dan bendungan, sehingga kedudukan Mahendraparwata sebagai pusat awal Angkor kini lebih jelas. Namun hubungan dengan Jawa tetap belum terjawab. Kasus ini menunjukkan bagaimana satu kata dalam prasasti dapat menimbulkan tafsiran yang sangat berbeda tentang hubungan antarkerajaan di Asia Tenggara. Raja-raja Angkor sesudahnya mengenang Jayawarman II dengan nama anumerta Parameswara.",
    },
    catatan: "Prasasti Sdok Kak Thom ditulis sekitar 250 tahun sesudah peristiwanya. Arti kata Jawa di situ diperdebatkan, begitu pula tahun 802 untuk upacara di Mahendraparwata.",
    sumber: ["Prasasti Sdok Kak Thom (1052)", "George Coedès, The Indianized States of Southeast Asia (1968)", "Michael Vickery, Society, Economics, and Politics in Pre-Angkor Cambodia (1998)"],
    kuis: {
      tanya: "Menurut Prasasti Sdok Kak Thom, untuk apa upacara di Mahendraparwata dilakukan?",
      pilihan: ["Supaya Kamboja tidak lagi bergantung pada Jawa", "Untuk merayakan pernikahan raja dengan putri Jawa", "Untuk menyambut utusan dari Tiongkok"],
      benar: 0,
      penjelasan: "Prasasti itu menyebut upacara dewaraja diadakan agar negeri Kambuja tidak lagi bergantung pada Jawa dan rajanya menjadi penguasa tunggal."
    },
    keputusan: {
      peran: "Jayawarman II",
      situasi: "Kamu sudah menyatukan banyak penguasa kecil di lembah Tonle Sap. Namun negerimu masih dianggap berada di bawah bayang-bayang kekuasaan Jawa.",
      pilihan: [
        { id: "a", teks: "Naik ke gunung suci dan minta brahmana menobatkanmu sebagai raja semesta yang tidak tunduk kepada siapa pun.", konsekuensi: "Upacara itu memberi dasar keagamaan bagi kekuasaanmu dan dikenang sebagai awal Kerajaan Angkor.", historis: true },
        { id: "b", teks: "Kirim upeti ke Jawa supaya tidak diganggu.", konsekuensi: "Skenario alternatif: keadaan aman sementara, tetapi kedudukanmu tetap dianggap bawahan." },
        { id: "c", teks: "Siapkan armada untuk menyerang Jawa.", konsekuensi: "Skenario alternatif: perang laut yang jauh menguras tenaga, sementara musuh di dalam negeri belum tunduk." }
      ],
      hasilHistoris: "Jayawarman II dinobatkan sebagai chakrawartin di Mahendraparwata, dan peristiwa itu kemudian dianggap awal kerajaan Angkor."
    }
  },
  {
    id: "evt4-035",
    judul: "Batu doa nakhoda Buddhagupta",
    tahun: "abad ke-5",
    mulai: 400,
    akhir: 500,
    lokasi: { nama: "Seberang Perai, dekat Lembah Bujang", lat: 5.45, lng: 100.42, presisi: "kawasan" },
    kategori: "perdagangan",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1a/006_Bujang_Valley_Candi.jpg/960px-006_Bujang_Valley_Candi.jpg", alt: "Sisa bangunan suci di Lembah Bujang, Kedah", sumber: "Wikimedia Commons · CC BY-SA 3.0" },
    ringkas: "Seorang nakhoda besar dari Benggala meninggalkan batu berukir stupa dan doa keselamatan di pantai barat Semenanjung.",
    cerita: {
      L1: "Di pantai barat Semenanjung Melayu ditemukan sebuah batu dari abad ke-5 yang diukir gambar stupa. Tulisan di batu itu berisi doa agar pelayaran seorang nakhoda besar bernama Buddhagupta berhasil. Buddhagupta berasal dari Raktamrittika, kota di Benggala, India. Batu ini menunjukkan bahwa pelaut India sudah singgah di daerah Kedah jauh sebelum Sriwijaya muncul.",
      L2: "Batu Buddhagupta ditemukan pada 1834 oleh James Low, perwira Inggris yang meneliti benda kuno di Seberang Perai, daratan di seberang Pulau Pinang. Batu itu kemudian dikirim ke Kolkata dan kini disimpan di Museum India. Pada permukaannya terpahat gambar stupa dengan payung bertingkat, dikelilingi tulisan Sanskerta dalam aksara dari India selatan. Bagian pertama tulisan adalah bait ajaran Buddha tentang karma, yang menyatakan bahwa perbuatan tertimbun karena ketidaktahuan dan berakhir karena pengetahuan. Bagian berikutnya memohon keberhasilan bagi mahanawika, gelar untuk nakhoda besar, bernama Buddhagupta dari Raktamrittika, bersama rekan-rekannya. Raktamrittika diyakini berada di Benggala Barat, tempat arkeolog India menemukan sisa biara di Rajbadidanga. Nakhoda seperti Buddhagupta biasa singgah di pantai Kedah untuk menunggu pergantian angin musim sebelum menyeberang kembali ke Teluk Benggala atau meneruskan pelayaran ke timur. Di sekitar Lembah Bujang dan Sungai Mas memang ditemukan sisa permukiman, manik-manik, dan bangunan suci dari masa yang berdekatan. Prasasti ini termasuk bukti tertulis tertua di Semenanjung. Doa seperti ini menunjukkan bahwa agama dan pelayaran berjalan bersama di pelabuhan-pelabuhan Samudra Hindia.",
      L3: "Prasasti Buddhagupta sering dipakai untuk menggambarkan peran pedagang dalam penyebaran agama Buddha ke Asia Tenggara. Batu ini tidak menyebut raja setempat, tidak menyebut tanah yang dianugerahkan, dan tidak memuat sumpah kesetiaan. Yang tercatat hanyalah doa seorang pelaut asing. Karena itu banyak peneliti memakainya sebagai bukti bahwa pelabuhan di sekitar Kedah awalnya hidup dari pelayaran lintas Teluk Benggala, bukan dari kekuasaan raja yang besar. Nama Raktamrittika berarti tanah merah, dan biara di negeri itu juga dicatat peziarah Tiongkok Xuanzang ketika mengunjungi Karnasuwarna di Benggala. Tahun abad ke-5 hanya diperkirakan dari bentuk aksaranya, sehingga sebagian ahli menempatkannya sedikit lebih awal atau lebih muda. Tempat penemuannya juga perlu diperhatikan. Batu itu ditemukan di Seberang Perai, bukan di Lembah Bujang sendiri, dan laporan Low tidak menjelaskan keadaan tanah di sekitarnya dengan rinci. Ada yang menduga batu itu awalnya diletakkan di bangunan kecil dekat sungai, tempat para pelaut berdoa sebelum berangkat. Penggalian di Sungai Batu, bagian dari kompleks Lembah Bujang, menemukan sisa peleburan besi dan bangunan bata yang lebih tua, sehingga kawasan ini mungkin sudah ramai sebelum masa Buddhagupta. Namun pertanggalan sangat awal untuk Sungai Batu juga masih diperdebatkan. Nama Kataha dalam sastra India, Kadaram dalam sumber Tamil, dan Jiecha dalam catatan Yijing kemudian dipakai untuk negeri di sekitar Kedah. Prasasti kecil ini menjadi titik awal kisah panjang kawasan tersebut.",
    },
    catatan: "Batu ini ditemukan pada 1834 dan kini disimpan di Kolkata. Tahun abad ke-5 hanya perkiraan dari bentuk aksaranya.",
    sumber: ["Prasasti Buddhagupta (abad ke-5)", "Paul Wheatley, The Golden Khersonese (1961)", "Alastair Lamb, Miscellaneous Papers on Early Hindu and Buddhist Settlement in Northern Malaya and Southern Thailand (1961)"],
    kuis: {
      tanya: "Siapa Buddhagupta yang namanya terpahat pada batu dari abad ke-5 itu?",
      pilihan: ["Raja pertama Kedah", "Biksu dari Tiongkok", "Nakhoda besar dari Raktamrittika di Benggala"],
      benar: 2,
      penjelasan: "Prasasti itu memohon keberhasilan pelayaran mahanawika atau nakhoda besar Buddhagupta yang berasal dari Raktamrittika."
    },
    keputusan: {
      peran: "Buddhagupta, nakhoda besar",
      situasi: "Kapalmu sudah penuh muatan dan angin musim segera berbalik. Penyeberangan Teluk Benggala berbahaya, dan awakmu cemas.",
      pilihan: [
        { id: "a", teks: "Pahat batu bergambar stupa dengan doa keselamatan sebelum berangkat.", konsekuensi: "Awak kapal merasa tenang, dan batu itu bertahan hingga ditemukan lima belas abad kemudian.", historis: true },
        { id: "b", teks: "Berangkat segera tanpa upacara apa pun.", konsekuensi: "Skenario alternatif: waktu tidak terbuang, tetapi awak yang gelisah bisa menolak berlayar." },
        { id: "c", teks: "Tunggu satu musim lagi di Kedah.", konsekuensi: "Skenario alternatif: lebih aman, tetapi biaya hidup awak dan harga barang bisa merugikan." }
      ],
      hasilHistoris: "Buddhagupta meninggalkan batu berukir stupa dengan doa bagi keberhasilan pelayarannya di pantai barat Semenanjung."
    }
  },
  {
    id: "evt4-036",
    judul: "Utusan Langkasuka ke istana Liang",
    tahun: "515",
    mulai: 515,
    akhir: 570,
    lokasi: { nama: "Pattani, Semenanjung Melayu (perkiraan)", lat: 6.75, lng: 101.3, presisi: "kawasan" },
    kategori: "diplomasi",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/b/b2/Envoy_Achita_from_Langkasuka_to_Liang_Dynasty_Court_c526.png", alt: "Utusan Langyaxiu dalam salinan masa Song dari lukisan para utusan di istana Liang", sumber: "Wikimedia Commons · domain publik" },
    ringkas: "Catatan Dinasti Liang menyebut negeri Langyaxiu di Semenanjung mengirim surat dan utusan pada 515.",
    cerita: {
      L1: "Pada 515 sebuah negeri bernama Langyaxiu di Semenanjung Melayu mengirim utusan ke istana Dinasti Liang di Tiongkok. Rajanya, Bhagadatta, menulis surat yang memuji kaisar. Para ahli menyamakan Langyaxiu dengan Langkasuka, negeri di sekitar Pattani yang kelak masih dikenang dalam hikayat Melayu. Catatan Liang juga menggambarkan kota, istana, dan pakaian penduduk negeri itu.",
      L2: "Gambaran Langyaxiu tercatat dalam Liangshu, sejarah resmi Dinasti Liang yang disusun pada awal abad ke-7. Menurut catatan itu, negeri tersebut sangat luas, tiga puluh hari perjalanan dari timur ke barat dan dua puluh hari dari utara ke selatan, ukuran yang tentu dilebih-lebihkan. Penduduknya mengaku negeri itu sudah berdiri lebih dari empat ratus tahun, dan kotanya dikelilingi tembok bata dengan gerbang berlapis serta menara. Raja keluar dari istana dengan menunggang gajah, dinaungi payung putih, dan diiringi genderang serta panji-panji. Laki-laki dan perempuan memakai kain yang dililitkan di pinggang dan membiarkan rambutnya terurai. Negeri itu menghasilkan gaharu dan kapur barus. Liangshu juga memuat kisah pendirian negeri yang bercampur legenda, tentang seorang bangsawan bijak yang diusir ke India, menikah dengan putri raja di sana, lalu pulang untuk memerintah. Pada 515 raja Bhagadatta mengirim utusan yang namanya dalam ejaan Tiongkok berbunyi A-che-duo, membawa surat yang penuh ungkapan Buddhis. Utusan lain tercatat pada 523, 531, dan 568. Lukisan istana Liang yang menggambarkan para utusan asing juga memuat sosok dari Langyaxiu. Letak negeri ini di pantai timur Semenanjung memudahkannya menguasai jalan darat yang menyeberangi tanah genting ke pantai barat.",
      L3: "Penyamaan Langyaxiu dengan Langkasuka didasarkan pada kemiripan bunyi dan pada nama-nama serupa dalam sumber yang lebih muda. Prasasti Tanjore dari Chola menyebut Ilangasoka, catatan Tiongkok abad ke-13 menyebut Lingyasijia, dan Hikayat Merong Mahawangsa dari Kedah memuat negeri Langkasuka dalam kisah asal-usulnya. Peta Mao Kun dari masa Ming masih mencantumkan nama itu di dekat Songkhla. Paul Wheatley menempatkan pusatnya di sekitar Pattani, dan penggalian di Yarang sejak 1980-an menemukan sisa bangunan bata dan stupa yang mendukung dugaan tersebut. Namun Michel Jacq-Hergoualc'h mengingatkan bahwa catatan Liang mungkin menggabungkan keterangan tentang beberapa pelabuhan, sehingga tidak semua rincian dapat dipakai untuk satu tempat. Gambaran tembok bata dan gajah raja juga merupakan pola umum dalam deskripsi Tiongkok tentang negeri-negeri selatan. Kisah bangsawan yang pergi ke India mirip legenda asal-usul di Funan dan tempat lain, yang menghubungkan raja setempat dengan pendatang dari India. Bagi sejarawan, legenda seperti ini lebih berguna untuk melihat bagaimana para penguasa ingin dikenang daripada untuk menyusun silsilah. Lukisan para utusan yang menampilkan sosok dari Langyaxiu pun hanya bertahan dalam salinan dari masa Song, sehingga gambarnya sudah melewati tangan beberapa pelukis. Langkasuka bertahan dalam berbagai bentuk selama hampir seribu tahun, kadang merdeka, kadang di bawah pengaruh Sriwijaya atau kerajaan-kerajaan Thai. Ketahanan itu menunjukkan pentingnya pelabuhan di pantai timur Semenanjung bagi jalur dagang lintas tanah genting.",
    },
    catatan: "Pembacaan Langyaxiu sebagai Langkasuka dan letaknya di sekitar Pattani umum diterima, tetapi batas negerinya tidak diketahui.",
    sumber: ["Liangshu, bab negeri-negeri laut selatan", "Paul Wheatley, The Golden Khersonese (1961)", "Michel Jacq-Hergoualc'h, The Malay Peninsula: Crossroads of the Maritime Silk Road (2002)"],
    kuis: {
      tanya: "Siapa nama raja Langyaxiu yang mengirim utusan pada 515 menurut Liangshu?",
      pilihan: ["Purnawarman", "Jayanasa", "Bhagadatta"],
      benar: 2,
      penjelasan: "Liangshu mencatat bahwa pada 515 raja Bhagadatta dari Langyaxiu mengirim utusan dengan sepucuk surat yang memuji kaisar."
    },
    keputusan: {
      peran: "Bhagadatta, raja Langyaxiu",
      situasi: "Kapal-kapal dari Funan dan negeri-negeri lain sudah lebih dulu dikenal di istana Tiongkok. Pelabuhanmu menguasai jalan darat lintas tanah genting, tetapi belum banyak dikenal.",
      pilihan: [
        { id: "a", teks: "Kirim utusan dengan surat yang memuji kaisar dalam bahasa Buddhis.", konsekuensi: "Negerimu tercatat di istana Liang dan dikenang dalam lukisan para utusan asing.", historis: true },
        { id: "b", teks: "Bersekutu dengan Funan dan biarkan Funan yang berhubungan dengan Tiongkok.", konsekuensi: "Skenario alternatif: biaya lebih kecil, tetapi namamu tidak dikenal langsung di istana." },
        { id: "c", teks: "Kenakan bea tinggi pada pedagang yang melintasi tanah genting.", konsekuensi: "Skenario alternatif: kas penuh sementara, tetapi pedagang bisa memilih jalur laut lain." }
      ],
      hasilHistoris: "Bhagadatta mengirim utusan ke istana Liang pada 515, dan utusan Langyaxiu tercatat lagi pada 523, 531, dan 568."
    }
  },
  {
    id: "evt4-037",
    judul: "Tulang Bawang: nama besar dengan bukti tipis",
    tahun: "abad ke-5–7 (dugaan)",
    mulai: 450,
    akhir: 686,
    lokasi: { nama: "Menggala, tepi Sungai Tulang Bawang, Lampung", lat: -4.47, lng: 105.25, presisi: "kawasan" },
    kategori: "politik",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/2/21/COLLECTIE_TROPENMUSEUM_Assistent-resident_Rademakers_maakt_met_gasten_een_tocht_per_boot_op_de_Tulang_Bawang_rivier_bij_Menggala_TMnr_60034994.jpg", alt: "Perahu di Sungai Tulang Bawang dekat Menggala pada 1922", sumber: "Wikimedia Commons · CC BY-SA 3.0" },
    ringkas: "Tulang Bawang sering disebut kerajaan tertua di Lampung, tetapi sumber tertulis tentang masa awalnya sangat sedikit.",
    cerita: {
      L1: "Banyak buku menyebut Tulang Bawang di Lampung sebagai salah satu kerajaan tertua di Nusantara. Namun bukti tentang masa awalnya sangat sedikit. Namanya diambil dari sungai besar di Lampung bagian timur, dan sumber Tiongkok yang sering dikutip ternyata sulit ditelusuri. Yang lebih pasti, pada akhir abad ke-7 daerah Lampung sudah berada di bawah kekuasaan Sriwijaya.",
      L2: "Sungai Tulang Bawang mengalir dari pedalaman Lampung ke Laut Jawa di pantai timur. Lembahnya luas, berawa, dan mudah dilayari perahu, sehingga cocok untuk permukiman yang hidup dari hasil hutan, ikan, dan perdagangan sungai. Kota Menggala di tepinya kelak menjadi pelabuhan lada yang ramai pada abad ke-17 dan ke-18, ketika Lampung berada di bawah pengaruh Kesultanan Banten. Dalam buku-buku sejarah daerah abad ke-20, Tulang Bawang digambarkan sebagai kerajaan yang berdiri sejak abad ke-4 atau ke-5. Dasarnya adalah sebuah nama Tiongkok, To-lang-p'o-hwang, yang katanya disebut oleh seorang musafir. Ketika para peneliti mencari nama itu dalam sumber aslinya, mereka tidak menemukannya dalam kisah perjalanan Faxian maupun dalam bagian-bagian sejarah resmi yang biasa dikutip. Catatan Dinasti Song abad ke-5 memang menyebut negeri bernama Pohuang yang beberapa kali mengirim utusan, dan sebagian peneliti menempatkannya di Sumatra, tetapi hubungannya dengan Tulang Bawang belum terbukti. Bukti yang lebih kuat datang dari prasasti. Prasasti Palas Pasemah di Lampung Selatan dan Prasasti Bungkuk di Lampung Timur memuat sumpah dan kutukan Sriwijaya yang mirip dengan Prasasti Kota Kapur. Artinya, pada akhir abad ke-7 para penguasa di Lampung sudah diikat oleh Sriwijaya. Masyarakat adat di lembah ini kini mengenal kesatuan Mego Pak Tulang Bawang, empat kebuaian yang memiliki kisah asal-usulnya sendiri.",
      L3: "Kasus Tulang Bawang memperlihatkan bagaimana sebuah klaim sejarah dapat menyebar tanpa sumber yang jelas. Ejaan To-lang-p'o-hwang mengikuti cara lama menuliskan bunyi Tionghoa dengan huruf Latin, sehingga sulit dicocokkan dengan aksara aslinya. Sebagian penulis mengutip penulis lain, yang juga mengutip dari buku sebelumnya, hingga asal klaim itu tidak lagi dapat dilacak. Pola seperti ini sering terjadi dalam sejarah daerah, ketika keinginan memiliki kerajaan tua bertemu dengan sumber yang sedikit. Penyamaan berdasarkan kemiripan bunyi bukan hal yang mustahil, karena Langkasuka dan Kedah juga dikenali dengan cara itu. Bedanya, dalam kasus tersebut ada beberapa sumber dari berbagai zaman yang saling mendukung, sedangkan untuk Tulang Bawang belum ada. Penelitian arkeologi di lembah Tulang Bawang juga masih terbatas, sehingga belum ada situs yang dapat dipastikan sebagai pusat kerajaan sebelum Sriwijaya. Sebaliknya, prasasti-prasasti Sriwijaya di Lampung sudah dibaca dan diterbitkan para ahli epigrafi. Prasasti Bungkuk, misalnya, ditemukan di Jabung dan memakai rumusan kutukan yang hampir sama dengan prasasti di Bangka. Karena itu sejarawan yang berhati-hati lebih suka menyebut Lampung awal sebagai daerah yang dihuni banyak penguasa sungai, lalu ditundukkan Sriwijaya, tanpa memberi nama kerajaan tertentu. Di peta ini Tulang Bawang digambar samar dan diberi catatan, supaya terlihat bahwa keberadaannya sebelum Sriwijaya masih dugaan. Bagi pembaca, kasus ini menjadi latihan yang baik: setiap kali menemukan klaim kerajaan tertua, tanyakan dari sumber apa klaim itu berasal.",
    },
    catatan: "Nama To-lang-p'o-hwang sering dikutip, tetapi sumber Tiongkok aslinya belum dapat ditelusuri. Hubungan Tulang Bawang dengan negeri Pohuang dalam catatan Dinasti Song juga belum terbukti.",
    sumber: ["Prasasti Palas Pasemah dan Prasasti Bungkuk (akhir abad ke-7)", "Songshu, catatan negeri-negeri laut selatan", "O.W. Wolters, Early Indonesian Commerce (1967)"],
    kuis: {
      tanya: "Bukti apa yang paling kuat tentang keadaan Lampung pada akhir abad ke-7?",
      pilihan: ["Prasasti Palas Pasemah dan Prasasti Bungkuk", "Kisah perjalanan Faxian", "Hikayat raja-raja Banten"],
      benar: 0,
      penjelasan: "Kedua prasasti itu memuat sumpah dan kutukan Sriwijaya, sehingga menunjukkan bahwa para penguasa di Lampung sudah diikat Sriwijaya pada akhir abad ke-7."
    },
    keputusan: {
      peran: "Datu di tepi Sungai Tulang Bawang",
      situasi: "Utusan Sriwijaya datang membawa batu bertulis berisi sumpah setia dan kutukan bagi siapa pun yang berkhianat. Perahu perang mereka menunggu di muara.",
      pilihan: [
        { id: "a", teks: "Terima kekuasaan Sriwijaya dan ikut bersumpah setia.", konsekuensi: "Daerahmu aman dan ikut dalam jaringan dagang Sriwijaya, tetapi namamu tidak tercatat sebagai raja merdeka.", historis: true },
        { id: "b", teks: "Tolak utusan itu dan siapkan perlawanan di rawa-rawa.", konsekuensi: "Skenario alternatif: kamu mungkin bertahan beberapa waktu, tetapi armada Sriwijaya dapat menutup jalur dagang di muara." },
        { id: "c", teks: "Pindahkan permukiman jauh ke hulu.", konsekuensi: "Skenario alternatif: kamu bebas dari pengawasan, tetapi kehilangan akses ke kapal dagang di pantai." }
      ],
      hasilHistoris: "Pada akhir abad ke-7 para penguasa di Lampung berada di bawah Sriwijaya, seperti ditunjukkan prasasti sumpah di Palas Pasemah dan Bungkuk."
    }
  },
  {
    id: "evt4-038",
    judul: "Galuh dalam naskah Sunda",
    tahun: "abad ke-7–8 (menurut naskah)",
    mulai: 612,
    akhir: 800,
    lokasi: { nama: "Karangkamulyan, Ciamis (pusat Galuh menurut tradisi)", lat: -7.357, lng: 108.488, presisi: "kawasan" },
    kategori: "politik",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3e/Kawali_1_Gigir.jpg/960px-Kawali_1_Gigir.jpg", alt: "Sisi Prasasti Kawali dari abad ke-14, peninggalan Galuh pada masa kemudian", sumber: "Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Kerajaan Galuh di Priangan timur dikenal dari naskah Sunda yang ditulis berabad-abad kemudian, bukan dari prasasti sezaman.",
    cerita: {
      L1: "Galuh adalah kerajaan di Priangan timur, di sekitar Ciamis sekarang. Kisahnya dikenal terutama dari naskah-naskah Sunda, seperti Carita Parahyangan dari abad ke-16. Naskah itu menghubungkan raja-raja Galuh dengan Sanjaya, raja yang juga dikenal dari Prasasti Canggal di Jawa Tengah. Namun belum ada prasasti dari abad ke-7 atau ke-8 yang menyebut Galuh.",
      L2: "Carita Parahyangan ditulis dalam bahasa Sunda Kuno pada daun lontar, kemungkinan pada akhir abad ke-16. Naskah itu menceritakan raja-raja Sunda dan Galuh dari masa yang sangat tua sampai runtuhnya Pakuan. Bagian awalnya memuat kisah Sena, raja Galuh yang direbut takhtanya oleh Purbasora. Putra Sena, yaitu Sanjaya, kemudian membalas dendam, mengalahkan Purbasora, dan memerintah Galuh serta Sunda. Kisah lain yang sangat terkenal di Tatar Sunda adalah legenda Ciung Wanara, tentang seorang pangeran yang dibuang ke sungai lalu kembali merebut haknya. Legenda itu dihubungkan dengan pembagian wilayah Galuh dan Sunda, dengan Sungai Citarum sebagai batas. Situs Karangkamulyan di Ciamis dipercaya sebagai bekas pusat kerajaan dalam legenda tersebut. Di sana terdapat susunan batu yang diberi nama-nama dari cerita rakyat, seperti tempat duduk raja dan tempat sabung ayam. Nama Galuh juga muncul dalam sumber yang jauh lebih muda. Prasasti Kawali dari abad ke-14 menyebut Prabu Raja Wastu yang bertakhta di keraton Surawisesa di Kawali, ketika Galuh dan Sunda sudah bersatu. Dengan demikian Galuh terus hidup sebagai nama kerajaan dan daerah selama berabad-abad.",
      L3: "Masalah utama dalam sejarah Galuh awal adalah jarak waktu antara peristiwa dan sumbernya. Carita Parahyangan ditulis sekitar delapan ratus tahun sesudah masa Sanjaya, sehingga isinya bercampur ingatan, legenda, dan pesan moral untuk pembaca zamannya. Poerbatjaraka termasuk ahli yang memakai naskah ini untuk melengkapi Prasasti Canggal. Ia mencocokkan Sena dalam naskah dengan Sanna dalam prasasti, dan Sanjaya dalam keduanya sebagai tokoh yang sama. Banyak sejarawan mengikuti pendapat itu, tetapi sebagian lain mengingatkan bahwa kemiripan nama belum tentu berarti kesamaan tokoh. Kesulitan bertambah dengan munculnya naskah-naskah Wangsakerta pada 1970-an. Naskah itu mengaku disusun di Cirebon pada abad ke-17 dan memberi angka tahun yang sangat rinci, termasuk tahun 612 untuk berdirinya Galuh oleh Wretikandayun. Banyak ahli meragukan keaslian naskah Wangsakerta karena bahasanya, isinya yang terlalu rapi, dan cara penemuannya, sehingga angka-angka tahun dari sana tidak dapat dipakai tanpa bukti lain. Arkeologi belum banyak membantu. Situs Karangkamulyan belum memberikan temuan yang jelas berasal dari abad ke-7 atau ke-8, walaupun penelitian di sana terus dilakukan. Karena itu di peta ini Galuh digambar dengan catatan bahwa kisah awalnya berasal dari tradisi tertulis yang muda. Pembahasan tentang Galuh juga menunjukkan nilai naskah daerah. Walaupun tidak selalu tepat sebagai catatan peristiwa, naskah seperti Carita Parahyangan memperlihatkan bagaimana orang Sunda abad ke-16 memahami asal-usul kerajaan dan para leluhurnya.",
    },
    catatan: "Tidak ada prasasti sezaman yang menyebut Galuh pada abad ke-7 atau ke-8. Tahun 612 hanya berasal dari naskah Wangsakerta yang keasliannya diragukan, dan penyamaan Sena dengan Sanna masih tafsiran.",
    sumber: ["Carita Parahyangan (abad ke-16)", "Prasasti Kawali (abad ke-14)", "R.Ng. Poerbatjaraka, Riwayat Indonesia I (1952)"],
    kuis: {
      tanya: "Naskah Sunda Kuno apa yang menjadi sumber utama kisah Galuh dan Sanjaya?",
      pilihan: ["Negarakertagama", "Carita Parahyangan", "Sang Hyang Kamahayanikan"],
      benar: 1,
      penjelasan: "Carita Parahyangan, naskah lontar berbahasa Sunda Kuno dari abad ke-16, menceritakan raja-raja Galuh termasuk Sena dan Sanjaya."
    },
    keputusan: {
      peran: "Pujangga istana Sunda abad ke-16",
      situasi: "Raja memintamu menuliskan riwayat leluhur. Kamu hanya punya cerita lisan, silsilah yang tidak lengkap, dan legenda yang sudah dikenal rakyat.",
      pilihan: [
        { id: "a", teks: "Tulis riwayat raja-raja dengan memadukan silsilah dan cerita yang dikenal, sambil menyisipkan pesan tentang raja yang baik dan buruk.", konsekuensi: "Naskahmu menjadi sumber penting bagi sejarawan, walaupun isinya harus dibaca hati-hati.", historis: true },
        { id: "b", teks: "Tulis hanya nama-nama raja tanpa cerita apa pun.", konsekuensi: "Skenario alternatif: daftar itu lebih ringkas, tetapi gambaran tentang adat dan pandangan zamanmu hilang." },
        { id: "c", teks: "Tolak tugas itu karena sumbernya tidak pasti.", konsekuensi: "Skenario alternatif: tidak ada kekeliruan yang ditulis, tetapi ingatan tentang Galuh mungkin lenyap." }
      ],
      hasilHistoris: "Carita Parahyangan ditulis sebagai riwayat raja-raja Sunda dan Galuh yang memadukan silsilah, legenda, dan pesan moral."
    }
  },
  {
    id: "evt4-039",
    judul: "Candi Cangkuang di pulau kecil di Garut",
    tahun: "abad ke-8 (perkiraan)",
    mulai: 700,
    akhir: 800,
    lokasi: { nama: "Situ Cangkuang, Leles, Garut", lat: -7.103, lng: 107.919, presisi: "situs" },
    kategori: "agama",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f5/Cangkuang_3.jpg/960px-Cangkuang_3.jpg", alt: "Candi Cangkuang di Leles, Garut", sumber: "Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Candi Hindu kecil di pulau di tengah danau, ditemukan kembali pada 1966 dan berdiri di samping makam tokoh penyebar Islam.",
    cerita: {
      L1: "Candi Cangkuang berdiri di sebuah pulau kecil di tengah danau Situ Cangkuang, Garut. Candi Hindu ini diperkirakan dibangun pada abad ke-8, tetapi baru ditemukan kembali pada 1966. Di sampingnya terdapat makam Embah Dalem Arief Muhammad, tokoh penyebar Islam, dan Kampung Pulo yang hanya boleh memiliki enam rumah. Dua masa sejarah bertemu di pulau ini.",
      L2: "Jejak awal Candi Cangkuang berasal dari laporan Vorderman pada 1893, yang menyebut sebuah arca Siwa yang rusak dan makam kuno di daerah Leles. Laporan itu ditindaklanjuti pada 1966 oleh tim peneliti yang dipimpin Uka Tjandrasasmita. Mereka menemukan batu-batu candi berserakan di dekat makam di pulau tersebut. Hanya sekitar empat puluh persen batu aslinya yang ditemukan, sehingga sisanya diganti dengan batu baru ketika candi dipugar antara 1974 dan 1976. Bangunannya kecil, berdiri di atas batur persegi, dengan satu bilik yang kini berisi arca Siwa yang sudah rusak. Nama Cangkuang diambil dari sejenis pandan yang banyak tumbuh di sekitar danau. Di pulau yang sama terdapat Kampung Pulo, permukiman adat yang dipercaya didirikan oleh keturunan Arief Muhammad. Tradisi setempat menyebut tokoh itu sebagai anggota pasukan Mataram yang gagal menyerang Batavia, lalu menetap dan menyebarkan Islam. Kampung Pulo hanya memiliki enam rumah dan satu musala, yang melambangkan enam putri dan satu putra Arief Muhammad. Aturan adat melarang penambahan rumah, sehingga anak yang sudah menikah harus pindah keluar kampung.",
      L3: "Penanggalan Candi Cangkuang pada abad ke-8 tidak berasal dari prasasti, melainkan dari perbandingan bentuk bangunan dan arca dengan candi-candi di Jawa Tengah, terutama kelompok Dieng. Perkiraan itu wajar tetapi tetap longgar, karena candi di Jawa Barat sangat sedikit sehingga bahan pembandingnya terbatas. Pemugaran juga menimbulkan pertanyaan. Karena lebih dari separuh batunya baru, bentuk atap dan beberapa bagian tubuh candi merupakan rekonstruksi berdasarkan dugaan para ahli. Hal ini lazim dalam pemugaran, tetapi pengunjung sering tidak menyadari bahwa yang mereka lihat sebagian adalah hasil perkiraan. Para ahli juga membahas mengapa candi Hindu dibangun di tempat terpencil seperti pulau di danau. Ada yang menghubungkannya dengan pemujaan air dan gunung yang kuat dalam kepercayaan Sunda. Ada pula yang melihatnya sebagai tempat suci kecil milik penguasa setempat, bukan bangunan kerajaan besar. Keberadaan makam Islam di sampingnya menunjukkan bahwa tempat suci lama sering tetap dihormati ketika agama baru datang. Pola ini juga terlihat di banyak tempat lain di Jawa, ketika makam tokoh Islam dibangun di dekat situs yang lebih tua. Cangkuang kini menjadi salah satu contoh langka peninggalan Hindu di Jawa Barat yang bisa dikunjungi, di samping temuan di Batujaya dan Cibuaya. Di sekitar Leles juga pernah ditemukan alat-alat batu obsidian dari masa prasejarah, tanda bahwa daerah ini sudah lama dihuni. Bagi warga Kampung Pulo, menjaga candi dan makam sekaligus menjadi bagian dari adat yang mereka warisi.",
    },
    catatan: "Tidak ada prasasti di Candi Cangkuang. Penanggalan abad ke-8 hanya berdasarkan perbandingan gaya, dan sebagian besar bangunannya hasil rekonstruksi.",
    sumber: ["Laporan Vorderman tentang Leles (1893)", "Catatan penelitian dan pemugaran Candi Cangkuang (1966–1976)", "Sejarah Nasional Indonesia II"],
    kuis: {
      tanya: "Mengapa sebagian besar batu Candi Cangkuang merupakan batu baru?",
      pilihan: ["Karena candi itu dibangun ulang dari kayu", "Karena hanya sekitar 40 persen batu aslinya yang ditemukan", "Karena batu aslinya dibawa ke Belanda"],
      benar: 1,
      penjelasan: "Ketika ditemukan kembali, hanya sekitar empat puluh persen batu asli yang tersisa, sehingga pemugaran 1974–1976 memakai batu baru untuk bagian yang hilang."
    },
    keputusan: {
      peran: "Ketua tim pemugaran tahun 1970-an",
      situasi: "Batu asli Candi Cangkuang hanya tersisa sekitar empat puluh persen. Masyarakat ingin melihat candi berdiri utuh.",
      pilihan: [
        { id: "a", teks: "Bangun kembali candi dengan batu baru untuk bagian yang hilang, berdasarkan perbandingan dengan candi lain.", konsekuensi: "Candi kembali berdiri dan menjadi tempat belajar, walaupun sebagian bentuknya hasil perkiraan.", historis: true },
        { id: "b", teks: "Biarkan batu-batu asli tersusun di tanah tanpa membangun ulang.", konsekuensi: "Skenario alternatif: keaslian terjaga, tetapi pengunjung sulit membayangkan bentuk bangunan." },
        { id: "c", teks: "Pindahkan batu-batu itu ke museum di kota.", konsekuensi: "Skenario alternatif: batu lebih aman, tetapi hubungan candi dengan pulau dan danau hilang." }
      ],
      hasilHistoris: "Candi Cangkuang dipugar pada 1974–1976 dengan menambah batu baru, dan kini berdiri di samping makam Arief Muhammad."
    }
  },
  {
    id: "evt4-040",
    judul: "Candi Sari, bangunan bertingkat untuk para biksu",
    tahun: "akhir abad ke-8",
    mulai: 778,
    akhir: 800,
    lokasi: { nama: "Bendan, Tirtomartani, Kalasan, Sleman", lat: -7.7617, lng: 110.4747, presisi: "situs" },
    kategori: "agama",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/7c/Candi_Sari%2C_2014-03-31_07.jpg/960px-Candi_Sari%2C_2014-03-31_07.jpg", alt: "Candi Sari di Kalasan, Sleman", sumber: "Wikimedia Commons · CC BY-SA 3.0" },
    ringkas: "Candi Buddha yang tampak bertingkat dua dengan bilik-bilik berjajar, diduga tempat tinggal atau belajar para biksu.",
    cerita: {
      L1: "Candi Sari berdiri tidak jauh dari Candi Kalasan di Sleman. Bangunannya tampak bertingkat dua dengan deretan jendela, berbeda dari candi biasa yang hanya memiliki satu bilik. Karena itu para ahli menduga Candi Sari pernah dipakai sebagai wihara, yaitu tempat tinggal dan belajar para biksu. Candi ini dibangun pada masa Syailendra, sekitar akhir abad ke-8.",
      L2: "Denah Candi Sari berbentuk persegi panjang. Di bagian bawah terdapat tiga bilik yang berjajar, dan di atasnya ada tiga bilik lagi. Pada dinding bagian dalam terdapat lubang-lubang untuk menopang balok kayu, sehingga lantai atas dulu kemungkinan terbuat dari papan dan dihubungkan dengan tangga kayu. Semua bagian kayu itu sudah lama lapuk dan hilang. Atapnya dihiasi sembilan stupa yang tersusun dalam tiga baris. Dinding luarnya dipenuhi pahatan tokoh-tokoh dewa dan dewi Buddha yang berdiri anggun sambil memegang bunga teratai, dan permukaannya dulu dilapisi plester putih yang disebut bajralepa. Nama Sari berasal dari penduduk setempat, sedangkan nama aslinya tidak diketahui. Candi ini dipugar oleh pemerintah kolonial Belanda pada 1929 sampai 1930. Letaknya yang dekat dengan Candi Kalasan membuat banyak ahli mengaitkannya dengan Prasasti Kalasan tahun 778, yang menyebut pembangunan tempat tinggal bagi para biksu di samping bangunan suci Dewi Tara. Jika dugaan itu benar, Candi Sari memperlihatkan sisi kehidupan sehari-hari para biksu yang jarang tersisa.",
      L3: "Fungsi Candi Sari tidak dapat dipastikan karena tidak ada prasasti yang ditemukan di bangunan itu sendiri. Pendapat bahwa candi ini wihara bertumpu pada bentuknya yang bertingkat dan bilik-biliknya yang luas. Namun sebagian ahli mencatat bahwa di bilik bawah dulu mungkin terdapat arca, sehingga bangunan ini bisa juga berfungsi sebagai tempat pemujaan dengan ruang penyimpanan atau ruang belajar di atasnya. Perdebatan ini mirip dengan pembahasan tentang bangunan bertingkat lain dari masa yang sama, seperti di kompleks Plaosan. Pertanyaan lain menyangkut hubungan dengan Prasasti Kalasan. Prasasti itu memang menyebut tempat tinggal biksu, tetapi tidak menyebut letaknya, sehingga bangunan yang dimaksud bisa saja sudah lenyap. Para arkeolog juga mengingatkan bahwa sebagian besar wihara di Asia Tenggara kuno dibuat dari kayu dan bambu. Jika Candi Sari memang wihara, ia termasuk contoh langka yang dibangun dari batu, mungkin khusus untuk para guru atau biksu terkemuka. Lubang balok dan sisa tangga kayu yang hilang mengingatkan bahwa banyak unsur bangunan kuno tidak bertahan, sehingga gambaran kita tentang candi sering terlalu didominasi batu. Penelitian tentang bajralepa dan sisa cat juga menunjukkan bahwa candi-candi seperti ini dulu tampak putih dan berwarna, bukan abu-abu seperti sekarang. Perbandingan dengan wihara batu di India, seperti di Nalanda, juga sering dipakai, walaupun wihara India umumnya berupa deretan bilik yang mengelilingi halaman. Dengan demikian Candi Sari tetap menjadi bangunan yang unik di antara candi-candi Jawa Tengah.",
    },
    catatan: "Fungsi Candi Sari sebagai wihara masih dugaan, dan hubungannya dengan bangunan yang disebut Prasasti Kalasan belum dapat dibuktikan.",
    sumber: ["Prasasti Kalasan (778)", "Laporan pemugaran Oudheidkundige Dienst (1929–1930)", "Jacques Dumarçay, The Temples of Java (1986)"],
    kuis: {
      tanya: "Ciri apa yang membuat para ahli menduga Candi Sari adalah wihara?",
      pilihan: ["Bangunannya bertingkat dengan bilik-bilik berjajar", "Ada prasasti yang menyebutnya wihara", "Candi itu dibangun dari kayu"],
      benar: 0,
      penjelasan: "Candi Sari memiliki tiga bilik di bawah dan tiga di atas dengan bekas lantai kayu, bentuk yang cocok untuk tempat tinggal atau belajar para biksu."
    },
    keputusan: {
      peran: "Kepala biara di dekat bangunan suci Dewi Tara",
      situasi: "Raja sudah menyerahkan tanah untuk merawat bangunan suci. Para biksu membutuhkan tempat tinggal dan belajar yang layak.",
      pilihan: [
        { id: "a", teks: "Bangun gedung batu bertingkat dengan bilik-bilik dan lantai kayu di dekat bangunan suci.", konsekuensi: "Para biksu mendapat tempat yang kokoh, dan bangunannya bertahan sampai sekarang sebagai Candi Sari.", historis: true },
        { id: "b", teks: "Bangun asrama dari kayu dan bambu saja.", konsekuensi: "Skenario alternatif: biaya jauh lebih murah, tetapi bangunannya cepat lapuk dan tidak meninggalkan jejak." },
        { id: "c", teks: "Biarkan para biksu tinggal di rumah penduduk desa.", konsekuensi: "Skenario alternatif: hubungan dengan desa erat, tetapi kegiatan belajar sulit diatur." }
      ],
      hasilHistoris: "Di dekat Candi Kalasan berdiri Candi Sari, bangunan batu bertingkat yang diduga menjadi wihara para biksu."
    }
  },
  {
    id: "evt4-041",
    judul: "Holing memindahkan pusatnya ke timur",
    tahun: "742–755",
    mulai: 742,
    akhir: 755,
    lokasi: { nama: "Pesisir utara Jawa Tengah (letak pasti tidak diketahui)", lat: -6.6, lng: 110.95, presisi: "kawasan" },
    kategori: "politik",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/58/Candi_Angin_-_panoramio_%281%29.jpg/960px-Candi_Angin_-_panoramio_%281%29.jpg", alt: "Candi Angin di lereng Gunung Muria, Jepara, yang sering dikaitkan dengan Holing", sumber: "Wikimedia Commons · CC BY-SA 3.0" },
    ringkas: "Sejarah Dinasti Tang mencatat bahwa raja Holing memindahkan ibu kotanya ke timur pada masa Tianbao.",
    cerita: {
      L1: "Catatan Dinasti Tang menyebut bahwa pada masa Tianbao, antara 742 dan 755, raja Holing memindahkan pusat kerajaannya ke arah timur. Kota baru itu dalam ejaan Tiongkok disebut Poluqiasi, tetapi letaknya tidak diketahui. Perpindahan ini terjadi tidak lama setelah Sanjaya berkuasa dan sebelum Wangsa Syailendra membangun candi-candi besar di Jawa Tengah.",
      L2: "Keterangan tentang perpindahan ini terdapat dalam Xin Tangshu, sejarah baru Dinasti Tang. Catatan itu menyebut nama raja dalam ejaan Tiongkok sebagai Jiyan, yang dalam ejaan lama ditulis Ki-yen. Ia memindahkan ibu kota ke timur, ke kota Poluqiasi. Kalimatnya singkat dan tidak menjelaskan alasan perpindahan. Pada masa itu keadaan di Jawa sedang berubah. Prasasti Canggal tahun 732 menunjukkan bahwa Sanjaya baru saja menegakkan kekuasaannya di daerah Kedu. Di Sumatra, Sriwijaya sudah menguasai Selat Malaka dan Bangka, dan Prasasti Kota Kapur tahun 686 bahkan menyebut rencana menyerang Bhumi Jawa. Beberapa puluh tahun kemudian, Prasasti Kalasan tahun 778 memperlihatkan pengaruh besar Wangsa Syailendra. Perpindahan pusat Holing berada di tengah perubahan tersebut. Walaupun pusatnya pindah, nama Holing tetap dipakai dalam catatan Tiongkok. Pada masa Dali, antara 766 dan 779, Holing tercatat mengirim utusan tiga kali, dan pada awal abad ke-9 utusannya masih datang membawa hadiah. Xin Tangshu sendiri menyebut bahwa Holing juga dikenal dengan nama Shepo atau Jawa. Candi Angin di lereng Gunung Muria, Jepara, sering dikaitkan dengan Holing, walaupun umur candi itu belum dapat dipastikan.",
      L3: "Perpindahan Holing ke timur menjadi teka-teki karena letak Holing sendiri belum disepakati. Banyak ahli menempatkannya di pesisir utara Jawa Tengah, di sekitar Jepara, Pekalongan, atau Batang, berdasarkan petunjuk dalam catatan Tiongkok dan temuan seperti Prasasti Sojomerto. Jika pusat awal Holing ada di sana, pindah ke timur bisa berarti pindah ke pedalaman Jawa Tengah bagian timur atau bahkan ke Jawa Timur. Nama Poluqiasi sudah dicoba dicocokkan dengan berbagai nama tempat dalam prasasti Jawa, tetapi belum ada usulan yang meyakinkan. Para sejarawan juga mempertanyakan apa yang dimaksud penulis Tiongkok dengan Holing. Sebagian menganggapnya satu kerajaan yang terus berlanjut. Sebagian lain menduga bahwa istana Tang memakai nama Holing untuk penguasa Jawa mana pun yang mengirim utusan, sehingga perpindahan pusat bisa mencerminkan pergantian kekuasaan, bukan sekadar pindah kota. Dalam pandangan kedua, Holing pada pertengahan abad ke-8 mungkin sudah sama dengan kerajaan Medang yang dikenal dari prasasti-prasasti Jawa. Ada pula yang menghubungkan perpindahan itu dengan tekanan dari Sriwijaya, tetapi pendapat ini juga tidak memiliki bukti langsung. Karena sumbernya sangat terbatas, peristiwa ini lebih aman dipahami sebagai tanda bahwa peta kekuasaan di Jawa sedang bergeser pada pertengahan abad ke-8. Kata timur dalam catatan itu juga ditulis dari sudut pandang penulis Tiongkok yang tidak pernah datang ke Jawa, sehingga tidak boleh ditafsirkan terlalu harfiah. Prasasti Jawa sendiri tidak pernah menyebut nama Holing atau Kalingga, sehingga nama itu hanya dikenal dari sumber Tiongkok.",
    },
    catatan: "Letak ibu kota awal dan ibu kota baru Holing tidak diketahui. Penanda di peta hanya menunjuk kawasan yang sering dikaitkan dengan Holing.",
    sumber: ["Xin Tangshu, bab tentang Holing", "W.P. Groeneveldt, Notes on the Malay Archipelago and Malacca (1880)", "Sejarah Nasional Indonesia II"],
    kuis: {
      tanya: "Menurut catatan Dinasti Tang, ke arah mana raja Holing memindahkan ibu kotanya pada masa Tianbao?",
      pilihan: ["Ke barat, ke Sumatra", "Ke timur, ke kota Poluqiasi", "Ke utara, ke Semenanjung Melayu"],
      benar: 1,
      penjelasan: "Xin Tangshu mencatat bahwa pada masa Tianbao (742–755) raja Holing memindahkan ibu kota ke timur, ke kota yang disebut Poluqiasi."
    },
    keputusan: {
      peran: "Raja Holing pada pertengahan abad ke-8",
      situasi: "Kekuatan baru tumbuh di pedalaman Jawa, sementara Sriwijaya menguasai jalur laut di barat. Istanamu di pesisir terasa makin rawan.",
      pilihan: [
        { id: "a", teks: "Pindahkan ibu kota ke arah timur.", konsekuensi: "Istana menjauh dari ancaman lama, dan nama Holing tetap dikenal di istana Tang.", historis: true },
        { id: "b", teks: "Bertahan di pesisir dan memperkuat tembok kota.", konsekuensi: "Skenario alternatif: kota lama terjaga, tetapi biaya pertahanan membebani rakyat." },
        { id: "c", teks: "Tunduk kepada Sriwijaya dan membayar upeti.", konsekuensi: "Skenario alternatif: perang dapat dihindari, tetapi Holing kehilangan kedudukan sebagai kerajaan merdeka." }
      ],
      hasilHistoris: "Raja Holing memindahkan ibu kota ke timur pada masa Tianbao, dan Holing tetap mengirim utusan ke Tiongkok sesudahnya."
    }
  },
  {
    id: "evt4-042",
    judul: "Sriwijaya meminta perlindungan dan gelar dari istana Tang",
    tahun: "sekitar 702–742",
    mulai: 702,
    akhir: 742,
    lokasi: { nama: "Sriwijaya, sekitar Palembang", lat: -2.97, lng: 104.73, presisi: "kota" },
    kategori: "diplomasi",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/8/89/Audience_by_Emperor_Tang_Xuanzong2.png", alt: "Kaisar Tang Xuanzong menerima tamu di istananya, lukisan dari masa Yuan", sumber: "Wikimedia Commons · domain publik" },
    ringkas: "Utusan Shilifoshi membawa hadiah langka ke istana Tang, dan kaisar membalas dengan gelar jenderal bagi raja Sriwijaya.",
    cerita: {
      L1: "Pada awal abad ke-8, Sriwijaya, yang dalam catatan Tang disebut Shilifoshi, berkali-kali mengirim utusan ke istana Tang. Mereka membawa hadiah seperti orang kerdil, penari, dan burung kakatua. Kaisar membalas dengan gelar kehormatan bagi raja Sriwijaya dan pakaian kebesaran. Hubungan ini membantu Sriwijaya menjaga perdagangannya dengan pelabuhan Guangzhou di Tiongkok selatan.",
      L2: "Menurut Xin Tangshu, Shilifoshi mengirim utusan beberapa kali antara masa Xianheng, sekitar 670, dan masa Kaiyuan, yang berakhir pada 741. Salah satu utusan mengeluhkan perlakuan pejabat perbatasan yang merampas atau menekan pedagang mereka. Kaisar lalu memerintahkan pejabat di Guangzhou untuk menenangkan dan melindungi mereka. Catatan itu juga menyebut hadiah berupa dua orang kerdil, dua gadis dari negeri Zengzhi, serta rombongan penyanyi dan penari. Sebagai balasan, utusan Sriwijaya diberi pangkat perwira, dan raja Sriwijaya diangkat menjadi jenderal besar pengawal kaisar, lengkap dengan jubah ungu dan ikat pinggang berhias emas. Kemudian raja mengirim putranya ke istana. Sang pangeran dijamu di taman Qujiang di ibu kota Chang'an bersama para menteri, lalu diberi gelar raja kehormatan dan pangkat jenderal sebelum dipulangkan. Catatan lain menyebut utusan tahun 724 dari raja bernama Shilituobamo, yang biasanya dibaca Sri Indrawarman, membawa orang kerdil, seorang gadis Zengzhi, rombongan musik, dan burung kakatua lima warna. Gelar-gelar itu tidak berarti Sriwijaya tunduk kepada Tang. Bagi raja Sriwijaya, gelar dari kaisar menjadi tanda kehormatan yang memudahkan kapal-kapalnya diterima di pelabuhan Tiongkok.",
      L3: "Para sejarawan membaca hubungan Sriwijaya dan Tang melalui konsep yang sering disebut perdagangan upeti. Wang Gungwu, dalam kajiannya tentang perdagangan Laut Selatan, menunjukkan bahwa misi resmi ke istana sekaligus menjadi kesempatan berdagang dan mendapatkan hak istimewa. Dari sudut pandang istana Tang, negeri asing datang untuk menyatakan hormat. Dari sudut pandang Sriwijaya, misi itu adalah cara memastikan kapal-kapalnya mendapat perlakuan baik, seperti terlihat dari keluhan tentang pejabat perbatasan. Istilah Zengzhi juga dibahas. Kata itu biasanya dihubungkan dengan Zanj, sebutan Arab untuk penduduk pantai Afrika Timur, sehingga hadiah tersebut menunjukkan bahwa perdagangan manusia di Samudra Hindia sudah menjangkau Nusantara. Namun sebagian ahli berpendapat bahwa istilah itu kadang dipakai lebih longgar untuk orang berkulit gelap dari berbagai daerah. Masalah lain adalah jeda panjang dalam catatan. Setelah pertengahan abad ke-8, utusan Sriwijaya hampir tidak tercatat lagi sampai 904, ketika utusan bernama Pu Hesu dari negeri Foqi datang ke istana Tang yang sudah hampir runtuh. Jeda itu ditafsirkan berbeda-beda. Ada yang mengaitkannya dengan naiknya Syailendra, ada yang menduga Sriwijaya mengirim utusan atas nama lain, dan ada pula yang menganggapnya akibat kekacauan di Tiongkok sendiri. Ketiadaan catatan tidak selalu berarti ketiadaan hubungan, karena pedagang tetap dapat berlayar tanpa misi resmi. Gelar raja kehormatan bagi pangeran Sriwijaya, dalam bahasa Tionghoa Binyi Wang, juga menunjukkan bahwa istana Tang menempatkan Sriwijaya di antara negeri sahabat yang dihormati.",
    },
    catatan: "Pembacaan Shilituobamo sebagai Sri Indrawarman adalah rekonstruksi modern. Arti istilah Zengzhi juga masih diperdebatkan.",
    sumber: ["Xin Tangshu, bab tentang Shilifoshi", "Cefu Yuangui, catatan utusan tahun 724", "Wang Gungwu, The Nanhai Trade (1958)"],
    kuis: {
      tanya: "Apa yang diterima raja Sriwijaya dari istana Tang sebagai balasan atas utusan-utusannya?",
      pilihan: ["Gelar jenderal besar beserta jubah ungu dan ikat pinggang emas", "Sebagian wilayah di Tiongkok selatan", "Armada kapal perang Tang"],
      benar: 0,
      penjelasan: "Xin Tangshu mencatat bahwa raja Sriwijaya diangkat sebagai jenderal besar pengawal kaisar dan diberi jubah ungu serta ikat pinggang berhias emas."
    },
    keputusan: {
      peran: "Raja Sriwijaya pada awal abad ke-8",
      situasi: "Pedagangmu mengeluh diperas pejabat perbatasan di pelabuhan Tiongkok. Kamu ingin mereka diperlakukan lebih baik.",
      pilihan: [
        { id: "a", teks: "Kirim utusan dengan hadiah langka dan sampaikan keluhan langsung kepada kaisar.", konsekuensi: "Kaisar memerintahkan Guangzhou melindungi pedagangmu dan memberimu gelar kehormatan.", historis: true },
        { id: "b", teks: "Larang kapal-kapalmu berlayar ke Tiongkok.", konsekuensi: "Skenario alternatif: pedagang tidak lagi diperas, tetapi barang Tiongkok yang laris di pasar hilang." },
        { id: "c", teks: "Balas dengan menahan kapal Tiongkok di selat.", konsekuensi: "Skenario alternatif: tekanan itu bisa berhasil, tetapi juga dapat merusak hubungan dagang yang menguntungkan." }
      ],
      hasilHistoris: "Utusan Sriwijaya membawa hadiah dan keluhan ke istana Tang, dan kaisar membalas dengan perlindungan bagi pedagang serta gelar bagi raja Sriwijaya."
    }
  },
  {
    id: "evt4-043",
    judul: "Vajrabodhi singgah di Sriwijaya",
    tahun: "sekitar 717–719",
    mulai: 717,
    akhir: 720,
    lokasi: { nama: "Sriwijaya, tempat singgah dalam pelayaran ke Tiongkok", lat: -2.93, lng: 104.7, presisi: "kawasan" },
    kategori: "agama",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/8/81/Vajrabodhi%2C_14th_century%2C_Kamakura%2C_National_Museum%2CTokyo.jpg", alt: "Lukisan Vajrabodhi dari Jepang abad ke-14", sumber: "Wikimedia Commons · domain publik" },
    ringkas: "Guru Buddha esoterik dari India menunggu angin musim di Sriwijaya sebelum berlayar ke Tiongkok bersama kapal-kapal Persia.",
    cerita: {
      L1: "Sekitar tahun 717 sampai 719, biksu India bernama Vajrabodhi singgah di Sriwijaya dalam perjalanannya dari Sri Lanka ke Tiongkok. Ia adalah guru ajaran Buddha esoterik, yang juga disebut Mantrayana. Menurut riwayatnya, ia lalu berlayar bersama puluhan kapal dagang Persia. Di Tiongkok ajarannya berkembang, dan muridnya Amoghavajra menjadi biksu yang sangat berpengaruh di istana Tang.",
      L2: "Vajrabodhi lahir sekitar 671 di India dan belajar di berbagai pusat pendidikan Buddha, termasuk Nalanda. Ia mendalami ajaran esoterik, yang menekankan mantra, mandala, dan upacara pentahbisan untuk mencapai pencerahan. Setelah tinggal di Sri Lanka, ia memutuskan pergi ke Tiongkok melalui laut. Riwayat hidupnya, yang ditulis tidak lama setelah ia wafat, menyebut bahwa ia singgah di Foshi, nama Tiongkok untuk Sriwijaya. Di sana ia menunggu angin musim selama beberapa bulan dan disambut oleh raja setempat. Ia kemudian berangkat bersama rombongan kapal dagang Persia yang jumlahnya disebut tiga puluh lima. Dalam pelayaran itu badai besar menghantam rombongan, dan banyak kapal tenggelam. Vajrabodhi selamat dan tiba di Guangzhou sekitar 719, lalu sampai di Luoyang pada 720. Di Tiongkok ia menerjemahkan kitab-kitab esoterik dan mentahbiskan banyak murid sampai wafat pada 741. Muridnya, Amoghavajra, kelak menjadi penasihat beberapa kaisar Tang. Kisah ini menunjukkan bahwa Sriwijaya bukan hanya tempat belajar tata bahasa Sanskerta seperti di masa Yijing, tetapi juga tempat singgah para guru yang membawa aliran-aliran baru.",
      L3: "Sumber utama tentang Vajrabodhi adalah riwayat yang ditulis Lü Xiang dan kumpulan riwayat biksu terkemuka yang disusun Zanning pada akhir abad ke-10. Keduanya tidak selalu sejalan dalam rincian, misalnya tentang lama singgah di Sriwijaya dan jumlah kapal. Rincian seperti tiga puluh lima kapal Persia mungkin dibesar-besarkan, tetapi tetap menunjukkan ramainya pelayaran pedagang dari Teluk Persia ke Tiongkok melewati Selat Malaka. Asal-usul Amoghavajra juga diperdebatkan. Ada sumber yang menyebutnya lahir di Asia Tengah, ada yang menyebut Sri Lanka, dan satu riwayat mengatakan ia bertemu Vajrabodhi di negeri Shepo atau Jawa ketika berusia sekitar empat belas tahun. Chou Yi-liang membahas perbedaan-perbedaan ini dalam kajiannya tentang ajaran esoterik di Tiongkok pada 1945. Jika pertemuan di Jawa benar, maka Nusantara menjadi tempat lahirnya salah satu pasangan guru dan murid terpenting dalam sejarah Buddha esoterik di Asia Timur. Para ahli juga menghubungkan persinggahan Vajrabodhi dengan perkembangan ajaran esoterik di Nusantara sendiri. Prasasti-prasasti Sriwijaya di Palembang sudah memuat istilah yang berbau esoterik, dan pada abad-abad berikutnya Jawa menghasilkan kitab Sang Hyang Kamahayanikan serta arca-arca perunggu mandala. Namun hubungan langsung antara Vajrabodhi dan perkembangan itu sulit dibuktikan, karena ajaran esoterik juga datang melalui banyak guru lain. Yang pasti, jalur laut lewat Sriwijaya menjadi jalan penting bagi penyebaran aliran Buddha baru dari India ke Tiongkok, Korea, dan Jepang.",
    },
    catatan: "Lama persinggahan Vajrabodhi di Sriwijaya dan jumlah kapal Persia berbeda dalam sumber-sumber Tiongkok. Kisah pertemuannya dengan Amoghavajra di Jawa hanya terdapat dalam satu riwayat.",
    sumber: ["Lü Xiang, riwayat Vajrabodhi (abad ke-8)", "Zanning, Song Gaoseng Zhuan (988)", "Chou Yi-liang, Tantrism in China (1945)"],
    kuis: {
      tanya: "Ajaran apa yang dibawa Vajrabodhi dari India ke Tiongkok melalui Sriwijaya?",
      pilihan: ["Ajaran Buddha esoterik atau Mantrayana", "Ajaran Konghucu", "Ajaran Hindu pemuja Wisnu"],
      benar: 0,
      penjelasan: "Vajrabodhi adalah guru Buddha esoterik yang menekankan mantra, mandala, dan upacara pentahbisan, lalu mengajarkannya di Tiongkok."
    },
    keputusan: {
      peran: "Raja Sriwijaya",
      situasi: "Seorang guru terkenal dari India singgah di pelabuhanmu sambil menunggu angin musim. Ia membawa ajaran baru yang menekankan mantra dan upacara.",
      pilihan: [
        { id: "a", teks: "Sambut sang guru dengan hormat dan bantu ia melanjutkan pelayaran ke Tiongkok.", konsekuensi: "Nama Sriwijaya tercatat dalam riwayatnya, dan pelabuhanmu dikenal ramah bagi para biksu.", historis: true },
        { id: "b", teks: "Tahan sang guru agar menetap dan mengajar di istanamu saja.", konsekuensi: "Skenario alternatif: istanamu mendapat guru terkenal, tetapi hubunganmu dengan istana Tang bisa terganggu." },
        { id: "c", teks: "Abaikan kedatangannya karena kamu lebih peduli pada barang dagangan.", konsekuensi: "Skenario alternatif: tidak ada biaya, tetapi Sriwijaya kehilangan nama baik di kalangan biksu." }
      ],
      hasilHistoris: "Vajrabodhi singgah di Sriwijaya, disambut raja setempat, lalu berlayar ke Tiongkok bersama kapal-kapal Persia."
    }
  },
  {
    id: "evt4-044",
    judul: "Arca Buddha perunggu dari Sikendeng",
    tahun: "tiba di Sulawesi pada masa yang tidak diketahui",
    mulai: 400,
    akhir: 700,
    lokasi: { nama: "Sikendeng, dekat muara Sungai Karama, Mamuju", lat: -2.42, lng: 119.33, presisi: "situs" },
    kategori: "agama",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6d/Amaravati_Buddhist_sculpture%2C_ca._150_CE%2C_Government_Museum%2C_Chennai_%282%29_%2836743809174%29.jpg/960px-Amaravati_Buddhist_sculpture%2C_ca._150_CE%2C_Government_Museum%2C_Chennai_%282%29_%2836743809174%29.jpg", alt: "Arca Buddha bergaya Amarawati di Museum Chennai, India, sebagai pembanding gaya arca Sikendeng", sumber: "Wikimedia Commons · CC BY 2.0" },
    ringkas: "Arca Buddha perunggu bergaya India selatan yang ditemukan di pantai barat Sulawesi menunjukkan jauhnya jangkauan perdagangan awal.",
    cerita: {
      L1: "Pada 1921 sebuah arca Buddha dari perunggu ditemukan di Sikendeng, dekat muara Sungai Karama di Mamuju, Sulawesi Barat. Arca berdiri ini bergaya Amarawati dari India selatan atau gaya Sri Lanka yang dekat dengannya. Penemuan itu menunjukkan bahwa benda-benda dari India sudah sampai ke pantai barat Sulawesi pada masa awal hubungan dagang di Nusantara.",
      L2: "Arca Sikendeng menggambarkan Buddha dalam posisi berdiri. Jubahnya menutupi bahu kiri dan membiarkan bahu kanan terbuka, dengan lipatan kain yang halus dan berulang. Gaya seperti ini berkembang di Amarawati, daerah di lembah Sungai Krishna di India tenggara, dan kemudian di Sri Lanka. Sebagian tangan dan bagian bawah arca sudah hilang. Arca itu kini disimpan di Museum Nasional Indonesia di Jakarta. Arca Buddha bergaya serupa juga ditemukan di beberapa tempat lain di Asia Tenggara, misalnya di Jember di Jawa Timur, di Dong Duong di Vietnam, dan di Thailand. Persebaran itu menunjukkan bahwa arca-arca kecil dari logam mudah dibawa pedagang dan biksu menyeberangi laut. Lembah Sungai Karama sendiri sudah lama dihuni. Di bagian hulunya terdapat situs Kalumpang dan Minanga Sipakko, permukiman petani dan pembuat gerabah dari masa sekitar tiga ribu tahun yang lalu. Pantai Mamuju juga terletak di jalur pelayaran yang menghubungkan Selat Makassar dengan Kalimantan dan Jawa. Dengan demikian kedatangan arca Buddha di tempat ini bukan hal yang aneh, walaupun tidak ditemukan bangunan suci Buddha di sekitarnya.",
      L3: "Arca Sikendeng sulit diberi tanggal karena ditemukan tanpa konteks penggalian. Para ahli berbeda pendapat tentang masa pembuatannya. Sebagian menempatkannya dalam tradisi Amarawati abad ke-2 sampai ke-4, sebagian lain melihat ciri gaya Sri Lanka atau India selatan dari abad ke-5 sampai ke-7. Perbedaan itu penting, karena arca dari abad ke-2 akan menjadi salah satu bukti tertua pengaruh India di Nusantara. Namun masa pembuatan belum tentu sama dengan masa kedatangan. Arca logam bisa disimpan sebagai benda berharga selama beberapa generasi sebelum dibawa berlayar, lalu disimpan lagi di tempat barunya. Karena itu banyak peneliti lebih suka menganggap arca Sikendeng sebagai bukti hubungan dagang yang luas, tanpa memaksakan tahun kedatangannya. Pertanyaan lain adalah siapa pemilik arca itu. Ada yang membayangkan pedagang atau biksu dari India yang singgah di pantai Sulawesi. Ada pula yang menduga arca itu sudah berpindah tangan beberapa kali di pelabuhan Nusantara sebelum tiba di Mamuju, sehingga pemilik terakhirnya mungkin penguasa setempat yang menghargainya sebagai benda bertuah. Karena foto arca Sikendeng yang bebas lisensi sulit didapat, gambar di sini menampilkan arca Buddha bergaya Amarawati dari India sebagai pembanding. Penemuan semacam ini mengingatkan bahwa Sulawesi juga terlibat dalam jaringan perdagangan awal, walaupun pulau itu jarang muncul dalam kisah tentang kerajaan-kerajaan Hindu-Buddha. Para arkeolog juga mencatat bahwa arca semacam ini ringan dan mudah disembunyikan, sehingga sering ditemukan secara kebetulan oleh petani atau penggali pasir, bukan melalui penggalian terencana.",
    },
    catatan: "Masa pembuatan arca Sikendeng diperkirakan antara abad ke-2 dan ke-7, dan waktu tibanya di Sulawesi tidak diketahui. Gambar yang dipakai bukan arca Sikendeng, melainkan arca bergaya serupa dari India.",
    sumber: ["Koleksi Museum Nasional Indonesia", "Truman Simanjuntak dkk., kajian situs Kalumpang dan Minanga Sipakko", "Sejarah Nasional Indonesia II"],
    kuis: {
      tanya: "Gaya seni dari daerah mana yang terlihat pada arca Buddha Sikendeng?",
      pilihan: ["Gaya Amarawati dari India selatan", "Gaya Gandhara dari Afganistan", "Gaya Tang dari Tiongkok"],
      benar: 0,
      penjelasan: "Lipatan jubah dan bentuk tubuh arca Sikendeng mirip arca-arca dari Amarawati di India tenggara dan Sri Lanka."
    },
    keputusan: {
      peran: "Pemuka masyarakat di muara Sungai Karama",
      situasi: "Seorang pedagang asing menawarkan arca logam berbentuk manusia berjubah. Ia mengatakan arca itu suci dan membawa keselamatan.",
      pilihan: [
        { id: "a", teks: "Terima arca itu dan simpan sebagai benda berharga.", konsekuensi: "Arca itu bertahan berabad-abad di tanah Mamuju hingga ditemukan pada 1921.", historis: true },
        { id: "b", teks: "Lebur arca itu menjadi perkakas logam.", konsekuensi: "Skenario alternatif: logamnya berguna, tetapi bukti hubungan dengan dunia luar hilang." },
        { id: "c", teks: "Tolak tawaran itu karena tidak mengenal ajaran sang pedagang.", konsekuensi: "Skenario alternatif: tidak ada benda asing yang masuk, dan arca itu mungkin dibawa ke pelabuhan lain." }
      ],
      hasilHistoris: "Arca Buddha perunggu itu tersimpan di tanah Sikendeng sampai ditemukan pada 1921 dan kini berada di Museum Nasional Indonesia."
    }
  },
  {
    id: "evt4-045",
    judul: "Dua arca Wisnu dari Cibuaya",
    tahun: "abad ke-7–8",
    mulai: 650,
    akhir: 800,
    lokasi: { nama: "Cibuaya, Karawang", lat: -6.06, lng: 107.37, presisi: "situs" },
    kategori: "agama",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Vishnu_Cibuaya_Tarumanagara.JPG/960px-Vishnu_Cibuaya_Tarumanagara.JPG", alt: "Dua arca Wisnu dari Cibuaya, Karawang, di Museum Nasional Indonesia", sumber: "Wikimedia Commons · CC BY-SA 3.0" },
    ringkas: "Arca Wisnu bermahkota tabung dari pesisir Karawang menghubungkan Jawa Barat dengan jaringan pelabuhan di Semenanjung dan Kamboja.",
    cerita: {
      L1: "Di Cibuaya, Karawang, ditemukan dua arca Wisnu dari sekitar abad ke-7 sampai ke-8. Keduanya memakai mahkota tinggi berbentuk tabung yang mirip dengan arca Wisnu dari Kamboja dan Semenanjung Melayu pada masa yang sama. Arca-arca ini menunjukkan bahwa pemujaan Wisnu hidup di pesisir utara Jawa Barat, daerah yang dulu termasuk wilayah Tarumanagara.",
      L2: "Situs Cibuaya terletak di dataran pantai Karawang, tidak jauh dari kompleks bata Batujaya. Di sana terdapat beberapa gundukan tanah yang oleh penduduk disebut lemah duhur, artinya tanah tinggi. Penggalian di gundukan-gundukan itu menemukan sisa bangunan bata, dan dari situs inilah dua arca Wisnu ditemukan pada pertengahan abad ke-20. Kedua arca kini disimpan di Museum Nasional Indonesia di Jakarta. Wisnu digambarkan berdiri tegak dengan empat tangan, memegang lambang-lambangnya seperti cakra dan sangkha atau kerang. Ciri yang paling menonjol adalah mahkotanya yang tinggi, polos, dan berbentuk tabung, yang dalam kajian seni disebut mitra. Mahkota seperti ini jarang ditemukan di Jawa Tengah, tetapi umum pada arca Wisnu dari Kamboja masa pra-Angkor dan dari pelabuhan-pelabuhan di Semenanjung Melayu bagian utara. Bahan arca Cibuaya juga menarik, karena batuan sejenis tidak banyak terdapat di dataran Karawang, sehingga batu atau arcanya mungkin didatangkan dari tempat lain. Pemujaan Wisnu di Jawa Barat sudah terlihat pada masa Purnawarman, yang telapak kakinya di Ciaruteun disamakan dengan telapak kaki Wisnu. Arca Cibuaya memperlihatkan bahwa pemujaan itu berlanjut setelah masa prasasti Tarumanagara.",
      L3: "Arca Wisnu Cibuaya menjadi bahan penting dalam kajian Nicolas Dalsheimer dan Pierre-Yves Manguin pada 1998 tentang arca-arca Wisnu bermitra di Asia Tenggara. Mereka mengumpulkan arca sejenis dari delta Mekong, Semenanjung Melayu, dan Jawa Barat, lalu menunjukkan bahwa persebarannya mengikuti jaringan pelabuhan dagang pada pertengahan milenium pertama. Menurut mereka, arca-arca itu mungkin dipuja oleh komunitas pedagang dan penguasa pelabuhan yang saling berhubungan, bukan oleh kerajaan besar di pedalaman. Pendapat ini mengubah cara melihat Tarumanagara, yang selama ini lebih banyak dipahami dari prasasti Purnawarman di daerah Bogor. Penanggalan arca Cibuaya juga diperdebatkan. Sebagian ahli menempatkannya pada abad ke-7, sejalan dengan arca pra-Angkor yang mirip. Sebagian lain menduga arca itu lebih tua, sezaman dengan masa akhir Tarumanagara, atau sedikit lebih muda. Gaya arca yang mirip juga dapat berarti bahwa seniman atau contoh arcanya datang dari luar Jawa, sehingga perbandingan gaya harus dilakukan hati-hati. Pertanyaan lain menyangkut hubungan arca Wisnu dengan bangunan bata di Cibuaya dan stupa Buddha di Batujaya. Kedua situs berdekatan dan sebagian sezaman, sehingga pesisir Karawang tampaknya menjadi tempat bertemunya pemujaan Hindu dan Buddha. Temuan ini menunjukkan bahwa sejarah Jawa Barat sebelum abad ke-9 jauh lebih kaya daripada yang terlihat dari segelintir prasasti. Kajian semacam ini juga memperlihatkan pentingnya kerja sama antarnegara, karena arca pembanding tersimpan di museum-museum Indonesia, Thailand, Kamboja, Vietnam, dan Prancis. Tanpa perbandingan itu, arca Cibuaya mungkin hanya dianggap karya setempat yang unik.",
    },
    catatan: "Tahun penemuan dan penanggalan kedua arca Cibuaya berbeda-beda dalam laporan. Asal bahan batunya belum dipastikan.",
    sumber: ["Koleksi Museum Nasional Indonesia (nomor inventaris 7974 dan 8416)", "N. Dalsheimer dan P.-Y. Manguin, Viṣṇu mitrés et réseaux marchands en Asie du Sud-Est (1998)", "Sejarah Nasional Indonesia II"],
    kuis: {
      tanya: "Ciri apa yang membuat arca Wisnu Cibuaya mirip arca Wisnu dari Kamboja dan Semenanjung?",
      pilihan: ["Mahkota tinggi berbentuk tabung atau mitra", "Tubuh yang dibuat dari kayu cendana", "Hiasan sayap di punggung"],
      benar: 0,
      penjelasan: "Arca Cibuaya memakai mahkota polos berbentuk tabung yang disebut mitra, ciri yang umum pada arca Wisnu pra-Angkor dan arca dari Semenanjung."
    },
    keputusan: {
      peran: "Penguasa pelabuhan di pesisir Karawang",
      situasi: "Pedagang dari Semenanjung dan Kamboja sering singgah di pelabuhanmu. Mereka memuja Wisnu dalam bentuk arca bermahkota tinggi.",
      pilihan: [
        { id: "a", teks: "Dirikan bangunan suci dan arca Wisnu bergaya yang dikenal para pedagang.", konsekuensi: "Pedagang merasa disambut, dan pelabuhanmu menjadi bagian dari jaringan pemujaan yang sama.", historis: true },
        { id: "b", teks: "Larang pemujaan dewa asing di pelabuhanmu.", konsekuensi: "Skenario alternatif: adat lama terjaga, tetapi pedagang bisa memilih pelabuhan lain." },
        { id: "c", teks: "Biarkan pedagang memuja di kapal mereka sendiri.", konsekuensi: "Skenario alternatif: tidak ada biaya pembangunan, tetapi tidak ada ikatan yang lebih erat dengan para pedagang." }
      ],
      hasilHistoris: "Di Cibuaya berdiri bangunan suci dengan arca Wisnu bermahkota tabung, mirip arca di pelabuhan-pelabuhan Asia Tenggara lainnya."
    }
  },
  {
    id: "evt4-046",
    judul: "Prasasti Jambu dan baju zirah Purnawarman",
    tahun: "abad ke-5",
    mulai: 400,
    akhir: 500,
    lokasi: { nama: "Pasir Koleangkak, Nanggung, Bogor", lat: -6.585, lng: 106.53, presisi: "situs" },
    kategori: "politik",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e6/Jambu_Inscription_focus.jpg/960px-Jambu_Inscription_focus.jpg", alt: "Prasasti Jambu dengan pahatan sepasang telapak kaki di Bogor", sumber: "Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Prasasti di puncak bukit memuji Purnawarman sebagai raja yang baju zirahnya tidak tertembus senjata musuh.",
    cerita: {
      L1: "Di sebuah bukit bernama Pasir Koleangkak di Bogor terdapat Prasasti Jambu, peninggalan Raja Purnawarman dari Tarumanagara. Batu besar ini memuat dua baris syair Sanskerta dan sepasang telapak kaki. Isinya memuji Purnawarman sebagai raja yang baju zirahnya tidak dapat ditembus senjata musuh dan yang kakinya selalu berhasil menggempur kota-kota lawan.",
      L2: "Prasasti Jambu terletak di bekas perkebunan Sadeng Jambu, di Kecamatan Nanggung, sekitar tiga puluh kilometer di barat Bogor. Batu ini dilaporkan oleh Jonathan Rigg pada 1854, lalu diteliti para ahli dari lembaga ilmu pengetahuan di Batavia. Prasasti itu dipahat dalam bait-bait Sanskerta dengan huruf Pallawa. Terjemahan bebasnya kira-kira demikian: gagah, dermawan, dan setia pada kewajiban adalah raja tanpa tanding yang dahulu memerintah di Taruma, bernama Sri Purnawarman, yang baju zirahnya termasyhur tidak dapat ditembus panah musuh. Inilah sepasang telapak kakinya, yang selalu berhasil menghancurkan kota-kota musuh, membawa kebahagiaan bagi para pangeran yang setia, dan menjadi duri bagi lawan-lawannya. Pahatan telapak kaki diletakkan di samping tulisan, seperti pada prasasti-prasasti Purnawarman yang lain. Letaknya di puncak bukit memberi kesan bahwa prasasti ini menandai tempat penting, mungkin batas wilayah atau tempat kemenangan. Prasasti Jambu termasuk kelompok tujuh prasasti Tarumanagara, bersama Ciaruteun, Kebon Kopi, Tugu, Cidanghiang, Pasir Awi, dan Muara Cianten. Dari semuanya, Jambu paling menekankan sisi Purnawarman sebagai panglima perang.",
      L3: "J.Ph. Vogel menerbitkan pembacaan prasasti-prasasti Tarumanagara pada 1925, termasuk Prasasti Jambu. Ia menempatkan aksaranya pada pertengahan abad ke-5 berdasarkan perbandingan dengan aksara Pallawa di India selatan. Penanggalan ini masih diikuti, walaupun tetap berupa perkiraan karena tidak ada angka tahun. Salah satu kata dalam prasasti menarik perhatian, yaitu pura yang berarti dahulu atau pernah. Jika kata itu dipahami harfiah, prasasti Jambu mungkin dibuat setelah Purnawarman wafat, untuk mengenang kebesarannya. Ahli lain berpendapat bahwa kata itu hanya bagian dari gaya syair dan tidak perlu dibaca sebagai keterangan waktu. Perdebatan lain menyangkut makna kota-kota musuh. Sebagian sejarawan melihatnya sebagai bukti bahwa Purnawarman benar-benar menaklukkan penguasa lain di Jawa Barat, sehingga Tarumanagara tumbuh menjadi kerajaan yang cukup luas. Sebagian lain mengingatkan bahwa pujian kepahlawanan adalah bagian biasa dari syair Sanskerta untuk raja, sehingga tidak dapat dipakai untuk menghitung jumlah perang. Simbol telapak kaki juga dibahas panjang. Dalam tradisi India, jejak kaki dewa atau orang suci menandai kehadiran dan perlindungan, sedangkan jejak kaki raja dapat menandai kekuasaan atas tanah. Dengan memahat telapak kaki di batu besar, Purnawarman seolah meninggalkan tanda kehadirannya yang tetap di wilayah yang ia kuasai. Perbandingan dengan Prasasti Ciaruteun, yang menyamakan telapak kaki raja dengan telapak kaki Wisnu, menunjukkan bahwa pemahat Tarumanagara memakai lambang yang sama untuk pesan yang berbeda: kesucian di satu tempat, keperkasaan di tempat lain.",
    },
    catatan: "Prasasti Jambu tidak bertanggal. Penanggalan abad ke-5 berdasarkan bentuk aksara, dan makna kata dahulu dalam prasasti masih diperdebatkan.",
    sumber: ["Prasasti Jambu (abad ke-5)", "J.Ph. Vogel, The Earliest Sanskrit Inscriptions of Java (1925)", "Sejarah Nasional Indonesia II"],
    kuis: {
      tanya: "Apa yang dipuji dari Purnawarman dalam Prasasti Jambu?",
      pilihan: ["Baju zirahnya yang tidak tertembus senjata musuh", "Kemampuannya menulis kitab", "Pernikahannya dengan putri Tiongkok"],
      benar: 0,
      penjelasan: "Prasasti Jambu memuji Purnawarman sebagai raja yang baju zirahnya terkenal tidak dapat ditembus panah musuh dan yang kakinya menghancurkan kota-kota lawan."
    },
    keputusan: {
      peran: "Pendeta istana Tarumanagara",
      situasi: "Raja meminta sebuah tanda di puncak bukit yang menunjukkan kekuasaannya kepada kawan dan lawan.",
      pilihan: [
        { id: "a", teks: "Pahat telapak kaki raja dan syair yang memuji keberaniannya di batu besar.", konsekuensi: "Tanda itu bertahan lebih dari lima belas abad dan menjadi salah satu sumber tertua sejarah Jawa Barat.", historis: true },
        { id: "b", teks: "Dirikan tugu kayu berhias bendera raja.", konsekuensi: "Skenario alternatif: tugu itu megah, tetapi cepat lapuk dan tidak meninggalkan jejak." },
        { id: "c", teks: "Cukup umumkan kekuasaan raja melalui utusan ke desa-desa.", konsekuensi: "Skenario alternatif: pesan tersampaikan, tetapi tidak ada tanda yang tetap di wilayah itu." }
      ],
      hasilHistoris: "Di Pasir Koleangkak dipahat Prasasti Jambu dengan sepasang telapak kaki dan syair yang memuji Purnawarman."
    }
  },
  {
    id: "evt4-047",
    judul: "Prasasti Muara Cianten dan aksara yang belum terbaca",
    tahun: "abad ke-5 (perkiraan)",
    mulai: 400,
    akhir: 500,
    lokasi: { nama: "Muara Cianten, Ciaruteun Ilir, Bogor", lat: -6.519, lng: 106.684, presisi: "situs" },
    kategori: "budaya",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a6/Muara_Cianten_Inscription.jpg/960px-Muara_Cianten_Inscription.jpg", alt: "Prasasti Muara Cianten dengan tulisan ikal yang belum terbaca", sumber: "Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Batu bertulisan ikal di pertemuan Sungai Cianten dan Cisadane belum dapat dibaca sampai sekarang.",
    cerita: {
      L1: "Di tepi Sungai Cisadane, dekat muara Sungai Cianten di Bogor, ada batu besar bertulisan yang belum dapat dibaca sampai sekarang. Tulisannya berbentuk ikal seperti sulur tanaman atau cangkang kerang, sehingga sering disebut aksara ikal. Prasasti Muara Cianten berada tidak jauh dari prasasti-prasasti Purnawarman, tetapi isinya tetap menjadi teka-teki bagi para ahli.",
      L2: "Prasasti Muara Cianten dilaporkan pertama kali oleh N.W. Hoepermans pada 1864. Batu itu terletak di Kampung Pasir Muara, Desa Ciaruteun Ilir, Kecamatan Cibungbulang, tidak jauh dari tempat Sungai Cianten bertemu Sungai Cisadane. Di sekitar tempat itu juga terdapat Prasasti Ciaruteun dengan telapak kaki Purnawarman dan Prasasti Kebon Kopi dengan pahatan telapak kaki gajah. Karena berdekatan, Prasasti Muara Cianten biasanya dimasukkan ke dalam kelompok prasasti Tarumanagara. Tulisan pada batu ini terdiri dari goresan melengkung yang saling berkait, membentuk pola seperti tanaman merambat. Bentuknya tidak cocok dengan aksara Pallawa yang dipakai prasasti-prasasti Purnawarman. Para ahli membandingkannya dengan aksara cangkang atau sankhalipi, tulisan berbentuk ikal yang ditemukan di banyak tempat di India dari sekitar abad ke-4 sampai ke-8. Aksara di India itu pun belum dapat dibaca. Pola tulisan serupa juga terdapat pada Prasasti Pasir Awi di daerah Bogor, sehingga aksara ikal tampaknya pernah dipakai lebih dari sekali di Jawa Barat. Batu Muara Cianten sering terendam ketika sungai meluap, sehingga permukaannya makin aus dari tahun ke tahun.",
      L3: "Aksara cangkang di India sudah lama menarik perhatian para ahli epigrafi. Tulisan itu biasanya pendek, sering ditemukan di gua, pilar, atau batu besar di tempat ziarah, dan diduga berisi nama orang atau ungkapan doa. Beberapa ahli di India pernah mengusulkan pembacaan, tetapi usulan itu belum diterima luas karena tidak dapat diuji pada banyak contoh. Karena itu Prasasti Muara Cianten juga belum dapat dibaca. Sebagian peneliti bahkan bertanya apakah goresan itu benar-benar tulisan, atau hiasan yang meniru bentuk tulisan. Jika memang tulisan, prasasti ini menunjukkan bahwa di Jawa Barat pernah dikenal lebih dari satu sistem tulisan dari India, yaitu aksara Pallawa untuk prasasti raja dan aksara cangkang untuk tujuan lain. Penanggalan prasasti juga hanya berdasarkan kedekatannya dengan prasasti Purnawarman dan kemiripannya dengan aksara cangkang di India, sehingga abad ke-5 hanyalah perkiraan yang longgar. Kasus Muara Cianten mengingatkan bahwa sumber sejarah tidak selalu dapat dibaca. Arkeolog dan ahli epigrafi kadang hanya bisa mencatat, memotret, dan menjaga benda seperti ini sambil menunggu temuan pembanding baru. Pemindaian tiga dimensi dan pemotretan dengan cahaya miring kini dipakai di berbagai negara untuk merekam goresan yang hampir hilang, dan cara serupa dapat membantu melestarikan prasasti yang terus terkikis air sungai ini. Usaha membaca aksara cangkang juga terhambat oleh sedikitnya tulisan yang panjang, karena kebanyakan contoh hanya terdiri dari beberapa tanda. Tanpa teks dwibahasa seperti batu Rosetta di Mesir, pembacaan aksara yang hilang memang sangat sulit.",
    },
    catatan: "Prasasti Muara Cianten belum dapat dibaca, dan penanggalannya hanya perkiraan berdasarkan letak serta kemiripan dengan aksara cangkang dari India.",
    sumber: ["Laporan N.W. Hoepermans (1864)", "Richard Salomon, Indian Epigraphy (1998)", "Sejarah Nasional Indonesia II"],
    kuis: {
      tanya: "Mengapa isi Prasasti Muara Cianten belum diketahui?",
      pilihan: ["Karena tulisannya berupa aksara ikal yang belum dapat dibaca", "Karena batunya hilang dicuri", "Karena ditulis dalam bahasa Tionghoa"],
      benar: 0,
      penjelasan: "Prasasti Muara Cianten memakai tulisan ikal yang mirip aksara cangkang di India, dan aksara itu belum berhasil dibaca."
    },
    keputusan: {
      peran: "Ahli epigrafi masa kini",
      situasi: "Batu bertulisan ikal di tepi sungai makin aus karena sering terendam banjir. Tulisannya belum dapat dibaca.",
      pilihan: [
        { id: "a", teks: "Rekam permukaan batu dengan foto dan pemindaian, lalu terbitkan agar dapat dibandingkan dengan temuan lain.", konsekuensi: "Goresan yang hampir hilang terekam, dan peneliti lain dapat ikut mencoba membacanya.", historis: true },
        { id: "b", teks: "Pindahkan batu ke museum tanpa merekamnya lebih dulu.", konsekuensi: "Skenario alternatif: batu terlindung, tetapi pemindahan bisa merusak goresan dan memutus hubungannya dengan tempat asal." },
        { id: "c", teks: "Biarkan saja karena tulisannya tidak dapat dibaca.", konsekuensi: "Skenario alternatif: tidak ada biaya, tetapi goresan itu bisa hilang sebelum sempat dipelajari." }
      ],
      hasilHistoris: "Prasasti Muara Cianten tetap berada di tempatnya dan terus dicatat serta dipotret para peneliti, walaupun tulisannya belum terbaca."
    }
  },
  {
    id: "evt4-048",
    judul: "Negeri Poli dalam catatan Dinasti Liang",
    tahun: "517–522",
    mulai: 517,
    akhir: 616,
    lokasi: { nama: "Bali? (letak Poli diperdebatkan)", lat: -8.35, lng: 115.1, presisi: "pulau" },
    kategori: "diplomasi",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Liang_Wudi.jpg/960px-Liang_Wudi.jpg", alt: "Lukisan Kaisar Wu dari Dinasti Liang", sumber: "Wikimedia Commons · domain publik" },
    ringkas: "Catatan Liang menggambarkan Poli sebagai negeri pulau yang rajanya bermahkota emas dan mengirim utusan pada 517 dan 522.",
    cerita: {
      L1: "Catatan Dinasti Liang menyebut negeri Poli di sebuah pulau di laut selatan, sekitar dua bulan pelayaran dari Guangzhou. Rajanya bermarga Kaundinya, memakai mahkota emas, dan mengirim utusan ke istana Liang pada 517 dan 522. Letak Poli masih diperdebatkan. Ada yang menunjuk Bali, ada yang menunjuk Kalimantan, dan ada pula yang mencarinya di Sumatra bagian utara.",
      L2: "Gambaran Poli dalam Liangshu cukup rinci. Negeri itu disebut terletak di sebuah pulau di laut tenggara Guangzhou, dengan wilayah yang luasnya lima puluh hari perjalanan dari timur ke barat dan dua puluh hari dari utara ke selatan. Ada seratus tiga puluh enam permukiman di dalamnya. Penduduknya memakai kain kapas yang dililitkan di tubuh. Rajanya memakai kain bercorak, kalung manik-manik, dan mahkota emas setinggi lebih dari satu kaki yang dihiasi permata. Ia duduk di kursi tinggi berlapis emas dengan alas kaki dari perak, sementara para pelayan perempuan memegang kipas bulu merak dan pengusir lalat dari bulu putih. Ketika raja keluar, ia naik kereta yang ditarik gajah, diiringi tiupan kerang dan bunyi genderang. Liangshu juga mencatat bahwa penduduk Poli mengaku istri Raja Suddhodana, ayah Buddha, berasal dari negeri mereka. Utusan pertama datang pada 517 membawa surat, dan utusan kedua pada 522 membawa hadiah seperti burung kakatua putih dan wewangian. Poli kemudian disebut lagi dalam catatan Dinasti Sui, yang mencatat utusannya pada 616. Gambaran ini menunjukkan kerajaan yang memakai lambang-lambang India untuk memperlihatkan kebesaran rajanya.",
      L3: "Letak Poli menjadi bahan perdebatan sejak para sarjana Eropa abad ke-19 mulai menerjemahkan catatan Tiongkok. Sebagian sarjana awal mencocokkannya dengan Bali karena kemiripan bunyi. Sebagian lain menghubungkannya dengan Po-ni, nama yang kemudian dipakai untuk Brunei di Kalimantan utara, padahal kedua nama itu ditulis dengan aksara yang berbeda dan muncul pada masa yang berbeda. Ada pula yang menempatkan Poli di pantai utara atau timur Sumatra, berdasarkan arah dan jarak pelayaran dalam catatan Sui. Masalahnya, jarak dan arah dalam sumber Tiongkok sering kabur, dan ukuran wilayah yang disebut jelas dibesar-besarkan. Karena itu tidak ada satu usulan yang dapat dibuktikan. Peta ini memberi penanda di Bali hanya sebagai salah satu kemungkinan, dengan catatan bahwa letaknya diperdebatkan. Keterangan tentang istri Raja Suddhodana juga menarik. Klaim itu menunjukkan bahwa penguasa Poli ingin menghubungkan negerinya dengan tanah kelahiran Buddha, sama seperti raja-raja lain di Asia Tenggara yang menyusun kisah asal-usul berkaitan dengan India. Marga Kaundinya juga dikenal dalam kisah asal-usul Funan, sehingga sebagian ahli melihatnya sebagai gelar kebangsawanan yang tersebar di kawasan ini. Catatan tentang Poli menunjukkan betapa banyak negeri di Nusantara awal yang hanya dikenal namanya dari Tiongkok, tanpa prasasti atau situs yang dapat dikaitkan dengan pasti. Keterangan tentang kereta gajah, kipas merak, dan kerang yang ditiup juga mirip gambaran istana Langkasuka dan Funan, sehingga sebagian unsur mungkin mengikuti pola penulisan Tiongkok tentang raja-raja di selatan.",
    },
    catatan: "Letak Poli tidak diketahui; Bali, Kalimantan, dan Sumatra bagian utara sama-sama pernah diusulkan. Penanda di peta hanya salah satu kemungkinan.",
    sumber: ["Liangshu, bab negeri-negeri laut selatan", "Suishu, bab tentang Poli", "W.P. Groeneveldt, Notes on the Malay Archipelago and Malacca (1880)"],
    kuis: {
      tanya: "Klaim apa yang diceritakan penduduk Poli kepada penulis Tiongkok?",
      pilihan: ["Bahwa istri Raja Suddhodana, ayah Buddha, berasal dari negeri mereka", "Bahwa mereka keturunan kaisar Han", "Bahwa negeri mereka tidak pernah berdagang dengan siapa pun"],
      benar: 0,
      penjelasan: "Liangshu mencatat bahwa penduduk Poli mengaku istri Raja Suddhodana berasal dari negeri mereka, cara untuk menghubungkan Poli dengan tanah kelahiran Buddha."
    },
    keputusan: {
      peran: "Raja Poli",
      situasi: "Kabar tentang istana Liang yang memuliakan agama Buddha sampai ke negerimu. Kaisar Wu terkenal sangat saleh.",
      pilihan: [
        { id: "a", teks: "Kirim utusan dengan surat dan hadiah, serta ceritakan hubungan negerimu dengan keluarga Buddha.", konsekuensi: "Negerimu tercatat dalam sejarah resmi Liang dengan gambaran yang megah.", historis: true },
        { id: "b", teks: "Kirim pedagang biasa tanpa utusan resmi.", konsekuensi: "Skenario alternatif: perdagangan tetap jalan, tetapi negerimu tidak dikenal di istana." },
        { id: "c", teks: "Tutup negerimu dari kapal asing.", konsekuensi: "Skenario alternatif: tidak ada pengaruh luar, tetapi kemakmuran dari perdagangan hilang." }
      ],
      hasilHistoris: "Poli mengirim utusan ke istana Liang pada 517 dan 522, dan kemudian tercatat lagi pada masa Dinasti Sui."
    }
  },
  {
    id: "evt4-049",
    judul: "Bahasa Melayu Kuno dalam prasasti Sriwijaya",
    tahun: "682–abad ke-10",
    mulai: 682,
    akhir: 800,
    lokasi: { nama: "Palembang, pusat Sriwijaya", lat: -2.975, lng: 104.78, presisi: "kota" },
    kategori: "budaya",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/ff/Prasasti_Boom_Baru.jpg/960px-Prasasti_Boom_Baru.jpg", alt: "Prasasti Boom Baru dari Palembang, salah satu prasasti Sriwijaya", sumber: "Wikimedia Commons · CC0" },
    ringkas: "Prasasti-prasasti Sriwijaya adalah tulisan tertua yang bertanggal dalam bahasa Melayu, leluhur bahasa Indonesia dan Malaysia.",
    cerita: {
      L1: "Prasasti Kedukan Bukit tahun 682 adalah tulisan bertanggal tertua dalam bahasa Melayu Kuno. Bahasa yang sama dipakai di prasasti-prasasti Sriwijaya lain di Palembang, Jambi, Bangka, dan Lampung. Bahasa ini bercampur dengan banyak kata Sanskerta, tetapi susunan kalimatnya sudah Melayu. Bahasa Melayu Kuno inilah salah satu leluhur bahasa Indonesia dan bahasa Malaysia sekarang.",
      L2: "Prasasti Sriwijaya ditulis dengan aksara Pallawa akhir, tetapi bahasanya bukan Sanskerta seperti prasasti Kutai atau Tarumanagara. Para juru tulis Sriwijaya memilih bahasa yang dipakai sehari-hari di istana dan pelabuhan. Dalam prasasti itu sudah muncul kata-kata yang mudah dikenali penutur bahasa Indonesia, seperti wanua untuk tempat tinggal atau negeri, wulan untuk bulan, kamu, dan tida untuk tidak. Imbuhan juga mirip, walaupun bentuknya agak berbeda. Awalan mar- dipakai seperti ber-, misalnya marlapas yang berarti berlepas atau berangkat. Awalan ni- dipakai seperti di-, untuk kalimat pasif. Di samping itu ada banyak kata Sanskerta, terutama untuk urusan agama dan kerajaan, seperti siddhayatra yang berarti perjalanan suci yang berhasil, dan sukhacitta yang berarti bersuka hati. Beberapa prasasti, seperti Kota Kapur dan Telaga Batu, juga memuat kata-kata yang tidak lagi dipahami dan mungkin berasal dari bahasa lain di Sumatra. Bahasa Melayu Kuno tidak hanya ditemukan di Sumatra. Prasasti Sojomerto di Jawa Tengah dan Prasasti Gandasuli dari abad ke-9 juga memakainya, begitu pula Prasasti Keping Tembaga Laguna dari Filipina tahun 900. Persebaran ini menunjukkan bahwa bahasa Melayu sudah menjadi bahasa pergaulan di kawasan yang luas.",
      L3: "Kajian modern tentang bahasa prasasti Sriwijaya dimulai dengan terbitan George Coedès pada 1930, yang membaca dan menerjemahkan prasasti-prasasti Melayu dari Palembang, Bangka, dan Jambi. Coedès menyebut bahasanya Melayu Kuno, dan sebutan itu masih dipakai. Namun para ahli bahasa membahas seberapa dekat hubungan bahasa ini dengan bahasa Melayu klasik dalam naskah-naskah abad ke-16 dan sesudahnya. Beberapa ciri, seperti awalan ni- dan mar-, tidak bertahan dalam bahasa Melayu klasik, sehingga sebagian ahli berpendapat bahasa prasasti Sriwijaya adalah salah satu ragam Melayu yang berkerabat, bukan leluhur langsung semua bahasa Melayu sekarang. Ahli lain melihat perbedaan itu sebagai perubahan biasa selama hampir seribu tahun. Masalah lain adalah kata-kata yang belum dipahami dalam rumusan kutukan prasasti Sriwijaya. Kata-kata itu mungkin berasal dari bahasa setempat yang bukan Melayu, atau dari istilah upacara yang maknanya sudah hilang. Para peneliti seperti J.G. de Casparis dan Boechari mencoba menafsirkan bagian-bagian itu, tetapi sebagian masih menjadi teka-teki. Pemakaian bahasa Melayu dalam prasasti juga ditafsirkan secara politis. Dengan menulis sumpah dan kutukan dalam bahasa yang dipahami banyak orang, penguasa Sriwijaya memastikan bahwa ancamannya dimengerti para pejabat dan penguasa daerah. Prasasti berbahasa Melayu juga muncul di tempat-tempat yang jauh dari Palembang, sehingga bahasa itu tampaknya menjadi alat pemersatu bagi jaringan Sriwijaya. Bagi bangsa Indonesia, prasasti-prasasti ini memperlihatkan bahwa bahasa yang kini dipakai sebagai bahasa nasional memiliki akar tertulis yang sudah berumur lebih dari seribu tiga ratus tahun.",
    },
    catatan: "Hubungan langsung antara bahasa prasasti Sriwijaya dan bahasa Melayu klasik masih dibahas para ahli bahasa. Sebagian kata dalam rumusan kutukan belum dapat diartikan.",
    sumber: ["Prasasti Kedukan Bukit, Talang Tuwo, Kota Kapur, dan Telaga Batu", "George Coedès, Les inscriptions malaises de Çrīvijaya (1930)", "J.G. de Casparis, Prasasti Indonesia II (1956)"],
    kuis: {
      tanya: "Awalan apa dalam bahasa Melayu Kuno prasasti Sriwijaya yang dipakai seperti awalan ber- sekarang?",
      pilihan: ["Awalan mar-", "Awalan ka-", "Awalan pa-"],
      benar: 0,
      penjelasan: "Dalam prasasti Sriwijaya, awalan mar- dipakai seperti ber-, misalnya marlapas yang berarti berlepas atau berangkat."
    },
    keputusan: {
      peran: "Juru tulis istana Sriwijaya",
      situasi: "Raja ingin memahat sumpah setia yang harus dipatuhi para pejabat di berbagai daerah. Kamu harus memilih bahasa tulisannya.",
      pilihan: [
        { id: "a", teks: "Tulis dalam bahasa Melayu yang dipakai sehari-hari, dengan istilah Sanskerta untuk urusan agama dan kerajaan.", konsekuensi: "Sumpah itu dipahami banyak orang, dan prasastinya menjadi tulisan Melayu tertua yang bertahan.", historis: true },
        { id: "b", teks: "Tulis seluruhnya dalam bahasa Sanskerta seperti raja-raja di Jawa.", konsekuensi: "Skenario alternatif: prasasti terlihat megah, tetapi hanya sedikit pejabat yang memahami isinya." },
        { id: "c", teks: "Tidak usah ditulis, cukup diucapkan dalam upacara.", konsekuensi: "Skenario alternatif: upacara tetap berlangsung, tetapi tidak ada bukti tertulis yang tersisa." }
      ],
      hasilHistoris: "Sriwijaya menuliskan prasasti-prasastinya dalam bahasa Melayu Kuno bercampur istilah Sanskerta, dan itulah tulisan Melayu tertua yang dikenal."
    }
  },
  {
    id: "evt4-050",
    judul: "Kemenyan dan damar Sumatra dijual sebagai barang Persia",
    tahun: "abad ke-5–8",
    mulai: 430,
    akhir: 800,
    lokasi: { nama: "Tapanuli dan Barus, Sumatra Utara", lat: 2.05, lng: 98.55, presisi: "kawasan" },
    kategori: "perdagangan",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/9/94/COLLECTIE_TROPENMUSEUM_Drie_soorten_benzo%C3%AB_te_Tapanoeli_TMnr_10012872.jpg", alt: "Tiga jenis kemenyan dari Tapanuli, foto awal abad ke-20", sumber: "Wikimedia Commons · CC BY-SA 3.0" },
    ringkas: "Getah wangi dari hutan Sumatra menggantikan kemenyan Arab di pasar Tiongkok, walaupun tetap disebut barang Persia.",
    cerita: {
      L1: "Sejak sekitar abad ke-5, getah wangi dari hutan Sumatra mulai dijual di pasar Tiongkok. Kemenyan dari pohon Styrax dan damar tertentu dipakai sebagai pengganti kemenyan dan mur dari Arab dan Persia. Menurut sejarawan O.W. Wolters, barang-barang Sumatra itu tetap dijual dengan sebutan barang Persia. Perdagangan ini membantu tumbuhnya pelabuhan-pelabuhan di Sumatra.",
      L2: "Kemenyan Sumatra berasal dari getah pohon Styrax yang tumbuh di dataran tinggi Tapanuli. Petani melukai kulit batang, lalu menunggu beberapa bulan sampai getah mengeras sebelum dipanen. Cara ini masih dilakukan para petani kemenyan di Tapanuli Utara dan Humbang Hasundutan sampai sekarang. Di pantai barat, pelabuhan Barus terkenal dengan kapur barus, kristal wangi dari pohon Dryobalanops yang sangat dihargai di Tiongkok, India, dan Timur Tengah. Pada masa itu, istana dan kuil di Tiongkok membutuhkan banyak wewangian untuk upacara, pengobatan, dan kehidupan sehari-hari. Wewangian terbaik seperti kemenyan Arab dan mur didatangkan dari Arabia dan Afrika Timur melalui pedagang Persia, sehingga di Tiongkok disebut barang Bosi atau Persia. Wolters menemukan bahwa kitab-kitab obat Tiongkok mulai menyebut jenis-jenis wewangian baru yang asalnya dari laut selatan, tetapi masih memakai nama Persia. Salah satunya adalah anxixiang, yang berarti wewangian dari Anxi atau Parthia, nama yang lama-kelamaan dipakai untuk kemenyan Sumatra. Dengan kata lain, barang Sumatra mengisi tempat barang Persia yang mahal dan jauh. Kapal-kapal yang membawa barang itu, termasuk kapal Kunlun dari Asia Tenggara, singgah di pelabuhan-pelabuhan di Selat Malaka dan pantai Sumatra.",
      L3: "Pendapat Wolters disampaikan dalam bukunya Early Indonesian Commerce pada 1967 dan menjadi salah satu penjelasan paling berpengaruh tentang asal-usul Sriwijaya. Ia berpendapat bahwa ketika jalur darat ke Asia Tengah terganggu dan permintaan wewangian di Tiongkok meningkat, para penguasa pelabuhan di Sumatra bagian tenggara memanfaatkan peluang dengan menyediakan barang pengganti dan menguasai jalur pelayaran langsung ke Tiongkok. Kantoli, lalu Sriwijaya, menurutnya tumbuh dari perdagangan ini. Banyak sejarawan menerima garis besar pendapat itu, tetapi sebagian rinciannya dikritik. Identifikasi wewangian dalam kitab obat Tiongkok tidak selalu pasti, karena satu nama dapat dipakai untuk beberapa jenis getah. Pendapat bahwa damar pinus Sumatra dipakai sebagai pengganti kemenyan Arab juga sulit dibuktikan dengan sumber yang ada. Arkeologi juga memberi gambaran yang sedikit berbeda. Penggalian di Lobu Tua, Barus, menunjukkan bahwa pelabuhan itu paling ramai pada abad ke-9 sampai ke-11, lebih muda daripada masa yang dibahas Wolters. Artinya, perdagangan wewangian awal mungkin berlangsung melalui pelabuhan lain yang belum ditemukan, atau skalanya masih kecil. Meskipun demikian, gagasan bahwa hasil hutan Sumatra menjadi bagian dari pasar dunia sejak pertengahan milenium pertama tetap kuat. Gagasan itu juga mengingatkan bahwa nama barang dalam perdagangan sering tidak menunjuk tempat asalnya, sebagaimana kain atau kopi pun kerap dinamai menurut pelabuhan tempat barang itu dijual, bukan tempat barang itu dihasilkan.",
    },
    catatan: "Identifikasi jenis wewangian dalam kitab-kitab Tiongkok tidak selalu pasti, dan bukti arkeologis perdagangan kemenyan pada abad ke-5 masih sedikit.",
    sumber: ["O.W. Wolters, Early Indonesian Commerce (1967)", "Claude Guillot dkk., Lobu Tua: Sejarah Awal Barus (2002)", "Kitab obat masa Tang, Tang Bencao (659)"],
    kuis: {
      tanya: "Dengan sebutan apa getah wangi dari Sumatra dijual di pasar Tiongkok menurut Wolters?",
      pilihan: ["Sebagai barang Persia", "Sebagai barang Jepang", "Sebagai barang Romawi"],
      benar: 0,
      penjelasan: "Wolters berpendapat bahwa kemenyan dan getah wangi Sumatra menggantikan wewangian dari Arab dan Persia, tetapi tetap dijual dengan sebutan barang Persia."
    },
    keputusan: {
      peran: "Penguasa pelabuhan di Sumatra pada abad ke-5",
      situasi: "Pedagang Tiongkok mencari wewangian Persia yang makin sulit didapat. Di hutan negerimu ada getah wangi yang mirip.",
      pilihan: [
        { id: "a", teks: "Kumpulkan getah wangi dari pedalaman dan jual kepada kapal-kapal yang menuju Tiongkok.", konsekuensi: "Pelabuhanmu makin ramai, dan barang dari hutan Sumatra masuk ke pasar dunia.", historis: true },
        { id: "b", teks: "Simpan getah itu hanya untuk upacara di negerimu sendiri.", konsekuensi: "Skenario alternatif: adat terjaga, tetapi peluang dagang yang besar hilang." },
        { id: "c", teks: "Larang pedagang asing masuk ke pedalaman dan naikkan harga tinggi-tinggi.", konsekuensi: "Skenario alternatif: keuntungan sesaat besar, tetapi pedagang dapat beralih ke pelabuhan lain." }
      ],
      hasilHistoris: "Getah wangi dan kapur barus dari Sumatra masuk ke pasar Tiongkok, dan pelabuhan-pelabuhan Sumatra tumbuh dari perdagangan ini."
    }
  },
  {
    id: "evt4-051",
    judul: "Kapal-kapal Kunlun di pelabuhan Guangzhou",
    tahun: "sekitar 750",
    mulai: 748,
    akhir: 754,
    lokasi: { nama: "Guangzhou, Tiongkok selatan", lat: 23.13, lng: 113.26, presisi: "kota" },
    kategori: "perdagangan",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/c/ce/Ganjin_wajyo_portrait.JPG", alt: "Arca biksu Jianzhen dari pernis kering di kuil Toshodai-ji, Nara", sumber: "Wikimedia Commons · domain publik" },
    ringkas: "Kisah perjalanan biksu Jianzhen menggambarkan sungai Guangzhou yang penuh kapal Brahmana, Persia, dan Kunlun.",
    cerita: {
      L1: "Sekitar tahun 750, biksu Tiongkok bernama Jianzhen singgah di Guangzhou dalam perjalanannya yang panjang ke Jepang. Kisah perjalanannya mencatat bahwa sungai di kota itu penuh kapal Brahmana, Persia, dan Kunlun yang tidak terhitung jumlahnya. Kapal Kunlun adalah kapal dari Asia Tenggara. Catatan ini memperlihatkan peran pelaut Nusantara dalam perdagangan besar ke Tiongkok.",
      L2: "Jianzhen, yang di Jepang dikenal sebagai Ganjin, diundang untuk mengajarkan tata tertib biksu di Jepang. Ia mencoba menyeberang berkali-kali dan gagal. Pada percobaan kelima tahun 748, kapalnya diterjang badai dan terdampar di Pulau Hainan. Dari sana rombongannya berjalan ke utara dan tinggal beberapa waktu di Guangzhou. Kisah perjalanan itu ditulis pada 779 oleh Omi no Mifune, seorang sarjana Jepang, berdasarkan catatan murid-murid Jianzhen. Menurut kisah itu, di Sungai Mutiara berlabuh kapal-kapal Brahmana, Persia, dan Kunlun yang tidak diketahui jumlahnya. Semuanya penuh wewangian, obat-obatan, dan barang berharga yang ditumpuk setinggi gunung. Kapal-kapal itu sangat dalam, enam sampai tujuh zhang, atau kira-kira dua puluh meter. Di kota itu juga tinggal orang dari Sri Lanka, orang Arab, dan bangsa-bangsa lain, serta ada tiga kuil Brahmana. Penulis Tiongkok masa Tang menyebut kapal Kunlun dibuat dari papan yang diikat dengan tali serat kelapa, tanpa paku besi, dan direkatkan dengan getah supaya air tidak masuk. Cara membuat kapal seperti ini cocok dengan sisa perahu kuno yang ditemukan di Nusantara. Jianzhen sendiri kehilangan penglihatannya dalam perjalanan itu, tetapi akhirnya tiba di Jepang pada 753 dan mendirikan kuil Toshodai-ji di Nara.",
      L3: "Sebutan Kunlun dalam sumber Tiongkok sudah lama dibahas para ahli. Awalnya kata itu adalah nama pegunungan legendaris di barat, tetapi sejak sekitar abad ke-4 dipakai juga untuk orang-orang berkulit gelap dari selatan dan untuk negeri-negeri di Asia Tenggara. Dalam konteks kapal, kunlun bo berarti kapal dari laut selatan. Pierre-Yves Manguin, dalam kajiannya tentang kapal Asia Tenggara, menunjukkan bahwa gambaran kapal Kunlun dalam sumber Tiongkok cocok dengan tradisi pembuatan perahu di Nusantara: papan diikat tali melalui tonjolan berlubang, tanpa paku, dan kapal berukuran besar dengan beberapa tiang layar. Tradisi ini terlihat pada perahu Punjulharjo di Rembang dan perahu Pontian di Semenanjung. Namun Kunlun tidak hanya menunjuk orang Melayu. Kata itu juga dipakai untuk orang Champa, Khmer, dan penduduk pesisir lain, sehingga tidak semua kapal Kunlun berasal dari Sumatra atau Jawa. Kisah Jianzhen juga perlu dibaca sebagai tulisan sastra keagamaan yang memuji ketabahan sang guru. Gambaran barang yang bertumpuk setinggi gunung adalah gaya bahasa, bukan hitungan. Meskipun demikian, catatan itu sejalan dengan sumber lain yang menunjukkan bahwa Guangzhou abad ke-8 adalah pelabuhan antarbangsa dengan komunitas asing yang besar. Kehadiran kapal Kunlun di sana menunjukkan bahwa pelaut Asia Tenggara bukan hanya penerima kapal asing, tetapi juga pengangkut barang dalam jaringan dagang yang luas. Beberapa puluh tahun kemudian, kapal karam di dekat Belitung yang membawa ribuan keramik Tang menunjukkan bahwa perdagangan antara Tiongkok dan Nusantara terus berkembang.",
    },
    catatan: "Kisah perjalanan Jianzhen ditulis sekitar tiga puluh tahun sesudah peristiwanya dan memakai gaya sastra. Sebutan Kunlun tidak selalu berarti orang Nusantara.",
    sumber: ["Omi no Mifune, Todaiwajo Toseiden (779)", "Huilin, Yiqiejing Yinyi (awal abad ke-9)", "Pierre-Yves Manguin, The Southeast Asian Ship: An Historical Approach (1980)"],
    kuis: {
      tanya: "Bagaimana kapal Kunlun dibuat menurut penulis Tiongkok masa Tang?",
      pilihan: ["Dari papan yang diikat tali serat tanpa paku besi", "Seluruhnya dari besi", "Dari satu batang pohon tanpa sambungan"],
      benar: 0,
      penjelasan: "Penulis masa Tang menyebut kapal Kunlun dibuat dari papan yang diikat tali serat kelapa tanpa paku besi, cocok dengan tradisi perahu di Nusantara."
    },
    keputusan: {
      peran: "Nakhoda kapal Kunlun di Guangzhou",
      situasi: "Kapalmu penuh wewangian dari Sumatra. Pasar Guangzhou ramai, tetapi pejabat pelabuhan meminta bea yang tinggi.",
      pilihan: [
        { id: "a", teks: "Bayar bea, jual muatan, dan beli sutra serta keramik untuk dibawa pulang.", konsekuensi: "Pelayaranmu menguntungkan, dan kapal-kapal Kunlun tetap menjadi pemandangan biasa di Guangzhou.", historis: true },
        { id: "b", teks: "Berlayar ke pelabuhan lain tanpa berdagang.", konsekuensi: "Skenario alternatif: bea terhindar, tetapi kamu kehilangan pasar terbesar di Tiongkok selatan." },
        { id: "c", teks: "Menyelundupkan barang di malam hari.", konsekuensi: "Skenario alternatif: untung bisa besar, tetapi kapalmu bisa disita jika tertangkap." }
      ],
      hasilHistoris: "Kapal-kapal Kunlun dari Asia Tenggara terus berdagang di Guangzhou, seperti tercatat dalam kisah perjalanan Jianzhen."
    }
  },
  {
    id: "evt4-052",
    judul: "Arca Awalokiteswara dari Bingin Jungut",
    tahun: "abad ke-8–9",
    mulai: 750,
    akhir: 800,
    lokasi: { nama: "Bingin Jungut, Muara Kelingi, Musi Rawas", lat: -3.08, lng: 103.12, presisi: "situs" },
    kategori: "agama",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/9/9e/Avalokiteshvara_Bingin_Jungut_Srivijaya.JPG", alt: "Arca batu Awalokiteswara dari Bingin Jungut, Musi Rawas", sumber: "Wikimedia Commons · CC BY-SA 3.0" },
    ringkas: "Arca bodhisattwa welas asih dari hulu Sungai Musi menunjukkan bahwa agama Buddha Sriwijaya menjangkau pedalaman.",
    cerita: {
      L1: "Di Bingin Jungut, di daerah Musi Rawas yang jauh di hulu Sungai Musi, ditemukan arca batu Awalokiteswara, bodhisattwa welas asih dalam agama Buddha Mahayana. Arca ini dibuat sekitar abad ke-8 sampai ke-9 dalam gaya seni yang sering disebut gaya Sriwijaya. Letaknya di pedalaman menunjukkan bahwa agama dan pengaruh Sriwijaya tidak hanya ada di pelabuhan.",
      L2: "Awalokiteswara adalah bodhisattwa yang dipercaya menunda pencapaian nirwananya demi menolong semua makhluk. Ia sangat dihormati di kalangan pelaut dan pedagang, karena dianggap melindungi orang dari bahaya, termasuk badai di laut. Dalam seni, Awalokiteswara biasanya dikenali dari arca kecil Buddha Amitabha di mahkotanya dan bunga teratai yang dipegangnya. Arca dari Bingin Jungut dipahat dari batu dan kini disimpan di Museum Nasional Indonesia di Jakarta. Bingin Jungut terletak di Kecamatan Muara Kelingi, di tepi aliran sungai yang bermuara ke Musi. Dari Palembang, tempat ini dapat dicapai dengan perahu menyusuri sungai selama beberapa hari. Arca Awalokiteswara bergaya serupa juga ditemukan di tempat lain di wilayah pengaruh Sriwijaya, seperti arca perunggu berlengan delapan dari Bidor di Perak, Malaysia, dan arca perunggu dari Chaiya di Thailand selatan. Kesamaan gaya itu menunjukkan hubungan yang erat antara bengkel-bengkel seni di berbagai pusat Sriwijaya. Talang Tuwo, prasasti Sriwijaya tahun 684, juga memuat doa agar semua makhluk mencapai pencerahan, gagasan yang sangat dekat dengan pemujaan Awalokiteswara.",
      L3: "Istilah seni Sriwijaya diperkenalkan para peneliti abad ke-20 untuk arca-arca Buddha dari Sumatra, Semenanjung Melayu, dan Thailand selatan yang memiliki ciri serupa. Istilah itu berguna, tetapi juga dikritik. Sebagian ahli berpendapat bahwa gaya yang disebut Sriwijaya sebenarnya mencakup beberapa aliran setempat yang saling memengaruhi, bukan satu gaya istana yang seragam. Penanggalan arca berdasarkan gaya juga sulit, karena gaya dapat bertahan lama dan ditiru di tempat lain. Arca Bingin Jungut menambah pembahasan tentang hubungan pusat dan pedalaman. Bennet Bronson pada 1977 mengusulkan model jaringan sungai, ketika penguasa di muara mengendalikan perdagangan dengan menjalin hubungan dengan para pemimpin di hulu yang mengumpulkan hasil hutan. Arca Buddha di daerah hulu dapat dibaca sebagai tanda hubungan itu, misalnya hadiah dari pusat kepada pemimpin setempat, atau tanda bahwa biksu dan peziarah juga bergerak ke pedalaman. Namun konteks temuan di Bingin Jungut tidak tercatat dengan lengkap, sehingga tidak jelas apakah arca itu berasal dari bangunan suci setempat atau dibawa dari tempat lain. Penelitian di sepanjang Sungai Musi dan anak-anak sungainya terus menemukan situs-situs baru, seperti di Musi Rawas dan Lahat, yang memperlihatkan bahwa pedalaman Sumatra Selatan memiliki sejarah panjang sebelum dan sesudah masa Sriwijaya. Arca ini mengingatkan bahwa kerajaan pelabuhan seperti Sriwijaya bergantung pada pedalaman yang menghasilkan beras, emas, dan hasil hutan.",
    },
    catatan: "Konteks temuan arca Bingin Jungut tidak tercatat lengkap. Penanggalan abad ke-8 sampai ke-9 hanya berdasarkan gaya.",
    sumber: ["Koleksi Museum Nasional Indonesia", "Bennet Bronson, Exchange at the Upstream and Downstream Ends (1977)", "Prasasti Talang Tuwo (684)"],
    kuis: {
      tanya: "Apa yang ditunjukkan oleh penemuan arca Awalokiteswara di Bingin Jungut?",
      pilihan: ["Pengaruh agama Buddha Sriwijaya menjangkau pedalaman di hulu Musi", "Sriwijaya berpusat di pegunungan", "Agama Buddha dibawa ke Sumatra oleh orang Eropa"],
      benar: 0,
      penjelasan: "Bingin Jungut terletak jauh di hulu Sungai Musi, sehingga arca ini menunjukkan bahwa agama Buddha dan jaringan Sriwijaya sampai ke pedalaman."
    },
    keputusan: {
      peran: "Pemimpin di hulu Sungai Musi",
      situasi: "Utusan dari pusat di muara membawa arca bodhisattwa sebagai hadiah dan meminta hasil hutan serta emas dari daerahmu.",
      pilihan: [
        { id: "a", teks: "Terima arca itu, dirikan tempat pemujaan, dan kirim hasil hutan ke muara.", konsekuensi: "Hubunganmu dengan pusat menguat, dan arca itu bertahan sampai ditemukan di zaman modern.", historis: true },
        { id: "b", teks: "Tolak hadiah dan jual hasil hutan ke pedagang lain.", konsekuensi: "Skenario alternatif: kamu lebih bebas, tetapi bisa berhadapan dengan penguasa muara yang kuat." },
        { id: "c", teks: "Terima hadiah tetapi tetap menahan hasil hutan.", konsekuensi: "Skenario alternatif: kamu untung sesaat, tetapi kepercayaan pusat bisa hilang." }
      ],
      hasilHistoris: "Arca Awalokiteswara berada di Bingin Jungut, di hulu Musi, sebagai tanda hubungan pedalaman dengan pusat Sriwijaya."
    }
  },
  {
    id: "evt4-053",
    judul: "Serangan Kunlun dan Shepo ke Annam",
    tahun: "767",
    mulai: 767,
    akhir: 767,
    lokasi: { nama: "Annam, sekitar Hanoi sekarang", lat: 21.03, lng: 105.85, presisi: "kawasan" },
    kategori: "perang",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Bell_for_ritual_use_%28replica%29%2C_Thanh_Mai_pagoda%2C_Ha_Tay_province%2C_cast_in_798_AD%2C_bronze_-_National_Museum_of_Vietnamese_History_-_Hanoi%2C_Vietnam_-_DSC05548.JPG/960px-Bell_for_ritual_use_%28replica%29%2C_Thanh_Mai_pagoda%2C_Ha_Tay_province%2C_cast_in_798_AD%2C_bronze_-_National_Museum_of_Vietnamese_History_-_Hanoi%2C_Vietnam_-_DSC05548.JPG", alt: "Replika genta pagoda Thanh Mai dari tahun 798, peninggalan Annam masa Tang", sumber: "Wikimedia Commons · CC0" },
    ringkas: "Pasukan dari laut selatan yang disebut Kunlun dan Shepo menyerbu daerah protektorat Tang di Vietnam utara.",
    cerita: {
      L1: "Pada 767 pasukan dari laut selatan menyerbu Annam, daerah di Vietnam utara yang saat itu dikuasai Dinasti Tang. Sumber Tiongkok menyebut para penyerang sebagai orang Kunlun dan Shepo. Shepo adalah nama untuk Jawa. Pasukan Tang akhirnya mengalahkan mereka. Serangan ini terjadi beberapa tahun sebelum armada dari selatan menyerang pesisir Champa pada 774 dan 787.",
      L2: "Annam pada abad ke-8 adalah protektorat Dinasti Tang yang berpusat di daerah Hanoi sekarang. Menurut catatan yang dirangkum dalam sejarah Tiongkok dan kronik Vietnam, pada 767 orang Kunlun dan Shepo datang dengan kapal, menyerbu, dan menguasai kota pusat protektorat. Pejabat Tang di sana, Zhang Boyi, meminta bantuan pasukan dari daerah tetangga. Setelah bala bantuan datang, para penyerang dikalahkan dalam pertempuran di daerah Chu Dien. Setelah serangan itu, Zhang Boyi membangun tembok kota baru yang disebut Luocheng, cikal bakal benteng Dai La yang kelak menjadi bagian dari kota Hanoi. Pembangunan tembok itu menunjukkan bahwa serangan dari laut dianggap ancaman yang serius. Pada masa yang sama, pesisir Champa di Vietnam tengah juga diserang. Prasasti Champa menyebut serangan tahun 774 oleh orang-orang yang datang dengan kapal, dan serangan tahun 787 oleh pasukan dari Jawa. Rangkaian serangan ini memperlihatkan bahwa pada paruh kedua abad ke-8 ada kekuatan laut dari Nusantara yang mampu menyeberangi Laut Tiongkok Selatan untuk menyerbu daerah yang jauh.",
      L3: "Identitas para penyerang tahun 767 tidak dapat dipastikan. Kata Kunlun dipakai secara longgar untuk orang-orang dari laut selatan, sedangkan Shepo biasanya berarti Jawa, tetapi bisa juga dipakai untuk wilayah yang lebih luas di Nusantara. George Coedès menghubungkan serangan-serangan ini dengan naiknya Wangsa Syailendra, yang menurutnya sedang memperluas pengaruh ke daratan Asia Tenggara. Pendapat ini sejalan dengan kisah Jayawarman II yang disebut datang dari Jawa, dan dengan Prasasti Ligor yang memperlihatkan pengaruh Sriwijaya dan Syailendra di Semenanjung. Namun sejarawan lain mengingatkan bahwa belum tentu ada satu kerajaan di balik semua serangan. Bisa jadi para penyerang adalah kelompok bajak laut atau armada pelabuhan-pelabuhan yang berbeda, yang memanfaatkan lemahnya pertahanan Tang setelah pemberontakan An Lushan mengguncang Tiongkok pada 755 sampai 763. Kronik Vietnam yang disusun pada abad ke-15 menyalin keterangan ini dari sumber Tiongkok, sehingga keduanya bukan saksi yang terpisah. Sumber tentang peristiwa ini juga ditulis dari sudut pandang yang diserang, sehingga tujuan para penyerang tidak diketahui. Apakah mereka mencari harta, budak, atau ingin menguasai jalur dagang, tidak ada sumber yang menjelaskan. Peristiwa 767 tetap penting karena menunjukkan bahwa kekuatan laut Nusantara pada abad ke-8 tidak hanya berdagang, tetapi juga dapat menyerang. Genta perunggu dari pagoda Thanh Mai, yang dicor pada 798 di daerah Annam, menjadi salah satu benda sezaman yang memperlihatkan kehidupan di wilayah itu tidak lama sesudah serangan tersebut.",
    },
    catatan: "Identitas Kunlun dan Shepo dalam peristiwa ini tidak dapat dipastikan. Rincian pertempuran berasal dari sejarah Tiongkok dan kronik Vietnam yang ditulis kemudian.",
    sumber: ["Xin Tangshu, catatan tentang Annam", "Dai Viet Su Ky Toan Thu (kronik Vietnam, abad ke-15)", "George Coedès, The Indianized States of Southeast Asia (1968)"],
    kuis: {
      tanya: "Apa yang dibangun Zhang Boyi setelah serangan Kunlun dan Shepo tahun 767?",
      pilihan: ["Tembok kota baru yang disebut Luocheng", "Kuil Buddha raksasa", "Armada kapal untuk menyerang Jawa"],
      benar: 0,
      penjelasan: "Setelah serangan itu, Zhang Boyi membangun tembok kota Luocheng, cikal bakal benteng Dai La di daerah Hanoi."
    },
    keputusan: {
      peran: "Zhang Boyi, pejabat Tang di Annam",
      situasi: "Pasukan dari laut selatan menyerbu dan menguasai kota. Pasukanmu sendiri tidak cukup untuk mengusir mereka.",
      pilihan: [
        { id: "a", teks: "Minta bantuan pasukan dari daerah tetangga, lalu bangun tembok kota yang lebih kuat.", konsekuensi: "Para penyerang dikalahkan, dan tembok baru melindungi kota dari serangan berikutnya.", historis: true },
        { id: "b", teks: "Membayar para penyerang agar pergi.", konsekuensi: "Skenario alternatif: kota selamat sementara, tetapi penyerang bisa datang lagi meminta lebih banyak." },
        { id: "c", teks: "Mundur ke utara dan menunggu perintah istana.", konsekuensi: "Skenario alternatif: pasukanmu selamat, tetapi Annam lepas dari kendali Tang untuk sementara." }
      ],
      hasilHistoris: "Zhang Boyi meminta bala bantuan, mengalahkan para penyerang, dan membangun tembok Luocheng."
    }
  },
  {
    id: "evt4-054",
    judul: "Prasasti Sankhara dan raja yang berpindah agama",
    tahun: "abad ke-8",
    mulai: 750,
    akhir: 800,
    lokasi: { nama: "Sragen, Jawa Tengah (tempat temuan)", lat: -7.43, lng: 111.02, presisi: "kawasan" },
    kategori: "agama",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/19/Kalasan_Inscription.JPG/960px-Kalasan_Inscription.JPG", alt: "Prasasti Kalasan tahun 778 sebagai pembanding, karena Prasasti Sankhara sudah hilang", sumber: "Wikimedia Commons · CC BY-SA 3.0" },
    ringkas: "Prasasti yang kini hilang menceritakan raja bernama Sankhara yang meninggalkan pemujaan Siwa dan memeluk agama Buddha.",
    cerita: {
      L1: "Prasasti Sankhara ditemukan di daerah Sragen, Jawa Tengah, tetapi batunya kini hilang. Menurut pembacaan para ahli, prasasti ini menceritakan raja bernama Sankhara yang meninggalkan pemujaan Siwa dan memeluk agama Buddha. Banyak sejarawan menghubungkan Sankhara dengan Rakai Panangkaran, raja yang membangun Candi Kalasan. Prasasti ini penting dalam perdebatan tentang Wangsa Sanjaya dan Syailendra.",
      L2: "Prasasti Sankhara tidak bertanggal, dan para ahli menempatkannya pada abad ke-8 berdasarkan bentuk aksaranya. Batunya pernah menjadi koleksi pribadi, lalu tidak diketahui keberadaannya, sehingga para peneliti kini hanya bergantung pada pembacaan dan foto yang sempat dibuat. Isinya, menurut pembacaan itu, menceritakan bahwa ayah Sankhara jatuh sakit selama beberapa hari lalu wafat. Peristiwa itu membuat Sankhara takut kepada guru yang dianggapnya tidak benar, sehingga ia meninggalkan pemujaan Siwa dan beralih ke agama Buddha Mahayana. Kisah ini menarik karena mirip dengan cerita dalam Carita Parahyangan, naskah Sunda abad ke-16. Naskah itu menyebut bahwa Sanjaya memerintahkan putranya, Rahyang Panaraban, untuk berganti agama karena agama yang dianutnya ditakuti banyak orang. Nama Panaraban dianggap sama dengan Panangkaran, raja yang menurut Prasasti Kalasan tahun 778 mendirikan bangunan suci bagi Dewi Tara atas bujukan para guru Syailendra. Dengan demikian, prasasti dari Sragen, naskah Sunda, dan prasasti dari Kalasan tampak saling melengkapi. Pada paruh kedua abad ke-8 memang terjadi pergeseran besar di Jawa Tengah, ketika candi-candi Buddha raksasa mulai dibangun di dataran yang sebelumnya lebih banyak dihiasi bangunan Siwa.",
      L3: "Prasasti Sankhara menjadi salah satu bukti utama bagi pendapat bahwa di Jawa Tengah hanya ada satu wangsa, yaitu Syailendra, yang sebagian anggotanya mula-mula memuja Siwa lalu beralih ke agama Buddha. Pendapat ini dikembangkan oleh Poerbatjaraka dan kemudian didukung Boechari. Menurut mereka, Sanjaya adalah anggota Syailendra yang memuja Siwa, dan putranya Panangkaran, yang mungkin sama dengan Sankhara, memeluk agama Buddha. Pandangan lain, yang dipelopori Bosch dan banyak diikuti dalam buku pelajaran lama, menganggap Sanjaya dan Syailendra sebagai dua wangsa berbeda yang saling bersaing atau bergantian berkuasa. Bagi pendukung teori dua wangsa, Prasasti Sankhara tidak harus berkaitan dengan Panangkaran, karena nama Sankhara tidak muncul dalam daftar raja Prasasti Mantyasih. Hilangnya batu prasasti memperumit perdebatan. Para ahli tidak dapat memeriksa ulang pembacaan, misalnya apakah kata yang dibaca sebagai guru yang tidak benar memang demikian bunyinya. Ketergantungan pada satu pembacaan membuat kesimpulan apa pun harus diberi catatan. Kisah dalam Carita Parahyangan juga ditulis jauh kemudian dan mungkin dipengaruhi pandangan penulisnya. Meskipun demikian, banyak sejarawan sekarang condong pada pendapat bahwa pergantian agama di kalangan bangsawan Jawa Tengah terjadi dalam satu lingkungan keluarga besar yang saling terhubung. Kasus ini juga menjadi pelajaran tentang pentingnya menjaga benda sejarah di museum, karena prasasti yang hilang tidak dapat lagi dipelajari dengan cara-cara baru.",
    },
    catatan: "Batu Prasasti Sankhara hilang, sehingga isinya hanya diketahui dari pembacaan yang sempat diterbitkan. Penyamaan Sankhara dengan Panangkaran masih tafsiran. Gambar yang dipakai adalah Prasasti Kalasan, bukan Prasasti Sankhara.",
    sumber: ["Prasasti Sankhara (abad ke-8, hilang)", "Carita Parahyangan (abad ke-16)", "Boechari, Melacak Sejarah Kuno Indonesia Lewat Prasasti (kumpulan tulisan, 2012)"],
    kuis: {
      tanya: "Menurut pembacaan Prasasti Sankhara, mengapa Raja Sankhara berpindah agama?",
      pilihan: ["Karena takut kepada guru yang dianggapnya tidak benar setelah ayahnya wafat", "Karena kalah perang melawan Sriwijaya", "Karena menikah dengan putri dari Tiongkok"],
      benar: 0,
      penjelasan: "Prasasti itu menceritakan bahwa setelah ayahnya sakit dan wafat, Sankhara takut kepada guru yang dianggapnya tidak benar dan beralih ke agama Buddha."
    },
    keputusan: {
      peran: "Sankhara, raja muda di Jawa Tengah",
      situasi: "Ayahmu wafat setelah sakit, walaupun para pendeta sudah menggelar upacara. Kamu mulai meragukan ajaran yang selama ini dianut keluargamu.",
      pilihan: [
        { id: "a", teks: "Tinggalkan pemujaan lama dan peluk agama Buddha Mahayana.", konsekuensi: "Pilihanmu dicatat dalam prasasti dan menjadi bahan perdebatan para sejarawan berabad-abad kemudian.", historis: true },
        { id: "b", teks: "Tetap mengikuti agama keluarga dan memperbanyak upacara.", konsekuensi: "Skenario alternatif: para pendeta lama puas, tetapi keraguanmu tidak terjawab." },
        { id: "c", teks: "Memuja keduanya tanpa memilih.", konsekuensi: "Skenario alternatif: tidak ada pihak yang tersinggung, tetapi kamu tidak mendapat dukungan penuh dari kelompok mana pun." }
      ],
      hasilHistoris: "Menurut prasasti yang kini hilang, Sankhara meninggalkan pemujaan Siwa dan memeluk agama Buddha."
    }
  },
  {
    id: "evt4-055",
    judul: "Perahu kuno Pontian di pantai Pahang",
    tahun: "abad ke-3–5",
    mulai: 400,
    akhir: 500,
    lokasi: { nama: "Pontian, Pahang, Semenanjung Melayu", lat: 3.08, lng: 103.4, presisi: "kawasan" },
    kategori: "perdagangan",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Pontian_Boat.png/960px-Pontian_Boat.png", alt: "Sisa perahu Pontian dari abad ke-3 sampai ke-5", sumber: "Wikimedia Commons · CC BY 4.0" },
    ringkas: "Sisa perahu berpapan ikat dari pantai timur Semenanjung menjadi salah satu bukti tertua tradisi pembuatan kapal Asia Tenggara.",
    cerita: {
      L1: "Pada 1926 sisa sebuah perahu kayu ditemukan di Pontian, di pantai timur Semenanjung Melayu. Pengukuran umur kayunya menunjukkan perahu itu dibuat sekitar abad ke-3 sampai ke-5. Papan-papannya disambung dengan pasak dan diikat tali melalui tonjolan berlubang, tanpa paku besi. Cara ini adalah ciri khas pembuatan perahu di Asia Tenggara, termasuk Nusantara.",
      L2: "Perahu Pontian ditemukan ketika tanah di dekat Sungai Pontian, Pahang, sedang digali. Laporan pertama ditulis oleh Ivor Evans, seorang pejabat museum di Semenanjung, pada 1927. Yang tersisa hanyalah bagian lunas, beberapa papan, dan rusuk, tetapi bagian itu cukup untuk memperlihatkan teknik pembuatannya. Papan-papan disusun dari tepi ke tepi dan disambung dengan pasak kayu. Pada sisi dalam setiap papan terdapat tonjolan berlubang yang dibiarkan saat papan dipahat. Melalui lubang itu, tali dari ijuk atau serat lain diikatkan ke rusuk perahu, sehingga rangka dan dinding menyatu dengan kuat tetapi tetap lentur di laut. Para ahli menyebut cara ini teknik papan ikat dan tambuku. Di dekat perahu juga ditemukan pecahan gerabah. Penanggalan radiokarbon pada kayunya kemudian menghasilkan kisaran abad ke-3 sampai ke-5. Teknik yang sama terlihat pada perahu Punjulharjo di Rembang dari abad ke-7 atau ke-8, pada sisa perahu di sekitar Palembang dari masa Sriwijaya, dan pada perahu balangay di Butuan, Filipina. Kesamaan itu menunjukkan tradisi pembuatan perahu yang bertahan lebih dari seribu tahun di berbagai pantai Asia Tenggara.",
      L3: "Perahu Pontian sering disebut dalam kajian Pierre-Yves Manguin tentang kapal Asia Tenggara. Manguin menunjukkan bahwa teknik papan ikat dan tambuku berbeda dari kapal jung Tiongkok yang memakai sekat dan paku besi, dan juga berbeda dari perahu berjahit di Samudra Hindia bagian barat. Karena itu teknik ini dapat dianggap ciri khas pelaut Austronesia di Asia Tenggara. Perahu Pontian menjadi bukti penting karena termasuk yang tertua. Namun penanggalannya perlu dibaca hati-hati. Penanggalan radiokarbon mengukur umur pohon saat ditebang, bukan saat perahu dibuat atau tenggelam. Jika kayunya berasal dari bagian dalam pohon tua, hasilnya bisa lebih tua dari umur perahu sebenarnya. Laporan penemuan tahun 1926 juga tidak serinci penggalian modern, sehingga hubungan perahu dengan gerabah di sekitarnya tidak dapat dipastikan. Pertanyaan lain adalah ukuran perahu. Bagian yang tersisa terlalu sedikit untuk memastikan panjangnya, sehingga tidak jelas apakah perahu ini perahu sungai, perahu pantai, atau bagian kapal yang lebih besar. Meskipun demikian, Pontian membantu menjelaskan catatan Tiongkok tentang kapal-kapal Kunlun yang dibuat tanpa paku. Penemuan-penemuan baru di Jawa, Sumatra, dan Filipina terus memperkuat gambaran itu. Bagi sejarah Nusantara, perahu-perahu ini mengingatkan bahwa kemampuan membangun kapal besar sudah ada jauh sebelum kerajaan-kerajaan maritim seperti Sriwijaya muncul. Tanpa perahu yang kuat dan lentur seperti ini, pelayaran ke Tiongkok, India, bahkan Madagaskar tidak mungkin dilakukan.",
    },
    catatan: "Penanggalan abad ke-3 sampai ke-5 berasal dari radiokarbon pada kayu, sehingga umur perahu sebenarnya bisa sedikit lebih muda. Ukuran asli perahu tidak diketahui.",
    sumber: ["I.H.N. Evans, Notes on the Remains of an Old Boat from Pontian (1927)", "Pierre-Yves Manguin, The Southeast Asian Ship: An Historical Approach (1980)", "Pierre-Yves Manguin, Trading Ships of the South China Sea (1993)"],
    kuis: {
      tanya: "Bagaimana papan-papan perahu Pontian disatukan?",
      pilihan: ["Dengan pasak kayu dan tali yang diikat melalui tonjolan berlubang", "Dengan paku besi dan sekat kayu", "Dengan lem dari getah saja tanpa ikatan"],
      benar: 0,
      penjelasan: "Perahu Pontian memakai teknik papan ikat dan tambuku: papan disambung pasak, lalu diikat tali ke rusuk melalui tonjolan berlubang."
    },
    keputusan: {
      peran: "Tukang perahu di pantai timur Semenanjung",
      situasi: "Seorang saudagar memesan perahu yang tahan ombak besar di Laut Tiongkok Selatan. Besi sangat mahal dan jarang.",
      pilihan: [
        { id: "a", teks: "Bangun perahu dari papan yang disambung pasak dan diikat tali ke rusuk melalui tonjolan berlubang.", konsekuensi: "Perahu kuat sekaligus lentur, dan teknik ini terus dipakai di Asia Tenggara selama berabad-abad.", historis: true },
        { id: "b", teks: "Tunggu sampai ada cukup paku besi dari pedagang asing.", konsekuensi: "Skenario alternatif: pembuatan perahu tertunda lama dan biayanya membengkak." },
        { id: "c", teks: "Buat perahu dari satu batang pohon saja.", konsekuensi: "Skenario alternatif: perahu cepat selesai, tetapi terlalu kecil untuk membawa banyak muatan." }
      ],
      hasilHistoris: "Perahu Pontian dibuat dengan teknik papan ikat dan tambuku, tradisi khas pembuatan kapal di Asia Tenggara."
    }
  },
  {
    id: "evt4-056",
    judul: "Orang Laut dan kekuatan laut Sriwijaya",
    tahun: "abad ke-7–8 (tafsiran)",
    mulai: 670,
    akhir: 800,
    lokasi: { nama: "Kepulauan Riau dan Selat Malaka", lat: 0.9, lng: 104.4, presisi: "kawasan" },
    kategori: "politik",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/8/81/COLLECTIE_TROPENMUSEUM_Woonschuit_van_een_Oerang-Laoet_familie_Ka._Toengkal_TMnr_10010488.jpg", alt: "Perahu rumah keluarga Orang Laut di Kuala Tungkal, foto awal abad ke-20", sumber: "Wikimedia Commons · CC BY-SA 3.0" },
    ringkas: "Para sejarawan menduga kekuatan laut Sriwijaya bertumpu pada kesetiaan kelompok-kelompok Orang Laut di selat-selat.",
    cerita: {
      L1: "Orang Laut adalah kelompok-kelompok yang hidup di perahu dan pulau-pulau kecil di sekitar Selat Malaka dan Kepulauan Riau. Pada masa Kesultanan Melaka dan Johor, mereka menjadi armada, penjaga selat, dan pengumpul hasil laut bagi raja-raja Melayu. Banyak sejarawan menduga Sriwijaya juga bergantung pada kesetiaan mereka untuk menguasai jalur laut.",
      L2: "Selat Malaka dan perairan Riau penuh pulau kecil, teluk, dan hutan bakau. Orang Laut mengenal setiap arus, karang, dan tempat berlindung di kawasan itu. Mereka hidup dari menangkap ikan, mengumpulkan teripang, kulit penyu, dan hasil laut lain, serta berpindah-pindah mengikuti musim. Dalam sumber-sumber Melayu yang lebih muda, seperti Sejarah Melayu, Orang Laut digambarkan sangat setia kepada raja keturunan Bukit Siguntang di Palembang. Mereka mengawal kapal raja, menghukum perompak, dan memaksa kapal dagang singgah di pelabuhan raja. Kesetiaan itu dibalas dengan perlindungan, gelar, dan bagian dari hasil perdagangan. Untuk masa Sriwijaya, tidak ada sumber yang menyebut nama Orang Laut. Namun prasasti Kedukan Bukit menceritakan bala tentara yang bergerak dengan perahu, Prasasti Kota Kapur di Bangka memperlihatkan kekuasaan atas pulau-pulau, dan catatan Tiongkok menggambarkan Sriwijaya mengendalikan kapal-kapal yang melewati selat. Kemampuan seperti itu membutuhkan pelaut yang menguasai perairan setempat. Karena itu para sejarawan menyimpulkan bahwa kelompok-kelompok seperti Orang Laut kemungkinan menjadi tulang punggung armada Sriwijaya, sebagaimana kelak bagi Melaka dan Johor.",
      L3: "Gagasan bahwa Orang Laut menjadi kunci kekuatan Sriwijaya dikembangkan antara lain oleh O.W. Wolters dan kemudian Leonard Andaya. Wolters melihat hubungan antara raja Melayu dan Orang Laut sebagai ikatan pribadi yang bertahan dari Sriwijaya sampai Johor. Andaya, dalam kajiannya tentang identitas Melayu, menunjukkan bagaimana Orang Laut menjadi bagian dari dunia Melayu tetapi sekaligus dipandang berbeda oleh masyarakat daratan. Pendapat ini masuk akal, tetapi pada dasarnya merupakan penarikan mundur dari sumber abad ke-15 sampai ke-18 ke abad ke-7. Kritik utamanya adalah bahaya menganggap keadaan masa kemudian sama dengan masa yang jauh lebih tua. Bisa jadi Sriwijaya juga memakai pasukan dari daratan, pelaut dari pelabuhan-pelabuhan lain, atau tentara bayaran. Sebutan Orang Laut sendiri mencakup banyak kelompok dengan bahasa dan adat yang berbeda, sehingga tidak dapat dianggap satu bangsa. Sebagian peneliti juga mengingatkan bahwa sumber Tiongkok dan Arab tentang perompak di selat mungkin menggambarkan kelompok yang sama dari sudut pandang pedagang asing. Bagi seorang raja, mereka adalah armada setia, sedangkan bagi kapal yang menolak singgah, mereka adalah perompak. Kajian tentang Orang Laut juga memiliki sisi masa kini. Banyak kelompok Orang Laut di Riau dan Jambi kini hidup terpinggirkan dan dipaksa menetap di darat, sehingga pengetahuan mereka tentang laut terancam hilang. Menghargai peran sejarah mereka dapat membantu melihat Orang Laut bukan sebagai kelompok terbelakang, melainkan pewaris tradisi maritim yang sangat tua.",
    },
    catatan: "Tidak ada sumber dari masa Sriwijaya yang menyebut Orang Laut. Peran mereka dalam armada Sriwijaya disimpulkan dari sumber Melayu abad ke-15 sampai ke-18.",
    sumber: ["Sejarah Melayu (abad ke-16–17)", "O.W. Wolters, The Fall of Srivijaya in Malay History (1970)", "Leonard Y. Andaya, Leaves of the Same Tree (2008)"],
    kuis: {
      tanya: "Dari sumber apa peran Orang Laut sebagai armada raja-raja Melayu terutama diketahui?",
      pilihan: ["Dari sumber Melayu yang lebih muda seperti Sejarah Melayu", "Dari prasasti Kedukan Bukit yang menyebut nama mereka", "Dari catatan Belanda abad ke-7"],
      benar: 0,
      penjelasan: "Peran Orang Laut sebagai armada setia terutama tergambar dalam sumber Melayu abad ke-15 sampai ke-18; untuk masa Sriwijaya hanya berupa dugaan."
    },
    keputusan: {
      peran: "Raja Sriwijaya",
      situasi: "Kapal-kapal dagang sering melewati selat tanpa singgah di pelabuhanmu. Para pelaut yang tinggal di pulau-pulau kecil mengenal setiap jalur di selat.",
      pilihan: [
        { id: "a", teks: "Jalin ikatan dengan para pemimpin pelaut itu, beri gelar dan bagian hasil dagang, lalu minta mereka mengawal selat.", konsekuensi: "Kapal dagang terdorong singgah di pelabuhanmu, dan kekuasaanmu di laut menguat.", historis: true },
        { id: "b", teks: "Usir para pelaut dari pulau-pulau itu.", konsekuensi: "Skenario alternatif: selat menjadi sepi, tetapi kamu kehilangan pelaut yang paling mengenal perairan." },
        { id: "c", teks: "Biarkan kapal lewat tanpa pengawasan.", konsekuensi: "Skenario alternatif: tidak ada biaya, tetapi pelabuhan saingan bisa menarik pedagang." }
      ],
      hasilHistoris: "Para sejarawan menduga Sriwijaya menguasai selat dengan bantuan kelompok pelaut setempat yang setia, seperti peran Orang Laut bagi Melaka kemudian."
    }
  },
  {
    id: "evt4-057",
    judul: "Perdebatan tentang datangnya pengaruh India",
    tahun: "abad ke-4–8 (diperdebatkan sejak 1920-an)",
    mulai: 400,
    akhir: 800,
    lokasi: { nama: "Nusantara bagian barat (proses yang luas)", lat: -4.0, lng: 108.5, presisi: "kawasan" },
    kategori: "budaya",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/5/51/Nicolaas-Johannes-Krom.jpg", alt: "Nicolaas Johannes Krom, sejarawan Belanda, sekitar 1930-an", sumber: "Wikimedia Commons · domain publik" },
    ringkas: "Para sejarawan berdebat tentang siapa yang membawa agama, aksara, dan gagasan kerajaan dari India ke Nusantara.",
    cerita: {
      L1: "Mulai abad ke-4 dan ke-5, raja-raja di Nusantara memakai aksara, bahasa Sanskerta, dan agama dari India. Para sejarawan sudah lama berdebat tentang bagaimana hal itu terjadi. Ada yang menduga pedagang India membawanya, ada yang menunjuk para brahmana, dan ada yang menekankan peran orang Nusantara sendiri yang belajar ke India lalu pulang membawa ajaran baru.",
      L2: "Pada awal abad ke-20, banyak sarjana membayangkan pengaruh India datang lewat penaklukan atau pemukiman besar-besaran orang India. Sejarawan Belanda N.J. Krom, dalam bukunya tentang sejarah Hindu-Jawa pada 1926, mengusulkan gambaran yang lebih damai. Menurutnya, pedagang India menetap di pelabuhan, menikah dengan keluarga setempat, dan perlahan menyebarkan budayanya. J.C. van Leur membantah pada 1930-an. Ia berpendapat bahwa kebanyakan pedagang adalah orang biasa yang tidak menguasai kitab-kitab Sanskerta, sehingga tidak mungkin menjadi pembawa agama dan sastra istana. Menurutnya, raja-raja Nusantara sendiri yang mengundang para brahmana untuk menguatkan kedudukan mereka. F.D.K. Bosch pada 1946 menambahkan gagasan arus balik: orang Nusantara pergi ke India untuk belajar, lalu pulang dan mengajarkan apa yang mereka pelajari. Bukti untuk gagasan ini antara lain biksu-biksu Nusantara yang disebut dalam catatan Yijing dan biara yang didirikan Balaputradewa di Nalanda. George Coedès kemudian merangkum perkembangan ini dalam bukunya tentang negeri-negeri yang mengalami pengaruh India di Asia Tenggara. Setiap pendapat membawa gambaran yang berbeda tentang peran orang Nusantara: sebagai penerima pasif atau sebagai pemilih yang aktif.",
      L3: "Perdebatan tentang pengaruh India juga mencerminkan zaman ketika para sejarawan menulis. Pada masa kolonial, gagasan bahwa peradaban datang dari luar mudah diterima, karena sejalan dengan pandangan bahwa bangsa Asia Tenggara perlu dibimbing bangsa lain. Sarjana India seperti R.C. Majumdar bahkan berbicara tentang koloni India Raya di Asia Tenggara. Setelah negara-negara Asia Tenggara merdeka, penekanan bergeser ke peran penduduk setempat. Gagasan kecerdasan lokal yang dikemukakan H.G. Quaritch Wales, dan kemudian dipakai luas oleh sarjana Indonesia, menekankan kemampuan masyarakat setempat memilih dan mengubah unsur asing. O.W. Wolters memperkenalkan istilah lokalisasi pada 1982 untuk menggambarkan cara unsur India dipecah, dipilih, dan dipasang ulang dalam budaya setempat sampai menjadi milik sendiri. Bukti dari Nusantara mendukung pandangan yang lebih seimbang. Prasasti Kutai dan Tarumanagara memakai bahasa Sanskerta yang baik, tetapi nama Kundungga, kakek Mulawarman, bukan nama India. Prasasti Sriwijaya memakai bahasa Melayu dengan kata-kata Sanskerta. Candi-candi Jawa memakai ajaran India, tetapi bentuk punden berundak dan pemujaan leluhur tetap terasa. Kini kebanyakan sejarawan melihat pengaruh India sebagai proses panjang yang melibatkan pedagang, brahmana, biksu, dan terutama penguasa setempat yang aktif. Istilah Indianisasi pun sering diganti dengan istilah lain, karena dianggap terlalu menekankan peran India. Perdebatan ini mengajarkan bahwa pertanyaan sejarah yang sama dapat dijawab berbeda oleh setiap generasi, sesuai bukti baru dan cara pandang zamannya.",
    },
    catatan: "Perdebatan ini belum selesai. Bukti langsung tentang siapa yang membawa pengaruh India ke Nusantara pada abad ke-4 dan ke-5 sangat sedikit.",
    sumber: ["N.J. Krom, Hindoe-Javaansche Geschiedenis (1926)", "J.C. van Leur, Indonesian Trade and Society (terjemahan 1955)", "F.D.K. Bosch, Het vraagstuk van de Hindoe-kolonisatie van den Archipel (1946)", "O.W. Wolters, History, Culture, and Region in Southeast Asian Perspectives (1982)"],
    kuis: {
      tanya: "Apa inti gagasan arus balik yang dikemukakan F.D.K. Bosch?",
      pilihan: ["Orang Nusantara belajar ke India lalu pulang membawa ajaran baru", "Pasukan India menaklukkan Nusantara", "Pedagang Tiongkok membawa agama Hindu ke Jawa"],
      benar: 0,
      penjelasan: "Bosch menekankan bahwa orang Nusantara sendiri pergi ke India untuk belajar, lalu pulang dan menyebarkan apa yang mereka pelajari."
    },
    keputusan: {
      peran: "Penguasa sungai di Nusantara abad ke-5",
      situasi: "Pedagang menceritakan raja-raja di India yang dimuliakan para brahmana dengan upacara dan syair Sanskerta. Kamu ingin kedudukanmu lebih kokoh di mata para pemimpin lain.",
      pilihan: [
        { id: "a", teks: "Undang brahmana untuk menggelar upacara dan memahat prasasti, tetapi tetap hormati leluhur dan adat setempat.", konsekuensi: "Kekuasaanmu mendapat lambang baru, sementara adat lama tetap hidup berdampingan.", historis: true },
        { id: "b", teks: "Tolak semua ajaran asing.", konsekuensi: "Skenario alternatif: adat lama terjaga, tetapi kamu tertinggal dari penguasa lain yang memakai lambang-lambang baru." },
        { id: "c", teks: "Ganti seluruh adat dengan adat India.", konsekuensi: "Skenario alternatif: perubahan cepat bisa menimbulkan perlawanan dari para tetua dan rakyat." }
      ],
      hasilHistoris: "Para penguasa Nusantara memilih unsur-unsur India yang berguna, seperti aksara, upacara, dan gelar, lalu memadukannya dengan adat setempat."
    }
  },
  {
    id: "evt4-058",
    judul: "Para biksu dalam catatan Yijing",
    tahun: "691",
    mulai: 650,
    akhir: 692,
    lokasi: { nama: "Sriwijaya, tempat Yijing menulis", lat: -2.99, lng: 104.73, presisi: "kota" },
    kategori: "agama",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/a/a0/YiJingMap2.jpg", alt: "Peta rute perjalanan Yijing melalui Sriwijaya ke India", sumber: "Wikimedia Commons · domain publik" },
    ringkas: "Di Sriwijaya, Yijing menulis riwayat puluhan biksu yang mencari ajaran ke India, banyak di antaranya singgah atau wafat di Nusantara.",
    cerita: {
      L1: "Pada 691, ketika tinggal di Sriwijaya, biksu Yijing menyelesaikan buku riwayat sekitar lima puluh enam biksu yang pergi mencari ajaran Buddha ke India. Banyak di antara mereka berlayar melewati Nusantara, dan beberapa singgah lama atau wafat di Sriwijaya, Malayu, dan Holing. Buku itu menjadi salah satu sumber terpenting tentang jalur laut antara Tiongkok dan India.",
      L2: "Judul buku Yijing kira-kira berarti riwayat para biksu terkemuka masa Tang yang mencari ajaran di negeri barat. Isinya kumpulan kisah singkat tentang biksu dari Tiongkok, Korea, dan Asia Tengah yang berangkat ke India pada abad ke-7. Sebagian menempuh jalan darat melalui Asia Tengah dan Tibet, sebagian lagi melalui laut. Kisah-kisah perjalanan laut sangat penting bagi sejarah Nusantara. Yijing mencatat para biksu yang singgah di Shilifoshi atau Sriwijaya, Moluoyu atau Malayu, Holing, dan Jiecha atau Kedah. Ada yang tinggal bertahun-tahun untuk belajar bahasa Sanskerta, ada yang jatuh sakit dan wafat sebelum mencapai India, dan ada pula yang menetap untuk mengajar. Salah satunya adalah Yunqi, biksu muda yang membawa terjemahan Huining ke Tiongkok lalu kembali dan tinggal di Sriwijaya. Pada 692 Yijing mengirim buku ini dan bukunya yang lain, tentang tata cara biara di laut selatan, ke Tiongkok melalui seorang biksu bernama Dajin. Dalam bukunya Yijing juga memuji Sriwijaya sebagai tempat yang baik untuk belajar, dengan lebih dari seribu biksu yang mempelajari ajaran seperti di India. Ia menyarankan biksu Tiongkok tinggal dulu di Sriwijaya satu atau dua tahun sebelum melanjutkan ke India.",
      L3: "Buku riwayat para biksu ini dipelajari secara mendalam oleh Édouard Chavannes, yang menerjemahkannya ke bahasa Prancis pada 1894, dan kemudian oleh banyak peneliti Jepang dan Tiongkok. Bagi sejarawan Nusantara, buku ini memberi gambaran tentang kehidupan di pelabuhan-pelabuhan abad ke-7 yang hampir tidak tercatat di sumber lain. Namun sifat sumbernya juga perlu diperhatikan. Yijing menulis untuk pembaca Buddhis di Tiongkok, dengan tujuan memuliakan para biksu yang berkorban demi ajaran. Kisah-kisah itu penuh pujian dan sering singkat, sehingga rincian tentang negeri yang disinggahi sedikit. Jumlah biksu juga berbeda dalam beberapa salinan, ada yang menyebut lima puluh enam, ada yang enam puluh karena beberapa kisah ditambahkan kemudian. Para peneliti memakai buku ini untuk menghitung bahwa banyak perjalanan laut berakhir dengan kematian, gambaran nyata tentang bahaya pelayaran masa itu. Buku ini juga membantu menyusun kronologi Sriwijaya. Yijing menyebut bahwa Malayu, yang sebelumnya negeri sendiri, sudah menjadi bagian dari Sriwijaya ketika ia kembali dari India, keterangan yang cocok dengan prasasti-prasasti Sriwijaya dari 682 sampai 686. Pujian Yijing tentang seribu biksu di Sriwijaya sering dikutip sebagai bukti bahwa kota itu pusat pendidikan Buddha. Sebagian ahli mengingatkan bahwa angka itu mungkin tidak tepat, tetapi tetap menunjukkan kesan Yijing tentang ramainya kehidupan biara di sana. Lewat kisah para biksu yang tidak terkenal ini, kita melihat bahwa jalur laut Nusantara juga merupakan jalur ilmu pengetahuan.",
    },
    catatan: "Jumlah biksu dalam buku Yijing berbeda antara salinan, dan angka seribu biksu di Sriwijaya mungkin perkiraan kasar.",
    sumber: ["Yijing, Da Tang Xiyu Qiufa Gaoseng Zhuan (691)", "Yijing, Nanhai Jigui Neifa Zhuan (691)", "Édouard Chavannes, Mémoire composé à l'époque de la grande dynastie T'ang sur les religieux éminents (1894)"],
    kuis: {
      tanya: "Apa saran Yijing bagi biksu Tiongkok yang ingin belajar ke India?",
      pilihan: ["Tinggal dulu satu atau dua tahun di Sriwijaya untuk belajar", "Langsung berangkat ke India tanpa singgah", "Belajar di Holing selama sepuluh tahun"],
      benar: 0,
      penjelasan: "Yijing memuji Sriwijaya sebagai tempat belajar yang baik dan menyarankan biksu Tiongkok tinggal di sana satu atau dua tahun sebelum ke India."
    },
    keputusan: {
      peran: "Yijing di Sriwijaya",
      situasi: "Banyak rekanmu yang berangkat ke India tidak pernah kembali. Kisah mereka bisa terlupakan.",
      pilihan: [
        { id: "a", teks: "Tulis riwayat para biksu itu dan kirim ke Tiongkok.", konsekuensi: "Kisah mereka bertahan dan menjadi sumber penting tentang jalur laut Nusantara.", historis: true },
        { id: "b", teks: "Fokus menerjemahkan kitab saja.", konsekuensi: "Skenario alternatif: terjemahan bertambah, tetapi kisah para pengelana hilang." },
        { id: "c", teks: "Pulang ke Tiongkok dan menceritakannya secara lisan.", konsekuensi: "Skenario alternatif: kisah itu tersebar sebentar, tetapi rinciannya mudah berubah atau terlupa." }
      ],
      hasilHistoris: "Yijing menulis riwayat para biksu pada 691 dan mengirimnya ke Tiongkok melalui biksu Dajin pada 692."
    }
  },
  {
    id: "evt4-059",
    judul: "Candi Badut, candi tertua di Jawa Timur",
    tahun: "abad ke-8",
    mulai: 760,
    akhir: 800,
    lokasi: { nama: "Karangwidoro, Dau, Malang", lat: -7.9575, lng: 112.5977, presisi: "situs" },
    kategori: "agama",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/91/Candi_Badut_Malang.jpg/960px-Candi_Badut_Malang.jpg", alt: "Candi Badut di Malang", sumber: "Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Candi Siwa di barat Malang yang sering dikaitkan dengan Kerajaan Kanjuruhan dan Prasasti Dinoyo.",
    cerita: {
      L1: "Candi Badut berdiri di barat Kota Malang dan sering disebut candi tertua di Jawa Timur. Candi Siwa ini diperkirakan dibangun pada abad ke-8, ketika Kerajaan Kanjuruhan berkuasa di daerah itu. Candi ini sempat terkubur dan tertutup pepohonan, lalu ditemukan kembali pada 1921 dan dipugar beberapa tahun kemudian. Di dalamnya terdapat lingga dan yoni.",
      L2: "Candi Badut ditemukan kembali pada 1921 oleh seorang pejabat Belanda bernama Maurenbrecher. Saat itu candi masih berupa gundukan tanah yang ditumbuhi pohon. Pemugaran dilakukan oleh dinas purbakala Hindia Belanda di bawah B. de Haan pada pertengahan 1920-an. Candi ini dibangun dari batu andesit di atas batur yang cukup tinggi, dengan tangga di sisi barat. Di dalam bilik utamanya terdapat lingga dan yoni, lambang Siwa dan Parwati. Pada dinding luar terdapat relung-relung yang dulu berisi arca dewa pendamping Siwa. Arca Durga Mahisasuramardini, yang menggambarkan Durga mengalahkan raksasa kerbau, masih berada di relung utara, sedangkan relung lainnya kini kosong. Biasanya relung-relung itu berisi Ganesha dan Agastya. Di atas pintu masuk terpahat kepala kala, dan di dinding juga ada hiasan makhluk kahyangan. Di sekitar candi ditemukan sisa-sisa bangunan pendamping. Gaya bangunan Badut mirip dengan candi-candi tua di Jawa Tengah, seperti kelompok Dieng, sehingga para ahli menempatkannya pada abad ke-8. Candi ini terletak tidak jauh dari Dinoyo, tempat ditemukannya prasasti tahun 760 yang menceritakan Raja Gajayana.",
      L3: "Hubungan Candi Badut dengan Prasasti Dinoyo sudah lama dibahas. Prasasti itu menyebut pembuatan arca Agastya dari batu hitam dan bangunan suci untuknya, sehingga banyak ahli menduga Candi Badut adalah bangunan tersebut. Poerbatjaraka bahkan mengusulkan bahwa nama Badut berasal dari kata Sanskerta bha-dyut, yang berarti sinar bintang Agastya, bintang yang dalam astronomi modern dikenal sebagai Canopus. Usulan itu menarik, tetapi tidak dapat dibuktikan, karena nama Badut juga bisa berasal dari bahasa setempat atau dari nama yang diberikan penduduk jauh kemudian. Masalah lain adalah bahwa arca Agastya tidak ditemukan di Candi Badut, sementara bilik utamanya berisi lingga. Sebagian peneliti berpendapat bahwa bangunan Agastya dalam prasasti mungkin sudah lenyap, dan Candi Badut adalah bangunan Siwa lain dari masa yang sama atau sedikit lebih muda. Penanggalan berdasarkan gaya juga memiliki batas, karena unsur-unsur tua dapat bertahan pada bangunan yang lebih muda. Meskipun begitu, sebutan candi tertua di Jawa Timur tetap sering dipakai, karena belum ada bangunan lain di Jawa Timur yang terbukti lebih tua. Candi Badut juga penting karena memperlihatkan bahwa agama Siwa dan gaya bangunan Jawa Tengah sudah sampai ke lembah Malang sejak abad ke-8, sekitar dua abad sebelum pusat Kerajaan Medang pindah ke Jawa Timur. Lembah Malang yang subur kelak menjadi pusat kerajaan-kerajaan besar seperti Singhasari, sehingga Badut menjadi titik awal sejarah panjang daerah ini.",
    },
    catatan: "Hubungan Candi Badut dengan bangunan Agastya dalam Prasasti Dinoyo masih dugaan. Asal nama Badut dari kata bha-dyut hanya usulan Poerbatjaraka.",
    sumber: ["Prasasti Dinoyo (760)", "Laporan pemugaran B. de Haan (1920-an)", "R.Ng. Poerbatjaraka, Riwayat Indonesia I (1952)"],
    kuis: {
      tanya: "Arca apa yang masih berada di relung utara Candi Badut?",
      pilihan: ["Arca Durga Mahisasuramardini", "Arca Buddha Amitabha", "Arca Ratu Sima"],
      benar: 0,
      penjelasan: "Relung utara Candi Badut masih berisi arca Durga yang mengalahkan raksasa kerbau, sementara relung lainnya kini kosong."
    },
    keputusan: {
      peran: "Raja Kanjuruhan",
      situasi: "Kamu ingin membangun tempat suci yang kokoh untuk Siwa dan para resi, menggantikan bangunan lama yang mudah rusak.",
      pilihan: [
        { id: "a", teks: "Bangun candi batu dengan lingga di bilik utama dan arca dewa pendamping di relung-relungnya.", konsekuensi: "Candi itu bertahan lebih dari seribu dua ratus tahun dan kini menjadi candi tertua yang dikenal di Jawa Timur.", historis: true },
        { id: "b", teks: "Perbaiki bangunan kayu yang lama saja.", konsekuensi: "Skenario alternatif: biaya kecil, tetapi bangunan cepat lapuk lagi." },
        { id: "c", teks: "Kirim persembahan ke candi di Jawa Tengah.", konsekuensi: "Skenario alternatif: hubungan dengan kerajaan lain menguat, tetapi daerahmu tidak memiliki tempat suci sendiri." }
      ],
      hasilHistoris: "Di lembah Malang berdiri Candi Badut, candi Siwa dari batu yang diperkirakan berasal dari abad ke-8."
    }
  },
  {
    id: "evt4-060",
    judul: "Kehidupan sehari-hari di Holing menurut catatan Tang",
    tahun: "abad ke-7–8",
    mulai: 640,
    akhir: 780,
    lokasi: { nama: "Holing, pesisir utara Jawa Tengah (perkiraan)", lat: -6.9, lng: 110.4, presisi: "kawasan" },
    kategori: "budaya",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c5/%E5%AE%8B%E5%88%BB%E6%9C%AC%E3%80%8A%E7%9F%B3%E5%A3%81%E7%B2%BE%E8%88%8D%E9%9F%B3%E6%B3%A8%E5%94%90%E4%B9%A6%E8%AF%A6%E8%8A%82%E3%80%8B%E5%8D%B7%E4%B8%80%E5%8F%8A%E5%8D%B7%E4%BA%8C%E7%99%BE.jpg/960px-%E5%AE%8B%E5%88%BB%E6%9C%AC%E3%80%8A%E7%9F%B3%E5%A3%81%E7%B2%BE%E8%88%8D%E9%9F%B3%E6%B3%A8%E5%94%90%E4%B9%A6%E8%AF%A6%E8%8A%82%E3%80%8B%E5%8D%B7%E4%B8%80%E5%8F%8A%E5%8D%B7%E4%BA%8C%E7%99%BE.jpg", alt: "Halaman cetakan masa Song Selatan dari ringkasan sejarah Dinasti Tang", sumber: "Wikimedia Commons · domain publik" },
    ringkas: "Sejarah Dinasti Tang mencatat minuman, makanan, para pejabat, dan bayangan matahari di negeri Holing.",
    cerita: {
      L1: "Sejarah Dinasti Tang tidak hanya menceritakan Ratu Sima, tetapi juga kehidupan sehari-hari di Holing. Penduduknya membuat minuman dari bunga kelapa, makan dengan tangan, dan memiliki banyak pejabat di bawah raja. Catatan itu juga menyebut panjang bayangan matahari di Holing pada pertengahan tahun. Keterangan kecil seperti ini membantu para ahli membayangkan negeri yang jarang meninggalkan tulisan sendiri.",
      L2: "Xin Tangshu menggambarkan Holing sebagai negeri yang menguasai banyak negeri kecil di sekitarnya. Dua puluh delapan negeri kecil disebut tunduk kepadanya, dan raja dibantu oleh tiga puluh dua pejabat tinggi. Penduduk membuat minuman keras dari air bunga kelapa yang disadap, dan orang yang meminumnya cepat mabuk. Mereka makan tanpa sendok atau sumpit, langsung dengan tangan. Negeri itu menghasilkan kulit penyu, emas, perak, cula badak, dan gading, barang-barang yang sangat dicari di Tiongkok. Catatan itu juga menyebut sebuah gunung bernama Langbiye, tempat raja sering naik untuk memandang laut. Salah satu keterangan yang paling menarik bagi para ahli adalah tentang bayangan matahari. Menurut catatan itu, pada hari terpanjang di pertengahan tahun, tiang setinggi delapan kaki menghasilkan bayangan sepanjang dua kaki empat inci yang jatuh ke selatan. Bayangan ke selatan pada saat itu berarti negeri tersebut berada di selatan garis khatulistiwa. Keterangan ini kemungkinan berasal dari pengukuran yang dilakukan utusan atau pedagang, karena para ahli perbintangan Tang memang mengumpulkan data bayangan dari berbagai tempat untuk menyusun penanggalan.",
      L3: "Keterangan bayangan matahari dalam catatan Holing dipakai para ahli untuk menghitung letak negeri itu. Jika angka itu tepat, perbandingan panjang bayangan dan tinggi tiang menunjuk lintang sekitar enam derajat di selatan khatulistiwa, yang cocok dengan pesisir utara Jawa Tengah. Hasil ini sering dikutip untuk mendukung pendapat bahwa Holing berada di Jawa, bukan di Semenanjung Melayu seperti yang pernah diusulkan sebagian sarjana. Namun perhitungan itu bergantung pada ukuran kaki Tiongkok, ketelitian pengukuran, dan ketepatan penyalinan angka dalam naskah. Kesalahan kecil dapat menggeser hasilnya beberapa derajat. Keterangan lain dalam catatan itu juga perlu dibaca kritis. Jumlah dua puluh delapan negeri kecil dan tiga puluh dua pejabat mungkin angka bulat atau hasil laporan utusan yang ingin menampilkan rajanya sebagai penguasa besar. Gunung Langbiye sudah dicoba dicocokkan dengan beberapa gunung di Jawa Tengah, termasuk Gunung Muria dan Dieng, tetapi tidak ada yang pasti. Para ahli juga mencatat bahwa beberapa keterangan Xin Tangshu tentang Holing mirip dengan gambaran negeri-negeri selatan lain, sehingga mungkin ada pola baku dalam penulisan. Meskipun demikian, keterangan tentang minuman kelapa, makan dengan tangan, dan barang dagangan cocok dengan apa yang diketahui tentang Jawa dari sumber lain. Halaman-halaman sejarah Tang yang dicetak ulang pada masa Song menunjukkan bahwa catatan ini disalin berkali-kali selama berabad-abad, dan setiap salinan membawa kemungkinan perubahan kecil.",
    },
    catatan: "Angka dalam catatan Tiongkok, seperti jumlah negeri kecil dan panjang bayangan, mungkin dibulatkan atau berubah dalam penyalinan. Letak Gunung Langbiye tidak diketahui.",
    sumber: ["Xin Tangshu, bab tentang Holing", "Jiu Tangshu, bab tentang Holing", "W.P. Groeneveldt, Notes on the Malay Archipelago and Malacca (1880)"],
    kuis: {
      tanya: "Apa yang ditunjukkan oleh bayangan matahari yang jatuh ke selatan di Holing pada pertengahan tahun?",
      pilihan: ["Holing berada di selatan garis khatulistiwa", "Holing berada di dekat Kutub Utara", "Holing berada di daratan Tiongkok"],
      benar: 0,
      penjelasan: "Pada hari terpanjang di pertengahan tahun, bayangan jatuh ke selatan hanya di tempat yang terletak di selatan khatulistiwa, sehingga cocok dengan letak Jawa."
    },
    keputusan: {
      peran: "Utusan Holing di istana Tang",
      situasi: "Para pejabat Tang bertanya tentang negerimu: kebiasaan penduduk, hasil bumi, dan kekuasaan rajamu.",
      pilihan: [
        { id: "a", teks: "Ceritakan dengan bangga hasil bumi, kebiasaan penduduk, dan banyaknya negeri kecil yang tunduk kepada rajamu.", konsekuensi: "Keteranganmu dicatat dan menjadi salah satu gambaran tertua tentang kehidupan di Jawa.", historis: true },
        { id: "b", teks: "Jawab singkat saja agar rahasia negeri terjaga.", konsekuensi: "Skenario alternatif: tidak ada yang bocor, tetapi negerimu dikenal samar-samar di Tiongkok." },
        { id: "c", teks: "Lebih-lebihkan semuanya agar rajamu tampak sangat besar.", konsekuensi: "Skenario alternatif: istana terkesan, tetapi catatan yang keliru dapat menyesatkan pembaca kemudian." }
      ],
      hasilHistoris: "Keterangan para utusan dan pedagang tentang Holing dicatat dalam sejarah Tang, termasuk minuman kelapa, para pejabat, dan bayangan matahari."
    }
  },
  ...EVENTS_MELAYU_KUNO,
];
