import type { Pertempuran, ProfilSatuan } from "./profilSatuan";

/** Profil satuan di Timor: Perang Manufahi 1911–1912 dan gerilya di Timor Portugis 1942–1943. */
export const PROFIL_TIMOR: Record<string, ProfilSatuan> = {
  // ——— Manufahi ———
  "mf-boaventura": { komandan: "boaventura",
    tentang: "Gabungan pejuang dari Manufahi dan kerajaan-kerajaan sekutunya di selatan dan tengah Timor. Mereka menyerang pos-pos Portugis pada malam Natal 1911, lalu bertahan di benteng-benteng batu dan gua di pegunungan bersama keluarga mereka.",
    komposisi: ["Pejuang bersenjata tombak, parang, dan senapan tua", "Prajurit dari kerajaan-kerajaan sekutu", "Perempuan, anak-anak, dan orang tua yang ikut berlindung di benteng"],
    catatan: "Jumlah pejuang dan pengungsi di benteng-benteng Manufahi tidak tercatat; angka di peta hanya perkiraan kasar." },
  "pt-camara": { komandan: "filomeno-camara",
    tentang: "Garnisun kolonial di Dili ditambah moradores, milisi penduduk yang dipimpin perwira Portugis. Dari Dili mereka bergerak ke selatan melalui Aileu dan Maubisse untuk mengepung Manufahi.",
    komposisi: ["Perwira dan serdadu Portugis", "Moradores (milisi Timor)", "Meriam gunung"] },
  "pt-mocambique": { atasan: "filomeno-camara",
    tentang: "Satu kompi tentara Afrika yang dikirim dari Mozambik untuk memperkuat Timor. Banyak prajuritnya jatuh sakit di musim hujan, tetapi mereka ikut dalam pengepungan benteng-benteng terakhir.",
    komposisi: ["Prajurit Afrika dari Mozambik", "Perwira Portugis"],
    catatan: "Ukuran kompi ini disebut berbeda dalam sumber, sekitar 100 sampai 200 orang." },
  "pt-patria": { atasan: "filomeno-camara",
    tentang: "Kapal meriam yang dikirim dari Makau. Kapal ini menembaki kampung dan perbentengan di pantai selatan Manufahi dan mengangkut perbekalan.",
    komposisi: ["Meriam kapal", "Awak angkatan laut Portugal"] },
  "pt-arraiais": { atasan: "filomeno-camara",
    tentang: "Ribuan prajurit dari kerajaan-kerajaan Timor yang bersekutu dengan Portugal. Mereka menjadi kekuatan utama di lapangan, membakar kebun dan lumbung lawan, dan dibayar dengan rampasan.",
    komposisi: ["Prajurit para liurai sekutu", "Kuda dan pemikul"],
    catatan: "Perkiraan jumlah arraiais dalam kampanye 1912 berkisar beberapa ribu sampai lebih dari sepuluh ribu orang." },

  // ——— Timor 1942–1943 ———
  "nl-vanstraten": { komandan: "van-straten", atasan: "ter-poorten",
    tentang: "Prajurit KNIL dari garnisun Kupang yang menolak menyerah. Mereka berjalan ke Timor Portugis dan bertempur bersama komando Australia di sektor barat sampai dievakuasi ke Australia pada Desember 1942.",
    komposisi: ["Prajurit KNIL Belanda dan Indonesia", "Beberapa pegawai sipil Belanda"],
    catatan: "Jumlah prajurit KNIL yang bergabung dengan gerilya disebut sekitar 200 orang." },
  "jp-ofensif42": { komandan: "doi", atasan: "ito-takeo",
    tentang: "Pasukan Jepang di Dili yang diperkuat untuk menghancurkan gerilya Australia. Pada pertengahan Agustus 1942 mereka bergerak ke selatan melalui Aileu dan Maubisse sampai Same, membakar kampung yang dianggap membantu Australia.",
    komposisi: ["Batalion-batalion Resimen Infanteri 228", "Bala bantuan yang tiba pada Agustus 1942", "Pesawat pembom dari Kupang"],
    catatan: "Sebagian sumber menyebut unsur Divisi 48 mulai tiba di Timor sejak Agustus 1942, sebagian lagi pada akhir tahun." },
  "jp-kolonehitam": { atasan: "doi",
    tentang: "Orang Timor dari Timor Belanda dan Timor Portugis yang direkrut Jepang. Mereka menyerang pos-pos Portugis dan kampung-kampung pendukung Australia, termasuk pos di Aileu pada Oktober 1942.",
    komposisi: ["Prajurit Timor bersenjata ringan", "Perwira dan bintara Jepang"] },
  "au-voyager": {
    tentang: "Kapal perusak yang membawa Kompi 2/4 ke Betano pada 23 September 1942. Setelah pasukan turun, kapal kandas di pantai dan dihancurkan awaknya sendiri sebelum direbut Jepang. Semua awak selamat dan diangkut pulang.",
    komposisi: ["Kapal perusak kelas V", "Awak Angkatan Laut Australia"] },
  "au-kompi24": { atasan: "callinan",
    tentang: "Kompi komando kedua yang dikirim ke Timor untuk membantu dan kemudian menggantikan Kompi 2/2. Mereka bertempur di sektor selatan dan timur sampai dievakuasi oleh HMAS Arunta pada Januari 1943.",
    komposisi: ["Sekitar 300 prajurit komando", "Criados (pembantu Timor)", "Pemancar radio"] },
};

export const PERTEMPURAN_TIMOR: Pertempuran[] = [
  { id: "p-manufahi", nama: "Perang Manufahi", bentrok: ["b-same1911", "b-patria", "b-leolaco"], event: "tp-03",
    tentang: "Perlawanan besar kerajaan-kerajaan Timor di bawah Dom Boaventura terhadap pajak kepala dan kerja paksa Portugal. Portugal mendatangkan pasukan dari Mozambik dan kapal dari Makau, tetapi kekuatan utamanya adalah ribuan prajurit kerajaan sekutu.",
    hasil: "Kemenangan Portugal. Benteng-benteng terakhir di pegunungan jatuh pada Agustus 1912, dan Boaventura ditangkap.",
    sisi: [
      { nama: "Manufahi dan sekutunya", pihak: "manufahi", satuan: ["mf-boaventura"], korban: { tewas: [3000, 15000], tertawan: [3000, 4000] } },
      { nama: "Portugal dan kerajaan sekutu", pihak: "portugis", satuan: ["pt-camara", "pt-mocambique", "pt-patria", "pt-arraiais"], korban: {} },
    ],
    catatan: "Angka korban sangat diperdebatkan. Sumber Portugis menyebut sekitar 3.000 tewas dan 4.000 ditawan; penulis kemudian menyebut angka yang jauh lebih besar. Korban di pihak Portugal dan sekutunya tidak tercatat dengan baik." },
  { id: "p-timor-gerilya", nama: "Gerilya di Timor Portugis", bentrok: ["b-ofensif42", "b-voyager", "b-aileu42", "b-evak22", "b-evak24"], event: "mrd-81",
    tentang: "Setelah Kupang jatuh, komando Australia dan sisa KNIL bergerilya di pegunungan Timor Portugis dengan bantuan orang Timor. Jepang melancarkan serangan besar pada Agustus 1942 dan merekrut prajurit Timor, sampai pasukan Sekutu dievakuasi pada akhir 1942 dan awal 1943.",
    hasil: "Jepang menguasai seluruh Timor pada awal 1943. Gerilya mengikat ribuan prajurit Jepang selama hampir setahun.",
    sisi: [
      { nama: "Jepang dan Kolone Hitam", pihak: "jepang", satuan: ["jp-dili", "jp-ofensif42", "jp-kolonehitam"], korban: {} },
      { nama: "Australia, Belanda, dan orang Timor", pihak: "australia", satuan: ["au-kompi22", "au-kompi24", "nl-vanstraten", "au-voyager"], korban: { tewas: [40, 50] } },
    ],
    catatan: "Komando Australia kehilangan sekitar 40 orang. Korban penduduk Timor akibat perang dan pendudukan Jepang diperkirakan 40.000 sampai 70.000 orang, tetapi angka ini sangat tidak pasti. Tanggal serangan di Aileu adalah perkiraan." },
];
