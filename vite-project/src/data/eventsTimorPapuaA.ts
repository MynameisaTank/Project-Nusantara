import type { SejarahEvent } from "../types";

/* Peristiwa di Timor dan Papua bagian barat 1800–1900 untuk era Kolonialisme Abad ke-19. Belum ditinjau sejarawan; angka dan tanggal yang diperdebatkan diberi catatan. */

export const EVENTS_TP_3: SejarahEvent[] = [
  {
    id: "tp-301", judul: "Benteng Fort du Bus di Teluk Triton", tahun: "1828–1836",
    mulai: 1828, akhir: 1836, lokasi: { nama: "Lobo, Teluk Triton (Kaimana)", lat: -3.76, lng: 134.08, presisi: "situs" },
    kategori: "politik",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/c/c1/Fort_du_Bus_in_1828.jpg", alt: "Benteng Fort du Bus di Teluk Triton pada 1828", sumber: "Wikimedia Commons · domain publik" },
    ringkas: "Belanda mendirikan benteng kecil di Teluk Triton dan menyatakan pesisir barat daya Papua sebagai wilayahnya. Benteng itu ditinggalkan delapan tahun kemudian karena malaria dan kematian para penghuninya.",
    cerita: {
      L1: "Pada Agustus 1828, sebuah ekspedisi Belanda dengan kapal Triton dan Iris berlabuh di teluk di pantai barat daya Papua. Di kampung Lobo mereka mendirikan benteng kayu bernama Fort du Bus, sesuai nama gubernur jenderal saat itu. Belanda lalu menyatakan pesisir Papua dari teluk itu sampai garis bujur 141 derajat sebagai wilayahnya. Malaria menewaskan banyak penghuni, dan benteng ditinggalkan pada 1836.",
      L2: "Belanda sebenarnya tidak terlalu tertarik pada Papua. Daerah itu dianggap miskin, berpenyakit, dan jauh dari jalur dagang utama. Namun pada 1824 Inggris mendirikan pos di Pulau Melville di utara Australia, dan Belanda khawatir Inggris juga akan mengambil pantai Papua yang berhadapan dengan Maluku. Untuk mendahului mereka, Gubernur Jenderal Leonard du Bus de Gisignies mengirim ekspedisi di bawah komisaris A. J. van Delden. Dasar hukum klaim itu adalah hubungan lama Kesultanan Tidore dengan para pemimpin di pesisir barat Papua, yang membayar upeti atau mengakui kedudukan sultan. Karena Tidore sudah berada di bawah Belanda, Belanda menganggap wilayah yang diakui milik Tidore juga termasuk Hindia Belanda. Upacara pernyataan kekuasaan diadakan pada 24 Agustus 1828, hari ulang tahun Raja Willem I. Para pemimpin setempat diberi bendera dan tongkat jabatan. Di dalam benteng tinggal serdadu, pegawai, dan beberapa tukang. Tetapi tanah di sekitar teluk berawa, makanan sulit didapat, dan nyamuk malaria membuat banyak orang sakit. Dalam beberapa tahun, puluhan orang meninggal, dan hubungan dengan penduduk juga kadang tegang. Pada 1836 pemerintah memutuskan menutup benteng itu.",
      L3: "Fort du Bus sering disebut sebagai awal resmi klaim Belanda atas Papua bagian barat, tetapi para sejarawan menekankan bahwa klaim itu hampir tidak didukung oleh pemerintahan nyata. Setelah 1836, selama lebih dari enam puluh tahun Belanda tidak punya pos tetap di Papua. Kekuasaan di pesisir dijalankan oleh para raja kecil di Raja Ampat, Onin, dan Kowiai, oleh pedagang Bugis, Seram, dan Tionghoa, serta oleh armada Tidore yang sesekali datang menagih upeti. Sejarawan Belanda seperti Pieter Drooglever, dalam kajiannya tentang Papua, menyebut klaim 1828 sebagai langkah diplomatik untuk menjauhkan Inggris, bukan awal pembangunan. Dalam perdebatan tentang Papua pada abad ke-20, sejarah ini dipakai oleh dua pihak. Pemerintah Indonesia menekankan bahwa Papua masuk Hindia Belanda melalui Tidore, sehingga ikut menjadi wilayah yang diwarisi Republik. Sebagian orang Papua dan pendukungnya menekankan bahwa hubungan dengan Tidore hanya menyangkut sebagian pesisir, dan pedalaman tidak pernah dikuasai siapa pun dari luar. Sisa benteng di Lobo kini hampir tidak terlihat lagi, tetapi tugu peringatan dan cerita lisan tentang kapal Belanda pertama masih dikenal di Kaimana. Teluk Triton sekarang lebih terkenal karena terumbu karang dan hiu pausnya. Bagi Belanda sendiri, kegagalan Fort du Bus menjadi pelajaran bahwa Papua tidak bisa dikuasai hanya dengan benteng di pantai. Laporan para perwira yang kembali menggambarkan teluk itu sebagai tempat yang mematikan, dan gambaran ini membuat pemerintah enggan mengirim orang lagi selama beberapa dasawarsa.",
    },
    catatan: "Jumlah penghuni benteng yang meninggal karena penyakit berbeda-beda dalam sumber. Batas klaim 1828 di pantai utara juga dijelaskan secara berbeda oleh para penulis.",
    sumber: ["P. J. Drooglever, An Act of Free Choice: Decolonisation and the Right to Self-Determination in West Papua", "Arnold C. Haga, Nederlandsch Nieuw Guinea en de Papoesche eilanden (1884)", "Leonard Y. Andaya, The World of Maluku"],
    kuis: {
      tanya: "Apa alasan utama Belanda mendirikan Fort du Bus pada 1828?",
      pilihan: ["Mendahului Inggris yang mulai bergerak di sekitar utara Australia", "Membuka tambang emas di pegunungan", "Melindungi misi Kristen pertama di Papua", "Menghukum Kesultanan Tidore"],
      benar: 0,
      penjelasan: "Belanda khawatir Inggris mengambil pantai Papua, sehingga mereka mendirikan benteng dan menyatakan klaim lebih dulu.",
    },
    keputusan: {
      peran: "Komisaris ekspedisi Belanda di Teluk Triton, 1828",
      situasi: "Kamu diminta menyatakan pesisir Papua sebagai wilayah Belanda. Kamu bisa membangun pos tetap, cukup memasang tanda, atau meminta Tidore mengurusnya.",
      pilihan: [
        { id: "a", teks: "Membangun benteng dan menempatkan serdadu di sana.", konsekuensi: "Pilihan ini paling dekat dengan yang terjadi. Klaim tercatat, tetapi banyak penghuni benteng meninggal karena malaria.", historis: true },
        { id: "b", teks: "Hanya memasang tanda dan memberi bendera kepada pemimpin setempat.", konsekuensi: "Ini skenario alternatif. Biayanya kecil, tetapi Inggris mungkin menganggap klaim itu lemah." },
        { id: "c", teks: "Menyerahkan pengawasan kepada armada Tidore.", konsekuensi: "Ini skenario alternatif. Tidore mungkin memperketat penagihan upeti, dan Belanda tidak punya bukti kehadiran sendiri." },
      ],
      hasilHistoris: "Fort du Bus berdiri pada 1828 dan ditinggalkan pada 1836. Klaim Belanda tetap dipertahankan di atas kertas.",
    },
  },
  {
    id: "tp-302", judul: "Ottow dan Geissler mendarat di Pulau Mansinam", tahun: "1855",
    mulai: 1855, akhir: 1862, lokasi: { nama: "Pulau Mansinam, Teluk Doreri (Manokwari)", lat: -0.89, lng: 134.1, presisi: "situs" },
    kategori: "agama",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/a/a7/Het_graf_te_Kwawi_bij_Manokwari_van_de_zendelingen_C%2C_Bestanddeelnr_144-0967.tif/lossy-page1-500px-Het_graf_te_Kwawi_bij_Manokwari_van_de_zendelingen_C%2C_Bestanddeelnr_144-0967.tif.jpg", alt: "Makam para penginjil di Kwawi dekat Manokwari", sumber: "Kantoor voor Voorlichting en Radio Omroep Nieuw-Guinea via Wikimedia Commons · CC0" },
    ringkas: "Dua penginjil Jerman, Carl Ottow dan Johann Geissler, mendarat di Pulau Mansinam dekat Manokwari. Pekerjaan mereka berjalan lambat, tetapi tanggal kedatangan mereka kini diperingati sebagai hari besar di Tanah Papua.",
    cerita: {
      L1: "Pada 5 Februari 1855, Carl Wilhelm Ottow dan Johann Gottlob Geissler, dua penginjil muda dari Jerman, mendarat di Pulau Mansinam di Teluk Doreri. Mereka belajar bahasa setempat, berdagang kecil-kecilan, dan mengajar anak-anak. Selama bertahun-tahun hanya sedikit orang yang dibaptis. Namun tanggal kedatangan mereka kini diperingati setiap tahun sebagai Hari Pekabaran Injil di Tanah Papua.",
      L2: "Ottow dan Geissler adalah tukang yang dididik dalam lingkungan misi Johannes Gossner di Berlin. Mereka dikirim melalui jaringan pendeta Belanda O. G. Heldring, yang ingin menempatkan penginjil sekaligus pekerja di daerah terpencil. Mereka berlayar ke Batavia, lalu ke Ternate, dan meminta izin Sultan Tidore sebelum berangkat ke Papua dengan kapal dagang. Di Mansinam mereka membangun rumah, menanam kebun, dan menukar barang dengan penduduk Numfor dan Doreri. Mereka harus mempelajari bahasa Numfor-Biak tanpa kamus. Penyakit, kebakaran rumah, dan ancaman dari kelompok yang berselisih membuat mereka sering kesulitan. Ottow meninggal pada 1862 di Kwawi, di daratan seberang Mansinam. Geissler bertahan lebih lama dan kembali ke Jerman karena sakit, lalu meninggal di sana pada 1870. Pada 1862, perkumpulan misi Utrecht mengambil alih pekerjaan di pantai utara dan mengirim penginjil lain seperti J. L. van Hasselt. Para penginjil sering menebus budak yang dijual dalam perdagangan antarpulau dan membesarkan mereka di rumah misi, sehingga orang-orang Kristen pertama banyak berasal dari kelompok ini.",
      L3: "Selama hampir lima puluh tahun, misi di Teluk Doreri hanya membaptis sedikit orang, dan banyak penginjil meninggal karena penyakit. Perubahan besar baru terjadi sekitar 1907 dan tahun-tahun berikutnya, ketika banyak kampung di sekitar Teluk Doreri, Pulau Roon, dan Teluk Cenderawasih menerima agama Kristen secara bersama-sama. Para sejarawan gereja seperti F. C. Kamma menjelaskan bahwa perubahan ini terkait dengan harapan lama tentang Koreri, zaman bahagia yang dijanjikan dalam cerita Manarmakeri. Sebagian orang melihat agama baru sebagai jalan menuju zaman itu. Pandangan ini membantu menjelaskan mengapa penerimaan terjadi tiba-tiba setelah lama tertolak. Kemudian Gereja Kristen Injili di Tanah Papua berdiri sendiri pada 1956 sebagai kelanjutan misi ini. Di Mansinam kini ada tugu, gereja, dan patung besar yang dibangun untuk mengenang kedatangan Ottow dan Geissler, dan pada 5 Februari ribuan orang datang ke pulau itu. Pemerintah daerah menjadikannya hari libur di Papua. Sejarawan juga mengingatkan bahwa kisah dua penginjil ini sering membuat peran orang Papua sendiri terlupakan. Para guru jemaat, penerjemah, dan pemimpin kampung Papua-lah yang kemudian membawa agama Kristen ke pulau dan lembah lain, jauh sebelum pemerintah kolonial hadir di sana. Bahasa Numfor-Biak yang mereka pelajari kemudian dipakai untuk menerjemahkan bagian-bagian Alkitab, sehingga bahasa itu menjadi salah satu bahasa tulis pertama di Papua.",
    },
    catatan: "Tanggal kematian Ottow dan tempat pastinya disebut sedikit berbeda dalam beberapa sumber. Tahun perubahan besar di Teluk Doreri juga diberi kisaran yang berbeda.",
    sumber: ["F. C. Kamma, Dit wonderlijke werk: Het probleem van de communicatie tussen Oost en West gebaseerd op de ervaringen in het zendingswerk op Nieuw-Guinea", "F. C. Kamma, Koreri: Messianic Movements in the Biak-Numfor Culture Area", "Th. van den End, Ragi Carita: Sejarah Gereja di Indonesia"],
    kuis: {
      tanya: "Tanggal 5 Februari diperingati di Papua untuk mengenang apa?",
      pilihan: ["Kedatangan penginjil Ottow dan Geissler di Mansinam", "Pendirian benteng Belanda pertama", "Kedatangan Sultan Tidore", "Pembukaan pos pemerintahan di Manokwari"],
      benar: 0,
      penjelasan: "Ottow dan Geissler mendarat di Pulau Mansinam pada 5 Februari 1855, yang kini diperingati sebagai Hari Pekabaran Injil di Tanah Papua.",
    },
    keputusan: {
      peran: "Carl Ottow di Mansinam, akhir 1850-an",
      situasi: "Setelah bertahun-tahun, hanya sedikit orang yang ingin dibaptis. Kamu sering sakit dan kekurangan uang. Misi di Belanda menanyakan apakah kamu ingin pulang.",
      pilihan: [
        { id: "a", teks: "Bertahan, terus belajar bahasa, dan mengajar anak-anak.", konsekuensi: "Pilihan ini paling dekat dengan yang terjadi. Kamu meninggal di Papua, tetapi bahasa dan sekolah yang kamu mulai dilanjutkan orang lain.", historis: true },
        { id: "b", teks: "Pindah ke Ternate yang lebih sehat dan mengatur misi dari sana.", konsekuensi: "Ini skenario alternatif. Kamu lebih aman, tetapi hubungan dengan penduduk Mansinam terputus." },
        { id: "c", teks: "Meminta kapal perang Belanda untuk melindungi misi.", konsekuensi: "Ini skenario alternatif. Penduduk bisa menganggap misi sebagai alat penguasa asing." },
      ],
      hasilHistoris: "Ottow meninggal di Papua pada 1862. Misi Utrecht melanjutkan pekerjaan, dan perubahan besar terjadi setengah abad kemudian.",
    },
  },
  {
    id: "tp-303", judul: "Perjanjian Lisabon membagi Pulau Timor", tahun: "1859",
    mulai: 1859, akhir: 1860, lokasi: { nama: "Perbatasan Timor di sekitar Atapupu", lat: -9.05, lng: 124.95, presisi: "kawasan" },
    kategori: "diplomasi",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/0a/Freis_e_irmas_lifau.jpg/500px-Freis_e_irmas_lifau.jpg", alt: "Lifau di Oecusse, tempat pertama kedatangan Portugis di Timor", sumber: "Alarindosds via Wikimedia Commons · CC BY-SA 3.0" },
    ringkas: "Belanda dan Portugal menandatangani perjanjian yang membagi Pulau Timor: barat untuk Belanda, timur dan kantong Oecusse untuk Portugal. Portugal juga melepaskan klaimnya atas Flores dan Solor.",
    cerita: {
      L1: "Pada 20 April 1859, Belanda dan Portugal menandatangani perjanjian di Lisabon untuk membagi Pulau Timor. Belanda mendapat bagian barat dengan pusat di Kupang. Portugal mendapat bagian timur dengan pusat di Dili, ditambah kantong Oecusse di pantai utara Timor barat. Portugal juga melepaskan klaimnya atas Flores, Solor, dan pulau-pulau di sekitarnya. Garis batas di pedalaman masih kabur dan baru diselesaikan puluhan tahun kemudian.",
      L2: "Persaingan di Timor sudah berlangsung sejak abad ketujuh belas. VOC berkuasa di Kupang, sementara orang Portugis dan kelompok Topas, keturunan campuran Portugis dan penduduk Flores dan Timor yang berbahasa Portugis, berkuasa di Lifau dan pedalaman. Kedua pihak mengandalkan persekutuan dengan para raja lokal, yang sering berpindah pihak. Kayu cendana, lilin, dan budak menjadi barang dagangan utama. Pada 1851 Gubernur Portugis di Timor, José Lopes de Lima, membuat kesepakatan sementara dengan Belanda dan menyerahkan klaim Portugal atas Flores dengan imbalan uang, tanpa izin Lisabon. Pemerintah Portugal marah dan memanggilnya pulang, tetapi kesepakatan itu tetap menjadi dasar perundingan. Perjanjian 1859, yang diratifikasi pada 1860, mengatur pembagian Timor berdasarkan daftar kerajaan kecil yang masuk ke masing-masing pihak. Karena batas ditentukan menurut wilayah raja, bukan garis peta, beberapa kerajaan berada di dalam wilayah lawan. Maubara di pantai utara diserahkan kepada Portugal, sedangkan Belanda menerima klaim atas Larantuka di Flores. Portugal mendapat sejumlah uang sebagai bagian dari kesepakatan itu.",
      L3: "Perjanjian Lisabon adalah dasar perbatasan yang sampai kini memisahkan Indonesia dan Timor-Leste. Sejarawan seperti Hans Hägerdal menunjukkan bahwa pembagian ini bukan hanya hasil diplomasi Eropa, tetapi juga mengikuti peta kesetiaan para raja Timor yang sudah terbentuk selama dua abad. Kerajaan yang lama bersekutu dengan Belanda masuk ke barat, sedangkan yang bersekutu dengan Portugis masuk ke timur. Namun karena kerajaan-kerajaan itu tidak punya batas yang jelas, perjanjian ini menimbulkan banyak sengketa. Kantong Maucatar, misalnya, adalah wilayah Portugal di tengah Timor Belanda, sementara Noimuti adalah wilayah Belanda di tengah wilayah Portugal. Masalah ini dibahas lagi dalam konvensi 1893 dan 1904, lalu dibawa ke pengadilan arbitrase pada 1914. Kantong Oecusse, yang menjadi tempat pertama kedatangan Portugis di Timor, tetap menjadi bagian Timor-Leste sampai sekarang. Bagi orang Timor sendiri, garis ini memisahkan kelompok yang berbahasa sama dan bersaudara, seperti orang Tetun dan Bunak di kedua sisi. Sejarah perjanjian ini juga muncul dalam pembahasan perbatasan darat Indonesia dan Timor-Leste setelah 2002, ketika beberapa segmen kecil masih diperdebatkan. Sebagian penulis Portugis abad kesembilan belas menganggap perjanjian ini merugikan karena Flores dilepas, tetapi Portugal mendapat kepastian atas Timor Timur yang kelak menjadi koloninya. Bagi para raja Timor, perjanjian ini berarti mereka harus berurusan dengan satu penguasa Eropa saja, dan peluang untuk berpindah pihak sesuai kepentingan perlahan tertutup.",
    },
    catatan: "Tanggal penandatanganan disebut 20 April 1859 dan ratifikasi pada 1860. Jumlah uang yang diterima Portugal disebut berbeda dalam beberapa sumber.",
    sumber: ["Hans Hägerdal, Lords of the Land, Lords of the Sea: Conflict and Adaptation in Early Colonial Timor, 1600–1800", "Geoffrey C. Gunn, Timor Loro Sae: 500 Years", "René Pélissier, Timor en guerre: le crocodile et les Portugais (1847–1913)"],
    kuis: {
      tanya: "Wilayah Portugal mana yang berada di pantai utara Timor barat dan masih menjadi bagian Timor-Leste?",
      pilihan: ["Oecusse", "Kupang", "Atapupu", "Larantuka"],
      benar: 0,
      penjelasan: "Oecusse adalah kantong Portugal di pantai utara Timor barat dan kini menjadi bagian Timor-Leste.",
    },
    keputusan: {
      peran: "Utusan Portugal dalam perundingan di Lisabon, 1859",
      situasi: "Belanda menawarkan pembagian Timor dan uang jika Portugal melepaskan klaim atas Flores dan Solor. Portugal hampir tidak punya kekuatan di sana.",
      pilihan: [
        { id: "a", teks: "Menerima pembagian, melepas Flores, dan mengamankan Timor timur.", konsekuensi: "Pilihan ini paling dekat dengan yang terjadi. Portugal mendapat kepastian atas Timor timur dan Oecusse.", historis: true },
        { id: "b", teks: "Menolak dan mempertahankan klaim atas Flores.", konsekuensi: "Ini skenario alternatif. Sengketa berlanjut, dan Portugal mungkin tetap kalah karena tidak punya kekuatan di sana." },
        { id: "c", teks: "Menjual seluruh Timor kepada Belanda.", konsekuensi: "Ini skenario alternatif. Portugal kehilangan koloni terakhirnya di Nusantara." },
      ],
      hasilHistoris: "Perjanjian ditandatangani pada 1859 dan diratifikasi pada 1860. Sengketa kantong-kantong kecil berlanjut sampai 1914.",
    },
  },
  {
    id: "tp-304", judul: "Celestino da Silva dan perang penaklukan di Timor Portugis", tahun: "1894–1908",
    mulai: 1894, akhir: 1908, lokasi: { nama: "Dili, Timor Portugis", lat: -8.556, lng: 125.578, presisi: "kota" },
    kategori: "perang",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/3/35/Jos%C3%A9_Celestino_da_Silva.jpg", alt: "Gubernur José Celestino da Silva", sumber: "Wikimedia Commons · domain publik" },
    ringkas: "Gubernur José Celestino da Silva memimpin serangkaian perang untuk menundukkan kerajaan-kerajaan Timor yang menolak kekuasaan Portugal. Ia juga mendorong perkebunan kopi dan pajak yang memberatkan rakyat.",
    cerita: {
      L1: "Pada 1894, José Celestino da Silva menjadi gubernur Timor Portugis. Selama empat belas tahun ia melancarkan perang demi perang terhadap kerajaan-kerajaan Timor, atau liurai, yang menolak tunduk. Ia memakai sedikit tentara Portugis dan ribuan prajurit dari kerajaan sekutu. Ia juga mendirikan perusahaan perkebunan kopi. Setelah masa jabatannya, sebagian besar Timor timur berada di bawah kekuasaan Portugal.",
      L2: "Sebelum 1890-an, kekuasaan Portugal di Timor hanya kuat di sekitar Dili dan beberapa pos pantai. Di pedalaman, puluhan liurai memerintah kerajaan mereka sendiri dan hanya sesekali mengakui gubernur. Pemberontakan sering terjadi, misalnya ketika Portugal menuntut upeti atau ikut campur dalam suksesi raja. Celestino da Silva, seorang perwira militer, datang dengan rencana menundukkan semua kerajaan itu. Ia memakai pasukan kecil dari Portugal, Makau, dan Afrika, tetapi kekuatan utamanya adalah arraiais, prajurit dari kerajaan sekutu yang dibayar dengan rampasan dan kepala musuh. Kampanye besar dilakukan terhadap Maubara, Cová, Manufahi, dan kerajaan lain. Desa-desa dibakar, ternak dirampas, dan para pemimpin yang kalah diganti dengan orang yang lebih patuh. Bersamaan dengan itu, gubernur memaksa petani menanam kopi, membangun jalan, dan memungut pajak. Pada 1897 ia mendirikan perusahaan Sociedade Agrícola Pátria e Trabalho, yang memiliki perkebunan kopi besar di daerah Ermera. Kritik datang dari dalam Portugal sendiri, karena gubernur dianggap memerintah seperti raja dan mencampur kepentingan pribadi dengan negara. Banyak keluarga liurai yang kalah kehilangan tanah dan ternak.",
      L3: "Para sejarawan seperti René Pélissier menggambarkan masa Celestino da Silva sebagai awal penaklukan militer yang sesungguhnya di Timor Portugis. Sebelumnya Portugal hanya berkuasa melalui perjanjian dan persekutuan, tetapi sekarang ia mencoba menguasai tanah dan rakyat secara langsung. Pélissier, dalam bukunya tentang perang-perang di Timor, menunjukkan bahwa kekerasan dalam kampanye ini sebagian besar dilakukan oleh orang Timor terhadap orang Timor lainnya, karena Portugal memanfaatkan permusuhan lama antar-kerajaan. Hal ini membuat ingatan tentang masa itu rumit, karena keturunan kerajaan sekutu dan kerajaan yang ditaklukkan masih hidup berdampingan. Kebijakan kopi meninggalkan jejak panjang. Kopi menjadi ekspor terpenting Timor sampai sekarang, tetapi pada awalnya ditanam dengan kerja paksa dan pajak. Pajak kepala yang mulai dipungut pada 1906 dan kenaikannya kemudian menjadi salah satu penyebab pemberontakan Manufahi pada 1911–1912. Sejarawan Timor juga menekankan bahwa perlawanan para liurai, seperti Dom Duarte dan Dom Boaventura dari Manufahi, menjadi bagian dari kisah perjuangan nasional Timor-Leste. Bagi Portugal, Celestino da Silva adalah pahlawan kolonial yang memperluas kekuasaan negaranya, tetapi pandangan ini kini banyak dikritik. Para peneliti juga menunjukkan bahwa perang-perang ini membuat banyak penduduk pindah dari lembah subur ke pegunungan untuk menghindari pasukan. Perpindahan ini mengubah peta pemukiman di Timor timur, dan sebagian kampung tidak pernah kembali ke tempat asalnya.",
    },
    catatan: "Daftar kampanye dan jumlah korban di setiap perang tidak lengkap dalam sumber Portugis. Tahun mulai pajak kepala juga disebut berbeda oleh beberapa penulis.",
    sumber: ["René Pélissier, Timor en guerre: le crocodile et les Portugais (1847–1913)", "Geoffrey C. Gunn, Timor Loro Sae: 500 Years", "Douglas Kammen, Three Centuries of Conflict in East Timor"],
    kuis: {
      tanya: "Siapa yang menjadi kekuatan utama pasukan Celestino da Silva?",
      pilihan: ["Prajurit dari kerajaan Timor yang bersekutu dengan Portugal", "Tentara bayaran dari Eropa", "Pasukan Belanda dari Kupang", "Marinir Inggris"],
      benar: 0,
      penjelasan: "Gubernur memakai arraiais, prajurit dari kerajaan-kerajaan sekutu, sebagai kekuatan utama.",
    },
    keputusan: {
      peran: "Seorang liurai di pedalaman Timor, 1895",
      situasi: "Gubernur menuntut kamu ikut menyerang kerajaan tetangga yang memberontak. Jika menolak, kamu bisa diserang. Jika ikut, kamu mendapat rampasan.",
      pilihan: [
        { id: "a", teks: "Ikut menyerang bersama pasukan gubernur.", konsekuensi: "Pilihan ini paling dekat dengan yang dilakukan banyak liurai. Kerajaanmu selamat, tetapi kamu ikut membantu penaklukan Timor.", historis: true },
        { id: "b", teks: "Menolak dan bersekutu dengan tetangga.", konsekuensi: "Ini skenario alternatif. Kamu menjadi sasaran berikutnya." },
        { id: "c", teks: "Mengirim sedikit orang tanpa ikut bertempur.", konsekuensi: "Ini skenario alternatif. Gubernur mungkin curiga, dan tetangga juga tidak percaya padamu." },
      ],
      hasilHistoris: "Banyak liurai bergabung dengan pasukan Portugal. Pada 1908 sebagian besar kerajaan Timor timur sudah tunduk.",
    },
  },
  {
    id: "tp-305", judul: "Belanda membuka pos pemerintahan di Manokwari dan Fakfak", tahun: "1898",
    mulai: 1898, akhir: 1900, lokasi: { nama: "Fakfak dan Manokwari", lat: -2.92, lng: 132.3, presisi: "kota" },
    kategori: "politik",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/ba/Groep_mannen_in_het_oerwoud_rondom_Fakfak%2C_West-Papoea_Fakfak._Oerwoud_%28titel_op_object%29_Aardrijkskundige_beeldengalerij%2C_verzameld_door_M.J._Broekhuijsen%2C_hoofd_eener_school_te_Amsterdam_%28serietitel_op_object%29_Collec%2C_RP-F-F12996.jpg/500px-thumbnail.jpg", alt: "Sekelompok lelaki di hutan sekitar Fakfak", sumber: "Rijksmuseum via Wikimedia Commons · CC0" },
    ringkas: "Setelah tujuh puluh tahun hanya mengklaim di atas kertas, Belanda mendirikan pos pemerintahan tetap di Manokwari dan Fakfak. Langkah ini didorong oleh perjanjian perbatasan dengan Inggris dan Jerman serta keluhan tentang penyerbuan lintas batas.",
    cerita: {
      L1: "Pada 1898, Belanda mendirikan dua pos pemerintahan tetap di Papua: Manokwari di pantai utara dan Fakfak di pantai barat. Sebelumnya, Belanda hanya mengklaim Papua di atas kertas dan menyerahkan urusan sehari-hari kepada Tidore. Perjanjian perbatasan dengan Inggris dan Jerman membuat Belanda harus menunjukkan bahwa mereka benar-benar memerintah. Pos ketiga dibuka di Merauke empat tahun kemudian.",
      L2: "Pada 1884, Inggris dan Jerman membagi bagian timur Pulau Nugini. Jerman mengambil bagian utara yang disebut Kaiser-Wilhelmsland, dan Inggris mengambil bagian selatan yang kemudian disebut British New Guinea. Tiba-tiba Belanda punya dua tetangga Eropa di Papua. Pada 1895 Belanda dan Inggris menyepakati batas selatan di garis bujur 141 derajat, dengan lekukan mengikuti Sungai Fly. Inggris kemudian mengeluh bahwa kelompok penyerbu dari wilayah Belanda, terutama orang Marind dari pantai selatan, menyerang kampung-kampung di wilayah Inggris. Inggris meminta Belanda menegakkan hukum di wilayahnya sendiri. Pemerintah Batavia akhirnya menyetujui anggaran untuk Papua. Pada 1898 dua kontrolir ditempatkan di Manokwari dan Fakfak, masing-masing dengan sedikit polisi dan pegawai. Manokwari dipilih karena dekat dengan misi Kristen di Teluk Doreri, sedangkan Fakfak dekat dengan jalur dagang pala dan dengan para raja di Semenanjung Onin. Para pejabat mulai mendaftar kampung, mencatat perdagangan, dan mencoba menghentikan penyerbuan dan perburuan kepala. Para pejabat juga mulai memungut bea atas barang dagangan.",
      L3: "Para sejarawan melihat 1898 sebagai awal pemerintahan Belanda yang sesungguhnya di Papua, walaupun kehadirannya masih sangat tipis. Selama puluhan tahun berikutnya, hanya segelintir pegawai Belanda yang bertugas di wilayah yang luasnya lebih dari empat ratus ribu kilometer persegi. Mereka bergantung pada polisi dari Ambon dan Kei, pedagang Tionghoa dan Bugis, serta guru-guru jemaat dari Maluku dan Sangihe. Sejarawan seperti Drooglever dan Chris Penders menunjukkan bahwa Papua bagi Belanda adalah daerah yang mahal tetapi sulit dilepas, karena takut negara lain akan mengambilnya. Kehadiran pemerintah juga mengubah hubungan lama antara Papua dan Tidore. Kekuasaan sultan atas pesisir semakin dibatasi, dan pada awal abad kedua puluh hak-hak Tidore di Papua diambil alih Belanda. Bagi penduduk Papua sendiri, pos-pos ini membawa barang dagangan baru, pajak, dan aturan yang melarang perang antarkampung. Di sisi lain, pos-pos itu kelak menjadi kota-kota penting. Manokwari dan Fakfak kini menjadi ibu kota kabupaten, dan Manokwari menjadi ibu kota Provinsi Papua Barat. Ingatan tentang masa ini juga dipakai dalam perdebatan politik kemudian, karena menunjukkan betapa sedikitnya Belanda memerintah Papua sebelum Perang Dunia Kedua. Laporan tahunan para kontrolir pertama kini menjadi sumber penting bagi peneliti, karena berisi catatan tentang kampung, harga barang, dan perselisihan setempat. Para pedagang setempat pun mulai menyesuaikan diri dengan aturan baru, misalnya dengan mendaftarkan perahu mereka.",
    },
    catatan: "Sebagian penulis menyebut pembukaan pos Fakfak dan Manokwari pada akhir 1898, sebagian lain menyebut awal 1899 untuk penempatan pejabat pertama.",
    sumber: ["P. J. Drooglever, An Act of Free Choice", "C. L. M. Penders, The West New Guinea Debacle: Dutch Decolonisation and Indonesia, 1945–1962", "J. V. de Bruijn, Het verdwenen volk"],
    kuis: {
      tanya: "Mengapa Inggris mendesak Belanda memerintah Papua secara nyata?",
      pilihan: ["Karena penyerbuan dari wilayah Belanda ke kampung-kampung di wilayah Inggris", "Karena Inggris ingin membeli Papua", "Karena Belanda melarang kapal Inggris berlayar", "Karena penginjil Inggris diusir dari Mansinam"],
      benar: 0,
      penjelasan: "Inggris mengeluhkan serangan dari wilayah Belanda, terutama di pantai selatan, dan meminta Belanda menegakkan hukum.",
    },
    keputusan: {
      peran: "Pejabat di Batavia yang mengatur anggaran, 1897",
      situasi: "Inggris mengeluhkan serangan dari Papua. Membuka pos di sana mahal dan hasilnya kecil, tetapi jika tidak, negara lain bisa mengambil Papua.",
      pilihan: [
        { id: "a", teks: "Menyetujui anggaran untuk beberapa pos kecil.", konsekuensi: "Pilihan ini paling dekat dengan yang terjadi. Belanda mulai hadir di Papua dengan biaya rendah.", historis: true },
        { id: "b", teks: "Menolak dan menyerahkan urusan Papua kepada Tidore.", konsekuensi: "Ini skenario alternatif. Inggris mungkin menuntut wilayah perbatasan." },
        { id: "c", teks: "Mengirim ekspedisi militer besar untuk menguasai pedalaman.", konsekuensi: "Ini skenario alternatif. Biayanya sangat besar, dan pasukan bisa habis karena penyakit." },
      ],
      hasilHistoris: "Pos Manokwari dan Fakfak dibuka pada 1898, dan Merauke menyusul pada 1902.",
    },
  },
];
