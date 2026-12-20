import type { TokohMiliter } from "./tokohMiliter";

/** Komandan dan pemimpin bersenjata di Timor: Perang Manufahi 1911–1912 dan gerilya 1942–1943. */
export const TOKOH_TIMOR: Record<string, TokohMiliter> = {
  // ——— Perang Manufahi ———
  "boaventura": { nama: "Dom Boaventura da Costa Sotto Mayor", pangkat: "Liurai (raja) Manufahi, pemimpin perlawanan 1911–1912", pihak: "manufahi", wiki: "pt:Dom Boaventura",
    tentang: "Putra Dom Duarte, liurai Manufahi yang juga pernah melawan Portugal. Ia menghimpun kerajaan-kerajaan di selatan dan tengah Timor melawan pajak kepala dan kerja paksa. Setelah benteng-benteng di pegunungan jatuh pada Agustus 1912 ia ditangkap; nasibnya kemudian dicatat berbeda-beda. Timor-Leste kini mengenangnya sebagai pahlawan nasional." },
  "filomeno-camara": { nama: "Filomeno da Câmara Melo Cabral", pangkat: "Kapten, Gubernur Timor Portugis 1911–1913", pihak: "portugis", hidup: "1873–1934", wiki: "pt:Filomeno da Câmara Melo Cabral",
    tentang: "Perwira angkatan laut yang menjadi gubernur tak lama setelah Portugal menjadi republik. Ia meminta bantuan pasukan dari Mozambik dan kapal perang dari Makau, lalu memimpin kampanye yang menumpas perlawanan Manufahi dengan bantuan ribuan prajurit kerajaan sekutu." },

  // ——— Timor 1942–1943 ———
  "callinan": { nama: "Bernard Callinan", pangkat: "Mayor, komandan Kompi Independen 2/2 dan kemudian Sparrow Force di Timor Portugis", pihak: "australia", hidup: "1913–1995", wiki: "en:Bernard Callinan",
    tentang: "Insinyur sipil yang menjadi wakil lalu komandan Kompi 2/2. Ia memimpin gerilya bersama orang Timor sampai dievakuasi pada Januari 1943, dan menulis buku Independent Company tentang kampanye itu. Setelah perang ia menjadi insinyur terkemuka di Melbourne." },
  "van-straten": { nama: "Nico van Straten", pangkat: "Letnan Kolonel KNIL, komandan garnisun Timor", pihak: "belanda",
    tentang: "Memimpin pasukan KNIL di Kupang. Ketika Jepang mendarat, ia dan sekitar dua ratus prajurit mundur ke Timor Portugis dan ikut bergerilya bersama komando Australia sampai dievakuasi pada Desember 1942." },
  "doi": { nama: "Sadashichi Doi", pangkat: "Kolonel, komandan Resimen Infanteri 228 Jepang", pihak: "jepang",
    tentang: "Memimpin pasukan Jepang yang mendarat di Dili pada Februari 1942. Ia sempat mengirim utusan untuk membujuk komando Australia menyerah, tetapi ditolak. Pada Agustus 1942 pasukannya, dibantu prajurit Timor bentukan Jepang, melancarkan serangan besar ke pegunungan." },
};
