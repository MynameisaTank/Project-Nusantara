import type { SejarahEvent } from "../types";

/* Peristiwa pertempuran baru untuk era-era lama, masing-masing terhubung dengan pertempuran di peta pasukan. Belum ditinjau sejarawan; fakta yang diperdebatkan diberi catatan. */

/** Era Majapahit (1200–1617) */
export const EVENTS_TEMPUR_1: SejarahEvent[] = [
  {
    id: "tempur-01", judul: "Pertempuran Ganter: Ken Arok mengalahkan Kediri", tahun: "1222",
    mulai: 1222, akhir: 1222, lokasi: { nama: "Ganter, antara Tumapel dan Kediri (letak perkiraan)", lat: -7.88, lng: 112.4, presisi: "kawasan" },
    kategori: "perang", moda: "kuda",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Singhasari_Temple.jpg/500px-Singhasari_Temple.jpg", alt: "Candi Singhasari di Malang, peninggalan kerajaan yang didirikan Ken Arok", sumber: "Gombang via Wikimedia Commons · CC BY-SA 3.0" },
    ringkas: "Pasukan Tumapel di bawah Ken Arok mengalahkan pasukan Kertajaya, dan Kediri jatuh ke bawah kekuasaan wangsa baru.",
    cerita: {
      L1: "Pada 1222 Ken Arok, penguasa Tumapel di sekitar Malang, berhadapan dengan pasukan Kediri di tempat bernama Ganter. Raja Kediri, Kertajaya, sedang berselisih dengan para pendeta, dan sebagian dari mereka lari ke Tumapel untuk mendukung Ken Arok. Pasukan Kediri kalah, dua panglimanya gugur, dan Kertajaya menghilang. Ken Arok pun menjadi raja atas Jawa bagian timur.",
      L2: "Menurut Pararaton, perselisihan bermula ketika Kertajaya, yang dalam kitab itu disebut Dandang Gendis, meminta para pendeta menyembahnya seolah-olah ia dewa. Para pendeta menolak dan memilih mengungsi ke Tumapel. Di sana mereka mengangkat Ken Arok sebagai raja dengan gelar Sri Rajasa Bhatara Sang Amurwabhumi, sehingga Tumapel tidak lagi berkedudukan sebagai daerah bawahan. Kertajaya lalu mengirim pasukan untuk menundukkan wilayah yang membangkang itu. Kedua pihak bertemu di Ganter. Pararaton mencatat bahwa adik raja, Mahisa Walungan, dan panglima Gubar Baleman gugur dalam pertempuran, sedangkan Kertajaya mundur dan tidak pernah terdengar lagi. Nagarakretagama, yang ditulis pada 1365, memberi tahun yang sama: pada tahun Saka 1144 Ranggah Rajasa mengalahkan raja Kediri. Sesudah kemenangan itu, Kediri tidak dihapus, tetapi diperintah oleh kerabat raja lama yang tunduk kepada Tumapel. Wangsa yang didirikan Ken Arok, wangsa Rajasa, kelak menurunkan raja-raja Singhasari dan Majapahit. Ken Arok sendiri tidak lama menikmati kemenangannya. Pararaton menceritakan bahwa ia dibunuh pada 1247 atas perintah Anusapati, anak tirinya, sehingga perebutan takhta dengan kekerasan terus berulang di antara keturunannya selama beberapa generasi.",
      L3: "Hampir seluruh rincian pertempuran ini berasal dari Pararaton, kitab yang naskahnya baru disusun dalam bentuk yang kita kenal pada abad ke-15 atau ke-16, lebih dari dua abad setelah peristiwanya. Kitab itu memadukan catatan sejarah dengan kisah ajaib, misalnya menyebut Ken Arok sebagai putra Dewa Brahma dan menceritakan keris buatan Mpu Gandring yang mengutuk para pemiliknya. Karena itu sejarawan memisahkan bagian yang dapat dicocokkan dengan sumber lain dari bagian yang bersifat legenda. Tahun 1222 dapat dipercaya karena didukung Nagarakretagama, yang ditulis di istana Majapahit dan menyebut kemenangan atas Kediri secara singkat. Letak Ganter tidak pernah ditemukan; sebagian peneliti menduganya berada di jalur pegunungan antara Malang dan Kediri, tetapi belum ada bukti prasasti atau arkeologi. Perselisihan Kertajaya dengan para pendeta juga dibaca dengan beberapa cara. Ada yang melihatnya sebagai gambaran nyata persaingan antara raja dan kalangan agama, ada pula yang menganggapnya cara Pararaton membenarkan perebutan takhta oleh seseorang yang bukan keturunan raja. Satu hal yang jelas, Kediri tetap hidup sebagai kerajaan bawahan. Dari wilayah inilah Jayakatwang bangkit tujuh dekade kemudian dan menjatuhkan Singhasari, seakan membalas kekalahan leluhurnya di Ganter. Kisah Ganter juga memperlihatkan cara orang Jawa kuno menulis sejarah. Pertempuran tidak diceritakan lewat jumlah pasukan atau siasat, tetapi lewat nama tokoh yang gugur dan nasib raja yang kalah. Bagi penyusun Pararaton, yang terpenting adalah perpindahan wahyu kekuasaan dari satu wangsa ke wangsa lain.",
    },
    catatan: "Letak Ganter tidak diketahui; titik di peta hanya perkiraan. Nama dan peran para panglima Kediri hanya tercatat dalam Pararaton.",
    sumber: ["Pararaton (Serat Pararaton), suntingan J.L.A. Brandes", "Mpu Prapanca, Nagarakretagama pupuh 40", "Slamet Muljana, Tafsir Sejarah Nagara Kretagama", "Theodore G.Th. Pigeaud, Java in the 14th Century"],
    kuis: {
      tanya: "Menurut Pararaton, mengapa para pendeta Kediri lari ke Tumapel sebelum Pertempuran Ganter?",
      pilihan: ["Mereka diusir karena menolak membayar pajak", "Kertajaya meminta mereka menyembahnya seperti dewa", "Kediri dilanda wabah penyakit", "Ken Arok menjanjikan tanah untuk biara baru"],
      benar: 1,
      penjelasan: "Pararaton menceritakan bahwa Kertajaya meminta para pendeta menyembahnya. Mereka menolak, pindah ke Tumapel, dan mengangkat Ken Arok sebagai raja.",
    },
    keputusan: {
      peran: "Seorang pendeta di istana Kediri, 1222",
      situasi: "Raja Kertajaya meminta semua pendeta bersujud kepadanya seperti kepada dewa. Beberapa rekanmu sudah menyiapkan perjalanan ke Tumapel, tempat penguasa muda bernama Ken Arok bersedia melindungi mereka.",
      pilihan: [
        { id: "a", teks: "Menuruti permintaan raja supaya tetap aman di Kediri.", konsekuensi: "Ini skenario alternatif. Kamu selamat untuk sementara, tetapi kehilangan kepercayaan para pendeta lain dan ikut terseret ketika Kediri kalah." },
        { id: "b", teks: "Ikut mengungsi ke Tumapel dan mendukung Ken Arok.", konsekuensi: "Pilihan ini paling dekat dengan yang terjadi menurut Pararaton. Dukungan para pendeta memberi Ken Arok pengakuan sebagai raja, dan Tumapel menang di Ganter.", historis: true },
        { id: "c", teks: "Mundur ke pertapaan di gunung dan tidak memihak siapa pun.", konsekuensi: "Ini skenario alternatif. Kamu terhindar dari perang, tetapi pertapaanmu tetap bergantung pada siapa pun yang akhirnya berkuasa." },
      ],
      hasilHistoris: "Para pendeta mendukung Ken Arok, yang kemudian mengalahkan pasukan Kediri di Ganter pada 1222. Kertajaya menghilang, dan Kediri menjadi wilayah bawahan wangsa Rajasa.",
    },
  },
];

/** Era Perdagangan dan Kekuasaan Kolonial (1600–1800) */
export const EVENTS_TEMPUR_2: SejarahEvent[] = [
  {
    id: "tempur-02", judul: "Speelman dan Arung Palakka membebaskan Buton", tahun: "1666–1667",
    mulai: 1666, akhir: 1667, lokasi: { nama: "Wolio (Baubau), Pulau Buton", lat: -5.47, lng: 122.6, presisi: "kota" },
    kategori: "perang", moda: "kapal-eropa",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Sisi_luar_tembok_Benteng_Keraton_Buton.jpg/500px-Sisi_luar_tembok_Benteng_Keraton_Buton.jpg", alt: "Tembok luar Benteng Keraton Buton di Baubau", sumber: "Marwan Mohamad via Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Pasukan Gowa yang menyerang Buton dikepung armada VOC dan pengikut Arung Palakka, lalu menyerah pada awal 1667.",
    cerita: {
      L1: "Pada akhir 1666 Gowa mengirim pasukan besar untuk menghukum Buton, kerajaan kecil yang bersekutu dengan VOC. Armada Cornelis Speelman berangkat dari Batavia bersama Arung Palakka, bangsawan Bugis yang bermusuhan dengan Gowa. Mereka tiba di Buton dan mengepung pasukan Gowa, yang menyerah pada awal 1667. Kemenangan pertama ini membuka jalan bagi serangan VOC ke Makassar.",
      L2: "Pada pertengahan abad ke-17 Gowa adalah kekuatan laut terbesar di timur Nusantara, dan pelabuhannya menjadi tempat pedagang dari mana saja membeli rempah tanpa melalui VOC. Buton terjepit di antara Gowa dan VOC, lalu memilih bersekutu dengan VOC dan Ternate. Arung Palakka, yang pemberontakannya terhadap Gowa gagal pada 1660, pernah berlindung di Buton sebelum pindah ke Batavia. Ketika Gowa menyerang Buton pada 1666, VOC menjadikannya alasan untuk berperang. Armada Speelman membawa serdadu Eropa, prajurit Ambon di bawah Kapitan Jonker, dan pengikut Bugis Arung Palakka. Begitu tiba, mereka menghadang perahu-perahu Gowa dan mengepung pasukan yang sudah mendarat di Buton. Banyak orang Bugis yang dipaksa ikut dalam pasukan Gowa berbalik setelah mendengar Arung Palakka hadir. Pemimpin pasukan Gowa, Karaeng Bontomarannu, akhirnya menyerah. Dari Buton, armada bergerak ke pesisir Makassar, dan perang berakhir sementara dengan Perjanjian Bongaya pada November 1667. Bagi Buton, kemenangan ini mengamankan kemerdekaannya dari Gowa. Kesultanan itu tetap menjadi sekutu VOC selama lebih dari satu abad dan menjaga jalur pelayaran antara Makassar dan Maluku.",
      L3: "Sumber utama tentang peristiwa di Buton adalah laporan dan buku harian Speelman, yang ditulis untuk atasan di Batavia sehingga cenderung menonjolkan keberhasilan VOC. Leonard Andaya dalam The Heritage of Arung Palakka menunjukkan sisi lain: kemenangan itu sangat bergantung pada orang Bugis, dan kehadiran Arung Palakka lebih menentukan daripada meriam kapal Belanda. Penilaian terhadap Arung Palakka sendiri berbeda menurut sudut pandang. Dalam narasi nasional Indonesia yang menjadikan Sultan Hasanuddin pahlawan, ia kerap dianggap pengkhianat yang membantu penjajah. Dalam ingatan orang Bugis Bone, ia adalah pembebas dari kekuasaan Gowa yang menindas. Sejarawan menekankan bahwa pada abad ke-17 belum ada gagasan Indonesia, sehingga persekutuan Bone dengan VOC lebih tepat dipahami sebagai bagian dari persaingan antarkerajaan di Sulawesi Selatan. Nasib pasukan Gowa yang menyerah juga dikenang dengan getir. Tradisi setempat menghubungkan sebuah pulau kecil di dekat Baubau, yang kini bernama Pulau Makassar, dengan tempat para tawanan ditinggalkan dan banyak yang meninggal. Jumlah pasukan yang menyerah disebut ribuan, dengan angka yang berbeda antarsumber, dan rinciannya sulit dipastikan karena catatan dari pihak Gowa tentang kekalahan ini sangat sedikit. Peristiwa di Buton juga menandai cara VOC berperang di Nusantara pada masa itu. Kompeni hanya membawa beberapa ratus serdadu Eropa, sehingga kemenangannya hampir selalu bergantung pada sekutu setempat yang punya alasan sendiri untuk melawan musuh bersama.",
    },
    catatan: "Jumlah pasukan Gowa di Buton dan nasib para tawanan berbeda antara laporan VOC dan tradisi setempat. Kisah Pulau Makassar sebagai tempat tawanan berasal dari tradisi lisan.",
    sumber: ["Leonard Y. Andaya, The Heritage of Arung Palakka: A History of South Sulawesi (Celebes) in the Seventeenth Century", "Laporan dan buku harian Cornelis Speelman tentang ekspedisi Makassar 1666–1669", "Anthony Reid, Southeast Asia in the Age of Commerce 1450–1680"],
    kuis: {
      tanya: "Mengapa banyak orang Bugis dalam pasukan Gowa di Buton berbalik pada 1667?",
      pilihan: ["Mereka dibayar lebih tinggi oleh VOC", "Mereka mendengar Arung Palakka hadir bersama armada Speelman", "Sultan Buton menjanjikan tanah kepada mereka", "Pasukan Gowa kehabisan senjata api"],
      benar: 1,
      penjelasan: "Kehadiran Arung Palakka mendorong orang Bugis yang dipaksa ikut Gowa untuk berpindah pihak, sehingga pasukan Gowa melemah dan menyerah.",
    },
    keputusan: {
      peran: "Arung Palakka di atas kapal Speelman, akhir 1666",
      situasi: "Armada VOC mendekati Buton. Pasukan Gowa sudah mendarat dan di dalamnya ada orang-orang Bugis yang dulu menjadi pengikutmu. Speelman ingin langsung menembaki perkemahan mereka dari kapal.",
      pilihan: [
        { id: "a", teks: "Menyetujui tembakan meriam ke seluruh perkemahan Gowa.", konsekuensi: "Ini skenario alternatif. Pasukan Gowa mungkin cepat hancur, tetapi orang Bugis di dalamnya ikut menjadi korban dan dukungan Bugis kepadamu bisa runtuh." },
        { id: "b", teks: "Mengirim kabar bahwa kamu hadir dan mengajak orang Bugis berpindah pihak.", konsekuensi: "Pilihan ini paling dekat dengan yang terjadi. Banyak orang Bugis berbalik, pasukan Gowa melemah, dan Karaeng Bontomarannu menyerah.", historis: true },
        { id: "c", teks: "Meninggalkan Buton dan langsung menyerang Makassar.", konsekuensi: "Ini skenario alternatif. Gowa kehilangan kesempatan menaklukkan Buton, tetapi pasukan besarnya tetap utuh dan bisa kembali membela Makassar." },
      ],
      hasilHistoris: "Pasukan Gowa di Buton menyerah pada awal 1667 setelah banyak orang Bugis di dalamnya berpindah pihak. Armada Speelman lalu menyerang Makassar, dan Gowa menandatangani Perjanjian Bongaya pada November 1667.",
    },
  },
  {
    id: "tempur-03", judul: "Pertempuran Gegodog: Mataram dikalahkan Trunajaya", tahun: "1676",
    mulai: 1676, akhir: 1676, lokasi: { nama: "Gegodog, dekat Tuban", lat: -6.9, lng: 111.95, presisi: "kawasan" },
    kategori: "perang", moda: "kuda",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/5a/Combat_In_Trunajaya_Rebellion_-_The_Crown_of_Mataram_%281890%29.png/500px-Combat_In_Trunajaya_Rebellion_-_The_Crown_of_Mataram_%281890%29.png", alt: "Ilustrasi pertempuran antara pasukan VOC dan pasukan Trunajaya dalam sebuah novel anak tahun 1890", sumber: "Willem Steelink via Wikimedia Commons · domain publik" },
    ringkas: "Pasukan putra mahkota Mataram kalah telak dari pasukan Trunajaya dan orang Makassar, sehingga pesisir utara Jawa lepas dari Mataram.",
    cerita: {
      L1: "Pada Oktober 1676 pasukan Mataram yang dipimpin putra mahkota, Adipati Anom, berhadapan dengan pasukan Trunajaya dan orang Makassar di Gegodog, dekat Tuban. Pasukan Mataram kalah telak, dan seorang bangsawan senior, Pangeran Purbaya, gugur. Setelah kemenangan ini Trunajaya menguasai sebagian besar pesisir utara Jawa dan mulai mengancam istana Plered di pedalaman.",
      L2: "Pemerintahan Amangkurat I dikenal keras. Ia membunuh banyak bangsawan dan ulama yang dicurigainya, termasuk kerabatnya sendiri, dan hubungannya dengan putra mahkota sangat buruk. Sekitar 1670 putra mahkota diam-diam mendekati Trunajaya, bangsawan Madura, melalui Raden Kajoran, dengan harapan dapat menjatuhkan ayahnya. Trunajaya kemudian bergabung dengan orang Makassar pimpinan Karaeng Galesong, yang meninggalkan Sulawesi setelah Perang Makassar dan menjarah pesisir Jawa Timur. Pada 1675 mereka merebut Surabaya dan kota-kota pesisir lainnya. Amangkurat I mengirim pasukan besar di bawah putra mahkota untuk menumpas pemberontakan. Di Gegodog pasukan Mataram dihancurkan, dan Pangeran Purbaya tewas di medan tempur. Setelah itu kota-kota pesisir utara Jawa jatuh satu demi satu ke tangan pemberontak. Amangkurat I meminta bantuan VOC, dan pada pertengahan 1677 pasukan Trunajaya merebut Plered. Raja tua itu melarikan diri ke arah barat dan wafat dalam pelarian. Ia dimakamkan di Tegalarum, dekat Tegal, sehingga dalam babad ia dikenal dengan sebutan Sunan Tegalarum. Pemberontakan yang bermula di Madura kini telah mengguncang seluruh kerajaan.",
      L3: "Kisah Gegodog tercatat dalam Babad Tanah Jawi dan dalam laporan VOC di Batavia, dua jenis sumber yang memandang peristiwa dengan cara berbeda. Babad cenderung menjelaskan kekalahan melalui pertanda dan ramalan tentang runtuhnya keraton, sedangkan laporan VOC sibuk menghitung untung rugi bagi perdagangan di pesisir. H.J. de Graaf, yang meneliti pemerintahan Amangkurat I, dan M.C. Ricklefs, yang menulis tentang Jawa setelah 1677, sama-sama menyoroti kesetiaan putra mahkota yang mendua. Ia pernah bersekongkol dengan Trunajaya, lalu memimpin pasukan untuk melawannya. Sebagian sejarawan menduga ia tidak bertempur dengan sepenuh hati, tetapi dugaan itu sulit dibuktikan karena sumber yang ada ditulis setelah ia menjadi raja. Peran orang Makassar juga sering kurang diperhatikan. Mereka adalah pelaut dan prajurit berpengalaman yang kehilangan tanah air setelah Perjanjian Bongaya, dan kehadiran mereka memperlihatkan bahwa perang di Sulawesi dan di Jawa saling terkait. Akibat jangka panjang Gegodog sangat besar. Kekalahan ini membuat Mataram bergantung pada VOC, dan bantuan VOC dibayar dengan pesisir utara Jawa serta hak dagang yang luas, langkah besar menuju kekuasaan Belanda di pedalaman Jawa. Istana Plered yang direbut Trunajaya juga tidak pernah dipakai lagi. Amangkurat II membangun keraton baru di Kartasura, dan perpindahan pusat kerajaan itu menjadi tanda bahwa Mataram yang lama, yang dibangun Panembahan Senapati dan Sultan Agung, telah berakhir.",
    },
    catatan: "Tanggal pastinya dan letak Gegodog di sekitar Tuban hanya diketahui secara perkiraan. Identitas Pangeran Purbaya yang gugur di Gegodog perlu dibedakan dari bangsawan lain yang memakai gelar sama.",
    sumber: ["H.J. de Graaf, De regering van Sunan Mangku-Rat I Tegal-Wangi, Vorst van Mataram 1646–1677", "M.C. Ricklefs, War, Culture and Economy in Java 1677–1726", "Babad Tanah Jawi", "M.C. Ricklefs, A History of Modern Indonesia since c.1200"],
    kuis: {
      tanya: "Siapa sekutu Trunajaya yang datang dari Sulawesi dan ikut bertempur di Gegodog?",
      pilihan: ["Pasukan Bone di bawah Arung Palakka", "Orang Makassar di bawah Karaeng Galesong", "Prajurit Ambon di bawah Kapitan Jonker", "Pasukan Ternate"],
      benar: 1,
      penjelasan: "Karaeng Galesong dan pengikutnya meninggalkan Sulawesi setelah Perang Makassar, lalu bergabung dengan Trunajaya di Jawa Timur.",
    },
    keputusan: {
      peran: "Adipati Anom, putra mahkota Mataram, 1676",
      situasi: "Ayahmu memerintahkanmu memimpin pasukan melawan Trunajaya, orang yang beberapa tahun lalu kamu dukung secara diam-diam. Para bangsawan di sekitarmu mengamati setiap langkahmu.",
      pilihan: [
        { id: "a", teks: "Memimpin pasukan ke timur dan menghadapi Trunajaya di medan tempur.", konsekuensi: "Pilihan ini paling dekat dengan yang terjadi. Pasukanmu kalah di Gegodog, Pangeran Purbaya gugur, dan pesisir utara lepas dari Mataram.", historis: true },
        { id: "b", teks: "Berbalik dan bergabung terang-terangan dengan Trunajaya.", konsekuensi: "Ini skenario alternatif. Kamu mungkin cepat merebut takhta, tetapi harus berbagi kekuasaan dengan Trunajaya dan orang Makassar." },
        { id: "c", teks: "Menunda keberangkatan dan meminta bantuan VOC lebih dulu.", konsekuensi: "Ini skenario alternatif. Pasukan Mataram lebih kuat, tetapi Trunajaya punya waktu untuk merebut lebih banyak kota pesisir." },
      ],
      hasilHistoris: "Putra mahkota memimpin pasukan dan kalah di Gegodog pada Oktober 1676. Setahun kemudian Plered jatuh, Amangkurat I wafat dalam pelarian, dan putra mahkota naik takhta sebagai Amangkurat II dengan bantuan VOC.",
    },
  },
];

/** Era Kolonialisme Abad ke-19 (1800–1900) */
export const EVENTS_TEMPUR_3: SejarahEvent[] = [
  {
    id: "tempur-04", judul: "Pertempuran Gawok dalam Perang Jawa", tahun: "15 Oktober 1826",
    mulai: 1826, akhir: 1826, lokasi: { nama: "Gawok, barat daya Surakarta", lat: -7.65, lng: 110.77, presisi: "kawasan" },
    kategori: "perang", moda: "kuda",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/74/Collectie_NMvWereldculturen%2C_TM-1574-32%2C_Litho-_Portret_van_Diponegoro%2C_Carel_Christiaan_Anthony_Last%2C_1835.jpg/500px-Collectie_NMvWereldculturen%2C_TM-1574-32%2C_Litho-_Portret_van_Diponegoro%2C_Carel_Christiaan_Anthony_Last%2C_1835.jpg", alt: "Litografi potret Pangeran Diponegoro karya C.C.A. Last, 1835", sumber: "Nationaal Museum van Wereldculturen via Wikimedia Commons · domain publik" },
    ringkas: "Serangan Diponegoro ke arah Surakarta dipatahkan di Gawok; sang pangeran terluka dan masa kejayaan pasukannya berakhir.",
    cerita: {
      L1: "Pada 15 Oktober 1826 pasukan Pangeran Diponegoro yang bergerak ke arah Surakarta dihadang pasukan Belanda dan sekutunya di Gawok. Pasukan Diponegoro kalah dan sang pangeran sendiri terluka. Kekalahan ini mengakhiri masa paling berhasil dalam Perang Jawa, dan Diponegoro menarik pasukannya kembali ke wilayah barat dan selatan Yogyakarta. Sejak itu Diponegoro tidak pernah lagi mendekati Surakarta.",
      L2: "Selama tahun pertama Perang Jawa, pasukan Diponegoro menguasai sebagian besar pedesaan Jawa Tengah. Mereka memenangi sejumlah pertempuran, termasuk penyergapan di Lengkong pada pertengahan 1826 yang menewaskan beberapa bangsawan Yogyakarta yang memihak Belanda. Kemenangan itu mendorong Diponegoro mengincar Surakarta. Ia berharap Pakubuwono VI, raja Surakarta yang sikapnya dianggap mendua, akan bergabung atau setidaknya tidak melawan. Pasukannya bergerak ke timur dan sampai di Gawok, di barat daya kota. Di sana mereka berhadapan dengan pasukan Hindia Belanda yang dibantu prajurit Surakarta dan Legiun Mangkunegaran. Pasukan Diponegoro terpukul mundur dengan banyak korban, dan Diponegoro terluka dalam pertempuran. Rencana merebut Surakarta pun gagal. Tahun berikutnya Belanda mulai membangun jaringan benteng kecil yang membatasi gerak pasukan Diponegoro, dan perang berubah menjadi perlawanan yang makin terdesak. Luka yang diderita Diponegoro di Gawok juga memaksanya beristirahat cukup lama. Selama itu para panglimanya, seperti Sentot Prawirodirjo, memimpin serangan di berbagai daerah tanpa kehadiran langsung sang pangeran di medan tempur.",
      L3: "Peter Carey, dalam biografi Diponegoro berjudul The Power of Prophecy, menempatkan Gawok sebagai titik balik Perang Jawa. Sebelum Oktober 1826 pasukan Diponegoro tampak di ambang kemenangan, sedangkan sesudahnya inisiatif perlahan berpindah ke tangan Belanda. Carey memakai Babad Dipanegara, riwayat hidup yang didiktekan Diponegoro selama pengasingan di Manado, bersama laporan militer Belanda yang kemudian dihimpun P.J.F. Louw dan E.S. de Klerck dalam karya berjilid tentang Perang Jawa. Kedua jenis sumber itu saling melengkapi, tetapi juga punya kepentingan sendiri. Babad menekankan makna religius dan pertanda dalam perjalanan sang pangeran, sedangkan laporan Belanda menonjolkan keunggulan taktik dan persenjataan. Sikap Pakubuwono VI juga menjadi bahan perdebatan. Sebagian penulis menduga ia bersimpati kepada Diponegoro tetapi tidak berani menentang Belanda secara terbuka, dan beberapa tahun kemudian ia sendiri dibuang ke Ambon. Peran Legiun Mangkunegaran di Gawok memperlihatkan bahwa Perang Jawa bukan sekadar perang orang Jawa melawan Belanda. Banyak bangsawan dan prajurit Jawa berperang di pihak pemerintah kolonial karena kesetiaan kepada keratonnya, kepentingan pribadi, atau keyakinan bahwa Diponegoro tidak akan menang. Letak Gawok di jalur antara pedalaman Yogyakarta dan Surakarta juga menjelaskan pentingnya pertempuran ini. Siapa pun yang menguasai jalur itu dapat memutus hubungan antara dua keraton, dan kegagalan Diponegoro di sana membuat Belanda leluasa memindahkan pasukan di antara keduanya.",
    },
    catatan: "Jumlah pasukan dan korban di Gawok berbeda antarsumber. Rincian luka Diponegoro dicatat dalam Babad Dipanegara dan laporan Belanda dengan cara yang tidak sepenuhnya sama.",
    sumber: ["Peter Carey, The Power of Prophecy: Prince Dipanagara and the End of an Old Order in Java, 1785–1855", "P.J.F. Louw dan E.S. de Klerck, De Java-oorlog van 1825–30", "Babad Dipanegara", "M.C. Ricklefs, A History of Modern Indonesia since c.1200"],
    kuis: {
      tanya: "Ke kota mana pasukan Diponegoro bergerak ketika dihadang di Gawok pada Oktober 1826?",
      pilihan: ["Semarang", "Surakarta", "Magelang", "Batavia"],
      benar: 1,
      penjelasan: "Diponegoro mengincar Surakarta dan berharap rajanya tidak melawan, tetapi pasukannya dipatahkan di Gawok, di barat daya kota itu.",
    },
    keputusan: {
      peran: "Seorang panglima Diponegoro, pertengahan 1826",
      situasi: "Pasukanmu baru saja menang di beberapa tempat dan moral prajurit sedang tinggi. Pangeran mengusulkan bergerak ke Surakarta, tetapi pasukan Belanda dan Legiun Mangkunegaran berjaga di sekitar kota itu.",
      pilihan: [
        { id: "a", teks: "Mendukung gerakan ke Surakarta selagi semangat prajurit tinggi.", konsekuensi: "Pilihan ini paling dekat dengan yang terjadi. Pasukan bergerak ke timur, tetapi dipatahkan di Gawok dan Diponegoro terluka.", historis: true },
        { id: "b", teks: "Mengusulkan bertahan di wilayah yang sudah dikuasai dan memperkuat pasokan.", konsekuensi: "Ini skenario alternatif. Pasukan lebih aman, tetapi Belanda punya waktu untuk mendatangkan bala bantuan." },
        { id: "c", teks: "Mengirim utusan rahasia ke Pakubuwono VI sebelum bergerak.", konsekuensi: "Ini skenario alternatif. Sikap Surakarta mungkin lebih jelas, tetapi utusan bisa tertangkap dan rencana bocor ke Belanda." },
      ],
      hasilHistoris: "Pasukan Diponegoro bergerak ke arah Surakarta dan kalah di Gawok pada 15 Oktober 1826. Sejak 1827 Belanda menerapkan sistem benteng, dan perlawanan makin terdesak sampai Diponegoro ditangkap pada 1830.",
    },
  },
];
