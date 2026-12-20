import type { SejarahEvent } from "../types";
import { bln, tgl } from "../lib/waktu";

/* Peristiwa di Timor dan Papua 1971–2025 untuk era Orde Baru sampai Kini. Belum ditinjau sejarawan; angka dan tanggal yang diperdebatkan diberi catatan. */

export const EVENTS_TP_KINI: SejarahEvent[] = [
  {
    id: "tp-k1", judul: "Proklamasi OPM di Markas Victoria", tahun: "1 Juli 1971",
    mulai: tgl(1971, 7, 1), akhir: bln(1971, 12), lokasi: { nama: "Markas Victoria dekat Waris, perbatasan Papua Nugini", lat: -3.2, lng: 140.95, presisi: "kawasan" },
    kategori: "politik",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/95/Organisasi_Papua_Merdeka.jpg/500px-Organisasi_Papua_Merdeka.jpg", alt: "Organisasi Papua Merdeka", sumber: "Papua Glosarium via Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Dua tahun setelah Pepera, Seth Rumkorem dan Jacob Prai dari Organisasi Papua Merdeka membacakan proklamasi kemerdekaan Papua Barat di sebuah markas di hutan dekat perbatasan. Proklamasi ini tidak diakui negara mana pun, tetapi tanggalnya terus diperingati.",
    cerita: {
      L1: "Pada 1 Juli 1971, Seth Jafeth Rumkorem, mantan perwira tentara Indonesia, dan Jacob Prai membacakan proklamasi kemerdekaan Papua Barat di Markas Victoria, di hutan dekat perbatasan Papua Nugini. Mereka adalah pemimpin sayap Organisasi Papua Merdeka. Tidak ada negara yang mengakui proklamasi itu, dan TNI terus mengejar kelompok bersenjata di perbatasan. Namun tanggal 1 Juli diperingati para pendukung OPM sampai sekarang.",
      L2: "Organisasi Papua Merdeka lahir dari beberapa kelompok yang menolak penyerahan Papua kepada Indonesia. Pada Juli 1965, pemberontakan bersenjata pecah di Arfai dekat Manokwari, dipimpin Permenas Ferry Awom, mantan anggota batalion sukarelawan Papua bentukan Belanda. Setelah itu, perlawanan menyebar ke Kepala Burung, Biak, dan daerah perbatasan. Pepera 1969, yang hanya melibatkan 1.025 wakil yang dipilih pemerintah, membuat banyak pendukung kemerdekaan merasa jalan damai sudah tertutup. Seth Rumkorem, putra tokoh Biak Lukas Rumkorem, pernah bertugas sebagai perwira intelijen Indonesia sebelum menyeberang ke hutan. Bersama Jacob Prai, ia mendirikan Markas Victoria dan membentuk Tentara Pembebasan Nasional. Proklamasi 1 Juli 1971 dibacakan di depan para pengikutnya, dan Rumkorem diumumkan sebagai presiden pemerintahan sementara. Namun pada akhir 1970-an, Rumkorem dan Prai berselisih tentang kepemimpinan, dan OPM terpecah menjadi faksi Victoria dan faksi Pemka. Banyak pemimpin kemudian mengungsi ke Papua Nugini dan mendapat suaka di negara lain. Markas itu kemudian beberapa kali diserang dan dipindahkan. Sebagian anggotanya adalah bekas tentara dan polisi.",
      L3: "Para peneliti seperti Robin Osborne, dalam Indonesia's Secret War, dan Richard Chauvel menggambarkan OPM bukan sebagai satu organisasi yang terpusat, melainkan payung bagi banyak kelompok dengan pemimpin, wilayah, dan tujuan yang berbeda. Perpecahan ini membuat OPM sulit berunding atau mendapat pengakuan internasional, tetapi juga membuatnya sulit dihancurkan. Pemerintah Indonesia menyebut kelompok bersenjata ini gerombolan pengacau keamanan, lalu kelompok kriminal bersenjata, dan sejak 2021 juga menetapkan sebagian dari mereka sebagai organisasi teroris. Organisasi hak asasi manusia mencatat bahwa operasi militer melawan OPM sejak 1970-an menimbulkan banyak korban warga sipil dan pengungsian, walaupun angka pastinya sulit dipastikan karena daerahnya tertutup. Sebaliknya, serangan kelompok bersenjata juga menewaskan prajurit, pekerja, guru, dan warga sipil. Proklamasi 1971 sendiri tidak menjadi satu-satunya tanggal penting bagi gerakan kemerdekaan Papua. Sebagian besar kelompok lebih memperingati 1 Desember 1961. Namun proklamasi Victoria menunjukkan bahwa setelah Pepera, sebagian orang Papua memilih jalan bersenjata. Seth Rumkorem meninggal di pengasingan di Belanda pada 2010. Sayap bersenjata gerakan ini kini dikenal sebagai Tentara Pembebasan Nasional Papua Barat dan terus aktif di pegunungan tengah. Para peneliti juga mencatat bahwa banyak anggota kelompok bersenjata berasal dari keluarga yang pernah menjadi korban operasi militer, sehingga dendam ikut memperpanjang konflik. Upaya dialog antara pemerintah dan kelompok-kelompok ini masih terus diusulkan oleh banyak pihak.",
    },
    catatan: "Lokasi Markas Victoria tidak diketahui pasti dan diberi perkiraan di dekat perbatasan. Penyebutan organisasi ini berbeda menurut pihak yang menulis.",
    sumber: ["Robin Osborne, Indonesia's Secret War: The Guerilla Struggle in Irian Jaya", "Richard Chauvel, Constructing Papuan Nationalism: History, Ethnicity, and Adaptation", "John RG Djopari, Pemberontakan Organisasi Papua Merdeka"],
    kuis: {
      tanya: "Di mana proklamasi OPM 1 Juli 1971 dibacakan?",
      pilihan: ["Di Markas Victoria dekat perbatasan Papua Nugini", "Di gedung Nieuw-Guinea Raad di Hollandia", "Di kantor PBB di New York", "Di Pulau Biak"],
      benar: 0,
      penjelasan: "Seth Rumkorem dan Jacob Prai membacakannya di Markas Victoria, di hutan dekat perbatasan.",
    },
    keputusan: {
      peran: "Seorang pemuda Papua di Jayapura, 1971",
      situasi: "Temanmu mengajak bergabung dengan kelompok di perbatasan. Keluargamu takut, dan pemerintah menawarkan beasiswa ke Jawa.",
      pilihan: [
        { id: "a", teks: "Tetap di kota, bersekolah, dan menyimpan pendapatmu sendiri.", konsekuensi: "Pilihan ini paling dekat dengan jalan yang diambil kebanyakan orang Papua. Kamu aman, tetapi pertanyaan tentang Pepera tetap tidak terjawab.", historis: true },
        { id: "b", teks: "Bergabung dengan kelompok di perbatasan.", konsekuensi: "Ini skenario alternatif. Hidupmu di hutan berat dan berbahaya, dan keluargamu bisa diawasi." },
        { id: "c", teks: "Pindah ke Papua Nugini sebagai pengungsi.", konsekuensi: "Ini skenario alternatif. Kamu aman dari operasi, tetapi hidup di kamp tanpa kepastian." },
      ],
      hasilHistoris: "Proklamasi dibacakan pada 1 Juli 1971. OPM terpecah pada akhir 1970-an, tetapi perlawanan bersenjata berlanjut.",
    },
  },
  {
    id: "tp-k2", judul: "Kudeta UDT dan perang saudara di Timor Portugis", tahun: "Agustus – September 1975",
    mulai: tgl(1975, 8, 11), akhir: bln(1975, 9), lokasi: { nama: "Dili, Timor Portugis", lat: -8.556, lng: 125.578, presisi: "kota" },
    kategori: "perang",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6b/Heer_Abilio_Araujo_vertegenwoordiger_Fretilin_Oost-Timor_tijdens_persconferentie%2C_Bestanddeelnr_928-2191.jpg/500px-Heer_Abilio_Araujo_vertegenwoordiger_Fretilin_Oost-Timor_tijdens_persconferentie%2C_Bestanddeelnr_928-2191.jpg", alt: "Abílio Araújo, wakil Fretilin, dalam konferensi pers", sumber: "Hans Peters for Anefo via Wikimedia Commons · CC0" },
    ringkas: "Setelah Revolusi Anyelir di Portugal, partai-partai politik lahir di Timor. Pada Agustus 1975, UDT merebut kekuasaan di Dili, Fretilin melawan balik, dan pemerintah Portugal mundur ke Pulau Atauro. Perang singkat ini membuka jalan bagi campur tangan Indonesia.",
    cerita: {
      L1: "Pada 11 Agustus 1975, partai UDT merebut gedung-gedung penting di Dili dan menuntut Portugal menyingkirkan Fretilin. Sembilan hari kemudian, Fretilin, yang didukung sebagian besar tentara Timor, melawan balik. Gubernur Portugal dan pegawainya mundur ke Pulau Atauro. Dalam beberapa minggu Fretilin menguasai hampir seluruh wilayah, dan ribuan pendukung UDT mengungsi ke Timor Indonesia. Ratusan sampai ribuan orang tewas.",
      L2: "Revolusi Anyelir di Lisabon pada 25 April 1974 menjatuhkan pemerintahan diktator dan membuka jalan bagi dekolonisasi. Di Timor, tiga partai utama segera terbentuk. UDT awalnya ingin tetap terhubung dengan Portugal, ASDT yang kemudian menjadi Fretilin menuntut kemerdekaan penuh, dan Apodeti menginginkan integrasi dengan Indonesia. UDT dan Fretilin sempat berkoalisi pada awal 1975, tetapi koalisi pecah karena saling curiga. Para pemimpin UDT, setelah berkunjung ke Jakarta, diberi tahu bahwa Indonesia tidak akan menerima Timor yang dipimpin kelompok yang dianggap kiri. Pada malam 10 ke 11 Agustus, UDT menguasai markas polisi, pelabuhan, dan bandara Dili dan menangkap sebagian anggota Fretilin. Namun sebagian besar prajurit Timor dalam tentara kolonial memihak Fretilin. Pada 20 Agustus, Fretilin melancarkan serangan balik. Pertempuran terjadi di Dili, Aileu, Maubisse, dan kota-kota lain, dengan pembunuhan tawanan oleh kedua pihak. Pada 26 dan 27 Agustus, Gubernur Mário Lemos Pires memindahkan pemerintahannya ke Atauro. Pada akhir September, sisa pasukan UDT dan ribuan pengungsi menyeberang ke Atambua di Timor Indonesia.",
      L3: "Perang saudara 1975 adalah salah satu bab paling pahit dalam sejarah Timor-Leste. Komisi Penerimaan, Kebenaran, dan Rekonsiliasi Timor-Leste (CAVR), dalam laporan Chega!, memperkirakan sekitar 1.500 sampai 3.000 orang tewas dalam perang ini, dan mencatat pembunuhan tawanan oleh UDT maupun Fretilin. Para sejarawan berbeda pendapat tentang sebab kudeta UDT. Sebagian, seperti James Dunn yang saat itu menjadi diplomat Australia, menekankan peran operasi intelijen Indonesia yang dinamai Operasi Komodo, yang menyebarkan kabar bahwa Fretilin akan merebut kekuasaan dengan bantuan komunis. Sebagian lain menekankan persaingan lama antar-keluarga dan antar-daerah di Timor sendiri. Portugal juga dikritik karena tidak mampu atau tidak mau mempertahankan ketertiban, karena sedang menghadapi krisis politik di Lisabon dan dekolonisasi di Angola dan Mozambik. Bagi Indonesia, perang ini menjadi alasan untuk masuk. Para pengungsi UDT dan Apodeti di Atambua kemudian menandatangani Petisi Balibo yang meminta integrasi. Fretilin, yang menguasai sebagian besar wilayah, memproklamasikan kemerdekaan pada 28 November 1975, dan Indonesia menyerbu Dili sembilan hari kemudian. Setelah 2002, para pemimpin UDT dan Fretilin yang dulu bermusuhan ikut membangun negara bersama, tetapi luka perang saudara masih terasa di sebagian keluarga. Pengalaman pahit itu juga mendorong para pemimpin Timor-Leste setelah 2002 untuk menekankan persatuan nasional. Sejumlah tokoh yang terlibat dalam perang saudara, seperti Mari Alkatiri dan Francisco Lopes da Cruz, menempuh jalan hidup yang sangat berbeda setelahnya.",
    },
    catatan: "Jumlah korban perang saudara 1975 diperkirakan antara 1.500 dan 3.000 orang. Peran intelijen Indonesia dalam kudeta UDT masih diperdebatkan.",
    sumber: ["CAVR, Chega! The Report of the Commission for Reception, Truth and Reconciliation in Timor-Leste", "James Dunn, East Timor: A Rough Passage to Independence", "Mário Lemos Pires, Descolonização de Timor: missão impossível?"],
    kuis: {
      tanya: "Ke mana gubernur Portugal memindahkan pemerintahannya ketika perang saudara pecah?",
      pilihan: ["Pulau Atauro", "Kupang", "Darwin", "Makau"],
      benar: 0,
      penjelasan: "Gubernur Mário Lemos Pires mundur ke Pulau Atauro pada akhir Agustus 1975.",
    },
    keputusan: {
      peran: "Gubernur Mário Lemos Pires di Dili, akhir Agustus 1975",
      situasi: "UDT dan Fretilin bertempur di Dili. Tentara Timor sudah memihak Fretilin, dan Lisabon tidak mengirim bantuan.",
      pilihan: [
        { id: "a", teks: "Mundur ke Pulau Atauro dan menunggu perundingan.", konsekuensi: "Pilihan ini paling dekat dengan yang terjadi. Kamu selamat, tetapi Portugal kehilangan kendali atas Timor.", historis: true },
        { id: "b", teks: "Tetap di Dili dan memerintahkan semua pihak berhenti bertempur.", konsekuensi: "Ini skenario alternatif. Tanpa pasukan yang setia, perintahmu mungkin diabaikan." },
        { id: "c", teks: "Meminta Australia mengirim pasukan penjaga perdamaian.", konsekuensi: "Ini skenario alternatif. Australia saat itu tidak mau terlibat." },
      ],
      hasilHistoris: "Lemos Pires mundur ke Atauro. Fretilin menguasai sebagian besar wilayah, dan Indonesia menyerbu pada Desember 1975.",
    },
  },
  {
    id: "tp-k3", judul: "Pembunuhan Theys Eluay dan Otonomi Khusus Papua", tahun: "2000–2001",
    mulai: bln(2001, 11), akhir: bln(2002, 3), lokasi: { nama: "Jayapura dan Koya", lat: -2.6, lng: 140.75, presisi: "kota" },
    kategori: "politik",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/2d/TheysTomb.jpg/500px-TheysTomb.jpg", alt: "Makam Theys Eluay di Sentani", sumber: "Davidelit via Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Pada masa Reformasi, Theys Hiyo Eluay memimpin Presidium Dewan Papua yang menuntut kemerdekaan secara damai. Ia dibunuh oleh anggota Kopassus pada November 2001, hanya beberapa hari sebelum Undang-Undang Otonomi Khusus Papua disahkan.",
    cerita: {
      L1: "Pada malam 10 November 2001, Theys Hiyo Eluay, ketua Presidium Dewan Papua, ditemukan tewas di dalam mobilnya di Koya dekat Jayapura setelah menghadiri acara di markas Kopassus. Sopirnya, Aristoteles Masoka, hilang dan tidak pernah ditemukan. Sebelas hari kemudian, pemerintah mengesahkan Undang-Undang Otonomi Khusus Papua. Pengadilan militer kemudian menghukum tujuh anggota Kopassus dengan hukuman ringan.",
      L2: "Setelah Soeharto jatuh, suasana di Papua berubah cepat. Pada 1999, tokoh-tokoh Papua menemui Presiden Habibie dan menyampaikan tuntutan merdeka. Presiden Abdurrahman Wahid mengganti nama Irian Jaya menjadi Papua pada 1 Januari 2000 dan mengizinkan Bintang Kejora dikibarkan sebagai lambang budaya. Pada Mei dan Juni 2000, Kongres Papua II diadakan di Jayapura dengan bantuan dana pemerintah. Kongres ini membentuk Presidium Dewan Papua dengan Theys Eluay sebagai ketua dan Tom Beanal sebagai wakil, dan menyatakan bahwa Papua sudah merdeka sejak 1961. Theys, seorang pemimpin adat dari Sentani, pernah ikut Pepera 1969 di pihak pendukung Indonesia, tetapi kemudian berubah sikap. Pemerintah yang baru, terutama setelah Megawati menjadi presiden, mulai menekan gerakan ini. Bersamaan dengan itu, DPR menyusun undang-undang otonomi khusus berdasarkan rancangan yang dibuat oleh para akademisi dan tokoh Papua. Undang-undang itu memberi Papua dana besar, Majelis Rakyat Papua, dan pengakuan atas hak-hak adat. UU Nomor 21 Tahun 2001 disahkan pada 21 November 2001, hanya sebelas hari setelah pembunuhan Theys.",
      L3: "Pembunuhan Theys menjadi salah satu kasus pelanggaran hak asasi manusia paling terkenal di Papua. Tim penyelidik nasional menemukan keterlibatan anggota Kopassus, dan pada 2003 pengadilan militer di Surabaya menghukum tujuh orang dengan hukuman antara dua sampai tiga setengah tahun penjara. Organisasi hak asasi manusia mengkritik hukuman ini terlalu ringan, apalagi ketika seorang pejabat tinggi militer menyebut para terdakwa sebagai pahlawan. Nasib Aristoteles Masoka tidak pernah diungkap. Para peneliti seperti Richard Chauvel dan Peter King menilai bahwa pemerintah saat itu memakai dua cara sekaligus: menawarkan otonomi khusus kepada Papua sambil melemahkan para pemimpin gerakan kemerdekaan. Otonomi khusus sendiri dinilai berbeda. Pendukungnya menunjuk peningkatan dana pendidikan, kesehatan, dan jumlah pejabat orang asli Papua. Pengkritik, termasuk Majelis Rakyat Papua, menyatakan bahwa banyak janji dalam undang-undang itu tidak dijalankan, seperti pengadilan hak asasi manusia dan komisi kebenaran, dan bahwa dana besar sering dikorupsi. Pada 2021 undang-undang ini direvisi dan membuka jalan bagi pemekaran provinsi. Theys Eluay dimakamkan di Sentani, dan makamnya menjadi tempat peringatan setiap tahun. Putranya kemudian aktif dalam politik daerah. Banyak orang Papua masih meminta agar kasus ini dibuka kembali dan nasib Aristoteles Masoka dijelaskan. Komnas HAM juga beberapa kali menyelidiki kasus pelanggaran lain di Papua pada masa yang sama, seperti peristiwa Wasior dan Wamena, yang hingga kini belum tuntas di pengadilan.",
    },
    catatan: "Jumlah dan lama hukuman para terdakwa disebut sedikit berbeda dalam beberapa laporan. Rincian peristiwa malam pembunuhan masih diperdebatkan.",
    sumber: ["Richard Chauvel, The Land of Papua and the Indonesian State", "Peter King, West Papua and Indonesia since Suharto: Independence, Autonomy or Chaos?", "Human Rights Watch, laporan tentang pengadilan pembunuhan Theys Eluay (2003)", "Undang-Undang Nomor 21 Tahun 2001 tentang Otonomi Khusus bagi Provinsi Papua"],
    kuis: {
      tanya: "Undang-undang apa yang disahkan sebelas hari setelah pembunuhan Theys Eluay?",
      pilihan: ["UU Otonomi Khusus bagi Provinsi Papua", "UU Penanaman Modal Asing", "UU Pemerintahan Aceh", "UU Pemekaran Papua Selatan"],
      benar: 0,
      penjelasan: "UU Nomor 21 Tahun 2001 tentang Otonomi Khusus Papua disahkan pada 21 November 2001.",
    },
    keputusan: {
      peran: "Anggota DPR yang membahas RUU Otonomi Khusus Papua, November 2001",
      situasi: "Theys Eluay baru saja dibunuh, dan Papua bergolak. Sebagian rekanmu ingin menunda pengesahan, sebagian ingin segera mengesahkan untuk meredakan keadaan.",
      pilihan: [
        { id: "a", teks: "Mengesahkan undang-undang sesuai jadwal.", konsekuensi: "Pilihan ini paling dekat dengan yang terjadi. Papua mendapat otonomi khusus, tetapi banyak orang Papua curiga karena waktunya berdekatan dengan pembunuhan.", historis: true },
        { id: "b", teks: "Menunda sampai pembunuhan diusut tuntas.", konsekuensi: "Ini skenario alternatif. Kepercayaan bisa meningkat, tetapi undang-undang mungkin tertunda bertahun-tahun." },
        { id: "c", teks: "Mencabut rancangan dan memperketat keamanan.", konsekuensi: "Ini skenario alternatif. Ketegangan di Papua bisa meningkat tajam." },
      ],
      hasilHistoris: "UU Otonomi Khusus Papua disahkan pada 21 November 2001. Tujuh anggota Kopassus dihukum pada 2003.",
    },
  },
  {
    id: "tp-k4", judul: "Pemekaran Papua menjadi enam provinsi", tahun: "2022",
    mulai: bln(2022, 6), akhir: bln(2022, 12), lokasi: { nama: "Wamena, Papua Pegunungan", lat: -4.09, lng: 138.95, presisi: "kota" },
    kategori: "politik",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1f/Kantor_Sekretariat_Provinsi_Papua_Pegunungan.jpg/500px-Kantor_Sekretariat_Provinsi_Papua_Pegunungan.jpg", alt: "Kantor Sekretariat Provinsi Papua Pegunungan", sumber: "Supardisahabu via Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "DPR mengesahkan pembentukan Provinsi Papua Selatan, Papua Tengah, dan Papua Pegunungan pada Juni 2022, lalu Papua Barat Daya pada November. Pemerintah menyebutnya untuk mempercepat pembangunan, sementara banyak orang Papua memprotes.",
    cerita: {
      L1: "Pada 30 Juni 2022, DPR mengesahkan undang-undang pembentukan tiga provinsi baru di Papua: Papua Selatan dengan ibu kota Merauke, Papua Tengah dengan ibu kota Nabire, dan Papua Pegunungan dengan ibu kota Wamena. Pada November, Papua Barat Daya dengan ibu kota Sorong menyusul. Tanah Papua kini terbagi menjadi enam provinsi. Pemerintah berjanji pembangunan lebih cepat, tetapi banyak warga Papua menolak.",
      L2: "Gagasan memecah Papua sudah lama ada. Pada 1999, Presiden Habibie membentuk Provinsi Irian Jaya Barat dan Irian Jaya Tengah, tetapi rencana itu ditolak di Papua dan sempat ditunda. Irian Jaya Barat, yang kemudian disebut Papua Barat, akhirnya berdiri pada 2003 setelah perdebatan di pengadilan. Undang-Undang Otonomi Khusus 2001 mensyaratkan persetujuan Majelis Rakyat Papua dan DPR Papua untuk pemekaran. Namun revisi undang-undang itu pada 2021 memberi pemerintah pusat dan DPR wewenang untuk memekarkan provinsi tanpa persetujuan tersebut. Pemerintah beralasan bahwa Papua terlalu luas, sehingga pelayanan kepada penduduk di pegunungan dan pedalaman sangat sulit. Wilayah-wilayah baru juga dibentuk mengikuti wilayah adat, seperti Anim Ha di selatan, Meepago di tengah, dan La Pago di pegunungan. Sejak Maret 2022, demonstrasi menolak pemekaran terjadi di Jayapura, Wamena, Yahukimo, dan kota-kota lain, dan beberapa di antaranya berakhir dengan korban. Majelis Rakyat Papua mengajukan uji materi ke Mahkamah Konstitusi, tetapi permohonan itu tidak dikabulkan. Pemerintah juga mengatakan pemekaran akan memperbanyak kursi bagi orang asli Papua di pemerintahan.",
      L3: "Para pengamat menilai pemekaran 2022 dengan cara berbeda. Pendukungnya, termasuk sebagian bupati dan tokoh adat, menyebutnya peluang untuk mendekatkan pemerintah kepada rakyat, membuka lapangan kerja bagi pegawai Papua, dan mempercepat pembangunan jalan, sekolah, dan rumah sakit. Para pengkritik, termasuk lembaga gereja, akademisi, dan organisasi hak asasi manusia, khawatir bahwa provinsi baru akan membawa lebih banyak pendatang, pos militer, dan izin tambang dan perkebunan, sementara orang asli Papua menjadi minoritas di tanahnya sendiri. Mereka juga mengkritik bahwa keputusan diambil tanpa persetujuan lembaga-lembaga yang dibentuk oleh otonomi khusus. Para peneliti seperti Cillian Nolan dan peneliti dari lembaga kajian konflik menyoroti bahwa pemekaran sebelumnya di tingkat kabupaten kadang memicu konflik antar-kelompok tentang batas, jabatan, dan dana. Provinsi-provinsi baru mulai berjalan dengan penjabat gubernur yang ditunjuk Jakarta, dan gubernur hasil pemilihan baru dilantik setelah pemilihan kepala daerah 2024. Masalah lain, seperti kekurangan pegawai, kantor pemerintahan sementara, dan pembagian aset dengan provinsi induk, masih terus diselesaikan. Pemekaran ini menjadi perubahan peta pemerintahan terbesar di Papua sejak integrasi pada 1960-an. Bagi penduduk Lembah Baliem, Wamena yang dulu hanya kota kabupaten kini menjadi ibu kota provinsi, dengan kantor dan pegawai baru. Jakarta juga mendorong pembangunan kantor gubernur dan gedung DPR di setiap ibu kota baru. Warga juga menunggu hasil nyata di bidang kesehatan dan pendidikan.",
    },
    catatan: "Undang-undang tiga provinsi pertama adalah UU Nomor 14, 15, dan 16 Tahun 2022; Papua Barat Daya dibentuk dengan UU Nomor 29 Tahun 2022. Jumlah korban dalam demonstrasi penolakan berbeda menurut sumber.",
    sumber: ["Undang-Undang Nomor 14, 15, dan 16 Tahun 2022 tentang pembentukan provinsi di Papua", "Undang-Undang Nomor 2 Tahun 2021 tentang Perubahan Kedua atas UU Otonomi Khusus Papua", "Institute for Policy Analysis of Conflict (IPAC), laporan tentang pemekaran di Papua"],
    kuis: {
      tanya: "Kota mana yang menjadi ibu kota Provinsi Papua Pegunungan?",
      pilihan: ["Wamena", "Merauke", "Nabire", "Sorong"],
      benar: 0,
      penjelasan: "Wamena di Lembah Baliem menjadi ibu kota Papua Pegunungan.",
    },
    keputusan: {
      peran: "Anggota Majelis Rakyat Papua, awal 2022",
      situasi: "Pemerintah pusat akan memekarkan Papua tanpa persetujuan lembagamu. Sebagian anggota ingin menolak di jalan, sebagian ingin menempuh jalur hukum.",
      pilihan: [
        { id: "a", teks: "Mengajukan uji materi ke Mahkamah Konstitusi.", konsekuensi: "Pilihan ini paling dekat dengan yang terjadi. Gugatanmu didengar, tetapi pemekaran tetap berjalan.", historis: true },
        { id: "b", teks: "Mendukung demonstrasi besar di semua kota.", konsekuensi: "Ini skenario alternatif. Suara penolakan terdengar, tetapi bentrokan bisa menimbulkan korban." },
        { id: "c", teks: "Menerima pemekaran dan meminta jabatan bagi orang asli Papua.", konsekuensi: "Ini skenario alternatif. Kamu mendapat sebagian kursi, tetapi dianggap meninggalkan sikap lembagamu." },
      ],
      hasilHistoris: "MRP mengajukan uji materi, tetapi pemekaran disahkan pada Juni dan November 2022.",
    },
  },
  {
    id: "tp-k5", judul: "Pilot Susi Air disandera di Nduga", tahun: "Februari 2023 – September 2024",
    mulai: tgl(2023, 2, 7), akhir: bln(2024, 9), lokasi: { nama: "Paro, Kabupaten Nduga", lat: -4.32, lng: 138.17, presisi: "kawasan" },
    kategori: "perang",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/Susi_Air_PK-BVQ.jpg/500px-Susi_Air_PK-BVQ.jpg", alt: "Pesawat Susi Air", sumber: "Bimo Jalu P via Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Kelompok bersenjata pimpinan Egianus Kogoya membakar pesawat Susi Air di Paro dan menyandera pilotnya, Philip Mehrtens dari Selandia Baru. Ia dibebaskan setelah lebih dari satu setengah tahun melalui perundingan.",
    cerita: {
      L1: "Pada 7 Februari 2023, pesawat kecil Susi Air mendarat di Paro, Kabupaten Nduga, di pegunungan Papua. Anggota kelompok bersenjata pimpinan Egianus Kogoya membakar pesawat itu dan membawa pilotnya, Philip Mehrtens dari Selandia Baru. Mereka menuntut Papua merdeka sebagai syarat pembebasan. Setelah lebih dari satu setengah tahun dan perundingan panjang, Mehrtens dibebaskan pada 21 September 2024.",
      L2: "Nduga adalah salah satu kabupaten paling terpencil di Papua, dan hanya bisa dicapai dengan pesawat kecil atau jalan kaki. Sejak penyanderaan di Mapenduma pada 1996, daerah ini sering menjadi tempat konflik antara TNI dan Tentara Pembebasan Nasional Papua Barat. Pada Desember 2018, kelompok Egianus Kogoya membunuh pekerja proyek jalan Trans Papua di Nduga, dan operasi militer sesudahnya membuat ribuan penduduk mengungsi. Pesawat Susi Air, maskapai perintis yang melayani kampung-kampung pegunungan, membawa penumpang dan barang ke Paro ketika diserang. Para penumpang, yang merupakan warga setempat, dilepaskan, tetapi pilotnya dibawa ke hutan. Kelompok itu menyebarkan video Mehrtens dengan tuntutan politik. TNI dan Polri melakukan operasi pencarian, dan pada April 2023 beberapa prajurit tewas dalam serangan di sekitar Mugi saat mencari sandera. Pemerintah Selandia Baru meminta agar penyelesaian mengutamakan keselamatan sandera. Perundingan dilakukan melalui pemimpin gereja, tokoh adat, dan pejabat daerah. Akhirnya Mehrtens diserahkan di Nduga dan dibawa ke Timika. Pembebasan itu disambut lega oleh keluarganya dan pemerintah kedua negara.",
      L3: "Penyanderaan ini menarik perhatian internasional terhadap konflik di pegunungan Papua, yang biasanya jarang diberitakan di luar Indonesia. Bagi kelompok bersenjata, penyanderaan adalah cara untuk membawa tuntutan kemerdekaan ke dunia internasional, seperti di Mapenduma pada 1996. Namun banyak pengamat menilai bahwa tindakan itu justru merugikan citra gerakan mereka, karena sasarannya adalah pilot sipil yang melayani penduduk pegunungan. Bagi pemerintah Indonesia, peristiwa ini memperkuat alasan untuk memperbanyak operasi keamanan dan menetapkan kelompok bersenjata sebagai teroris. Organisasi hak asasi manusia dan gereja mencatat bahwa operasi pencarian membuat penduduk Nduga kembali mengungsi, dan sekolah serta layanan kesehatan terhenti. Para peneliti dari lembaga kajian konflik menunjukkan bahwa pembebasan akhirnya berhasil bukan karena operasi militer, tetapi karena peran tokoh gereja dan keluarga para anggota kelompok bersenjata, yang lelah dengan konflik. Sejak itu, maskapai perintis mengurangi penerbangan ke beberapa lapangan terbang di pegunungan karena alasan keamanan. Hal ini membuat penduduk semakin sulit mendapatkan barang dan layanan. Kasus Mehrtens menunjukkan bagaimana konflik di Papua menyentuh kehidupan sehari-hari, dari harga barang sampai sekolah, dan bagaimana banyak pihak ikut dalam upaya mencari jalan damai. Peristiwa ini juga mendorong diskusi baru tentang perlunya dialog damai antara pemerintah dan orang Papua, yang sudah lama diusulkan oleh para peneliti dan tokoh gereja. Di Nduga, sekolah-sekolah mulai dibuka kembali secara perlahan.",
    },
    catatan: "Jumlah prajurit yang tewas dalam operasi pencarian di Mugi pada April 2023 disebut berbeda dalam laporan awal dan laporan resmi kemudian.",
    sumber: ["Institute for Policy Analysis of Conflict (IPAC), laporan tentang konflik di Nduga", "Pemberitaan Kompas, Tempo, dan Radio New Zealand tentang pembebasan Philip Mehrtens (September 2024)", "Amnesty International Indonesia, laporan tentang pengungsi Nduga"],
    kuis: {
      tanya: "Dari negara mana pilot Susi Air yang disandera di Nduga?",
      pilihan: ["Selandia Baru", "Australia", "Belanda", "Amerika Serikat"],
      benar: 0,
      penjelasan: "Pilotnya adalah Philip Mehrtens dari Selandia Baru.",
    },
    keputusan: {
      peran: "Pemimpin gereja di Nduga, pertengahan 2024",
      situasi: "Pilot masih ditahan, operasi militer membuat penduduk mengungsi, dan keluarga anggota kelompok bersenjata ingin konflik berhenti.",
      pilihan: [
        { id: "a", teks: "Menjadi penghubung antara kelompok bersenjata, keluarga, dan pemerintah.", konsekuensi: "Pilihan ini paling dekat dengan yang terjadi. Perundingan berjalan pelan, tetapi pilot akhirnya dibebaskan dengan selamat.", historis: true },
        { id: "b", teks: "Menyerahkan semuanya kepada aparat keamanan.", konsekuensi: "Ini skenario alternatif. Operasi bisa berhasil, tetapi risiko bagi sandera dan penduduk tinggi." },
        { id: "c", teks: "Memimpin jemaat mengungsi ke kota.", konsekuensi: "Ini skenario alternatif. Jemaatmu lebih aman, tetapi tidak ada lagi yang bisa berunding." },
      ],
      hasilHistoris: "Tokoh gereja dan adat ikut berunding. Mehrtens dibebaskan pada 21 September 2024.",
    },
  },
  {
    id: "tp-k6", judul: "Timor-Leste menjadi anggota ke-11 ASEAN", tahun: "26 Oktober 2025",
    mulai: tgl(2025, 10, 26), akhir: bln(2026, 1), lokasi: { nama: "Dili, Timor-Leste", lat: -8.556, lng: 125.578, presisi: "kota" },
    kategori: "diplomasi",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fe/26.10.2025-ASEAN_Leaders_Summit.jpg/500px-26.10.2025-ASEAN_Leaders_Summit.jpg", alt: "KTT ASEAN ke-47 di Kuala Lumpur", sumber: "Wikimedia Commons · CC0" },
    ringkas: "Setelah empat belas tahun menunggu, Timor-Leste resmi diterima sebagai anggota ke-11 ASEAN dalam KTT di Kuala Lumpur. Indonesia, yang dulu pernah memerintah Timor Timur, menjadi salah satu pendukung utamanya.",
    cerita: {
      L1: "Pada 26 Oktober 2025, dalam KTT ASEAN ke-47 di Kuala Lumpur, Timor-Leste resmi menjadi anggota ke-11 ASEAN. Perdana Menteri Xanana Gusmão hadir saat bendera Timor-Leste dikibarkan bersama bendera negara anggota lain. Timor-Leste sudah mendaftar sejak 2011. Indonesia, yang pernah memerintah Timor Timur sampai 1999, termasuk negara yang paling mendukung keanggotaan ini.",
      L2: "Sejak merdeka pada 2002, Timor-Leste ingin bergabung dengan ASEAN karena sebagian besar perdagangan dan hubungan sehari-harinya ada di Asia Tenggara, terutama dengan Indonesia. Timor-Leste mengajukan permohonan resmi pada 2011, ketika Indonesia menjadi ketua ASEAN. Namun beberapa anggota ragu, terutama karena Timor-Leste dianggap belum siap secara ekonomi dan belum punya cukup pegawai untuk mengikuti ratusan pertemuan ASEAN setiap tahun. Singapura termasuk yang paling berhati-hati. Pada November 2022, ASEAN sepakat menerima Timor-Leste secara prinsip dan memberinya status pengamat. ASEAN juga menyusun peta jalan yang berisi syarat-syarat yang harus dipenuhi, seperti menandatangani perjanjian-perjanjian ASEAN dan memperkuat lembaga pemerintahan. Timor-Leste membuka kedutaan di semua negara anggota dan melatih para pegawainya. Indonesia, di bawah Presiden Joko Widodo dan kemudian Prabowo Subianto, terus mendukung. Pada 2025, ketika Malaysia menjadi ketua ASEAN, para pemimpin sepakat bahwa Timor-Leste sudah cukup siap, dan keanggotaannya disahkan di Kuala Lumpur. Upacara penerimaan dihadiri para pemimpin semua negara anggota. Timor-Leste juga harus menyesuaikan sejumlah aturan dalam negeri.",
      L3: "Keanggotaan Timor-Leste di ASEAN dipandang sebagai babak baru dalam hubungan Indonesia dan Timor-Leste. Dua negara yang dulu dipisahkan oleh perang dan pendudukan berhasil membangun hubungan baik, termasuk melalui Komisi Kebenaran dan Persahabatan yang laporannya diterima pada 2008. Para pengamat menunjukkan bahwa kepemimpinan Xanana Gusmão dan Jose Ramos-Horta memilih rekonsiliasi dengan Indonesia daripada menuntut pengadilan internasional, walaupun pilihan ini dikritik oleh sebagian korban dan organisasi hak asasi manusia. Bagi ASEAN, masuknya anggota baru adalah yang pertama sejak Kamboja pada 1999. Para ahli hubungan internasional membahas apakah Timor-Leste akan memperkuat ASEAN, misalnya dengan suara demokrasi dan kebebasan pers yang relatif tinggi, atau justru menambah beban karena ekonominya kecil dan bergantung pada dana minyak. Sebagian juga mencatat bahwa Timor-Leste punya hubungan dekat dengan negara-negara Pasifik dan Portugis, sehingga bisa menjadi jembatan bagi ASEAN. Di Timor-Leste sendiri, keanggotaan ini disambut sebagai pengakuan bahwa negara kecil itu sudah menjadi bagian penuh dari kawasannya. Tantangan berikutnya adalah membuka pasar, menyesuaikan aturan perdagangan, dan menyiapkan diri untuk menjadi ketua ASEAN suatu hari nanti. Bagi Indonesia, dukungan itu juga dilihat sebagai cara menutup masa lalu yang sulit dan membangun kawasan yang lebih stabil di perbatasan timurnya. Banyak pelajar Timor-Leste juga berharap keanggotaan ini membuka beasiswa dan pertukaran di negara-negara tetangga.",
    },
    catatan: "Tanggal pengesahan keanggotaan adalah 26 Oktober 2025 dalam KTT ASEAN ke-47. Beberapa perjanjian ASEAN masih harus disesuaikan setelah keanggotaan.",
    sumber: ["ASEAN Secretariat, Declaration on the Admission of Timor-Leste into ASEAN (2025)", "ASEAN Leaders' Statement on the Application of Timor-Leste for ASEAN Membership (2022)", "Pemberitaan Antara dan Kompas tentang KTT ASEAN ke-47 di Kuala Lumpur"],
    kuis: {
      tanya: "Sejak tahun berapa Timor-Leste mengajukan permohonan menjadi anggota ASEAN?",
      pilihan: ["2011", "2002", "1999", "2022"],
      benar: 0,
      penjelasan: "Timor-Leste mengajukan permohonan resmi pada 2011 dan diterima pada 2025.",
    },
    keputusan: {
      peran: "Diplomat Indonesia di forum ASEAN, 2022",
      situasi: "Beberapa negara anggota ragu menerima Timor-Leste karena ekonominya kecil. Timor-Leste meminta dukunganmu.",
      pilihan: [
        { id: "a", teks: "Mendukung penerimaan bertahap dengan peta jalan yang jelas.", konsekuensi: "Pilihan ini paling dekat dengan yang terjadi. Timor-Leste menjadi pengamat pada 2022 dan anggota penuh pada 2025.", historis: true },
        { id: "b", teks: "Mendesak agar Timor-Leste langsung diterima.", konsekuensi: "Ini skenario alternatif. Negara yang ragu bisa menolak, dan proses malah tertunda." },
        { id: "c", teks: "Bersikap netral dan menunggu.", konsekuensi: "Ini skenario alternatif. Hubungan dengan Timor-Leste bisa merenggang." },
      ],
      hasilHistoris: "ASEAN menerima Timor-Leste secara prinsip pada 2022 dan sebagai anggota ke-11 pada 26 Oktober 2025.",
    },
  },
];
