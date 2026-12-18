import type { Era, SejarahEvent } from "../types";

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
];
