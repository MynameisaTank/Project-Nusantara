import type { SejarahEvent } from "../types";
import { bln, tgl } from "../lib/waktu";

/* Peristiwa di Papua 1977–2019 untuk era Orde Baru sampai Kini. Belum ditinjau sejarawan; angka korban yang diperdebatkan diberi catatan. */

export const EVENTS_PAPUA_KINI: SejarahEvent[] = [
  {
    id: "tp-k7", judul: "Pergolakan di Pegunungan Tengah 1977", tahun: "1977–1978",
    mulai: bln(1977, 4), akhir: bln(1978, 6), lokasi: { nama: "Lembah Baliem dan Pegunungan Tengah", lat: -4.1, lng: 138.95, presisi: "kawasan" },
    kategori: "perang",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/NMUSAF_040524_Rockwell_OV-10A_Bronco.jpg/500px-NMUSAF_040524_Rockwell_OV-10A_Bronco.jpg", alt: "Pesawat OV-10 Bronco, jenis yang dibeli TNI AU pada 1970-an", sumber: "Oren Rozen via Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Menjelang dan sesudah Pemilu 1977, perlawanan meletus di sejumlah kampung di Pegunungan Tengah Papua. Militer membalas dengan operasi darat dan serangan udara, dan jumlah korbannya masih diperdebatkan sampai sekarang.",
    cerita: {
      L1: "Pada 1977, perlawanan terhadap pemerintah pecah di beberapa daerah Pegunungan Tengah Papua, termasuk sekitar Lembah Baliem dan daerah di dekat tambang Freeport. Warga menyerang pos dan memutus pipa tambang. ABRI membalas dengan operasi militer yang memakai pesawat dan helikopter. Banyak kampung dibakar dan penduduk mengungsi ke hutan. Jumlah korbannya tidak pernah dipastikan.",
      L2: "Pada pertengahan 1970-an, pemerintah Orde Baru memperluas pemerintahan ke pedalaman Papua, yang sebelumnya hampir tidak tersentuh. Pejabat, tentara, dan misi datang membawa aturan baru, pajak, dan program seperti pemakaian pakaian modern yang dikenal dengan Operasi Koteka. Sebagian warga pegunungan merasa adat mereka direndahkan dan tanah mereka diambil. Kelompok-kelompok yang terhubung dengan OPM memanfaatkan kemarahan ini. Pada masa Pemilu 1977, terjadi serangan terhadap pos pemerintah dan petugas di beberapa distrik di sekitar Wamena. Di dekat Tembagapura, pipa yang mengalirkan bijih Freeport ke pantai dirusak, sehingga tambang berhenti beroperasi beberapa waktu. Pemerintah menganggap peristiwa ini pemberontakan bersenjata dan mengirim pasukan tambahan. Pesawat serang ringan OV-10 Bronco yang baru dibeli Indonesia dipakai untuk menyerang daerah yang dianggap basis pemberontak, bersama helikopter dan pasukan darat. Ribuan warga lari ke hutan dan gunung, dan sebagian menyeberang ke Papua Nugini. Kebun dan ternak babi, yang menjadi sumber hidup utama, banyak yang hancur. Para misionaris di pos-pos terpencil melaporkan bahwa banyak pengungsi meninggal karena kelaparan dan penyakit di hutan.",
      L3: "Peristiwa 1977–1978 adalah salah satu masa kekerasan paling buruk di Papua, tetapi juga salah satu yang paling sedikit tercatat. Wartawan dan peneliti asing tidak boleh masuk, sehingga sebagian besar keterangan berasal dari misionaris, pengungsi, dan kesaksian yang dikumpulkan bertahun-tahun kemudian. Laporan-laporan yang disusun oleh lembaga gereja dan peneliti seperti Robin Osborne menyebut ribuan orang tewas, sementara pemerintah tidak pernah mengumumkan angka resmi dan menyebut korban jauh lebih sedikit. Sebuah laporan yang disusun Asian Human Rights Commission pada 2013 menggunakan istilah genosida untuk menggambarkan peristiwa itu, tetapi penilaian ini ditolak pemerintah dan masih diperdebatkan oleh para ahli. Para sejarawan menekankan bahwa peristiwa ini perlu dipahami dalam konteks perubahan cepat yang dialami masyarakat pegunungan, yang dalam satu generasi berpindah dari kehidupan tanpa negara ke pemerintahan yang sangat ketat. Pengalaman ini meninggalkan trauma panjang dan memperkuat ketidakpercayaan terhadap aparat di Pegunungan Tengah. Generasi muda di daerah itu kemudian menjadi pendukung kuat gerakan kemerdekaan, dan konflik di daerah yang sama, seperti Nduga dan Puncak, masih berlangsung puluhan tahun kemudian. Para pegiat hak asasi manusia terus meminta agar peristiwa ini diselidiki secara terbuka. Pemerintah kemudian membangun lebih banyak pos militer di Pegunungan Tengah dan mempercepat program pembangunan seperti sekolah dan jalan, tetapi rasa curiga tetap tinggal. Di kampung-kampung, cerita tentang pesawat yang menyerang kebun dan rumah diwariskan dari orang tua kepada anak-anak, dan menjadi bagian dari ingatan bersama tentang masa itu.",
    },
    catatan: "Jumlah korban 1977–1978 sangat diperdebatkan, dari ratusan menurut sumber pemerintah sampai ribuan menurut laporan gereja dan organisasi hak asasi manusia. Wilayah dan tanggal serangan juga dicatat berbeda.",
    sumber: ["Robin Osborne, Indonesia's Secret War: The Guerilla Struggle in Irian Jaya", "Asian Human Rights Commission dan Human Rights and Peace for Papua, The Neglected Genocide: Human Rights Abuses against Papuans in the Central Highlands, 1977–1978 (2013)", "Denise Leith, The Politics of Power: Freeport in Suharto's Indonesia"],
    kuis: {
      tanya: "Mengapa keterangan tentang pergolakan 1977 di Pegunungan Tengah sangat terbatas?",
      pilihan: ["Wartawan dan peneliti asing dilarang masuk ke daerah itu", "Peristiwanya hanya berlangsung satu hari", "Semua dokumen terbakar dalam kebakaran hutan", "Daerah itu masih dikuasai Belanda"],
      benar: 0,
      penjelasan: "Daerah itu tertutup bagi wartawan dan peneliti asing, sehingga kesaksian baru dikumpulkan bertahun-tahun kemudian.",
    },
    keputusan: {
      peran: "Misionaris di sebuah pos misi di Pegunungan Tengah, 1977",
      situasi: "Kampung-kampung di sekitar pos misimu diserang dari udara, dan penduduk lari ke hutan. Pemerintah memintamu tidak menyebarkan berita.",
      pilihan: [
        { id: "a", teks: "Merawat pengungsi dan mengirim laporan diam-diam kepada gereja di luar negeri.", konsekuensi: "Pilihan ini paling dekat dengan yang dilakukan sebagian misionaris. Laporanmu menjadi sumber penting, tetapi kamu bisa diusir.", historis: true },
        { id: "b", teks: "Meninggalkan pos misi demi keselamatanmu.", konsekuensi: "Ini skenario alternatif. Kamu selamat, tetapi pengungsi kehilangan tempat berlindung." },
        { id: "c", teks: "Mengumumkan semuanya kepada wartawan.", konsekuensi: "Ini skenario alternatif. Dunia mungkin tahu, tetapi misi bisa ditutup sama sekali." },
      ],
      hasilHistoris: "Operasi berlangsung sampai 1978. Kesaksian para misionaris dan pengungsi menjadi sumber utama tentang peristiwa ini.",
    },
  },
  {
    id: "tp-k8", judul: "Arnold Ap dibunuh dan ribuan warga mengungsi ke Papua Nugini", tahun: "1984",
    mulai: bln(1984, 2), akhir: bln(1984, 12), lokasi: { nama: "Jayapura", lat: -2.533, lng: 140.717, presisi: "kota" },
    kategori: "budaya",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/d/d4/Penari_tifa_papua.jpg/500px-Penari_tifa_papua.jpg", alt: "Penari dan tifa Papua", sumber: "Michael tanur via Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Arnold Ap, antropolog dan pemimpin kelompok musik Mambesak, ditahan lalu ditembak mati pada April 1984. Pada tahun yang sama sekitar sepuluh ribu warga Papua menyeberang ke Papua Nugini setelah upaya pemberontakan di Jayapura gagal.",
    cerita: {
      L1: "Arnold Ap adalah kurator museum Universitas Cenderawasih dan pendiri kelompok musik Mambesak, yang menyanyikan lagu-lagu dari seluruh Papua. Ia ditangkap pada akhir 1983 dan ditembak mati pada April 1984. Pada tahun yang sama, setelah upaya pemberontakan di Jayapura gagal, sekitar sepuluh ribu warga Papua mengungsi ke Papua Nugini. Banyak dari mereka tinggal di kamp pengungsian selama puluhan tahun.",
      L2: "Mambesak, yang berarti burung cenderawasih dalam bahasa Biak, didirikan pada 1978 oleh Arnold Ap bersama Eddie Mofu dan kawan-kawannya. Kelompok ini mengumpulkan lagu dan tarian dari berbagai suku di Papua, lalu memainkannya dengan gitar, ukulele, dan tifa. Mereka mengisi siaran radio setiap minggu di Jayapura, dan kaset-kaset mereka menyebar luas. Bagi banyak orang Papua, Mambesak menumbuhkan rasa bangga akan budaya sendiri pada masa ketika budaya Papua sering dianggap terbelakang. Aparat keamanan mencurigai Arnold Ap mendukung OPM. Ia ditangkap oleh Kopassandha pada November 1983 dan ditahan berbulan-bulan tanpa pengadilan. Pada akhir April 1984, ia dan Eddie Mofu tewas ditembak. Aparat menyatakan keduanya ditembak saat mencoba melarikan diri, tetapi banyak orang tidak mempercayai keterangan itu. Bersamaan dengan itu, pada Februari 1984 sekelompok anggota OPM dan prajurit Papua yang membelot mencoba memberontak di Jayapura, tetapi gagal. Operasi penangkapan sesudahnya membuat ribuan orang dari Jayapura dan daerah perbatasan lari ke Papua Nugini. Sebagian pengungsi berjalan berhari-hari melewati hutan dan sungai untuk sampai ke perbatasan.",
      L3: "Kematian Arnold Ap menjadi peristiwa penting dalam sejarah budaya dan politik Papua. Para peneliti seperti Danilyn Rutherford dan Richard Chauvel menunjukkan bahwa Mambesak adalah salah satu gerakan budaya pertama yang membuat orang dari berbagai suku di Papua merasa sebagai satu bangsa. Lagu-lagu Mambesak masih dinyanyikan dalam acara-acara sampai sekarang, dan nama Arnold Ap dikenang setiap tahun oleh para aktivis dan seniman Papua. Pengungsian 1984 juga meninggalkan masalah panjang. Pemerintah Papua Nugini, dengan bantuan UNHCR, menampung sebagian pengungsi di kamp East Awin di Provinsi Western, jauh dari perbatasan. Banyak di antara mereka akhirnya tinggal permanen dan memperoleh izin menetap, tetapi sebagian hidup tanpa status kewarganegaraan yang jelas selama bertahun-tahun. Peristiwa ini juga menegangkan hubungan Indonesia dan Papua Nugini, yang kemudian menandatangani perjanjian perbatasan dan kerja sama keamanan. Pemerintah Indonesia membantah adanya pelanggaran dan menyatakan para pengungsi terpengaruh propaganda. Organisasi hak asasi manusia internasional, seperti Amnesty International, mencatat kasus Arnold Ap sebagai salah satu contoh pembunuhan di luar hukum di Papua. Sampai kini tidak ada pengadilan yang memeriksa kematiannya. Pada 2010-an, sebuah film dokumenter dan beberapa buku mengangkat kembali kisah Mambesak bagi generasi muda. Para seniman Papua juga merekam ulang lagu-lagu Mambesak dengan gaya baru, dan kelompok-kelompok musik di Jayapura dan Biak meneruskan semangatnya dalam festival-festival budaya.",
    },
    catatan: "Tanggal kematian Arnold Ap biasanya disebut 26 April 1984. Jumlah pengungsi ke Papua Nugini pada 1984 diperkirakan sekitar 10.000 sampai 12.000 orang.",
    sumber: ["Danilyn Rutherford, Laughing at Leviathan: Sovereignty and Audience in West Papua", "Richard Chauvel, Constructing Papuan Nationalism", "Amnesty International, laporan tentang Irian Jaya (1984–1985)", "UNHCR, catatan tentang pengungsi di East Awin, Papua Nugini"],
    kuis: {
      tanya: "Apa Mambesak yang didirikan Arnold Ap?",
      pilihan: ["Kelompok musik yang menyanyikan lagu-lagu dari berbagai suku di Papua", "Partai politik di Jayapura", "Kamp pengungsi di Papua Nugini", "Nama operasi militer"],
      benar: 0,
      penjelasan: "Mambesak adalah kelompok musik dan tari yang mengumpulkan lagu-lagu daerah Papua.",
    },
    keputusan: {
      peran: "Penyiar radio di Jayapura yang menyiarkan acara Mambesak, akhir 1983",
      situasi: "Arnold Ap baru saja ditangkap. Atasanmu khawatir siaran Mambesak dianggap mendukung gerakan terlarang.",
      pilihan: [
        { id: "a", teks: "Menghentikan siaran sementara untuk melindungi stasiun dan rekan-rekan.", konsekuensi: "Pilihan ini paling dekat dengan yang terjadi. Siaran berhenti, tetapi kaset-kaset Mambesak tetap beredar dari tangan ke tangan.", historis: true },
        { id: "b", teks: "Tetap menyiarkan lagu-lagu Mambesak.", konsekuensi: "Ini skenario alternatif. Pendengar senang, tetapi kamu bisa ditangkap." },
        { id: "c", teks: "Menyiarkan seruan agar Arnold Ap dibebaskan.", konsekuensi: "Ini skenario alternatif. Stasiunmu bisa ditutup dan kamu ditahan." },
      ],
      hasilHistoris: "Siaran Mambesak berhenti, dan Arnold Ap ditembak mati pada April 1984. Lagu-lagunya tetap hidup di tengah masyarakat Papua.",
    },
  },
  {
    id: "tp-k9", judul: "Pengibaran Bintang Kejora dan peristiwa Biak Berdarah", tahun: "Juli 1998",
    mulai: tgl(1998, 7, 2), akhir: bln(1998, 9), lokasi: { nama: "Menara air di Kota Biak", lat: -1.18, lng: 136.08, presisi: "situs" },
    kategori: "politik",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/ee/Parade_budaya_di_biak.jpg/500px-Parade_budaya_di_biak.jpg", alt: "Parade budaya di Biak", sumber: "Michael tanur via Wikimedia Commons · CC BY-SA 4.0" },
    ringkas: "Dua bulan setelah Soeharto jatuh, ratusan warga Biak mengibarkan Bintang Kejora di menara air kota dan berjaga selama berhari-hari. Pada 6 Juli aparat membubarkan mereka dengan tembakan, dan banyak orang tewas atau hilang.",
    cerita: {
      L1: "Pada 2 Juli 1998, ratusan warga di Kota Biak mengibarkan bendera Bintang Kejora di puncak menara air. Mereka dipimpin Filep Karma, seorang pegawai negeri. Mereka berjaga di bawah menara, menyanyi dan berdoa, selama empat hari. Pada pagi 6 Juli, aparat keamanan membubarkan mereka dengan tembakan. Banyak orang tewas, ditangkap, atau hilang, dan beberapa jenazah kemudian ditemukan di pantai.",
      L2: "Jatuhnya Soeharto pada Mei 1998 membuka kesempatan bagi banyak daerah untuk menyuarakan tuntutan yang lama dipendam. Di Papua, mahasiswa dan tokoh masyarakat mulai berbicara terbuka tentang Pepera dan kemerdekaan. Pengibaran bendera Bintang Kejora terjadi di beberapa kota, termasuk Jayapura, Sorong, Wamena, dan Biak. Di Biak, Filep Karma dan kawan-kawannya memilih menara air di dekat pelabuhan, salah satu bangunan tertinggi di kota itu. Ratusan orang datang mendukung, dan para pemimpin gereja sempat mencoba menengahi agar bendera diturunkan secara damai. Pada pagi 6 Juli, pasukan TNI dan polisi mengepung tempat itu dan melepaskan tembakan. Para saksi menggambarkan orang-orang dipukul, ditangkap, dan dibawa dengan truk. Filep Karma tertembak di kaki dan ditahan. Dalam hari-hari berikutnya, nelayan menemukan jenazah-jenazah di laut dan pantai sekitar Biak, sebagian dengan luka. Pemerintah menyatakan jenazah itu adalah korban tsunami di Papua Nugini yang terjadi pada 17 Juli 1998, beberapa hari setelah pembubaran. Para penjaga menara bergantian tidur di bawah bendera, sementara perempuan membawakan makanan.",
      L3: "Peristiwa Biak Berdarah tidak pernah diselidiki secara tuntas oleh pemerintah Indonesia. Pada 2013, sebuah pengadilan rakyat yang diadakan di Sydney oleh para akademisi dan pegiat, Biak Massacre Citizens' Tribunal, mendengarkan kesaksian para penyintas dan menyimpulkan bahwa puluhan orang kemungkinan dibunuh. Pengadilan itu bukan lembaga resmi dan putusannya tidak mengikat, tetapi mengumpulkan banyak keterangan yang sebelumnya tersebar. Para peneliti menyoroti bahwa penjelasan pemerintah tentang jenazah korban tsunami dipertanyakan, karena arus laut dan waktu penemuan tidak sesuai. Filep Karma dihukum enam setengah tahun penjara, lalu dibebaskan setelah banding. Pada 2004 ia kembali mengibarkan Bintang Kejora di Jayapura dan dihukum lima belas tahun penjara. Amnesty International menyebutnya tahanan nurani. Ia dibebaskan pada 2015 setelah menolak grasi, dan meninggal pada 2022. Bagi banyak orang Papua, Biak Berdarah adalah simbol bahwa Reformasi tidak membawa perubahan yang sama di Papua seperti di daerah lain. Peringatan peristiwa ini setiap Juli sering dibatasi oleh aparat. Kasus ini juga sering disebut dalam laporan PBB dan organisasi internasional tentang hak berekspresi di Papua. Menara air itu kini masih berdiri di Kota Biak dan menjadi tempat yang diingat banyak warga. Para penyintas yang diwawancarai bertahun-tahun kemudian menceritakan trauma yang masih mereka rasakan, dan sebagian keluarga masih mencari kepastian tentang kerabat yang hilang pada hari itu.",
    },
    catatan: "Jumlah korban tewas dan hilang dalam peristiwa Biak Berdarah tidak pernah dipastikan; perkiraan berkisar dari beberapa orang menurut aparat sampai puluhan menurut para saksi.",
    sumber: ["Biak Massacre Citizens' Tribunal, Final Report (University of Sydney, 2013)", "Human Rights Watch, Indonesia: Human Rights and Pro-Independence Actions in Papua, 1999–2000", "Amnesty International, kampanye tentang Filep Karma (2005–2015)"],
    kuis: {
      tanya: "Di mana Bintang Kejora dikibarkan di Biak pada Juli 1998?",
      pilihan: ["Di puncak menara air kota", "Di kapal di pelabuhan", "Di bandara Frans Kaisiepo", "Di gedung DPRD"],
      benar: 0,
      penjelasan: "Bendera dikibarkan di menara air di dekat pelabuhan Kota Biak.",
    },
    keputusan: {
      peran: "Pendeta di Biak, 5 Juli 1998",
      situasi: "Ratusan orang berjaga di bawah menara air. Aparat sudah mengepung tempat itu. Kamu diminta membujuk warga menurunkan bendera.",
      pilihan: [
        { id: "a", teks: "Mencoba berunding dengan kedua pihak sampai saat terakhir.", konsekuensi: "Pilihan ini paling dekat dengan yang dilakukan para pemimpin gereja. Perundingan tidak berhasil, dan pembubaran tetap terjadi.", historis: true },
        { id: "b", teks: "Meminta warga pulang tanpa syarat.", konsekuensi: "Ini skenario alternatif. Sebagian warga mungkin pulang, tetapi yang lain menganggapmu memihak aparat." },
        { id: "c", teks: "Bergabung berjaga bersama warga.", konsekuensi: "Ini skenario alternatif. Warga merasa didukung, tetapi kamu kehilangan peran sebagai penengah." },
      ],
      hasilHistoris: "Upaya perundingan gagal. Pada 6 Juli 1998 aparat membubarkan massa dengan tembakan.",
    },
  },
  {
    id: "tp-k10", judul: "Penembakan di Enarotali, Paniai", tahun: "8 Desember 2014",
    mulai: tgl(2014, 12, 8), akhir: bln(2015, 3), lokasi: { nama: "Lapangan Karel Gobai, Enarotali", lat: -3.92, lng: 136.37, presisi: "situs" },
    kategori: "politik",
    gambar: { url: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/75/Danau_Paniai_in_Central_Papua_Indonesia.jpg/500px-Danau_Paniai_in_Central_Papua_Indonesia.jpg", alt: "Danau Paniai di Papua Tengah", sumber: "Government of Papua, Indonesia via Wikimedia Commons · domain publik" },
    ringkas: "Aparat keamanan menembaki warga yang berunjuk rasa di Enarotali, Paniai, dan empat pelajar tewas. Komnas HAM kemudian menetapkannya sebagai pelanggaran HAM berat, tetapi satu-satunya terdakwa dibebaskan pengadilan.",
    cerita: {
      L1: "Pada 8 Desember 2014, warga Paniai berkumpul di Lapangan Karel Gobai, Enarotali, untuk memprotes pemukulan seorang anak oleh anggota TNI pada malam sebelumnya. Aparat keamanan melepaskan tembakan, dan empat pelajar tewas serta belasan orang terluka. Presiden Joko Widodo, yang baru dilantik, berjanji mengusut kasus ini. Komnas HAM menetapkannya sebagai pelanggaran HAM berat pada 2020.",
      L2: "Paniai adalah kabupaten di sekitar Danau Paniai, Tigi, dan Tage di Pegunungan Tengah, yang dulu dinamai Danau Wissel. Pada malam 7 Desember 2014, sekelompok pemuda menegur kendaraan yang melintas tanpa lampu di dekat pondok Natal. Penumpang kendaraan itu, yang diduga anggota TNI, kemudian kembali dan memukul seorang anak. Keesokan paginya, ratusan warga berkumpul di lapangan di depan markas Koramil dan kantor polisi di Enarotali sambil menari tarian adat waita. Situasi memanas, sebagian warga melempar batu, dan aparat menembak ke arah kerumunan. Empat pelajar, Alpius Youw, Yulian Yeimo, Simon Degei, dan Alpius Gobai, tewas, dan banyak lainnya luka-luka. Peristiwa ini terjadi hanya dua bulan setelah Joko Widodo dilantik. Saat berkunjung ke Jayapura pada akhir Desember 2014, ia menyatakan ingin kasus ini diselesaikan secepatnya agar tidak terulang. Tim-tim penyelidik dibentuk oleh Komnas HAM, polisi, dan TNI, tetapi penyelidikan berjalan lambat. Keluarga korban menolak otopsi pada awalnya karena tidak percaya kepada aparat. Sebagian korban luka dirawat di rumah sakit di Nabire karena fasilitas di Enarotali terbatas.",
      L3: "Kasus Paniai menjadi ujian bagi janji pemerintah untuk menyelesaikan pelanggaran hak asasi manusia di Papua. Pada Februari 2020, Komnas HAM menetapkan peristiwa ini sebagai pelanggaran HAM berat karena unsur pembunuhan dan penganiayaan terhadap warga sipil secara sistematis. Kejaksaan Agung kemudian membawa kasus ini ke Pengadilan HAM di Makassar, pengadilan HAM pertama dalam lebih dari satu dekade. Namun hanya satu orang yang didakwa, yaitu seorang purnawirawan perwira yang saat itu menjabat sebagai perwira penghubung di Kodim. Pada Desember 2022, majelis hakim membebaskannya karena dianggap tidak terbukti bertanggung jawab sebagai komandan, walaupun dua hakim berpendapat berbeda. Organisasi hak asasi manusia dan keluarga korban mengkritik proses ini karena para pelaku penembakan di lapangan tidak pernah diadili. Mereka juga menyoroti bahwa pengadilan diadakan jauh dari Papua, sehingga keluarga korban sulit hadir. Kasus Paniai sering dibandingkan dengan kasus-kasus lain, seperti Wasior 2001 dan Wamena 2003, yang juga ditetapkan sebagai pelanggaran HAM berat tetapi belum diadili. Bagi warga Paniai, tanggal 8 Desember kini diperingati setiap tahun dengan doa dan tuntutan keadilan. Peristiwa ini juga membuat banyak warga Paniai ragu terhadap janji penyelesaian dari pemerintah pusat. Para pemuka gereja dan adat di Paniai terus mendampingi keluarga korban dan meminta agar para penembak di lapangan juga dimintai pertanggungjawaban, bukan hanya seorang perwira yang tidak menembak.",
    },
    catatan: "Jumlah korban luka disebut antara belasan dan lebih dari dua puluh orang. Rincian kejadian malam sebelumnya berbeda menurut keterangan aparat dan warga.",
    sumber: ["Komnas HAM, ringkasan penyelidikan peristiwa Paniai (2020)", "Putusan Pengadilan HAM Makassar dalam perkara Paniai (Desember 2022)", "Human Rights Watch dan Amnesty International Indonesia, pernyataan tentang kasus Paniai"],
    kuis: {
      tanya: "Bagaimana hasil Pengadilan HAM Makassar dalam kasus Paniai pada 2022?",
      pilihan: ["Satu-satunya terdakwa dibebaskan", "Sepuluh prajurit dihukum seumur hidup", "Kasus dihentikan sebelum sidang", "Kasus dipindahkan ke pengadilan internasional"],
      benar: 0,
      penjelasan: "Majelis hakim membebaskan satu-satunya terdakwa pada Desember 2022.",
    },
    keputusan: {
      peran: "Anggota tim Komnas HAM yang menyelidiki kasus Paniai, 2019",
      situasi: "Bukti menunjukkan penembakan dilakukan aparat, tetapi pelaku sulit diidentifikasi dan sebagian saksi takut berbicara.",
      pilihan: [
        { id: "a", teks: "Menetapkan peristiwa sebagai pelanggaran HAM berat dan menyerahkan berkas ke Kejaksaan Agung.", konsekuensi: "Pilihan ini paling dekat dengan yang terjadi. Kasus dibawa ke pengadilan, tetapi hanya satu orang yang didakwa.", historis: true },
        { id: "b", teks: "Menunda penetapan sampai semua pelaku teridentifikasi.", konsekuensi: "Ini skenario alternatif. Penyelidikan bisa berlarut-larut tanpa hasil." },
        { id: "c", teks: "Merekomendasikan penyelesaian lewat jalur nonyudisial.", konsekuensi: "Ini skenario alternatif. Keluarga korban mungkin menolak karena tidak ada pengadilan." },
      ],
      hasilHistoris: "Komnas HAM menetapkan pelanggaran HAM berat pada 2020. Pengadilan di Makassar membebaskan terdakwa pada 2022.",
    },
  },
  {
    id: "tp-k11", judul: "Gelombang protes Papua setelah insiden asrama Surabaya", tahun: "Agustus – September 2019",
    mulai: tgl(2019, 8, 16), akhir: bln(2019, 10), lokasi: { nama: "Manokwari, Jayapura, dan Wamena", lat: -0.86, lng: 134.06, presisi: "kawasan" },
    kategori: "politik",
    gambar: { url: "https://upload.wikimedia.org/wikipedia/commons/d/d6/Sarmi_Protests_Long_March.jpg", alt: "Unjuk rasa warga Papua di Sarmi", sumber: "Government of Sarmi Regency via Wikimedia Commons · domain publik" },
    ringkas: "Makian rasis terhadap mahasiswa Papua di asrama mereka di Surabaya memicu unjuk rasa besar di banyak kota Papua. Gedung-gedung dibakar di Manokwari dan Jayapura, internet dibatasi, dan kerusuhan di Wamena pada September menewaskan puluhan orang.",
    cerita: {
      L1: "Pada 16 Agustus 2019, sekelompok orang dan aparat mengepung asrama mahasiswa Papua di Surabaya karena tuduhan perusakan bendera Merah Putih. Mahasiswa diteriaki dengan makian rasis. Rekaman peristiwa itu menyebar, dan sejak 19 Agustus unjuk rasa besar pecah di Manokwari, Sorong, Jayapura, dan kota-kota lain. Pemerintah membatasi internet di Papua. Pada 23 September, kerusuhan di Wamena menewaskan lebih dari tiga puluh orang.",
      L2: "Menjelang peringatan kemerdekaan 2019, beredar kabar bahwa sebuah tiang bendera di depan asrama mahasiswa Papua di Jalan Kalasan, Surabaya, dirusak. Massa dari beberapa ormas datang ke asrama, disusul polisi dan tentara. Dalam rekaman yang beredar, terdengar teriakan monyet dan kata-kata kasar lain kepada mahasiswa di dalam asrama. Keesokan harinya polisi menembakkan gas air mata dan membawa puluhan mahasiswa untuk diperiksa, lalu melepaskan mereka. Bagi banyak orang Papua, makian itu menyentuh luka lama tentang perlakuan rasis yang sudah lama mereka alami. Pada 19 Agustus, ribuan orang turun ke jalan di Manokwari, dan gedung DPRD Papua Barat dibakar. Di Sorong, penjara dibobol dan bandara dirusak. Pada 29 Agustus, unjuk rasa besar di Jayapura berujung pada pembakaran kantor dan pertokoan. Pemerintah mengirim ribuan polisi dan tentara tambahan dan membatasi akses internet di Papua selama beberapa minggu dengan alasan mencegah penyebaran hoaks. Presiden Joko Widodo meminta masyarakat saling memaafkan dan mengundang tokoh Papua ke Istana. Pada 23 September, kabar tentang ucapan rasis seorang guru di Wamena memicu kerusuhan yang menewaskan lebih dari tiga puluh orang, kebanyakan pendatang, dan ribuan orang mengungsi.",
      L3: "Peristiwa 2019 adalah gelombang protes terbesar di Papua sejak Reformasi. Para pengamat menekankan bahwa protes ini bukan hanya soal satu insiden di Surabaya, tetapi ungkapan kemarahan tentang rasisme, ketidakadilan, dan sejarah politik Papua yang belum selesai. Slogan seperti Papua bukan monyet dan kami bukan merah putih muncul di banyak unjuk rasa. Pemerintah menuduh sebagian kelompok memanfaatkan keadaan untuk memperjuangkan kemerdekaan, dan puluhan aktivis ditangkap dengan tuduhan makar. Tujuh orang yang dikenal sebagai Tapol Balikpapan diadili jauh dari Papua dan dijatuhi hukuman penjara pada 2020. Pembatasan internet juga digugat ke pengadilan, dan pada 2020 Pengadilan Tata Usaha Negara Jakarta memutuskan bahwa tindakan pemerintah itu melanggar hukum. Kerusuhan di Wamena menunjukkan sisi lain yang menyakitkan, karena korbannya kebanyakan pendatang dari Sumatra, Sulawesi, dan Jawa, sehingga hubungan antara orang asli Papua dan pendatang semakin tegang. Banyak pendatang meninggalkan Wamena setelah itu. Peristiwa ini juga mendorong solidaritas di luar Papua, dengan unjuk rasa di sejumlah kota besar Indonesia dan perhatian dari Dewan HAM PBB. Gerakan Papuan Lives Matter yang muncul kemudian mengambil inspirasi dari peristiwa ini. Setelah peristiwa ini, pemerintah mengumumkan rencana pembangunan istana presiden di Jayapura dan mempercepat revisi otonomi khusus. Para mahasiswa Papua di kota-kota di Jawa dan Sulawesi sebagian pulang kampung karena merasa tidak aman, sehingga perguruan tinggi di Papua harus menampung mereka.",
    },
    catatan: "Jumlah korban tewas dalam kerusuhan Wamena 23 September 2019 disebut 33 orang dalam banyak laporan, tetapi angkanya berbeda menurut sumber. Jumlah orang yang ditangkap selama gelombang protes juga berbeda-beda.",
    sumber: ["Institute for Policy Analysis of Conflict (IPAC), The 2019 Papua Protests: Internal Divisions and Outside Instigation", "Putusan PTUN Jakarta tentang pembatasan internet di Papua (Juni 2020)", "Pemberitaan Tempo, Kompas, dan Jubi tentang protes Agustus–September 2019"],
    kuis: {
      tanya: "Apa yang memicu gelombang protes di Papua pada Agustus 2019?",
      pilihan: ["Makian rasis terhadap mahasiswa Papua di asrama mereka di Surabaya", "Kenaikan harga bahan bakar", "Pemekaran provinsi baru", "Penutupan tambang Freeport"],
      benar: 0,
      penjelasan: "Rekaman makian rasis terhadap mahasiswa Papua di Surabaya memicu unjuk rasa besar di banyak kota Papua.",
    },
    keputusan: {
      peran: "Pejabat Kementerian Komunikasi, akhir Agustus 2019",
      situasi: "Video dan kabar tentang kerusuhan menyebar cepat di media sosial. Sebagian kabar tidak benar, tetapi banyak juga yang menunjukkan keadaan sebenarnya.",
      pilihan: [
        { id: "a", teks: "Membatasi akses internet di Papua untuk sementara.", konsekuensi: "Pilihan ini paling dekat dengan yang terjadi. Penyebaran kabar melambat, tetapi warga dan wartawan sulit berkomunikasi, dan pengadilan kemudian menyatakan tindakan itu melanggar hukum.", historis: true },
        { id: "b", teks: "Membiarkan internet tetap terbuka dan membantah hoaks satu per satu.", konsekuensi: "Ini skenario alternatif. Kabar palsu bisa menyebar, tetapi kebebasan informasi tetap terjaga." },
        { id: "c", teks: "Meminta platform media sosial menghapus unggahan tertentu saja.", konsekuensi: "Ini skenario alternatif. Lebih tepat sasaran, tetapi lambat dan bisa dituduh sensor." },
      ],
      hasilHistoris: "Pemerintah membatasi internet di Papua selama beberapa minggu. Pada 2020 PTUN Jakarta menyatakan tindakan itu melanggar hukum.",
    },
  },
];
