/* Profil pasukan dan pertempuran era-era tahunan (sebelum 1900). Sumber kuno jarang mencatat angka, jadi banyak sel korban kosong. */
import type { Pertempuran, ProfilSatuan } from "./profilSatuan";

export const PROFIL_LAMA: Record<string, ProfilSatuan> = {
  // ——— Era kuno ———
  "kuno-siddhayatra-682": {
    komandan: "dapunta-hyang",
    tentang: "Prasasti Kedukan Bukit mencatat bahwa Dapunta Hyang naik perahu, lalu berangkat dari Minanga membawa bala tentara dalam jumlah dua laksa. Perjalanan itu disebut siddhayatra, perjalanan suci untuk memperoleh kesaktian, dan berakhir dengan pendirian sebuah wanua serta seruan bahwa Sriwijaya jaya.",
    komposisi: ["Bala tentara sekitar dua laksa (20.000) orang menurut prasasti", "Sebagian menumpang perahu bersama perbekalan, sebagian berjalan kaki"],
    catatan: "Letak Minanga masih diperdebatkan, sebagian menempatkannya di hulu Sungai Musi dan sebagian di Sungai Kampar, sehingga titik berangkat di peta hanya perkiraan. Pembacaan angka pasukan yang naik perahu dan yang berjalan kaki juga berbeda antarahli.",
  },
  "kuno-penyerbu-774": {
    tentang: "Prasasti Po Nagar di Nha Trang menggambarkan penyerbu yang datang dengan kapal dari negeri lain, berkulit gelap dan bertubuh kurus, yang membakar kuil dan membawa lari lingga dewi. Raja Satyavarman mengejar mereka di laut dan mengalahkannya, tetapi lingga yang dirampas hilang.",
    komposisi: ["Penyerbu berkapal yang jumlahnya tidak tercatat"],
    catatan: "Prasasti 774 tidak menyebut asal penyerbu. Banyak sejarawan mengaitkannya dengan Jawa atau Sriwijaya karena prasasti 787 menyebut tentara Jawa secara tegas, sehingga pihak di peta ditandai Jawa dengan keraguan.",
  },
  "kuno-champa-774": {
    komandan: "Raja Satyavarman",
    tentang: "Armada Champa yang dipimpin Raja Satyavarman setelah kuil Po Nagar di wilayah Kauthara dibakar. Menurut prasasti, raja mengejar kapal penyerbu dan menang dalam pertempuran laut. Kuil itu kemudian dibangun kembali.",
    komposisi: ["Kapal-kapal Champa dari pesisir Kauthara"],
  },
  "kuno-jawa-787": {
    tentang: "Prasasti Yang Tikuh di Panduranga menyebut bahwa pada 787 tentara dari Jawa yang datang dengan kapal membakar kuil Bhadradhipatisvara. Raja Indravarman I kemudian membangun ulang kuil tersebut pada 799.",
    komposisi: ["Tentara berkapal dari Jawa, jumlah tidak tercatat"],
    catatan: "Rute pelayaran di peta adalah perkiraan; prasasti hanya mencatat asal penyerbu dan kerusakan yang mereka timbulkan.",
  },

  // ——— Era 0 ———
  "e0-medang-990": {
    komandan: "dharmawangsa",
    tentang: "Catatan Dinasti Song menyebut bahwa utusan Sriwijaya yang hendak pulang pada 990 mendengar negerinya diserang Shepo (Jawa). Ia menunggu di Guangzhou dan pada 992 meminta perlindungan kaisar. Serangan ini biasanya dihubungkan dengan Dharmawangsa Teguh, raja Medang di Jawa Timur.",
    komposisi: ["Armada dan pasukan Medang; jumlahnya tidak tercatat"],
    catatan: "Tidak ada sumber yang menyebut tempat pertempuran, sehingga penanda di Palembang hanya mewakili pusat Sriwijaya.",
  },
  "e0-sriwijaya-990": {
    komandan: "Sri Cudamani Warmadewa",
    tentang: "Sriwijaya bertahan dari serangan Jawa. Rajanya, Sri Cudamani Warmadewa, mengirim utusan ke istana Song dan membangun hubungan dengan Chola di India, termasuk mendirikan wihara di Nagapattinam.",
    komposisi: ["Pasukan dan armada Sriwijaya di sekitar ibu kota"],
  },
  "e0-chola-1025": {
    komandan: "rajendra-chola",
    tentang: "Armada Kerajaan Chola dari India Selatan yang menyeberangi Teluk Benggala. Prasasti Tanjore (1030–1031) mendaftar negeri-negeri yang diserangnya, dari Sriwijaya, Malaiyur, dan Pannai di Sumatra sampai Ilangasoka dan Kadaram di Semenanjung, serta Ilamuri-desam di ujung utara Sumatra.",
    komposisi: ["Kapal-kapal perang dan prajurit Chola", "Gajah dan harta rampasan dibawa pulang menurut prasasti"],
    catatan: "Urutan serangan di peta mengikuti rute perkiraan pada event, bukan urutan daftar dalam prasasti.",
  },
  "e0-sriwijaya-1025": {
    komandan: "sanggramawijaya",
    tentang: "Pasukan pertahanan Sriwijaya. Prasasti Chola menyebut raja Kadaram, Sanggramawijayottunggawarman, ditawan bersama gajah-gajahnya, dan gapura berhiaskan permata di ibu kota dirampas.",
    komposisi: ["Pasukan istana dan armada di pelabuhan-pelabuhan Sriwijaya"],
  },

  // ——— Era 1 ———
  "e1-tumapel-1222": {
    komandan: "ken-arok",
    tentang: "Pasukan Ken Arok, penguasa Tumapel yang memisahkan diri dari Kediri. Menurut Pararaton, Ken Arok mendapat dukungan para pendeta yang lari dari Kediri, lalu mengalahkan pasukan Kertajaya di Ganter dan mendirikan kerajaan yang kemudian dikenal sebagai Singhasari.",
    komposisi: ["Pasukan Tumapel dan pendukungnya dari kalangan pendeta"],
  },
  "e1-kediri-1222": {
    komandan: "kertajaya",
    tentang: "Pasukan Kediri yang dikirim Kertajaya menghadapi Tumapel. Pararaton mencatat bahwa adik raja, Mahisa Walungan, dan panglima Gubar Baleman gugur di Ganter, sedangkan Kertajaya sendiri menghilang.",
    komposisi: ["Pasukan Kediri di bawah Mahisa Walungan dan Gubar Baleman"],
    catatan: "Letak Ganter tidak diketahui pasti; penanda di peta hanya perkiraan di antara Tumapel dan Kediri.",
  },
  "e1-yuan-armada": {
    komandan: "ike-mese",
    atasan: "shi-bi",
    tentang: "Armada yang dikirim Kubilai Khan untuk menghukum Kertanagara karena melukai utusannya. Menurut Yuan Shi, armada berangkat dari Quanzhou pada akhir 1292, singgah di Pulau Gelam, lalu berlabuh di Tuban pada awal 1293.",
    komposisi: ["Sekitar 1.000 kapal menurut Yuan Shi", "Membawa sekitar 20.000 prajurit dan perbekalan untuk setahun"],
  },
  "e1-yuan-darat": {
    komandan: "shi-bi",
    tokohLain: ["gao-xing"],
    tentang: "Pasukan darat Yuan yang mendarat di Tuban. Ketika tiba, Kertanagara sudah tewas dan Jawa dikuasai Jayakatwang. Raden Wijaya menawarkan diri sebagai sekutu, dan pasukan Yuan ikut menyerang Daha sampai Jayakatwang menyerah.",
    komposisi: ["Sekitar 20.000 prajurit menurut Yuan Shi", "Lebih dari 3.000 tewas saat diserang Raden Wijaya dalam perjalanan kembali ke pantai"],
  },
  "e1-majapahit-1293": {
    komandan: "raden-wijaya",
    tentang: "Pengikut Raden Wijaya yang membuka hutan Tarik dan mendirikan Majapahit. Mereka bertahan dari serangan Kediri, ikut menyerbu Daha bersama pasukan Yuan, lalu berbalik menyerang pengawal dan pasukan Yuan sehingga Yuan meninggalkan Jawa.",
    komposisi: ["Pengikut Raden Wijaya dari Singhasari", "Dukungan Arya Wiraraja dari Madura"],
  },
  "e1-kediri-1293": {
    komandan: "jayakatwang",
    tentang: "Pasukan Jayakatwang, raja Kediri yang menjatuhkan Singhasari pada 1292. Mereka menyerang Majapahit tetapi dipukul mundur, lalu kalah di Daha. Jayakatwang menyerah dan kemudian dihukum mati oleh pihak Yuan.",
    komposisi: ["Pasukan Kediri; Yuan Shi menyebut lebih dari 100.000 orang, angka yang dianggap berlebihan"],
  },
  "e1-sunda-1357": {
    komandan: "Prabu Maharaja Lingga Buana",
    tentang: "Rombongan raja Sunda yang datang untuk menikahkan putrinya, Dyah Pitaloka, dengan Hayam Wuruk. Di lapangan Bubat terjadi perselisihan karena pihak Majapahit memandang sang putri sebagai tanda takluk, dan rombongan Sunda memilih bertempur.",
    komposisi: ["Raja Sunda, keluarga, para menteri, dan pengiringnya"],
    catatan: "Kisah lengkapnya berasal dari Kidung Sunda yang ditulis jauh kemudian di Bali. Pararaton hanya mencatatnya singkat sebagai Pasunda Bubat.",
  },
  "e1-majapahit-1357": {
    komandan: "gajah-mada",
    atasan: "hayam-wuruk",
    tentang: "Pasukan Majapahit yang menghadapi rombongan Sunda di Bubat. Peristiwa ini merusak hubungan Majapahit dengan Sunda dan, menurut banyak tafsiran, ikut merenggangkan hubungan Gajah Mada dengan Hayam Wuruk.",
    komposisi: ["Prajurit Majapahit di bawah Mahapatih Gajah Mada"],
  },
  "e1-portugis-armada-1511": {
    komandan: "albuquerque",
    tentang: "Armada yang dipimpin Afonso de Albuquerque dari Goa ke Melaka. Dalih serangannya adalah pembebasan orang Portugis yang ditahan sejak kunjungan Diogo Lopes de Sequeira pada 1509, tetapi tujuannya menguasai pelabuhan rempah terpenting di Selat Malaka.",
    komposisi: ["Sekitar 16–18 kapal"],
  },
  "e1-portugis-darat-1511": {
    komandan: "albuquerque",
    tentang: "Pasukan yang mendarat untuk merebut jembatan di muara sungai Melaka. Serangan pertama pada 25 Juli gagal; serangan berikutnya menguasai jembatan dan kota, yang jatuh pada 24 Agustus 1511. Mereka lalu membangun benteng A Famosa.",
    komposisi: ["Sekitar 800–900 prajurit Portugis", "Sekitar 200–300 prajurit dari pesisir Malabar"],
  },
  "e1-melaka-1511": {
    komandan: "mahmud-syah-melaka",
    tentang: "Pasukan Kesultanan Melaka. Setelah kota jatuh, Sultan Mahmud Syah mundur ke pedalaman, lalu ke Pahang, dan akhirnya membangun pusat baru di Bintan, dari mana ia beberapa kali mencoba merebut kembali Melaka.",
    komposisi: ["Sekitar 20.000 prajurit menurut sumber Portugis", "Gajah perang dan meriam di sekitar jembatan"],
    catatan: "Angka pasukan Melaka berasal dari catatan Portugis dan kemungkinan dibesar-besarkan.",
  },
  "e1-demak-1513": {
    komandan: "pati-unus",
    tentang: "Armada yang dikirim dari Jepara oleh Pati Unus untuk mengusir Portugis dari Melaka. Kapal-kapal jung besarnya kalah gesit dari kapal Portugis yang membawa meriam, dan armada itu dipukul mundur. Pati Unus kemudian dijuluki Pangeran Sabrang Lor.",
    komposisi: ["Sekitar 100 kapal, termasuk jung-jung besar, menurut catatan Portugis"],
  },
  "e1-portugis-1513": {
    komandan: "Fernão Peres de Andrade",
    tentang: "Kapal-kapal Portugis di Melaka yang menghadang armada Pati Unus pada awal 1513. Kemenangan ini mengamankan Melaka Portugis selama beberapa dekade berikutnya.",
    komposisi: ["Kapal-kapal Portugis bersenjata meriam"],
  },

  // ——— Era 2 ———
  "e2-mataram-1628": {
    komandan: "Tumenggung Bahureksa",
    atasan: "sultan-agung",
    tentang: "Gelombang pertama serangan Mataram ke Batavia. Pasukan Bahureksa datang lewat laut pada Agustus 1628, disusul pasukan darat di bawah Pangeran Mandurareja. Mereka menyerang benteng-benteng VOC berulang kali tetapi gagal, dan Bahureksa gugur.",
    komposisi: ["Sekitar 10.000 prajurit (perkiraan yang sering dikutip)", "Perahu pengangkut dari pesisir utara Jawa"],
    catatan: "Setelah serangan gagal, VOC menemukan ratusan jenazah prajurit Mataram yang dihukum mati oleh komandannya sendiri.",
  },
  "e2-mataram-1629": {
    komandan: "Adipati Puger dan Adipati Purbaya",
    atasan: "sultan-agung",
    tentang: "Serangan kedua yang disiapkan lebih matang, dengan lumbung beras di Tegal dan Cirebon. VOC lebih dulu menghancurkan lumbung-lumbung itu, sehingga pasukan yang mengepung Batavia kekurangan makanan dan diserang penyakit.",
    komposisi: ["Sekitar 14.000 prajurit (perkiraan yang sering dikutip)"],
  },
  "e2-voc-batavia": {
    komandan: "coen",
    tentang: "Garnisun Kasteel Batavia dan benteng-benteng kecil di sekitarnya, seperti Hollandia. Pada pengepungan kedua, Gubernur Jenderal Jan Pieterszoon Coen wafat karena sakit pada 21 September 1629.",
    komposisi: ["Serdadu VOC dan milisi warga Batavia", "Meriam benteng dan kapal di pelabuhan"],
  },
  "e2-voc-armada-1629": {
    atasan: "coen",
    tentang: "Kapal-kapal VOC yang menyisir pesisir utara Jawa menjelang serangan kedua. Mereka membakar lumbung dan perahu beras di Tegal dan Cirebon, langkah yang menentukan kegagalan Mataram.",
    komposisi: ["Kapal-kapal VOC dari Batavia"],
  },
  "e2-voc-melaka-1641": {
    komandan: "Adriaen Antonisz",
    tentang: "Pasukan VOC yang mengepung Malaka sejak pertengahan 1640 bersama Johor. Pengepungan berlangsung lebih dari lima bulan; wabah penyakit menewaskan banyak pengepung, termasuk komandan pertamanya.",
    komposisi: ["Kapal-kapal dan serdadu VOC", "Pelaut dan prajurit bayaran dari berbagai bangsa"],
  },
  "e2-johor-1641": {
    tentang: "Pasukan Kesultanan Johor yang bersekutu dengan VOC. Johor, pewaris Kesultanan Melaka, sejak lama bermusuhan dengan Portugis dan ikut mengepung kota dari darat.",
    komposisi: ["Prajurit dan perahu Johor"],
  },
  "e2-portugis-1641": {
    komandan: "Manuel de Sousa Coutinho",
    tentang: "Garnisun Portugis di benteng A Famosa yang bertahan lebih dari lima bulan. Kelaparan dan penyakit melemahkan pertahanan, dan kota menyerah pada 14 Januari 1641.",
    komposisi: ["Serdadu Portugis, keturunan campuran, dan penduduk kota"],
  },
  "e2-voc-speelman": {
    komandan: "speelman",
    tentang: "Armada yang berangkat dari Batavia pada akhir 1666 untuk menundukkan Gowa. Speelman lebih dulu membebaskan Buton dari pasukan Gowa, lalu menyerang pesisir Makassar sampai Perjanjian Bongaya ditandatangani pada November 1667.",
    komposisi: ["Sekitar 21 kapal", "Serdadu Eropa, prajurit Ambon di bawah Kapitan Jonker, dan sekutu Bugis"],
  },
  "e2-bone-palakka": {
    komandan: "arung-palakka",
    tentang: "Pengikut Arung Palakka, bangsawan Bone yang melarikan diri dari kekuasaan Gowa. Kehadirannya membuat orang Bugis bangkit melawan Gowa, dan pasukannya menjadi tulang punggung serangan darat dalam Perang Makassar.",
    komposisi: ["Orang Bugis dari Bone dan Soppeng"],
  },
  "e2-gowa-buton": {
    komandan: "Karaeng Bontomarannu",
    atasan: "hasanuddin",
    tentang: "Pasukan Gowa yang dikirim menyerang Buton, sekutu VOC. Terkepung oleh armada Speelman dan pengikut Arung Palakka, pasukan ini menyerah pada awal 1667.",
    komposisi: ["Prajurit Gowa dan sekutunya dalam jumlah ribuan"],
  },
  "e2-gowa-hasanuddin": {
    komandan: "hasanuddin",
    tentang: "Pasukan Gowa yang bertahan di Somba Opu, benteng bata terbesar di Sulawesi Selatan. Setelah perang kembali pecah pada 1668, benteng itu digempur dan jatuh pada Juni 1669. Sultan Hasanuddin turun takhta tidak lama kemudian.",
    komposisi: ["Pasukan istana Gowa dan Tallo", "Meriam di dinding Somba Opu"],
  },
  "e2-trunajaya": {
    komandan: "trunajaya",
    tokohLain: ["karaeng-galesong"],
    tentang: "Pasukan pangeran Madura Trunajaya yang memberontak terhadap Amangkurat I. Bersama orang Makassar pimpinan Karaeng Galesong, mereka menguasai pesisir utara Jawa, mengalahkan Mataram di Gegodog, dan merebut istana Plered.",
    komposisi: ["Orang Madura pengikut Trunajaya", "Pelarian Makassar di bawah Karaeng Galesong"],
  },
  "e2-mataram-1676": {
    komandan: "amangkurat-ii",
    atasan: "Amangkurat I",
    tentang: "Pasukan Mataram yang dipimpin putra mahkota, Adipati Anom, untuk menghadapi Trunajaya. Pasukan ini kalah di Gegodog pada Oktober 1676, dan Pangeran Purbaya gugur.",
    komposisi: ["Pasukan kerajaan Mataram dari Plered"],
  },
  "e2-voc-hurdt": {
    komandan: "Anthonio Hurdt",
    tokohLain: ["jonker"],
    tentang: "Pasukan VOC yang dikirim membantu Amangkurat II setelah ia menjanjikan wilayah dan hak dagang. Mereka menembus pedalaman Jawa Timur dan merebut Kediri, pusat Trunajaya, pada November 1678.",
    komposisi: ["Serdadu VOC", "Prajurit Ambon, Bugis, dan Bali sekutu VOC"],
  },
  "e2-amangkurat2": {
    komandan: "amangkurat-ii",
    tentang: "Pasukan raja baru Mataram yang berjalan bersama VOC. Setelah Trunajaya menyerah, Amangkurat II sendiri membunuhnya pada awal 1680 dan memindahkan istana ke Kartasura.",
    komposisi: ["Pengikut Amangkurat II dari pesisir dan pedalaman Jawa"],
  },

  // ——— Era 3 ———
  "e3-diponegoro": {
    komandan: "diponegoro",
    tokohLain: ["kyai-mojo"],
    tentang: "Pasukan Pangeran Diponegoro yang bangkit setelah Belanda menyerbu Tegalrejo pada Juli 1825. Dari Selarong, mereka bergerak di seluruh Jawa Tengah dengan dukungan kaum ulama, bangsawan, dan petani, sampai Diponegoro ditangkap di Magelang pada 28 Maret 1830.",
    komposisi: ["Pasukan inti dengan nama-nama satuan seperti Bulkiya dan Turkiya", "Pengikut dari kalangan santri, bangsawan, dan petani"],
  },
  "e3-sentot": {
    komandan: "sentot",
    atasan: "diponegoro",
    tentang: "Pasukan berkuda yang dipimpin Sentot Prawirodirjo, panglima muda Diponegoro. Mereka terkenal karena serangan cepatnya. Sentot menyerah kepada Belanda pada Oktober 1829, pukulan berat bagi perlawanan.",
    komposisi: ["Pasukan berkuda dan prajurit pilihan"],
  },
  "e3-knil-dekock": {
    komandan: "de-kock",
    tentang: "Pasukan Hindia Belanda di Jawa Tengah. Sejak 1827, De Kock menerapkan sistem benteng (benteng stelsel): pos-pos kecil yang dibangun rapat dan dihubungkan jalan, sehingga ruang gerak pasukan Diponegoro menyempit.",
    komposisi: ["Serdadu Eropa", "Serdadu pribumi dan pasukan bantuan dari keraton serta Madura"],
  },
  "e3-knil-bonjol": {
    komandan: "Mayor Jenderal Cochius",
    tentang: "Pasukan yang mengepung benteng Bonjol setelah kaum adat dan Padri bersatu melawan Belanda pada 1833. Pengepungan berlangsung berbulan-bulan sampai benteng jatuh pada 16 Agustus 1837.",
    komposisi: ["Serdadu Eropa dan pribumi", "Pasukan bantuan dari luar Sumatra Barat"],
  },
  "e3-padri-bonjol": {
    komandan: "imam-bonjol",
    tentang: "Kaum Padri yang bertahan di benteng Bonjol. Setelah benteng jatuh, Tuanku Imam Bonjol menyingkir, lalu ditangkap ketika diundang berunding pada Oktober 1837 dan diasingkan sampai wafat di Minahasa.",
    komposisi: ["Pengikut Padri di lembah Alahan Panjang"],
  },
  "e3-knil-kohler": {
    komandan: "kohler",
    tentang: "Ekspedisi pertama ke Aceh setelah Belanda menyatakan perang pada 26 Maret 1873. Pasukan mendarat pada awal April, merebut Masjid Raya Baiturrahman, tetapi Köhler tewas ditembak pada 14 April. Ekspedisi itu ditarik kembali akhir April.",
    komposisi: ["Sekitar 3.000 serdadu", "Kapal angkut dan kapal perang"],
  },
  "e3-knil-swieten": {
    komandan: "van-swieten",
    tentang: "Ekspedisi kedua yang jauh lebih besar dan mendarat pada Desember 1873. Pasukan ini merebut Dalam (istana sultan) pada 24 Januari 1874, dan Van Swieten menyatakan Aceh telah ditaklukkan. Perang justru berlanjut puluhan tahun.",
    komposisi: ["Sekitar 8.000 serdadu", "Ribuan kuli angkut"],
  },
  "e3-aceh": {
    komandan: "Sultan Alauddin Mahmud Syah",
    tentang: "Pasukan Kesultanan Aceh yang mempertahankan Masjid Raya dan Dalam. Setelah istana jatuh dan sultan wafat karena kolera, para uleebalang dan ulama melanjutkan perlawanan dari pedalaman.",
    komposisi: ["Pasukan sultan dan para uleebalang", "Pejuang dari kalangan ulama"],
  },
  "e3-knil-lombok": {
    komandan: "Jenderal J.A. Vetter",
    tentang: "Ekspedisi yang dikirim ke Lombok pada 1894 dengan dalih membela orang Sasak yang memberontak terhadap raja Bali di Cakranegara. Setelah diserang malam hari pada Agustus dan kehilangan banyak serdadu, termasuk Jenderal P.P.H. van Ham, Belanda mendatangkan bantuan dan merebut Cakranegara pada November 1894.",
    komposisi: ["Serdadu Eropa dan pribumi", "Bala bantuan dari Jawa setelah kekalahan Agustus"],
  },
  "e3-lombok": {
    komandan: "Anak Agung Gde Ngurah Karangasem",
    tentang: "Pasukan Kerajaan Mataram-Lombok yang dipimpin wangsa Karangasem dari Bali. Mereka memukul Belanda dalam serangan malam di Cakranegara, tetapi kalah setelah bala bantuan Belanda tiba. Pertahanan terakhir berakhir dengan puputan, dan harta istana dirampas.",
    komposisi: ["Prajurit Bali di Lombok barat"],
  },
};

export const PERTEMPURAN_LAMA: Pertempuran[] = [
  // ——— Era kuno ———
  {
    id: "p-ponagar774", nama: "Serangan ke Po Nagar (774)", bentrok: ["b-ponagar774", "b-laut774"], event: "evt4-024",
    tentang: "Penyerbu berkapal membakar kuil Po Nagar di Kauthara dan merampas lingga dewi. Raja Satyavarman mengejar mereka di laut.",
    hasil: "Champa menang di laut, tetapi lingga yang dirampas hilang. Kuil kemudian dibangun kembali.",
    sisi: [
      { nama: "Penyerbu dari seberang laut", pihak: "jawa", satuan: ["kuno-penyerbu-774"], korban: {} },
      { nama: "Champa", pihak: "champa", satuan: ["kuno-champa-774"], korban: {} },
    ],
    catatan: "Sumbernya hanya prasasti Champa, yang tidak menyebut jumlah pasukan maupun korban.",
  },
  {
    id: "p-panduranga787", nama: "Serangan ke Panduranga (787)", bentrok: ["b-panduranga787"], event: "evt4-024",
    tentang: "Tentara Jawa yang datang dengan kapal membakar kuil Bhadradhipatisvara di Panduranga, wilayah selatan Champa.",
    hasil: "Kuil hancur dan baru dibangun kembali oleh Indravarman I pada 799.",
    sisi: [
      { nama: "Jawa", pihak: "jawa", satuan: ["kuno-jawa-787"], korban: {} },
      { nama: "Champa", pihak: "champa", satuan: [], korban: {} },
    ],
  },

  // ——— Era 0 ———
  {
    id: "p-sriwijaya990", nama: "Serangan Jawa ke Sriwijaya (990–992)", bentrok: ["b-sriwijaya990"], event: "evt0-015",
    tentang: "Medang di Jawa Timur menyerang Sriwijaya. Utusan Sriwijaya yang tertahan di Tiongkok meminta perlindungan kaisar Song.",
    hasil: "Sriwijaya bertahan. Sekitar 1016 istana Medang dihancurkan dalam peristiwa Pralaya, yang oleh sebagian sejarawan dikaitkan dengan balasan Sriwijaya.",
    sisi: [
      { nama: "Medang (Jawa)", pihak: "jawa", satuan: ["e0-medang-990"], korban: {} },
      { nama: "Sriwijaya", pihak: "sriwijaya", satuan: ["e0-sriwijaya-990"], korban: {} },
    ],
    catatan: "Hubungan antara serangan ini dan Pralaya masih berupa dugaan.",
  },
  {
    id: "p-chola1025", nama: "Serbuan Chola ke Sriwijaya (1025)", bentrok: ["b-lamuri1025", "b-kadaram1025", "b-langkasuka1025", "b-pannai1025", "b-malaiyur1025", "b-sriwijaya1025"], event: "evt0-006",
    tentang: "Armada Rajendra Chola I menyerang pelabuhan-pelabuhan Sriwijaya di kedua sisi Selat Malaka dan menawan rajanya.",
    hasil: "Sriwijaya tidak runtuh, tetapi kendalinya atas selat melemah. Pusat kekuatan di Sumatra perlahan bergeser ke Malayu di Jambi.",
    sisi: [
      { nama: "Chola", pihak: "chola", satuan: ["e0-chola-1025"], korban: {} },
      { nama: "Sriwijaya", pihak: "sriwijaya", satuan: ["e0-sriwijaya-1025"], korban: { tertawan: 1 } },
    ],
    catatan: "Satu-satunya tawanan yang tercatat adalah raja Sanggramawijayottunggawarman. Letak beberapa negeri dalam daftar prasasti Tanjore masih diperdebatkan.",
  },

  // ——— Era 1 ———
  {
    id: "p-ganter1222", nama: "Pertempuran Ganter (1222)", bentrok: ["b-ganter1222"], event: "tempur-01",
    tentang: "Ken Arok dari Tumapel menghadapi pasukan Kertajaya, raja Kediri, di Ganter.",
    hasil: "Kediri kalah, Kertajaya menghilang, dan Ken Arok menjadi raja atas wilayah bekas Kediri.",
    sisi: [
      { nama: "Tumapel", pihak: "singhasari", satuan: ["e1-tumapel-1222"], korban: {} },
      { nama: "Kediri", pihak: "kediri", satuan: ["e1-kediri-1222"], korban: {} },
    ],
    catatan: "Kisah pertempuran ini terutama berasal dari Pararaton, yang ditulis lebih dari dua abad kemudian.",
  },
  {
    id: "p-daha1293", nama: "Penyerbuan Daha (1293)", bentrok: ["b-majapahit1293", "b-daha1293"], event: "evt-004",
    tentang: "Pasukan Yuan dan pengikut Raden Wijaya mematahkan serangan Kediri ke Majapahit, lalu menyerbu ibu kota Kediri di Daha.",
    hasil: "Jayakatwang menyerah kepada pasukan Yuan dan kemudian dihukum mati.",
    sisi: [
      { nama: "Yuan dan Majapahit", pihak: "yuan", satuan: ["e1-yuan-darat", "e1-majapahit-1293"], korban: {} },
      { nama: "Kediri", pihak: "kediri", satuan: ["e1-kediri-1293"], korban: { tewas: 5000 } },
    ],
    catatan: "Angka korban Kediri berasal dari Yuan Shi, kronik resmi Dinasti Yuan, dan belum tentu tepat.",
  },
  {
    id: "p-usir-yuan1293", nama: "Raden Wijaya mengusir pasukan Yuan (1293)", bentrok: ["b-usir-yuan1293"], event: "evt-004",
    tentang: "Setelah Kediri kalah, Raden Wijaya pulang ke Majapahit dengan alasan menyiapkan upeti, membunuh pengawal Yuan, lalu menyerang pasukan Yuan yang sedang kembali ke pantai.",
    hasil: "Pasukan Yuan berlayar pulang. Raden Wijaya dinobatkan sebagai raja pertama Majapahit.",
    sisi: [
      { nama: "Majapahit", pihak: "majapahit", satuan: ["e1-majapahit-1293"], korban: {} },
      { nama: "Yuan", pihak: "yuan", satuan: ["e1-yuan-darat", "e1-yuan-armada"], korban: { tewas: 3000 } },
    ],
    catatan: "Yuan Shi mencatat lebih dari 3.000 prajurit tewas. Shi Bi kemudian dihukum cambuk dan sebagian hartanya disita karena kegagalan ini.",
  },
  {
    id: "p-bubat1357", nama: "Peristiwa Bubat (1357)", bentrok: ["b-bubat1357"], event: "evt-013",
    tentang: "Rombongan raja Sunda yang datang ke Majapahit untuk pernikahan bertempur dengan pasukan Majapahit di lapangan Bubat.",
    hasil: "Raja Sunda dan rombongannya gugur; menurut Kidung Sunda, Dyah Pitaloka bunuh diri.",
    sisi: [
      { nama: "Majapahit", pihak: "majapahit", satuan: ["e1-majapahit-1357"], korban: {} },
      { nama: "Sunda", pihak: "sunda", satuan: ["e1-sunda-1357"], korban: {} },
    ],
    catatan: "Letak lapangan Bubat diperkirakan di utara ibu kota Majapahit, dekat Sungai Brantas, tetapi belum dipastikan.",
  },
  {
    id: "p-melaka1511", nama: "Penaklukan Melaka (1511)", bentrok: ["b-jembatan1511", "b-melaka1511"], event: "evt-046",
    tentang: "Armada Albuquerque menyerang Melaka. Pertempuran berpusat di jembatan di muara sungai yang membelah kota.",
    hasil: "Melaka jatuh pada 24 Agustus 1511. Portugis membangun benteng A Famosa, dan Sultan Mahmud Syah mundur ke Bintan.",
    sisi: [
      { nama: "Portugis", pihak: "portugis", satuan: ["e1-portugis-armada-1511", "e1-portugis-darat-1511"], korban: {} },
      { nama: "Melaka", pihak: "melaka", satuan: ["e1-melaka-1511"], korban: {} },
    ],
    catatan: "Catatan Portugis menyebut korban di pihaknya kecil dan korban Melaka besar, tetapi angkanya berbeda-beda dan sulit diperiksa.",
  },
  {
    id: "p-melaka1513", nama: "Serangan Pati Unus ke Melaka (1513)", bentrok: ["b-melaka1513"], event: "evt-088",
    tentang: "Armada dari Jepara dan Demak menyerang kapal-kapal Portugis di perairan Melaka.",
    hasil: "Armada Pati Unus dipukul mundur dan banyak kapalnya hilang. Melaka tetap di tangan Portugis.",
    sisi: [
      { nama: "Demak", pihak: "demak", satuan: ["e1-demak-1513"], korban: {} },
      { nama: "Portugis", pihak: "portugis", satuan: ["e1-portugis-1513"], korban: {} },
    ],
  },

  // ——— Era 2 ———
  {
    id: "p-batavia1628", nama: "Serangan pertama Mataram ke Batavia (1628)", bentrok: ["b-batavia1628"], event: "evt2-004",
    tentang: "Sultan Agung mengirim pasukan lewat laut dan darat untuk merebut Batavia dari VOC.",
    hasil: "Serangan gagal. Bahureksa gugur dan pasukan Mataram mundur pada Desember 1628.",
    sisi: [
      { nama: "Mataram", pihak: "mataram", satuan: ["e2-mataram-1628"], korban: {} },
      { nama: "VOC", pihak: "voc", satuan: ["e2-voc-batavia"], korban: {} },
    ],
    catatan: "Sumber VOC menyebut sekitar 744 jenazah prajurit Mataram yang dihukum mati oleh pihaknya sendiri setelah gagal; angka korban pertempuran tidak tercatat jelas.",
  },
  {
    id: "p-batavia1629", nama: "Serangan kedua Mataram ke Batavia (1629)", bentrok: ["b-tegal1629", "b-batavia1629"], event: "evt2-004",
    tentang: "Mataram kembali mengepung Batavia dengan pasukan lebih besar, tetapi lumbung bekalnya di pesisir sudah dihancurkan VOC.",
    hasil: "Pengepungan gagal karena kelaparan dan penyakit. Sultan Agung tidak lagi menyerang Batavia.",
    sisi: [
      { nama: "Mataram", pihak: "mataram", satuan: ["e2-mataram-1629"], korban: {} },
      { nama: "VOC", pihak: "voc", satuan: ["e2-voc-batavia", "e2-voc-armada-1629"], korban: {} },
    ],
    catatan: "Coen wafat karena sakit di tengah pengepungan, pada 21 September 1629.",
  },
  {
    id: "p-melaka1641", nama: "Pengepungan Malaka (1640–1641)", bentrok: ["b-melaka1641"], event: "evt2-005",
    tentang: "VOC dan Johor mengepung benteng Portugis di Malaka selama lebih dari lima bulan.",
    hasil: "Malaka menyerah pada 14 Januari 1641 dan menjadi milik VOC sampai akhir abad ke-18.",
    sisi: [
      { nama: "VOC dan Johor", pihak: "voc", satuan: ["e2-voc-melaka-1641", "e2-johor-1641"], korban: {} },
      { nama: "Portugis", pihak: "portugis", satuan: ["e2-portugis-1641"], korban: {} },
    ],
    catatan: "Kedua pihak kehilangan banyak orang karena penyakit dan kelaparan; perkiraan angkanya sangat berbeda antarsumber.",
  },
  {
    id: "p-buton1667", nama: "Pembebasan Buton (1667)", bentrok: ["b-buton1667"], event: "tempur-02",
    tentang: "Armada Speelman dan pengikut Arung Palakka mengepung pasukan Gowa yang sedang menyerang Buton.",
    hasil: "Pasukan Gowa menyerah. Kemenangan ini membuka jalan bagi serangan ke Makassar dan Perjanjian Bongaya pada November 1667.",
    sisi: [
      { nama: "VOC dan Bone", pihak: "voc", satuan: ["e2-voc-speelman", "e2-bone-palakka"], korban: {} },
      { nama: "Gowa", pihak: "gowa", satuan: ["e2-gowa-buton"], korban: {} },
    ],
    catatan: "Jumlah pasukan Gowa yang menyerah di Buton disebut ribuan, dengan angka yang berbeda antarsumber.",
  },
  {
    id: "p-sombaopu1669", nama: "Jatuhnya Somba Opu (1669)", bentrok: ["b-sombaopu1669"], event: "evt2-007",
    tentang: "Perang pecah lagi pada 1668 karena Gowa menolak sebagian isi Perjanjian Bongaya. VOC dan pasukan Arung Palakka menggempur benteng Somba Opu.",
    hasil: "Somba Opu jatuh pada Juni 1669. Sultan Hasanuddin turun takhta dan Gowa kehilangan kedudukannya sebagai kekuatan laut utama di timur Nusantara.",
    sisi: [
      { nama: "VOC dan Bone", pihak: "voc", satuan: ["e2-voc-speelman", "e2-bone-palakka"], korban: {} },
      { nama: "Gowa", pihak: "gowa", satuan: ["e2-gowa-hasanuddin"], korban: {} },
    ],
  },
  {
    id: "p-gegodog1676", nama: "Trunajaya mengalahkan Mataram (1676–1677)", bentrok: ["b-gegodog1676", "b-plered1677"], event: "tempur-03",
    tentang: "Pasukan Trunajaya dan orang Makassar mengalahkan pasukan putra mahkota Mataram di Gegodog, lalu bergerak ke pedalaman dan merebut istana Plered.",
    hasil: "Amangkurat I melarikan diri dan wafat dalam pelarian di Tegalarum pada 1677. Putra mahkota naik takhta sebagai Amangkurat II dan meminta bantuan VOC.",
    sisi: [
      { nama: "Trunajaya", pihak: "trunajaya", satuan: ["e2-trunajaya"], korban: {} },
      { nama: "Mataram", pihak: "mataram", satuan: ["e2-mataram-1676"], korban: {} },
    ],
  },
  {
    id: "p-kediri1678", nama: "Perebutan Kediri dan akhir Trunajaya (1678–1679)", bentrok: ["b-kediri1678", "b-ngantang1679"], event: "evt2-008",
    tentang: "VOC dan Amangkurat II menembus pedalaman Jawa Timur dan merebut Kediri, pusat kekuatan Trunajaya.",
    hasil: "Trunajaya menyerah pada akhir 1679 dan dibunuh oleh Amangkurat II pada awal 1680. VOC memperoleh pesisir utara Jawa sebagai bayaran bantuannya.",
    sisi: [
      { nama: "VOC dan Mataram", pihak: "voc", satuan: ["e2-voc-hurdt", "e2-amangkurat2"], korban: {} },
      { nama: "Trunajaya", pihak: "trunajaya", satuan: ["e2-trunajaya"], korban: {} },
    ],
  },

  // ——— Era 3 ———
  {
    id: "p-perangjawa", nama: "Perang Jawa (1825–1830)", bentrok: ["b-tegalrejo1825", "b-magelang1830"], event: "evt3-010",
    tentang: "Perlawanan Pangeran Diponegoro terhadap Belanda dan keraton yang dikuasainya, dari penyerbuan Tegalrejo sampai penangkapan di Magelang.",
    hasil: "Diponegoro ditangkap saat berunding dan diasingkan ke Manado, lalu Makassar. Belanda menguasai Jawa sepenuhnya dan segera menerapkan Tanam Paksa.",
    sisi: [
      { nama: "Hindia Belanda", pihak: "belanda", satuan: ["e3-knil-dekock"], korban: { tewas: 15000 } },
      { nama: "Pasukan Diponegoro", pihak: "diponegoro", satuan: ["e3-diponegoro", "e3-sentot"], korban: {} },
    ],
    catatan: "Sekitar 15.000 tewas di pihak Belanda (kira-kira 8.000 serdadu Eropa dan 7.000 serdadu pribumi), banyak di antaranya karena penyakit. Sekitar 200.000 orang Jawa diperkirakan meninggal akibat perang, kelaparan, dan wabah, sebagian besar penduduk biasa.",
  },
  {
    id: "p-gawok1826", nama: "Pertempuran Gawok (1826)", bentrok: ["b-gawok1826"], event: "tempur-04",
    tentang: "Pasukan Diponegoro yang bergerak ke arah Surakarta dihadang pasukan Hindia Belanda, prajurit Surakarta, dan Legiun Mangkunegaran.",
    hasil: "Pasukan Diponegoro terpukul mundur dan sang pangeran terluka. Rencana merebut Surakarta gagal.",
    sisi: [
      { nama: "Hindia Belanda dan sekutu", pihak: "belanda", satuan: ["e3-knil-dekock"], korban: {} },
      { nama: "Pasukan Diponegoro", pihak: "diponegoro", satuan: ["e3-diponegoro", "e3-sentot"], korban: {} },
    ],
    catatan: "Jumlah pasukan dan korban di Gawok berbeda antarsumber.",
  },
  {
    id: "p-bonjol1837", nama: "Pengepungan Bonjol (1837)", bentrok: ["b-bonjol1837"], event: "evt3-001",
    tentang: "Pasukan Hindia Belanda mengepung benteng Bonjol, pusat terakhir perlawanan Padri.",
    hasil: "Benteng jatuh pada 16 Agustus 1837. Tuanku Imam Bonjol ditangkap pada Oktober dan diasingkan.",
    sisi: [
      { nama: "Hindia Belanda", pihak: "belanda", satuan: ["e3-knil-bonjol"], korban: {} },
      { nama: "Padri", pihak: "padri", satuan: ["e3-padri-bonjol"], korban: {} },
    ],
  },
  {
    id: "p-aceh1873", nama: "Ekspedisi Aceh pertama (1873)", bentrok: ["b-masjidraya1873"], event: "evt3-016",
    tentang: "Pasukan Belanda mendarat di dekat Banda Aceh dan menyerang Masjid Raya Baiturrahman.",
    hasil: "Jenderal Köhler tewas dan ekspedisi ditarik kembali, kekalahan yang mengejutkan pemerintah kolonial.",
    sisi: [
      { nama: "Hindia Belanda", pihak: "belanda", satuan: ["e3-knil-kohler"], korban: {} },
      { nama: "Aceh", pihak: "aceh", satuan: ["e3-aceh"], korban: {} },
    ],
  },
  {
    id: "p-aceh1874", nama: "Ekspedisi Aceh kedua (1873–1874)", bentrok: ["b-dalam1874"], event: "evt3-016",
    tentang: "Ekspedisi yang jauh lebih besar menyerang Banda Aceh dan merebut istana sultan.",
    hasil: "Dalam jatuh pada 24 Januari 1874 dan sultan wafat karena kolera. Perlawanan berpindah ke pedalaman dan Perang Aceh berlanjut sampai awal abad ke-20.",
    sisi: [
      { nama: "Hindia Belanda", pihak: "belanda", satuan: ["e3-knil-swieten"], korban: {} },
      { nama: "Aceh", pihak: "aceh", satuan: ["e3-aceh"], korban: {} },
    ],
    catatan: "Kolera menelan banyak korban di kedua pihak selama ekspedisi ini.",
  },
  {
    id: "p-lombok1894", nama: "Ekspedisi Lombok (1894)", bentrok: ["b-cakranegara-malam1894", "b-cakranegara1894"], event: "evt3-020",
    tentang: "Belanda mengirim ekspedisi ke Lombok, diserang malam hari di Cakranegara, lalu kembali dengan bala bantuan.",
    hasil: "Cakranegara direbut pada November 1894, keluarga raja melakukan puputan, dan Lombok jatuh ke bawah kekuasaan langsung Belanda.",
    sisi: [
      { nama: "Hindia Belanda", pihak: "belanda", satuan: ["e3-knil-lombok"], korban: {} },
      { nama: "Mataram-Lombok", pihak: "lombok", satuan: ["e3-lombok"], korban: {} },
    ],
    catatan: "Jenderal van Ham gugur dalam serangan malam Agustus 1894. Angka korban kedua pihak berbeda-beda menurut sumber.",
  },
];
