/*
 * Wilayah era "Jalan Menuju Kemerdekaan" (1900–1949), per bulan.
 * Tiap zona (provinsi modern, potongan provinsi, atau kotak kota) punya garis waktu penguasa.
 * Satu langkah berlaku sejak tanggalnya (atau awal bulannya) sampai sehari sebelum langkah berikutnya.
 * Serbuan Jepang 1941–1942 dan serangan balik Sekutu 1944–1945 memakai tanggal supaya
 * pergantian warna mengikuti pasukan di kalender harian.
 *
 * Zona dipecah lagi menjadi sel seukuran kabupaten (lihat selMerdeka.ts). Saat serbuan, sel berganti
 * warna ketika pasukan penyerbu tiba di sana; sel yang tidak dilewati pasukan menyusul dalam gelombang
 * dari titik pendaratan, sehingga seluruh zona sudah berganti pada tanggal langkahnya.
 *
 * Batas zona adalah perkiraan: provinsi modern dipotong garis lurus supaya garis depan 1947–1948
 * terbaca jelas. Garis depan sebenarnya berkelok mengikuti posisi pasukan, dan banyak daerah
 * di belakang garis Belanda tetap menjadi medan gerilya.
 */
import type { GarisDepan, PihakPasukan, Sapuan } from "../types";
import type { Kerajaan } from "./kerajaan";
import { GEO_ERA3 } from "./wilayahEra3Geo";
import { GEO_PASIFIK } from "./geoPasifik";
import { bln } from "../lib/waktu";
import { keadaanPasukan } from "../lib/posisiPasukan";
import { PASUKAN_MERDEKA } from "./pasukanMerdeka";
import { BENIH_ZONA, type Benih } from "./selMerdeka";

type Titik = [number, number];
type Bentuk = Titik[][];

// ——— Geometri ———

function sisi(p: Titik, a: Titik, b: Titik): number {
  return (b[1] - a[1]) * (p[0] - a[0]) - (b[0] - a[0]) * (p[1] - a[1]);
}

/** Potong satu cincin dengan setengah bidang (Sutherland–Hodgman); simpan sisi yang tandanya sama dengan `arah`. */
function potongCincin(cincin: Titik[], a: Titik, b: Titik, arah: number): Titik[] {
  const hasil: Titik[] = [];
  const masuk = (p: Titik) => sisi(p, a, b) * arah >= 0;
  for (let i = 0; i < cincin.length; i++) {
    const kini = cincin[i]!;
    const dulu = cincin[(i + cincin.length - 1) % cincin.length]!;
    const sk = sisi(kini, a, b);
    const sd = sisi(dulu, a, b);
    const potong = (): Titik => {
      const t = sd / (sd - sk);
      return [dulu[0] + (kini[0] - dulu[0]) * t, dulu[1] + (kini[1] - dulu[1]) * t];
    };
    if (masuk(kini)) {
      if (!masuk(dulu)) hasil.push(potong());
      hasil.push(kini);
    } else if (masuk(dulu)) {
      hasil.push(potong());
    }
  }
  return hasil;
}

/** Belah bentuk dengan garis a→b. `sini` adalah bagian yang memuat titik `contoh`. */
function belah(bentuk: Bentuk, a: Titik, b: Titik, contoh: Titik): { sini: Bentuk; sana: Bentuk } {
  const arah = Math.sign(sisi(contoh, a, b)) || 1;
  const ambil = (d: number) => bentuk.map((c) => potongCincin(c, a, b, d)).filter((c) => c.length >= 3);
  return { sini: ambil(arah), sana: ambil(-arah) };
}

/** Kotak kasar di sekitar kota (r dalam derajat), untuk kantong pasukan Sekutu/Belanda. */
function kotak(lat: number, lng: number, r: number): Bentuk {
  return [[[lat + r, lng - r], [lat + r, lng + r], [lat - r, lng + r], [lat - r, lng - r]]];
}

const geo = (kunci: string): Bentuk => GEO_ERA3[kunci] ?? [];

// Garis potong garis depan 1947–1948 (dipakai juga untuk menggambar garis Van Mook).
const GARIS_JATENG_BARAT: [Titik, Titik] = [[-6.0, 109.55], [-8.5, 109.55]];
const GARIS_JATENG_PESISIR: [Titik, Titik] = [[-7.05, 108.5], [-7.05, 112.0]];
const GARIS_JATENG_TIMUR: [Titik, Titik] = [[-6.0, 110.9], [-8.5, 110.9]];
const GARIS_JATIM: [Titik, Titik] = [[-6.0, 112.35], [-8.8, 112.35]];
const GARIS_SUMUT: [Titik, Titik] = [[3.55, 98.0], [1.8, 100.2]];

const jateng = belah(geo("jateng"), ...GARIS_JATENG_BARAT, [-7.4, 109.2]);
const jatengUtara = belah(jateng.sana, ...GARIS_JATENG_PESISIR, [-6.9, 110.0]);
const jatengPesisir = belah(jatengUtara.sini, ...GARIS_JATENG_TIMUR, [-6.95, 110.2]);
const jatim = belah(geo("jatim"), ...GARIS_JATIM, [-7.6, 111.8]);
const sumut = belah(geo("sumut"), ...GARIS_SUMUT, [3.59, 98.67]);
const malayaUtara = belah(geo("malaya"), [4.6, 99], [4.6, 105], [6.0, 101.0]);
const malayaTengah = belah(malayaUtara.sana, [2.7, 99], [2.7, 105], [3.5, 101.5]);

// ——— Pihak ———

type Pihak =
  | "belanda" | "jepang" | "sekutu" | "republik" | "gerilya" | "nica" | "federal" | "ris" | "inggris" | "portugis" | "lokal"
  | "ri" | "rms" | "di" | "prri" | "permesta" | "nng" | "untea" | "malaya" | "malaysia" | "singapura" | "tnku"
  // Timor Portugis
  | "manufahi" | "gerilya-timor"
  // Filipina dan Nugini timur
  | "as" | "revfil" | "persemakmuran" | "filipina" | "gerfil" | "huk" | "jerman" | "australia";

const PIHAK: Record<Exclude<Pihak, "lokal">, { nama: string; warna: string; grup?: string; chip: string; p: number; catatan: string }> = {
  belanda: { nama: "Hindia Belanda", warna: "#e8803a", grup: "hindia-belanda", chip: "Wilayah kolonial", p: 0.8, catatan: "Diperintah pemerintah kolonial Hindia Belanda dari Batavia." },
  jepang: { nama: "Pendudukan Jepang", warna: "#3d3d4a", grup: "jepang", chip: "Pendudukan militer", p: 0.82, catatan: "Di bawah pemerintahan militer Jepang. Jawa dan Sumatra dipegang Angkatan Darat, sedangkan Kalimantan dan Indonesia timur dipegang Angkatan Laut." },
  sekutu: { nama: "Pasukan Sekutu", warna: "#4f74b8", chip: "Pendudukan Sekutu", p: 0.8, catatan: "Dikuasai pasukan Sekutu (Amerika, Australia, atau Inggris) yang merebut kembali wilayah ini dari Jepang atau datang untuk melucuti tentara Jepang." },
  republik: { nama: "Republik Indonesia", warna: "#cf3b3b", grup: "indonesia", chip: "Negara", p: 0.85, catatan: "Dikuasai pemerintahan dan pasukan Republik Indonesia yang diproklamasikan pada 17 Agustus 1945." },
  gerilya: { nama: "Daerah gerilya Republik", warna: "#a8443a", grup: "indonesia", chip: "Perang gerilya", p: 0.62, catatan: "Kota-kota utama diduduki Belanda, tetapi desa dan pegunungan dikuasai pasukan gerilya dan pemerintahan darurat Republik." },
  nica: { nama: "Belanda (NICA)", warna: "#d99a4e", grup: "nica", chip: "Wilayah kolonial", p: 0.8, catatan: "Diduduki kembali oleh Belanda melalui pemerintahan sipil NICA dan tentaranya." },
  federal: { nama: "Negara federal bentukan Belanda", warna: "#c9a36a", grup: "nica", chip: "Negara bagian federal", p: 0.75, catatan: "Negara bagian yang dibentuk dengan dukungan Belanda sebagai bagian rencana Indonesia federal." },
  ris: { nama: "Republik Indonesia Serikat", warna: "#d64a4a", grup: "indonesia", chip: "Negara", p: 0.85, catatan: "Sejak 27 Desember 1949 Belanda mengakui kedaulatan Republik Indonesia Serikat atas bekas Hindia Belanda, kecuali Papua bagian barat." },
  inggris: { nama: "Inggris", warna: "#7d5fb8", grup: "malaya-inggris", chip: "Wilayah kolonial", p: 0.75, catatan: "Wilayah di bawah kekuasaan Inggris: Negeri-Negeri Selat, negeri Melayu, Sarawak, dan Borneo Utara." },
  ri: { nama: "Republik Indonesia", warna: "#c8323a", grup: "indonesia", chip: "Negara", p: 0.85, catatan: "Sejak 17 Agustus 1950 RIS dibubarkan, dan seluruh negara bagian kembali menjadi Negara Kesatuan Republik Indonesia." },
  rms: { nama: "Republik Maluku Selatan", warna: "#3b78b8", grup: "rms", chip: "Gerakan separatis", p: 0.65, catatan: "RMS diproklamasikan di Ambon pada 25 April 1950 oleh bekas pejabat NIT dan prajurit KNIL yang menolak bergabung dengan Republik." },
  di: { nama: "Darul Islam / TII", warna: "#3f7f4a", grup: "darul-islam", chip: "Pemberontakan bersenjata", p: 0.5, catatan: "Pasukan Tentara Islam Indonesia menguasai desa-desa pegunungan dan hutan. Kota-kota tetap dipegang pemerintah, jadi daerah ini sebenarnya diperebutkan." },
  prri: { nama: "PRRI", warna: "#93702d", grup: "prri", chip: "Pemerintah tandingan", p: 0.7, catatan: "Pemerintah Revolusioner Republik Indonesia diproklamasikan di Padang pada 15 Februari 1958 oleh para panglima daerah yang menentang pemerintah pusat dan pengaruh PKI." },
  permesta: { nama: "Permesta", warna: "#a35d2e", grup: "permesta", chip: "Gerakan daerah bersenjata", p: 0.65, catatan: "Piagam Perjuangan Semesta (Permesta) diumumkan di Makassar pada 2 Maret 1957. Sejak Februari 1958 Permesta di Sulawesi Utara bergabung dengan PRRI dan mendapat senjata serta pesawat dari Amerika Serikat." },
  nng: { nama: "Nugini Belanda", warna: "#d99a4e", grup: "nica", chip: "Wilayah kolonial", p: 0.7, catatan: "Konferensi Meja Bundar menunda status Papua bagian barat. Belanda memerintahnya sebagai Nederlands Nieuw-Guinea dengan ibu kota Hollandia." },
  untea: { nama: "UNTEA (PBB)", warna: "#4b92db", grup: "untea", chip: "Pemerintahan sementara PBB", p: 0.75, catatan: "Sesuai Persetujuan New York (15 Agustus 1962), PBB memerintah Papua bagian barat melalui UNTEA sejak 1 Oktober 1962 sampai menyerahkannya kepada Indonesia pada 1 Mei 1963." },
  malaya: { nama: "Persekutuan Tanah Melayu", warna: "#5b7cc4", grup: "malaya", chip: "Negara", p: 0.8, catatan: "Persekutuan Tanah Melayu merdeka dari Inggris pada 31 Agustus 1957." },
  malaysia: { nama: "Malaysia", warna: "#2f4f9e", grup: "malaysia", chip: "Negara", p: 0.82, catatan: "Malaysia dibentuk pada 16 September 1963 dari Malaya, Singapura, Sarawak, dan Sabah. Indonesia menentangnya dan melancarkan Konfrontasi." },
  singapura: { nama: "Singapura", warna: "#c94f6d", grup: "singapura", chip: "Negara", p: 0.85, catatan: "Singapura keluar dari Malaysia dan merdeka pada 9 Agustus 1965." },
  as: { nama: "Filipina (Amerika Serikat)", warna: "#3e8e9e", grup: "filipina-as", chip: "Wilayah kolonial", p: 0.75, catatan: "Lewat Perjanjian Paris 1898 Spanyol menyerahkan Filipina kepada Amerika Serikat. Washington memerintah lewat Komisi Filipina dan seorang gubernur jenderal di Manila." },
  revfil: { nama: "Republik Filipina Pertama", warna: "#a8406a", grup: "revfil", chip: "Perang kemerdekaan", p: 0.55, catatan: "Pasukan Republik Filipina pimpinan Emilio Aguinaldo melawan pendudukan Amerika sejak Februari 1899, lalu beralih ke perang gerilya. Kota-kota dipegang Amerika, desa dan pegunungan dikuasai gerilya." },
  persemakmuran: { nama: "Persemakmuran Filipina", warna: "#2f9b78", grup: "persemakmuran", chip: "Pemerintahan peralihan", p: 0.8, catatan: "Sejak 15 November 1935 Filipina memerintah urusan dalam negerinya sendiri di bawah Presiden Manuel Quezon. Undang-Undang Tydings-McDuffie menjanjikan kemerdekaan penuh setelah sepuluh tahun." },
  filipina: { nama: "Republik Filipina", warna: "#e0b23a", grup: "filipina", chip: "Negara", p: 0.85, catatan: "Amerika Serikat mengakui kemerdekaan Republik Filipina pada 4 Juli 1946. Manuel Roxas menjadi presiden pertamanya." },
  gerfil: { nama: "Daerah gerilya Filipina", warna: "#5c8a6e", grup: "gerfil", chip: "Perang gerilya", p: 0.5, catatan: "Jepang memegang kota-kota pelabuhan, tetapi pedalaman dikuasai gerilyawan Filipina dan Amerika yang menolak menyerah. Mereka menerima senjata dan radio dari kapal selam Sekutu." },
  huk: { nama: "Gerakan Huk", warna: "#7a3434", grup: "huk", chip: "Pemberontakan bersenjata", p: 0.5, catatan: "Hukbalahap, tentara rakyat anti-Jepang yang dipimpin komunis, menolak dibubarkan setelah perang. Para petani penggarap di Luzon Tengah mendukung mereka. Kota-kota tetap dipegang pemerintah." },
  jerman: { nama: "Nugini Jerman", warna: "#9c8a5a", grup: "jerman", chip: "Wilayah kolonial", p: 0.55, catatan: "Deutsch-Neuguinea diperintah dari Rabaul. Kekuasaan Jerman hanya berupa pos pesisir dan perkebunan kopra; pedalaman belum dijangkau." },
  australia: { nama: "Australia", warna: "#4f9a5c", grup: "australia", chip: "Wilayah kolonial", p: 0.7, catatan: "Diperintah Australia: Teritori Papua sejak 1906, dan bekas Nugini Jerman sebagai wilayah mandat Liga Bangsa-Bangsa sejak 1921." },
  tnku: { nama: "TNKU (pemberontakan Brunei)", warna: "#6d8f3a", grup: "tnku", chip: "Pemberontakan", p: 0.55, catatan: "Tentara Nasional Kalimantan Utara di bawah Partai Rakyat Brunei (A.M. Azahari) bangkit pada 8 Desember 1962 menentang rencana Malaysia. Pasukan Inggris dan Gurkha memadamkannya dalam beberapa hari." },
  manufahi: { nama: "Perlawanan Manufahi", warna: "#9a6a3a", grup: "manufahi", chip: "Perlawanan bersenjata", p: 0.6, catatan: "Kerajaan-kerajaan di selatan dan tengah Timor yang bangkit di bawah Dom Boaventura, liurai Manufahi, melawan pajak kepala dan kerja paksa Portugal. Luas daerah yang memberontak adalah perkiraan." },
  "gerilya-timor": { nama: "Daerah gerilya Sekutu di Timor", warna: "#5f8f5a", grup: "gerilya-timor", chip: "Perang gerilya", p: 0.5, catatan: "Jepang memegang Dili dan pesisir utara. Di pegunungan, komando Australia dan sisa KNIL bergerilya dengan bantuan orang Timor (criados) dan sebagian pejabat Portugis. Portugal sendiri tetap netral dan pemerintahannya masih berjalan di banyak pos." },
  portugis: { nama: "Timor Portugis", warna: "#4a90c8", grup: "timor-portugis", chip: "Wilayah kolonial", p: 0.75, catatan: "Bagian timur Pulau Timor tetap koloni Portugal." },
};

/** [tahun, bulan] atau [tahun, bulan, hari] */
type Tanggal = [number, number] | [number, number, number];

interface Langkah {
  dari: Tanggal;
  pihak: Pihak;
  /** nama khusus, mis. "Negara Pasundan" atau kerajaan lokal */
  nama?: string;
  warna?: string;
  grup?: string;
  chip?: string;
  p?: number;
  catatan?: string;
  kabar?: string;
  /** tampilkan label nama di titik ini */
  label?: Titik;
  /** khusus sel buatan tangan (Papua): titik asal perluasan dan lamanya (hari) */
  sapu?: [Titik, number];
  /** langkah hanya berlaku di sel-sel ini (nama kota benih) */
  sel?: string[];
  /** langkah berlaku di semua sel kecuali ini */
  kecuali?: string[];
}

interface Zona {
  id: string;
  daerah: string;
  bentuk: Bentuk;
  langkah: Langkah[];
}

const AKHIR_ERA: Tanggal = [1966, 12, 31];
/** Indeks kisi hari (31 per bulan, lihat lib/waktu.ts). */
const ke = (d: Tanggal) => (d[0] * 12 + d[1] - 1) * 31 + (d[2] ?? 1) - 1;
const HARI = 372;

interface LangkahSel extends Langkah {
  /** indeks kisi hari saat langkah ini mulai berlaku di sel */
  hari: number;
}

/** Potongan zona yang benar-benar digambar. */
interface Sel {
  id: string;
  daerah: string;
  bentuk: Bentuk;
  langkah: LangkahSel[];
  sapuan: Sapuan[];
  /** potongan dari zona yang lebih besar */
  potongan?: boolean;
}

const dasarPihak = (l: Langkah) => (l.pihak === "lokal" ? undefined : PIHAK[l.pihak]);
const warnaLangkah = (l: Langkah) => l.warna ?? dasarPihak(l)?.warna ?? "#999";
const pLangkah = (l: Langkah) => l.p ?? dasarPihak(l)?.p ?? 0.7;

function keKerajaan(z: Sel): Kerajaan[] {
  return z.langkah.map((l, i) => {
    const dasar = dasarPihak(l);
    const sampai = z.langkah[i + 1] ? z.langkah[i + 1]!.hari - 1 : ke(AKHIR_ERA);
    const p = pLangkah(l);
    const nama = l.nama ?? `${dasar?.nama ?? z.daerah} (${z.daerah})`;
    return {
      id: `m-${z.id}-${i}`,
      nama: l.label ? l.nama ?? dasar?.nama ?? z.daerah : nama,
      warna: warnaLangkah(l),
      wilayah: z.bentuk,
      kekuatan: [[l.hari / HARI, p], [sampai / HARI, p]],
      grup: l.grup ?? dasar?.grup,
      chip: l.chip ?? dasar?.chip,
      catatan: l.catatan ?? `${z.daerah}: ${dasar?.catatan ?? ""}`.trim(),
      tanpaLabel: !l.label,
      labelPoint: l.label,
      bentukTetap: true,
      kabarMuncul: l.kabar,
      garisTipis: z.potongan,
    } satisfies Kerajaan;
  });
}

const L = (dari: Tanggal, pihak: Pihak, lain: Omit<Langkah, "dari" | "pihak"> = {}): Langkah => ({ dari, pihak, ...lain });
const RIS = L([1949, 12], "ris");
const DI_JABAR = ["Garut", "Tasikmalaya", "Ciamis", "Sumedang", "Majalengka", "Kuningan", "Sindangbarang", "Pameungpeuk"];
const DI_ACEH = ["Sigli", "Bireuen", "Lhokseumawe", "Takengon", "Calang", "Meulaboh", "Langsa", "Tapaktuan"];
const DI_SULSEL = ["Enrekang", "Makale", "Palopo", "Masamba", "Malili", "Sengkang", "Watansoppeng", "Watampone", "Sinjai", "Malino", "Rappang", "Bulukumba"];
const PRRI_SUMBAR_PEDALAMAN = ["Lubuk Sikaping", "Simpang Empat", "Sijunjung", "Muara Labuh"];
const RMS_SEL = ["Ambon", "Piru", "Masohi", "Bula", "Namlea", "Banda"];
/** Kei, Aru, Tanimbar, dan pulau-pulau barat daya baru diduduki Jepang akhir Juli 1942 (pasukanPapua42.ts). */
const MALUKU_SELATAN = ["Tual", "Dobo", "Saumlaki", "Kisar", "Wetar"];
/** Timor Portugis: Manufahi dan sekutunya, lalu kerajaan yang ikut bangkit (perkiraan). */
const MANUFAHI_1911 = ["Same", "Alas", "Ainaro", "Turiscai", "Maubisse"];
const MANUFAHI_MELUAS = ["Suai", "Laclubar", "Barique"];
/** Daerah gerilya Kompi 2/2 dan KNIL sejak Februari 1942, dan yang direbut Jepang dalam serangan Agustus. */
const GERILYA_TIMOR = ["Aileu", "Ermera", "Atsabe", "Bobonaro", "Maliana", "Maubisse", "Ainaro", "Same", "Alas", "Turiscai", "Suai"];
const SERANGAN_AGUSTUS = ["Aileu", "Ermera", "Atsabe", "Bobonaro", "Maliana", "Maubisse", "Ainaro", "Same"];
/** RIS dibubarkan: semua negara bagian kembali ke negara kesatuan. */
const NKRI: Tanggal = [1950, 8, 17];
/** Zona yang langkah terakhirnya RIS otomatis mendapat langkah negara kesatuan (lihat lengkapi()). */
function lengkapi(z: Zona): Zona {
  const akhir = z.langkah[z.langkah.length - 1];
  if (!akhir || akhir.pihak !== "ris") return z;
  return { ...z, langkah: [...z.langkah, L(NKRI, "ri", { label: akhir.label, kabar: z.id === "jateng-tengah" ? "RIS dibubarkan: Indonesia kembali menjadi negara kesatuan" : undefined })] };
}

// ——— Zona ———

const ZONA: Zona[] = [
  // Sumatra
  {
    id: "aceh", daerah: "Aceh", bentuk: geo("aceh"),
    langkah: [
      L([1900, 1], "lokal", { nama: "Aceh (Perang Aceh)", warna: "#9e3a2f", grup: "aceh", chip: "Wilayah perlawanan", p: 0.6, label: [4.6, 96.8],
        catatan: "Perang Aceh sejak 1873 masih berlangsung. Pasukan marsose Belanda memburu para pemimpin perlawanan di pedalaman." }),
      L([1904, 1], "belanda", { catatan: "Sultan Muhammad Daud Syah menyerah pada 1903, dan Belanda menganggap Aceh takluk sekitar 1904. Perlawanan gerilya tetap muncul sampai 1910-an." }),
      L([1942, 3, 20], "jepang"),
      L([1945, 9], "republik", { catatan: "Aceh tidak pernah diduduki kembali oleh Belanda selama revolusi dan menjadi daerah modal Republik." }),
      RIS,
      L(NKRI, "ri"),
      L([1953, 9, 21], "di", { sel: DI_ACEH, kabar: "Daud Beureueh menyatakan Aceh bagian dari Negara Islam Indonesia", catatan: "Kekecewaan karena Provinsi Aceh dilebur ke Sumatra Utara pada 1951 mendorong Daud Beureueh bergabung dengan DI/TII." }),
      L([1959, 5, 26], "ri", { sel: DI_ACEH.filter((n) => n !== "Sigli"), kabar: "Aceh menjadi Daerah Istimewa; sebagian besar pasukan DI/TII turun gunung" }),
      L([1962, 5, 9], "ri", { sel: ["Sigli"], catatan: "Daud Beureueh kembali ke masyarakat pada Mei 1962 setelah Musyawarah Kerukunan Rakyat Aceh." }),
    ],
  },
  {
    id: "sumut-timur", daerah: "Sumatra Timur", bentuk: sumut.sini,
    langkah: [
      L([1900, 1], "belanda", { catatan: "Pesisir timur menjadi kawasan perkebunan tembakau, karet, dan kelapa sawit dengan Medan sebagai pusatnya." }),
      L([1942, 3, 14], "jepang"),
      L([1945, 9], "republik"),
      L([1947, 8, 5], "nica", { kabar: "Agresi Militer I: Belanda merebut perkebunan Sumatra Timur" }),
      L([1947, 12], "federal", { nama: "Negara Sumatera Timur", label: [3.2, 99.3] }),
      RIS,
    ],
  },
  {
    id: "sumut-barat", daerah: "Tapanuli", bentuk: sumut.sana,
    langkah: [
      L([1900, 1], "lokal", { nama: "Tanah Batak (Sisingamangaraja XII)", warna: "#9a7fb5", chip: "Wilayah perlawanan", p: 0.55,
        catatan: "Sisingamangaraja XII memimpin perlawanan di pedalaman Tanah Batak sejak 1878." }),
      L([1907, 7], "belanda", { kabar: "Sisingamangaraja XII gugur; Tanah Batak dikuasai Belanda" }),
      L([1942, 3, 28], "jepang"),
      L([1945, 9], "republik"),
      L([1948, 12, 31], "gerilya"),
      RIS,
      L(NKRI, "ri"),
      L([1958, 2, 15], "prri", { sel: ["Tarutung", "Balige", "Sibolga", "Sidikalang", "Padang Sidempuan", "Panyabungan", "Barus"], catatan: "Kolonel Maludin Simbolon, yang gagal merebut Medan pada Desember 1956, memimpin PRRI di Tapanuli." }),
      L([1958, 4, 20], "ri", { sel: ["Tarutung", "Balige", "Sibolga", "Padang Sidempuan"], kabar: "Operasi Sapta Marga: APRI merebut Tapanuli" }),
      L([1961, 8, 1], "ri", { sel: ["Sidikalang", "Panyabungan", "Barus"] }),
    ],
  },
  {
    id: "sumbar", daerah: "Sumatra Barat", bentuk: geo("sumbar"),
    langkah: [
      L([1900, 1], "belanda"),
      L([1942, 3, 18], "jepang", { label: [-0.7, 100.6] }),
      L([1945, 9], "republik", { label: [-0.7, 100.6] }),
      L([1948, 12, 31], "gerilya", { catatan: "Bukittinggi jatuh pada 22 Desember 1948. Pemerintah Darurat Republik Indonesia (PDRI) di bawah Sjafruddin Prawiranegara berpindah-pindah di pedalaman Sumatra Barat." }),
      RIS,
      L(NKRI, "ri", { label: [-0.7, 100.6] }),
      L([1958, 2, 15], "prri", { label: [-0.7, 100.6], kabar: "PRRI diproklamasikan di Padang" }),
      L([1958, 4, 17], "ri", { sel: ["Padang", "Pariaman", "Painan", "Mentawai"], kabar: "Operasi 17 Agustus: APRI mendarat dan merebut Padang" }),
      L([1958, 5, 4], "ri", { sel: ["Bukittinggi", "Solok", "Sawahlunto", "Batusangkar", "Payakumbuh"], label: [-0.7, 100.6] }),
      L([1958, 6, 1], "prri", { sel: PRRI_SUMBAR_PEDALAMAN, nama: "Gerilya PRRI", p: 0.45 }),
      L([1961, 6, 21], "ri", { sel: PRRI_SUMBAR_PEDALAMAN, kabar: "Ahmad Husein menyerah; perlawanan PRRI di Sumatra Barat berakhir" }),
    ],
  },
  {
    id: "riau", daerah: "Riau", bentuk: geo("riau"),
    langkah: [
      L([1900, 1], "belanda", { catatan: "Kesultanan Siak menjadi swapraja di bawah Hindia Belanda." }),
      L([1942, 3, 20], "jepang"),
      L([1945, 9], "republik", { catatan: "Sultan Siak, Syarif Kasim II, menyatakan bergabung dengan Republik dan menyerahkan hartanya untuk perjuangan." }),
      L([1949, 1, 15], "gerilya"),
      RIS,
      L(NKRI, "ri"),
      L([1958, 2, 15], "prri", { sel: ["Pekanbaru", "Bangkinang", "Siak", "Pangkalan Kerinci", "Pasir Pengaraian", "Teluk Kuantan", "Rengat", "Dumai", "Bengkalis"] }),
      L([1958, 3, 14], "ri", { sel: ["Pekanbaru", "Bangkinang", "Siak", "Pangkalan Kerinci", "Dumai", "Bengkalis"], kabar: "Operasi Tegas: pasukan payung merebut Pekanbaru dan ladang minyak Caltex" }),
      L([1958, 4, 20], "ri", { sel: ["Pasir Pengaraian", "Teluk Kuantan", "Rengat"] }),
    ],
  },
  {
    id: "kepri", daerah: "Kepulauan Riau", bentuk: geo("kepri"),
    langkah: [
      L([1900, 1], "lokal", { nama: "Riau-Lingga (swapraja)", warna: "#ec9a5c", grup: "riau-lingga", chip: "Kerajaan di bawah Hindia Belanda", p: 0.6 }),
      L([1911, 2], "belanda", { catatan: "Belanda menurunkan Sultan Riau-Lingga pada Februari 1911 dan kemudian menghapus kesultanan." }),
      L([1942, 2, 20], "jepang"),
      L([1945, 10], "sekutu"),
      L([1946, 7], "nica"),
      RIS,
    ],
  },
  {
    id: "jambi", daerah: "Jambi", bentuk: geo("jambi"),
    langkah: [
      L([1900, 1], "lokal", { nama: "Jambi (perlawanan Sultan Thaha)", warna: "#8c7a3e", grup: "jambi", chip: "Wilayah perlawanan", p: 0.55,
        catatan: "Sultan Thaha Syaifuddin bertahan di pedalaman Jambi dan menolak perjanjian dengan Belanda." }),
      L([1904, 5], "belanda", { kabar: "Sultan Thaha gugur; pedalaman Jambi dikuasai Belanda" }),
      L([1942, 3, 5], "jepang"),
      L([1945, 9], "republik"),
      L([1948, 12, 31], "gerilya"),
      RIS,
      L(NKRI, "ri"),
      L([1958, 2, 15], "prri", { sel: ["Muara Bungo", "Bangko", "Sungai Penuh", "Muara Tebo", "Sarolangun"] }),
      L([1958, 6, 1], "ri", { sel: ["Muara Bungo", "Bangko", "Muara Tebo", "Sarolangun"] }),
      L([1961, 6, 21], "ri", { sel: ["Sungai Penuh"] }),
    ],
  },
  {
    id: "sumsel", daerah: "Sumatra Selatan", bentuk: geo("sumsel"),
    langkah: [
      L([1900, 1], "belanda", { catatan: "Kilang minyak Plaju dan Sungai Gerong di dekat Palembang menjadi salah satu sasaran utama Jepang pada 1942." }),
      L([1942, 2, 20], "jepang"),
      L([1945, 9], "republik"),
      L([1949, 1, 15], "gerilya"),
      RIS,
    ],
  },
  {
    id: "babel", daerah: "Bangka-Belitung", bentuk: geo("babel"),
    langkah: [
      L([1900, 1], "belanda"),
      L([1942, 2, 20], "jepang"),
      L([1945, 10], "sekutu"),
      L([1946, 7], "nica", { catatan: "Setelah Agresi Militer II, Sukarno, Hatta, dan pemimpin Republik lain diasingkan ke Muntok dan Menumbing di Bangka." }),
      RIS,
    ],
  },
  {
    id: "bengkulu", daerah: "Bengkulu", bentuk: geo("bengkulu"),
    langkah: [L([1900, 1], "belanda"), L([1942, 3, 20], "jepang"), L([1945, 9], "republik"), L([1949, 1, 15], "gerilya"), RIS],
  },
  {
    id: "lampung", daerah: "Lampung", bentuk: geo("lampung"),
    langkah: [L([1900, 1], "belanda"), L([1942, 3, 10], "jepang"), L([1945, 9], "republik"), L([1949, 1, 15], "gerilya"), RIS],
  },

  // Jawa
  {
    id: "banten", daerah: "Banten", bentuk: geo("banten"),
    langkah: [
      L([1900, 1], "belanda"),
      L([1942, 3, 3], "jepang"),
      L([1945, 9], "republik", { catatan: "Banten tetap dipegang Republik sampai Agresi Militer II, termasuk setelah Perjanjian Renville." }),
      L([1948, 12, 31], "gerilya"),
      RIS,
    ],
  },
  {
    id: "jakarta", daerah: "Batavia/Jakarta", bentuk: geo("jakarta"),
    langkah: [
      L([1900, 1], "belanda"),
      L([1942, 3, 5], "jepang"),
      L([1945, 9], "republik", { catatan: "Proklamasi dibacakan di Jalan Pegangsaan Timur 56. Rapat raksasa di Lapangan Ikada digelar pada 19 September 1945." }),
      L([1945, 10], "sekutu", { kabar: "Pasukan Inggris mendarat di Jakarta", catatan: "Pasukan Inggris tiba pada akhir September 1945, disusul NICA. Pemerintah Republik pindah ke Yogyakarta pada Januari 1946." }),
      L([1946, 12], "nica"),
      RIS,
    ],
  },
  {
    id: "jabar", daerah: "Jawa Barat", bentuk: geo("jabar"),
    langkah: [
      L([1900, 1], "belanda", { nama: "Hindia Belanda", label: [-6.95, 107.6] }),
      L([1942, 3, 8], "jepang"),
      L([1945, 9], "republik"),
      L([1947, 8, 5], "nica", { kabar: "Agresi Militer I: Belanda merebut Jawa Barat", label: [-6.95, 107.6], nama: "Belanda (NICA)" }),
      L([1948, 2], "federal", { nama: "Negara Pasundan", label: [-6.95, 107.6], catatan: "Negara Pasundan dibentuk Belanda pada Februari 1948. Divisi Siliwangi sudah hijrah ke Jawa Tengah sesuai Perjanjian Renville." }),
      L([1949, 8, 7], "di", { sel: DI_JABAR, kabar: "Kartosuwiryo memproklamasikan Negara Islam Indonesia di Tasikmalaya", catatan: "Divisi Siliwangi yang hijrah meninggalkan kekosongan; pasukan Kartosuwiryo menguasai pegunungan Priangan dan memproklamasikan NII pada 7 Agustus 1949." }),
      L([1949, 12], "ris", { kecuali: DI_JABAR }),
      L(NKRI, "ri", { kecuali: DI_JABAR }),
      L([1962, 6, 4], "ri", { sel: DI_JABAR, kabar: "Kartosuwiryo tertangkap di Gunung Geber; DI/TII Jawa Barat berakhir" }),
    ],
  },
  {
    id: "jateng-barat", daerah: "Banyumas dan Tegal", bentuk: jateng.sini,
    langkah: [L([1900, 1], "belanda"), L([1942, 3, 9], "jepang"), L([1945, 9], "republik"), L([1947, 8, 5], "nica"), RIS],
  },
  {
    id: "jateng-pesisir", daerah: "Pesisir Pekalongan–Semarang", bentuk: jatengPesisir.sini,
    langkah: [
      L([1900, 1], "belanda"),
      L([1942, 3, 6], "jepang"),
      L([1945, 9], "republik"),
      L([1947, 8, 5], "nica"),
      RIS,
    ],
  },
  {
    id: "jateng-tengah", daerah: "Jawa Tengah", bentuk: jatengUtara.sana,
    langkah: [
      L([1900, 1], "belanda"),
      L([1942, 3, 7], "jepang", { label: [-7.35, 110.1] }),
      L([1945, 9], "republik", { label: [-7.35, 110.1], kabar: "Republik Indonesia menegakkan pemerintahannya di Jawa dan Sumatra" }),
      L([1948, 12, 31], "gerilya", { label: [-7.35, 110.1] }),
      L([1949, 12], "ris", { label: [-7.35, 110.1], kabar: "Pengakuan kedaulatan: lahir Republik Indonesia Serikat" }),
    ],
  },
  {
    id: "jateng-timurlaut", daerah: "Kudus, Pati, dan Rembang", bentuk: jatengPesisir.sana,
    langkah: [L([1900, 1], "belanda"), L([1942, 3, 3], "jepang"), L([1945, 9], "republik"), L([1948, 12, 31], "gerilya"), RIS],
  },
  {
    id: "yogya", daerah: "Yogyakarta", bentuk: geo("yogya"),
    langkah: [
      L([1900, 1], "lokal", { nama: "Kesultanan Yogyakarta", warna: "#ec9a5c", grup: "yogyakarta", chip: "Kerajaan di bawah Hindia Belanda", p: 0.65 }),
      L([1942, 3, 7], "jepang", { catatan: "Jepang memerintah Yogyakarta sebagai Kooti (daerah kerajaan) dan tetap mengakui Sultan Hamengkubuwono IX." }),
      L([1945, 9], "republik", { catatan: "Pada 5 September 1945 Hamengkubuwono IX dan Paku Alam VIII menyatakan Yogyakarta bagian dari Republik. Sejak Januari 1946 Yogyakarta menjadi ibu kota." }),
      L([1948, 12, 19], "gerilya", { kabar: "Agresi Militer II: Yogyakarta jatuh, Sukarno dan Hatta ditawan" }),
      L([1949, 7], "republik", { kabar: "Belanda keluar dari Yogyakarta; pemerintah Republik kembali" }),
      RIS,
    ],
  },
  {
    id: "jatim-barat", daerah: "Kediri dan Madiun", bentuk: jatim.sini,
    langkah: [L([1900, 1], "belanda"), L([1942, 3, 8], "jepang"), L([1945, 9], "republik"), L([1948, 12, 31], "gerilya"), RIS],
  },
  {
    id: "jatim-timur", daerah: "Jawa Timur bagian timur dan Madura", bentuk: jatim.sana,
    langkah: [
      L([1900, 1], "belanda"),
      L([1942, 3, 9], "jepang"),
      L([1945, 9], "republik"),
      L([1947, 8, 5], "nica", { kabar: "Agresi Militer I: Belanda merebut Malang, Besuki, dan Madura" }),
      L([1948, 2], "federal", { nama: "Negara Madura dan Jawa Timur", label: [-7.75, 113.3], catatan: "Negara Madura dibentuk Februari 1948 dan Negara Jawa Timur November 1948." }),
      RIS,
    ],
  },

  // Bali dan Nusa Tenggara
  {
    id: "bali", daerah: "Bali", bentuk: geo("bali"),
    langkah: [
      L([1900, 1], "lokal", { nama: "Kerajaan-kerajaan Bali", warna: "#c0643f", grup: "klungkung", chip: "Kerajaan", p: 0.6,
        catatan: "Buleleng dan Jembrana sudah dikuasai Belanda sejak 1849, tetapi Badung, Tabanan, dan Klungkung masih merdeka." }),
      L([1908, 5], "belanda", { kabar: "Puputan Klungkung: seluruh Bali dikuasai Belanda" }),
      L([1942, 2, 22], "jepang"),
      L([1945, 9], "republik", { p: 0.6, catatan: "Republik menunjuk I Gusti Ketut Pudja sebagai gubernur Sunda Kecil, tetapi tentara Jepang masih berjaga sampai Belanda datang." }),
      L([1946, 3], "nica", { kabar: "Belanda mendarat kembali di Bali" }),
      L([1946, 12], "federal", { nama: "Negara Indonesia Timur (Bali)" }),
      RIS,
    ],
  },
  {
    id: "ntb", daerah: "Nusa Tenggara Barat", bentuk: geo("ntb"),
    langkah: [L([1900, 1], "belanda"), L([1942, 5], "jepang"), L([1945, 10], "sekutu"), L([1946, 3], "nica"), L([1946, 12], "federal", { nama: "Negara Indonesia Timur (Nusa Tenggara)" }), RIS],
  },
  {
    id: "ntt", daerah: "Nusa Tenggara Timur", bentuk: geo("ntt"),
    langkah: [L([1900, 1], "belanda"), L([1942, 2, 23], "jepang"), L([1945, 9], "sekutu"), L([1946, 3], "nica"), L([1946, 12], "federal", { nama: "Negara Indonesia Timur (Timor)" }), RIS],
  },
  {
    id: "timor", daerah: "Timor Portugis", bentuk: geo("timor"),
    langkah: [
      L([1900, 1], "portugis", { label: [-8.8, 125.9] }),
      L([1911, 12], "manufahi", { sel: MANUFAHI_1911, label: [-8.95, 125.65], kabar: "Perang Manufahi: Dom Boaventura memimpin perlawanan terhadap pajak Portugal" }),
      L([1912, 2], "manufahi", { sel: MANUFAHI_MELUAS }),
      L([1912, 6], "portugis", { sel: MANUFAHI_MELUAS }),
      L([1912, 8, 20], "portugis", { sel: MANUFAHI_1911, kabar: "Benteng terakhir Manufahi jatuh; Dom Boaventura ditangkap", catatan: "Setelah perang, Portugal menata ulang kerajaan-kerajaan di selatan dan memperluas perkebunan kopi di daerah yang memberontak." }),
      L([1914, 6], "portugis", { label: [-8.8, 125.9], kabar: "Arbitrase Den Haag menetapkan perbatasan Timor; Maucatar menjadi milik Belanda" }),
      L([1942, 2, 22], "jepang", { sel: ["Dili", "Liquiçá", "Maubara"], catatan: "Jepang mendarat di Dili pada 20 Februari 1942. Pasukan komando Australia bergerilya di pegunungan Timor sampai awal 1943." }),
      L([1942, 2, 23], "gerilya-timor", { sel: GERILYA_TIMOR, label: [-8.95, 125.5] }),
      L([1942, 3, 15], "jepang", { sel: ["Oecusse", "Batugade"] }),
      L([1942, 8, 31], "jepang", { sel: SERANGAN_AGUSTUS, kabar: "Serangan Jepang Agustus 1942: gerilyawan terdesak ke selatan dan timur" }),
      L([1942, 10, 15], "gerilya-timor", { sel: ["Laclubar", "Barique"] }),
      L([1943, 1, 10], "jepang", { kabar: "Kompi 2/4 dievakuasi; seluruh Timor dikuasai Jepang" }),
      L([1945, 9], "portugis", { label: [-8.8, 125.9] }),
      L([1959, 6], "portugis", { label: [-8.8, 125.9], kabar: "Pemberontakan Viqueque ditumpas; para tahanan dibuang ke Afrika" }),
    ],
  },

  // Kalimantan
  {
    id: "kalbar", daerah: "Kalimantan Barat", bentuk: geo("kalbar"),
    langkah: [L([1900, 1], "belanda"), L([1942, 2, 15], "jepang"), L([1945, 10], "sekutu"), L([1946, 7], "nica"), L([1947, 5], "federal", { nama: "Daerah Istimewa Kalimantan Barat" }), RIS],
  },
  {
    id: "kalteng", daerah: "Kalimantan Tengah", bentuk: geo("kalteng"),
    langkah: [
      L([1900, 1], "belanda", { nama: "Hindia Belanda", label: [-1.6, 113.5] }),
      L([1942, 3, 8], "jepang", { nama: "Pendudukan Jepang", label: [-1.6, 113.5] }),
      L([1945, 10], "sekutu"),
      L([1946, 7], "nica", { nama: "Belanda (NICA)", label: [-1.6, 113.5] }),
      L([1947, 5], "federal", { nama: "Negara bagian Kalimantan" }),
      L([1949, 12], "ris", { label: [-1.6, 113.5] }),
    ],
  },
  {
    id: "kalsel", daerah: "Kalimantan Selatan", bentuk: geo("kalsel"),
    langkah: [
      L([1900, 1], "belanda"),
      L([1942, 2, 10], "jepang"),
      L([1945, 10], "sekutu"),
      L([1946, 7], "nica", { catatan: "ALRI Divisi IV di bawah Hassan Basry bergerilya melawan Belanda di pedalaman Kalimantan Selatan dan memproklamasikan wilayahnya sebagai bagian Republik pada Mei 1949." }),
      L([1948, 1], "federal", { nama: "Negara bagian Banjar" }),
      RIS,
      L(NKRI, "ri"),
      L([1950, 10, 1], "di", { sel: ["Kandangan", "Barabai", "Amuntai", "Tanjung", "Rantau"], nama: "Gerombolan Ibnu Hadjar (DI/TII)", catatan: "Ibnu Hadjar, bekas perwira ALRI Divisi IV, memberontak sejak Oktober 1950 (perkiraan) dan kemudian bergabung dengan DI/TII. Ia menyerah pada Juli 1963." }),
      L([1963, 7, 1], "ri", { sel: ["Kandangan", "Barabai", "Amuntai", "Tanjung", "Rantau"] }),
    ],
  },
  {
    id: "kaltim", daerah: "Kalimantan Timur", bentuk: geo("kaltim"),
    langkah: [
      L([1900, 1], "belanda", { catatan: "Ladang minyak Tarakan dan Balikpapan menjadikan Kalimantan Timur sasaran pertama Jepang." }),
      L([1942, 1, 25], "jepang"),
      L([1945, 7, 21], "sekutu", { kabar: "Australia menguasai Balikpapan dan pesisir Kalimantan Timur", p: 0.65, catatan: "Pasukan Australia mendarat di Tarakan (Mei 1945) dan Balikpapan (Juli 1945). Pedalaman masih dipegang Jepang sampai menyerah." }),
      L([1946, 7], "nica"),
      L([1947, 8], "federal", { nama: "Federasi Kalimantan Timur" }),
      RIS,
    ],
  },

  // Sulawesi
  {
    id: "sulut", daerah: "Sulawesi Utara", bentuk: geo("sulut"),
    langkah: [L([1900, 1], "belanda"), L([1942, 1, 16], "jepang"), L([1945, 10], "sekutu"), L([1946, 7], "nica"), L([1946, 12], "federal", { nama: "Negara Indonesia Timur (Sulawesi Utara)" }), RIS, L(NKRI, "ri"),
      L([1958, 2, 17], "permesta", { label: [1.25, 124.85], kabar: "Permesta di Sulawesi Utara bergabung dengan PRRI" }),
      L([1958, 6, 26], "ri", { sel: ["Manado", "Bitung", "Tahuna", "Talaud"], kabar: "Operasi Merdeka: APRI merebut Manado" }),
      L([1958, 7, 16], "ri", { sel: ["Tomohon", "Amurang"] }),
      L([1961, 4, 14], "ri", { sel: ["Ratahan", "Kotamobagu", "Boroko", "Bolaang Uki"], kabar: "Pasukan Permesta menyerah" })],
  },
  {
    id: "gorontalo", daerah: "Gorontalo", bentuk: geo("gorontalo"),
    langkah: [
      L([1900, 1], "belanda"),
      L([1942, 1, 23], "lokal", { nama: "Gorontalo (proklamasi Nani Wartabone)", warna: "#cf3b3b", chip: "Pemerintahan rakyat", p: 0.7, kabar: "Nani Wartabone memproklamasikan kemerdekaan Gorontalo",
        catatan: "Pada 23 Januari 1942, ketika Belanda bersiap mundur, Nani Wartabone dan para pemuda menangkap pejabat Belanda dan mengibarkan Merah Putih. Jepang tiba sebulan kemudian." }),
      L([1942, 2, 26], "jepang"),
      L([1945, 10], "sekutu"),
      L([1946, 7], "nica"),
      L([1946, 12], "federal", { nama: "Negara Indonesia Timur (Gorontalo)" }),
      RIS,
      L(NKRI, "ri"),
      L([1958, 2, 17], "permesta", { catatan: "Nani Wartabone memimpin perlawanan rakyat Gorontalo terhadap Permesta sampai APRI tiba." }),
      L([1958, 5, 15], "ri"),
    ],
  },
  {
    id: "sulteng", daerah: "Sulawesi Tengah", bentuk: geo("sulteng"),
    langkah: [L([1900, 1], "belanda"), L([1942, 3, 20], "jepang"), L([1945, 10], "sekutu"), L([1946, 7], "nica"), L([1946, 12], "federal", { nama: "Negara Indonesia Timur (Sulawesi Tengah)" }), RIS, L(NKRI, "ri"),
      L([1958, 2, 17], "permesta", { sel: ["Palu", "Donggala", "Parigi", "Poso", "Tentena", "Toli-Toli", "Buol"] }),
      L([1958, 4, 20], "ri", { sel: ["Palu", "Donggala", "Parigi"] }),
      L([1958, 6, 1], "ri", { sel: ["Poso", "Tentena", "Toli-Toli", "Buol"] })],
  },
  {
    id: "sulbar", daerah: "Sulawesi Barat", bentuk: geo("sulbar"),
    langkah: [L([1900, 1], "belanda"), L([1942, 2, 28], "jepang"), L([1945, 9], "sekutu"), L([1946, 7], "nica"), L([1946, 12], "federal", { nama: "Negara Indonesia Timur (Mandar)" }), RIS],
  },
  {
    id: "sulsel", daerah: "Sulawesi Selatan", bentuk: geo("sulsel"),
    langkah: [
      L([1900, 1], "lokal", { nama: "Bone dan Gowa", warna: "#b0573a", grup: "bone", chip: "Kerajaan", p: 0.6,
        catatan: "Bone dan Gowa masih memerintah sendiri walau terikat perjanjian dengan Belanda." }),
      L([1905, 8], "belanda", { kabar: "Ekspedisi Belanda menaklukkan Bone" }),
      L([1942, 2, 20], "jepang"),
      L([1945, 9], "sekutu", { nama: "Pasukan Sekutu (Australia)", label: [-4.0, 120.0], catatan: "Pasukan Australia tiba di Makassar pada September 1945 untuk menerima penyerahan Jepang, disusul pejabat NICA." }),
      L([1946, 7], "nica", { nama: "Belanda (NICA)", label: [-4.0, 120.0] }),
      L([1946, 12], "federal", { nama: "Negara Indonesia Timur", label: [-4.0, 120.0], catatan: "NIT dibentuk dalam Konferensi Denpasar, Desember 1946, dengan Makassar sebagai ibu kota. Pada bulan yang sama pasukan Westerling memulai operasi kontra-gerilya di Sulawesi Selatan." }),
      RIS,
      L(NKRI, "ri", { label: [-4.0, 120.0] }),
      L([1951, 7, 1], "di", { sel: DI_SULSEL, kabar: "Kahar Muzakkar dan pasukannya masuk hutan Sulawesi Selatan", catatan: "Kahar Muzakkar menolak cara penyaluran bekas gerilyawan ke dalam APRIS dan masuk hutan pada pertengahan 1951 (tanggal di sini perkiraan). Pada Januari 1953 ia bergabung dengan DI/TII." }),
      L([1965, 2, 3], "ri", { sel: DI_SULSEL, kabar: "Kahar Muzakkar tewas; DI/TII Sulawesi Selatan berakhir" }),
    ],
  },
  {
    id: "sultra", daerah: "Sulawesi Tenggara", bentuk: geo("sultra"),
    langkah: [L([1900, 1], "belanda"), L([1942, 2, 5], "jepang"), L([1945, 10], "sekutu"), L([1946, 7], "nica"), L([1946, 12], "federal", { nama: "Negara Indonesia Timur (Sulawesi Tenggara)" }), RIS, L(NKRI, "ri"),
      L([1953, 1, 20], "di", { sel: ["Kolaka", "Lasusua", "Rumbia"] }), L([1965, 2, 3], "ri", { sel: ["Kolaka", "Lasusua", "Rumbia"] })],
  },

  // Maluku dan Papua
  {
    id: "maluku", daerah: "Maluku", bentuk: geo("maluku"),
    langkah: [L([1900, 1], "belanda"), L([1942, 2, 20], "jepang", { kecuali: MALUKU_SELATAN }),
      L([1942, 8, 1], "jepang", { sel: MALUKU_SELATAN, kabar: "Jepang menduduki Kepulauan Kei, Aru, dan Tanimbar",
        catatan: "Pasukan Pangkalan Khusus ke-24 dari Ambon mendarat di Kei, Aru, Tanimbar, dan Babar sekitar 30 Juli 1942; detasemen kecil KNIL hanya melawan sebentar. Tanggal untuk Kisar dan Wetar adalah perkiraan." }),
      L([1945, 10], "sekutu"), L([1946, 7], "nica"), L([1946, 12], "federal", { nama: "Negara Indonesia Timur (Maluku Selatan)" }), RIS,
      L([1950, 4, 25], "rms", { sel: RMS_SEL, label: [-3.2, 129.0], kabar: "Republik Maluku Selatan diproklamasikan di Ambon" }),
      L([1950, 7, 15], "ri", { sel: ["Namlea"] }),
      L(NKRI, "ri", { kecuali: RMS_SEL }),
      L([1950, 11, 3], "ri", { sel: ["Ambon", "Piru", "Banda"], kabar: "APRIS merebut kota Ambon; Letkol Slamet Riyadi gugur" }),
      L([1950, 12, 1], "rms", { sel: ["Masohi", "Bula"], nama: "Gerilya RMS", p: 0.4 }),
      L([1963, 12, 2], "ri", { sel: ["Masohi", "Bula"], catatan: "Soumokil tertangkap di Seram pada 2 Desember 1963." })],
  },
  {
    id: "malut", daerah: "Maluku Utara", bentuk: geo("malut"),
    langkah: [L([1900, 1], "belanda"), L([1942, 4, 20], "jepang", { catatan: "Detasemen Ekspedisi N mendarat di Ternate pada 7 April 1942 dan di Jailolo sehari kemudian. Tanggal pulau-pulau lain adalah perkiraan." }), L([1945, 10], "sekutu"), L([1946, 7], "nica"), L([1946, 12], "federal", { nama: "Negara Indonesia Timur (Maluku Utara)" }), RIS, L(NKRI, "ri"),
      L([1958, 4, 10], "permesta", { sel: ["Morotai", "Jailolo"], catatan: "Pasukan Permesta merebut lapangan terbang Morotai dan Jailolo pada April 1958 (tanggal perkiraan)." }),
      L([1958, 5, 20], "ri", { sel: ["Morotai", "Jailolo"] })],
  },
  // Semenanjung dan Kalimantan Utara (konteks)
  {
    id: "malaya-utara", daerah: "Malaya bagian utara", bentuk: malayaUtara.sini,
    langkah: [L([1900, 1], "inggris"), L([1941, 12, 20], "jepang"), L([1945, 9], "inggris"), L([1957, 8, 31], "malaya"), L([1963, 9, 16], "malaysia")],
  },
  {
    id: "malaya-tengah", daerah: "Malaya bagian tengah", bentuk: malayaTengah.sini,
    langkah: [L([1900, 1], "inggris", { nama: "Malaya (Inggris)", label: [3.8, 101.9] }), L([1942, 1, 11], "jepang"), L([1945, 9], "inggris", { nama: "Malaya (Inggris)", label: [3.8, 101.9] }), L([1957, 8, 31], "malaya", { label: [3.8, 101.9], kabar: "Persekutuan Tanah Melayu merdeka" }), L([1963, 9, 16], "malaysia", { label: [3.8, 101.9], kabar: "Malaysia dibentuk; Indonesia melancarkan Konfrontasi" })],
  },
  {
    id: "malaya-selatan", daerah: "Johor", bentuk: malayaTengah.sana,
    langkah: [L([1900, 1], "inggris"), L([1942, 1, 31], "jepang"), L([1945, 9], "inggris"), L([1957, 8, 31], "malaya"), L([1963, 9, 16], "malaysia")],
  },
  {
    id: "singapura", daerah: "Singapura", bentuk: geo("singapura"),
    langkah: [L([1900, 1], "inggris"), L([1942, 2, 15], "jepang"), L([1945, 9], "inggris"), L([1963, 9, 16], "malaysia"), L([1965, 8, 9], "singapura", { kabar: "Singapura keluar dari Malaysia dan merdeka" })],
  },
  {
    id: "sarawak", daerah: "Sarawak", bentuk: geo("sarawak"),
    langkah: [L([1900, 1], "inggris"), L([1941, 12, 25], "jepang"), L([1945, 9], "inggris"), L([1962, 12, 8], "tnku", { sel: ["Limbang"] }), L([1962, 12, 12], "inggris", { sel: ["Limbang"] }), L([1963, 9, 16], "malaysia")],
  },
  { id: "brunei", daerah: "Brunei", bentuk: geo("brunei"), langkah: [L([1900, 1], "inggris"), L([1941, 12, 22], "jepang"), L([1945, 6], "sekutu"), L([1945, 10], "inggris"), L([1962, 12, 8], "tnku", { kabar: "Pemberontakan Brunei: TNKU menyerang Brunei, Seria, dan Limbang" }), L([1962, 12, 17], "inggris")] },
  { id: "sabah", daerah: "Borneo Utara", bentuk: geo("sabah"), langkah: [L([1900, 1], "inggris"), L([1942, 1, 19], "jepang"), L([1945, 9], "inggris"), L([1963, 9, 16], "malaysia")] },

  // Kantong kota (digambar di atas provinsi)
  {
    id: "kota-medan", daerah: "Medan", bentuk: kotak(3.59, 98.67, 0.22),
    langkah: [L([1945, 10], "sekutu", { kabar: "Sekutu mendarat di Medan" }), L([1946, 12], "nica"), L([1947, 8, 5], "nica", { p: 0 })],
  },
  {
    id: "kota-padang", daerah: "Padang", bentuk: kotak(-0.95, 100.36, 0.22),
    langkah: [L([1945, 10], "sekutu"), L([1946, 12], "nica"), L([1947, 8, 5], "nica", { p: 0 })],
  },
  {
    id: "kota-padang-luas", daerah: "Padang dan sekitarnya", bentuk: kotak(-0.85, 100.4, 0.45),
    langkah: [L([1947, 8, 5], "nica"), L([1948, 12, 21], "nica", { p: 0 })],
  },
  {
    id: "kota-palembang", daerah: "Palembang", bentuk: kotak(-2.99, 104.76, 0.28),
    langkah: [L([1945, 10], "sekutu"), L([1946, 12], "nica"), L([1947, 8, 5], "nica", { p: 0 })],
  },
  {
    id: "kota-palembang-luas", daerah: "Palembang dan ladang minyak", bentuk: kotak(-3.1, 104.4, 0.7),
    langkah: [
      L([1947, 8, 5], "nica", { kabar: "Agresi Militer I: Belanda merebut ladang minyak Palembang" }),
      L([1948, 9], "federal", { nama: "Negara Sumatera Selatan" }),
      L([1949, 12], "federal", { p: 0 }),
    ],
  },
  {
    id: "kota-bandung", daerah: "Bandung", bentuk: kotak(-6.91, 107.61, 0.18),
    langkah: [L([1945, 10], "sekutu"), L([1946, 3], "sekutu", { kabar: "Bandung Lautan Api: pejuang membakar Bandung selatan" }), L([1946, 12], "nica"), L([1947, 8, 5], "nica", { p: 0 })],
  },
  {
    id: "kota-bogor", daerah: "Bogor", bentuk: kotak(-6.6, 106.8, 0.12),
    langkah: [L([1945, 12], "sekutu"), L([1946, 12], "nica"), L([1947, 8, 5], "nica", { p: 0 })],
  },
  {
    id: "kota-semarang", daerah: "Semarang", bentuk: kotak(-6.99, 110.42, 0.18),
    langkah: [L([1945, 10], "sekutu", { kabar: "Pertempuran Lima Hari di Semarang" }), L([1946, 6], "nica"), L([1947, 8, 5], "nica", { p: 0 })],
  },
  {
    id: "kota-surabaya", daerah: "Surabaya", bentuk: kotak(-7.26, 112.74, 0.22),
    langkah: [L([1945, 11], "sekutu", { kabar: "Pertempuran Surabaya: Inggris merebut kota" }), L([1946, 12], "nica"), L([1947, 8, 5], "nica", { p: 0 })],
  },
  {
    id: "morotai", daerah: "Morotai", bentuk: kotak(2.35, 128.45, 0.3),
    langkah: [L([1944, 9, 15], "sekutu"), L([1945, 10], "sekutu", { p: 0 })],
  },
  {
    id: "kota-tarakan", daerah: "Tarakan", bentuk: kotak(3.33, 117.58, 0.2),
    langkah: [L([1945, 6, 24], "sekutu", { kabar: "Tarakan dikuasai Australia" }), L([1946, 7], "sekutu", { p: 0 })],
  },
];

/*
 * Perebutan yang meluas dari titik pendaratan: kunci "zona@tahun-bulan[-hari]" langkah tujuan.
 * Nilai: titik asal, dan (opsional) lama perluasan dalam hari sebelum tanggal itu (bawaan 31).
 * Warna baru mulai menyebar saat pasukan mendarat; pada tanggal tujuan seluruh zona sudah berganti.
 */
const BAWAAN_TITIK: Record<string, Titik> = {
  kotaBharu: [6.13, 102.24], miri: [4.4, 114.0], tarakan: [3.3, 117.6], manado: [1.49, 124.84], kendari: [-3.97, 122.51],
  balikpapan: [-1.27, 116.83], kuching: [1.55, 110.35], makassar: [-5.14, 119.42], ambon: [-3.7, 128.17], palembang: [-2.99, 104.76],
  muntok: [-2.06, 105.17], sanur: [-8.68, 115.26], kupang: [-10.17, 123.6], dili: [-8.55, 125.58], merak: [-5.95, 106.05],
  eretan: [-6.31, 108.04], kragan: [-6.66, 111.45], kutaraja: [5.55, 95.32], tanjungTiram: [3.22, 99.55], hollandia: [-2.53, 140.7],
  jakarta: [-6.2, 106.84], surabaya: [-7.25, 112.75], semarang: [-6.99, 110.42], medan: [3.59, 98.67], maguwo: [-7.79, 110.43],
  bukittinggi: [-0.3, 100.37], cirebon: [-6.73, 108.55], tegal: [-6.87, 109.14], padang: [-0.95, 100.36], blora: [-6.97, 111.42],
};
const T = BAWAAN_TITIK;
const SAPU: Record<string, Titik | [Titik, number]> = {
  // Serbuan Jepang 1941–1942 (lama = hari sejak pendaratan)
  "malaya-utara@1941-12-20": [T.kotaBharu!, 12], "malaya-tengah@1942-1-11": [[4.6, 101.0], 20], "malaya-selatan@1942-1-31": [[2.7, 102.4], 19],
  "singapura@1942-2-15": [[1.43, 103.7], 7],
  "sarawak@1941-12-25": [T.miri!, 9], "brunei@1941-12-22": [T.miri!, 6], "sabah@1942-1-19": [[5.3, 115.2], 18],
  "kaltim@1942-1-25": [T.tarakan!, 14], "kalsel@1942-2-10": [T.balikpapan!, 14], "kalteng@1942-3-8": [[-3.3, 114.6], 24], "kalbar@1942-2-15": [T.kuching!, 22],
  "sulut@1942-1-16": [T.manado!, 5], "gorontalo@1942-2-26": [[0.54, 123.06], 4], "sultra@1942-2-5": [T.kendari!, 12],
  "sulsel@1942-2-20": [T.makassar!, 11], "sulbar@1942-2-28": [[-3.5, 119.0], 16], "sulteng@1942-3-20": [[0.0, 121.5], 38],
  "maluku@1942-2-20": [T.ambon!, 21], "maluku@1942-8-1": [[-6.6, 131.6], 2], "malut@1942-4-20": [[0.79, 127.38], 13],
  "bali@1942-2-22": [T.sanur!, 3], "ntt@1942-2-23": [T.kupang!, 3], "timor@1942-2-22": [T.dili!, 2], "timor@1942-8-31": [T.dili!, 22], "ntb@1942-5": [[-8.58, 116.1], 62],
  "sumsel@1942-2-20": [T.palembang!, 6], "babel@1942-2-20": [T.muntok!, 5], "kepri@1942-2-20": [[1.1, 104.0], 10],
  "banten@1942-3-3": [T.merak!, 2], "jakarta@1942-3-5": [[-6.1, 106.4], 2], "jabar@1942-3-8": [T.eretan!, 7],
  "jateng-barat@1942-3-9": [[-7.71, 110.0], 3], "jateng-pesisir@1942-3-6": [T.kragan!, 5], "jateng-tengah@1942-3-7": [T.blora!, 5],
  "jateng-timurlaut@1942-3-3": [T.kragan!, 2], "yogya@1942-3-7": [[-7.6, 110.6], 2],
  "jatim-barat@1942-3-8": [[-7.15, 111.88], 5], "jatim-timur@1942-3-9": [[-7.47, 112.43], 4],
  "aceh@1942-3-20": [T.kutaraja!, 8], "sumut-timur@1942-3-14": [T.tanjungTiram!, 2], "sumut-barat@1942-3-28": [[2.9, 99.0], 14],
  "sumbar@1942-3-18": [[0.3, 100.2], 4], "riau@1942-3-20": [[0.5, 101.4], 8], "jambi@1942-3-5": [[-1.9, 104.0], 13],
  "bengkulu@1942-3-20": [[-3.2, 102.9], 15], "lampung@1942-3-10": [[-4.3, 105.0], 18],
    // Serangan balik Sekutu 1945 (Papua 1944 diatur per sel di PAPUA)
  "kaltim@1945-7-21": [T.balikpapan!, 20], "kota-tarakan@1945-6-24": [[3.29, 117.59], 54],
  // Proklamasi menyebar sejak 17 Agustus 1945
  "jateng-tengah@1945-9": [T.jakarta!, 15], "jatim-barat@1945-9": [[-7.25, 112.0], 15], "jatim-timur@1945-9": [T.surabaya!, 15], "jabar@1945-9": [T.jakarta!, 15],
  "banten@1945-9": [T.jakarta!, 15], "jateng-barat@1945-9": [[-7.4, 109.3], 15], "jateng-pesisir@1945-9": [T.semarang!, 15], "jateng-timurlaut@1945-9": [[-6.8, 111.0], 15],
  "sumbar@1945-9": [T.bukittinggi!, 15], "sumut-timur@1945-9": [T.medan!, 15], "aceh@1945-9": [T.kutaraja!, 15],
  // Agresi Militer I, 21 Juli – 5 Agustus 1947
  "jabar@1947-8-5": [T.jakarta!, 15], "jateng-barat@1947-8-5": [[-6.73, 108.6], 15], "jateng-pesisir@1947-8-5": [T.semarang!, 15], "jatim-timur@1947-8-5": [T.surabaya!, 15],
  "sumut-timur@1947-8-5": [T.medan!, 15], "kota-padang-luas@1947-8-5": [T.padang!, 15], "kota-palembang-luas@1947-8-5": [T.palembang!, 15],
  // Agresi Militer II, 19 Desember 1948 – pertengahan Januari 1949
  "yogya@1948-12-19": [T.maguwo!, 1], "jateng-tengah@1948-12-31": [T.semarang!, 12], "jatim-barat@1948-12-31": [[-7.6, 112.6], 12], "jateng-timurlaut@1948-12-31": [T.semarang!, 12],
  "banten@1948-12-31": [T.jakarta!, 12], "sumbar@1948-12-31": [T.padang!, 12], "sumut-barat@1948-12-31": [T.medan!, 12], "jambi@1948-12-31": [[-1.6, 103.6], 12],
  "riau@1949-1-15": [[0.53, 101.45], 27], "sumsel@1949-1-15": [T.palembang!, 27], "bengkulu@1949-1-15": [[-3.8, 102.27], 27], "lampung@1949-1-15": [[-5.43, 105.26], 27],
  // Yogyakarta kembali ke Republik, Juli 1949
  "yogya@1949-7": [-7.95, 110.6],
  // 1950–1965: RMS, PRRI, Permesta, TNKU
  "maluku@1950-11-3": [[-3.6, 128.1], 36],
  "riau@1958-3-14": [[0.46, 101.45], 2], "riau@1958-4-20": [[0.53, 101.45], 30],
  "sumbar@1958-4-17": [T.padang!, 1], "sumbar@1958-5-4": [T.padang!, 17], "sumut-barat@1958-4-20": [[2.02, 98.97], 8],
  "sulut@1958-6-26": [T.manado!, 5], "sulteng@1958-4-20": [[-0.68, 119.74], 6],
  "brunei@1962-12-8": [[4.89, 114.94], 1],
  // Filipina: serbuan Jepang 1941–1942
  "ph-cagayan@1941-12-31": [[18.36, 121.64], 21], "ph-ilocos@1941-12-28": [[17.57, 120.39], 18], "ph-luzon-tengah@1942-1-2": [[16.05, 120.33], 11],
  "ph-cordillera@1942-1-15": [[16.4, 120.6], 20], "ph-manila@1942-1-2": [[14.65, 121.05], 1], "ph-calabarzon@1942-1-2": [[14.0, 121.6], 9],
  "ph-bicol@1941-12-20": [[13.14, 123.75], 8], "ph-davao@1942-1-10": [[7.07, 125.61], 21], "ph-zamboanga@1942-3-2": [[6.9, 122.08], 2],
  "ph-moro@1942-5-3": [[6.05, 121.0], 40], "ph-mindanao-utara@1942-5-10": [[8.48, 124.65], 7], "ph-visayas-tengah@1942-4-10": [[10.3, 123.9], 3],
  "ph-visayas-barat@1942-4-20": [[10.7, 122.56], 6], "ph-visayas-timur@1942-5-25": [[11.24, 125.0], 5], "ph-mimaropa@1942-3-5": [[13.4, 121.18], 6],
  // Filipina: pembebasan 1944–1945
  "ph-visayas-timur@1944-12-31": [[11.0, 125.05], 72], "ph-luzon-tengah@1945-2-20": [[16.05, 120.33], 42], "ph-ilocos@1945-4-1": [[16.05, 120.33], 82],
  "ph-manila@1945-3-3": [[14.66, 121.0], 28], "kota-corregidor@1945-2-26": [[14.385, 120.575], 10], "ph-calabarzon@1945-4-30": [[14.3, 120.85], 60],
  "ph-bicol@1945-4-30": [[13.14, 123.75], 29], "ph-mimaropa@1945-3-31": [[12.35, 121.07], 106], "ph-visayas-barat@1945-4-15": [[10.7, 122.56], 28],
  "ph-visayas-tengah@1945-4-20": [[10.3, 123.9], 25], "ph-zamboanga@1945-3-31": [[6.9, 122.08], 21], "ph-moro@1945-5-31": [[7.2, 124.2], 45],
  "ph-davao@1945-6-10": [[7.2, 124.25], 54], "ph-mindanao-utara@1945-6-15": [[8.48, 124.65], 36], "ph-cagayan@1945-6-26": [[16.1, 121.0], 30],
  // Nugini timur: Australia 1914, Jepang 1942, Sekutu 1943–1945
  "png-britania-timur@1914-9-21": [[-4.35, 152.25], 10],
  "png-britania-timur@1942-1-23": [[-4.2, 152.17], 2], "png-irlandia@1942-1-23": [[-2.58, 150.8], 3], "png-britania-barat@1942-2-28": [[-6.3, 150.33], 20],
  "png-morobe@1942-3-8": [[-6.73, 147.0], 2], "png-bougainville@1942-7-31": [[-5.43, 154.67], 120], "png-manus@1942-4-8": [[-2.03, 147.27], 2],
  "png-madang@1942-12-31": [[-5.22, 145.8], 13], "png-sepik-timur@1942-12-31": [[-3.55, 143.63], 13], "png-sepik-barat@1943-1-31": [[-3.15, 142.35], 40],
  "png-oro@1942-8-13": [[-8.66, 148.4], 23], "png-oro@1943-1-22": [[-8.88, 147.74], 80],
  "png-morobe@1943-9-16": [[-6.73, 147.0], 5], "png-madang@1944-4-24": [[-5.8, 146.2], 110], "png-britania-barat@1944-4-30": [[-5.45, 148.43], 125],
  "png-manus@1944-3-25": [[-2.03, 147.4], 25], "png-sepik-barat@1944-6-15": [[-3.15, 142.35], 54], "png-sepik-timur@1945-5-11": [[-3.2, 143.0], 180],
  "png-bougainville@1943-11-1": [[-6.23, 155.05], 2],
  // Kepulauan Solomon
  "slb-tengah@1942-5-3": [[-9.1, 160.15], 2], "slb-guadalcanal@1942-7-6": [[-9.43, 160.06], 4], "slb-guadalcanal@1942-8-8": [[-9.42, 160.05], 1],
  "slb-barat@1942-7-31": [[-7.05, 155.85], 30], "slb-barat@1942-11-15": [[-8.33, 157.26], 30], "slb-barat@1943-6-30": [[-8.45, 157.3], 9],
  "slb-choiseul@1942-10-1": [[-7.1, 157.0], 30], "slb-isabel@1942-8-15": [[-7.95, 158.6], 30],
};

// ——— Papua: sel buatan tangan ———

const PEDALAMAN: Omit<Langkah, "dari" | "pihak"> = {
  nama: "Pedalaman Papua", warna: "#8f9a6e", grup: "papua-pedalaman", chip: "Belum dijangkau pemerintahan", p: 0.35,
  catatan: "Pegunungan dan rawa pedalaman Papua belum dijangkau pemerintahan kolonial. Lembah Baliem baru dilihat orang luar pada 1938, dan Jepang maupun Sekutu hanya mengirim patroli kecil ke sana.",
};
const NICA_PAPUA = L([1945, 10], "nica", { catatan: "Belanda mempertahankan Papua bagian barat di luar pengakuan kedaulatan 1949; statusnya diselesaikan kemudian." });
/** Nugini Belanda, UNTEA, lalu Indonesia: ditambahkan ke setiap sel Papua. */
const PAPUA_LANJUT = (pedalaman: boolean, nama: string): Langkah[] => [
  ...(pedalaman ? [] : [L([1949, 12, 27], "nng", nama === "Merauke" ? { label: [-7.7, 139.6] } : {})]),
  L([1962, 10, 1], "untea", { p: pedalaman ? 0.4 : undefined, label: nama === "Lembah Baliem" ? [-4.0, 138.4] : undefined, kabar: nama === "Hollandia" ? "UNTEA mengambil alih pemerintahan Papua bagian barat dari Belanda" : undefined }),
  L([1963, 5, 1], "ri", { p: pedalaman ? 0.45 : undefined, label: nama === "Lembah Baliem" ? [-4.0, 138.4] : undefined, kabar: nama === "Hollandia" ? "UNTEA menyerahkan Irian Barat kepada Indonesia" : undefined }),
];
const PESISIR_1900 = L([1900, 1], "belanda", { p: 0.5, catatan: "Kekuasaan Belanda di Papua hanya berupa pos-pos di pesisir; pedalaman belum dijangkau." });
const pedalaman = (label?: Titik) => [L([1900, 1], "lokal", { ...PEDALAMAN, label })];
/** Tanggal = pendaratan + 2 hari: warna mulai menyebar saat pasukan Ekspedisi N tiba (pasukanPapua42.ts). */
const dudukJepang = (dari: Tanggal, asal: Titik, lain: Omit<Langkah, "dari" | "pihak"> = {}) => L(dari, "jepang", { sapu: [asal, 2], ...lain });

const PAPUA: (Benih & { langkah: Langkah[] })[] = [
  // Kepala Burung
  { nama: "Raja Ampat", lat: -0.43, lng: 130.82, langkah: [PESISIR_1900, dudukJepang([1942, 4, 10], [-0.43, 130.82]), NICA_PAPUA] },
  { nama: "Sorong", lat: -0.88, lng: 131.25, langkah: [PESISIR_1900, dudukJepang([1942, 4, 6], [-0.88, 131.25]), NICA_PAPUA] },
  { nama: "Teminabuan", lat: -1.44, lng: 132.0, langkah: [PESISIR_1900, dudukJepang([1942, 4, 22], [-0.88, 131.25]), NICA_PAPUA] },
  {
    nama: "Sansapor", lat: -0.5, lng: 132.08, langkah: [
      PESISIR_1900, dudukJepang([1942, 4, 14], [-0.88, 131.25]),
      L([1944, 8, 3], "sekutu", { sapu: [[-0.5, 132.05], 4], catatan: "Divisi 6 AS mendarat di Tanjung Sansapor dan Mar pada 30 Juli 1944 tanpa perlawanan, lalu membangun lapangan terbang. Sisa pasukan Jepang di Kepala Burung dibiarkan terkepung sampai perang berakhir." }),
      NICA_PAPUA,
    ],
  },
  { nama: "Manokwari", lat: -0.86, lng: 134.06, langkah: [PESISIR_1900, dudukJepang([1942, 4, 14], [-0.86, 134.06]), NICA_PAPUA] },
  { nama: "Bintuni", lat: -2.1, lng: 133.5, langkah: [PESISIR_1900, dudukJepang([1942, 4, 4], [-2.55, 133.43]), NICA_PAPUA] },
  {
    nama: "Fakfak", lat: -2.92, lng: 132.3, langkah: [
      PESISIR_1900,
      dudukJepang([1942, 4, 3], [-2.92, 132.3], { kabar: "Jepang menduduki pesisir Papua, dimulai dari Fakfak" }),
      NICA_PAPUA,
    ],
  },
  { nama: "Kaimana", lat: -3.66, lng: 133.77, langkah: [PESISIR_1900, dudukJepang([1942, 4, 17], [-3.66, 133.77]), NICA_PAPUA] },
  { nama: "Wasior", lat: -2.7, lng: 134.5, langkah: [PESISIR_1900, dudukJepang([1942, 4, 26], [-0.86, 134.06]), NICA_PAPUA] },
  // Teluk Cenderawasih dan pesisir utara
  {
    nama: "Biak", lat: -1.18, lng: 136.08, langkah: [
      PESISIR_1900, dudukJepang([1942, 4, 22], [-1.18, 136.08]),
      L([1944, 7, 22], "sekutu", { sapu: [[-1.17, 136.23], 56], catatan: "Divisi 41 AS mendarat di Bosnik pada 27 Mei 1944. Perlawanan Resimen 222 di gua-gua Mokmer dan Ibdi baru padam pada akhir Juli. Noemfoor direbut 2–6 Juli 1944." }),
      NICA_PAPUA,
    ],
  },
  { nama: "Serui", lat: -1.88, lng: 136.24, langkah: [PESISIR_1900, dudukJepang([1942, 4, 19], [-1.88, 136.24]), NICA_PAPUA] },
  { nama: "Nabire", lat: -3.37, lng: 135.5, langkah: [PESISIR_1900, dudukJepang([1942, 4, 17], [-3.37, 135.5]), NICA_PAPUA] },
  {
    nama: "Sarmi", lat: -1.86, lng: 138.74, langkah: [
      PESISIR_1900, dudukJepang([1942, 4, 20], [-1.86, 138.74]),
      L([1944, 6, 25], "sekutu", { p: 0.6, sapu: [[-1.93, 139.0], 38], catatan: "Pasukan AS mendarat di Toem dan Wakde pada 17–18 Mei 1944 dan merebut Lone Tree Hill pada akhir Juni. Divisi 36 Jepang tetap bertahan di pedalaman Sarmi." }),
      NICA_PAPUA,
    ],
  },
  {
    nama: "Hollandia", lat: -2.53, lng: 140.7, langkah: [
      L([1900, 1], "belanda", { p: 0.5, catatan: "Hollandia (kini Jayapura) didirikan Belanda pada 1910 sebagai pos di Teluk Humboldt." }),
      dudukJepang([1942, 4, 21], [-2.53, 140.7]),
      L([1944, 4, 26], "sekutu", { sapu: [[-2.55, 140.5], 4], label: [-2.75, 139.9], nama: "Pasukan Sekutu", catatan: "Pasukan Amerika di bawah Jenderal MacArthur mendarat di Teluk Tanahmerah dan Teluk Humboldt pada 22 April 1944, lalu menjadikan Hollandia pangkalan besar." }),
      NICA_PAPUA,
    ],
  },
  {
    nama: "Arso", lat: -2.95, lng: 140.78, langkah: [
      PESISIR_1900, dudukJepang([1942, 5, 6], [-2.53, 140.7]),
      L([1944, 5, 10], "sekutu", { sapu: [[-2.6, 140.6], 14] }),
      NICA_PAPUA,
    ],
  },
  // Pedalaman
  { nama: "Mamberamo", lat: -2.6, lng: 137.9, langkah: pedalaman() },
  { nama: "Paniai", lat: -3.9, lng: 136.4, langkah: pedalaman() },
  { nama: "Lembah Baliem", lat: -4.1, lng: 138.95, langkah: pedalaman([-4.0, 138.4]) },
  { nama: "Pegunungan Bintang", lat: -4.9, lng: 140.6, langkah: pedalaman() },
  { nama: "Asmat", lat: -5.54, lng: 138.13, langkah: pedalaman() },
  // Pesisir selatan
  {
    nama: "Mimika", lat: -4.71, lng: 136.43, langkah: [
      PESISIR_1900,
      L([1943, 1, 1], "jepang", { sapu: [[-4.71, 136.43], 10], catatan: "Jepang menempatkan garnisun di Kokonao dan pesisir Mimika. Tanggal pastinya kurang jelas di sumber; di sini dipakai awal 1943 sebagai perkiraan." }),
      NICA_PAPUA,
    ],
  },
  { nama: "Mappi", lat: -6.53, lng: 139.32, langkah: [L([1900, 1], "belanda", { p: 0.5 })] },
  {
    nama: "Boven Digul", lat: -6.1, lng: 140.3, langkah: [
      L([1900, 1], "belanda", { p: 0.5, catatan: "Sejak 1927 Belanda membuang tokoh pergerakan ke kamp Tanah Merah di Boven Digul. Pada 1943 sebagian tahanan dipindahkan ke Australia." }),
    ],
  },
  {
    nama: "Merauke", lat: -8.49, lng: 140.4, langkah: [
      L([1900, 1], "belanda", {
        p: 0.5, label: [-7.7, 139.6], nama: "Hindia Belanda",
        catatan: "Merauke tidak pernah diduduki Jepang. Sepanjang perang kota ini menjadi pangkalan Belanda dan Australia, satu-satunya bagian Hindia Belanda yang tetap di tangan Belanda.",
      }),
    ],
  },
];

// ——— Pemecahan zona menjadi sel ———

/** Bagian bentuk di sisi garis a→b yang memuat titik `contoh`. */
function potongSisi(bentuk: Bentuk, a: Titik, b: Titik, contoh: Titik): Bentuk {
  const arah = Math.sign(sisi(contoh, a, b)) || 1;
  return bentuk.map((c) => potongCincin(c, a, b, arah)).filter((c) => c.length >= 3);
}

function luasCincin(c: Titik[]): number {
  let l = 0;
  for (let i = 0; i < c.length; i++) {
    const a = c[i]!;
    const b = c[(i + 1) % c.length]!;
    l += a[1] * b[0] - b[1] * a[0];
  }
  return Math.abs(l) / 2;
}

/** Sel Voronoi tiap benih di dalam bentuk (derajat mentah; cukup dekat khatulistiwa). */
function voronoi(bentuk: Bentuk, benih: Titik[]): Bentuk[] {
  return benih.map((p, i) => {
    let hasil = bentuk;
    for (let j = 0; j < benih.length && hasil.length > 0; j++) {
      if (j === i) continue;
      const q = benih[j]!;
      const m: Titik = [(p[0] + q[0]) / 2, (p[1] + q[1]) / 2];
      const n: Titik = [m[0] - (q[1] - p[1]), m[1] + (q[0] - p[0])];
      hasil = potongSisi(hasil, m, n, p);
    }
    return hasil.filter((c) => luasCincin(c) > 2e-4);
  });
}

function dalamCincin(lat: number, lng: number, c: Titik[]): boolean {
  let masuk = false;
  for (let i = 0, j = c.length - 1; i < c.length; j = i++) {
    const [ai, bi] = c[i]!;
    const [aj, bj] = c[j]!;
    if (ai > lat !== aj > lat && lng < ((bj - bi) * (lat - ai)) / (aj - ai) + bi) masuk = !masuk;
  }
  return masuk;
}

function jarakRuas(lat: number, lng: number, a: Titik, b: Titik): number {
  const dx = b[1] - a[1];
  const dy = b[0] - a[0];
  const pj = dx * dx + dy * dy;
  const t = pj > 0 ? Math.max(0, Math.min(1, ((lng - a[1]) * dx + (lat - a[0]) * dy) / pj)) : 0;
  return Math.hypot(lng - (a[1] + dx * t), lat - (a[0] + dy * t));
}

/** Jarak terdekat dan terjauh dari titik ke sel (bujur dikali cos lintang titik). */
function jarakSel(asal: Titik, bentuk: Bentuk): { dekat: number; jauh: number } {
  const k = Math.cos((asal[0] * Math.PI) / 180);
  let dekat = Infinity;
  let jauh = 0;
  for (const c of bentuk) {
    if (dalamCincin(asal[0], asal[1], c)) dekat = 0;
    for (const [lat, lng] of c) {
      const d = Math.hypot((lng - asal[1]) * k, lat - asal[0]);
      dekat = Math.min(dekat, d);
      jauh = Math.max(jauh, d);
    }
  }
  return { dekat: Number.isFinite(dekat) ? dekat : 0, jauh };
}

const PENYERBU: Partial<Record<Pihak, PihakPasukan[]>> = {
  jepang: ["jepang"],
  sekutu: ["amerika", "australia", "inggris"],
  nica: ["belanda"],
  gerilya: ["belanda"],
  australia: ["australia"],
  belanda: ["belanda"],
  republik: ["indonesia"],
  ri: ["indonesia"],
  rms: ["pemberontak"],
  di: ["pemberontak"],
  prri: ["pemberontak"],
  permesta: ["pemberontak"],
  tnku: ["pemberontak"],
};
/** Jarak (derajat) pasukan dari sel yang masih dihitung "tiba"; menutup pesisir yang terpangkas penyederhanaan peta. */
const TEPI_KONTAK = 0.12;
/** Pasukan yang tiba beberapa hari setelah tanggal langkah masih dihitung. */
const LEWAT_KONTAK = 7;

interface Sampel { t: number; lat: number; lng: number }

function sampelPasukan(pihak: PihakPasukan[], dari: number, sampai: number): Sampel[][] {
  const hasil: Sampel[][] = [];
  for (const u of PASUKAN_MERDEKA) {
    // kapal dan pesawat tidak merebut daratan; hanya pasukan yang mendarat
    if (!pihak.includes(u.pihak) || u.titik.length === 0 || u.jenis?.startsWith("kapal") || u.jenis?.startsWith("pesawat")) continue;
    const awal = Math.max(dari, u.titik[0]![0] * HARI);
    const akhir = Math.min(sampai, u.titik[u.titik.length - 1]![0] * HARI);
    const jejak: Sampel[] = [];
    for (let t = awal; t <= akhir + 1e-9; t += 0.25) {
      const k = keadaanPasukan(u, t / HARI);
      if (k) jejak.push({ t, lat: k.lat, lng: k.lng });
    }
    if (jejak.length) hasil.push(jejak);
  }
  return hasil;
}

/** Saat dan titik pertama pasukan menyentuh sel. */
function kontakSel(bentuk: Bentuk, jejak: Sampel[][]): Sampel | null {
  let lat1 = Infinity, lat2 = -Infinity, lng1 = Infinity, lng2 = -Infinity;
  for (const c of bentuk) for (const [a, b] of c) { lat1 = Math.min(lat1, a); lat2 = Math.max(lat2, a); lng1 = Math.min(lng1, b); lng2 = Math.max(lng2, b); }
  let terbaik: Sampel | null = null;
  for (const j of jejak) {
    for (const s of j) {
      if (terbaik && s.t >= terbaik.t) break;
      if (s.lat < lat1 - TEPI_KONTAK || s.lat > lat2 + TEPI_KONTAK || s.lng < lng1 - TEPI_KONTAK || s.lng > lng2 + TEPI_KONTAK) continue;
      const kena = bentuk.some((c) => {
        if (dalamCincin(s.lat, s.lng, c)) return true;
        for (let i = 0; i < c.length; i++) if (jarakRuas(s.lat, s.lng, c[i]!, c[(i + 1) % c.length]!) < TEPI_KONTAK) return true;
        return false;
      });
      if (kena) { terbaik = s; break; }
    }
  }
  return terbaik;
}

const titikTerdekat = (titik: Titik, benih: Titik[]) => {
  let i0 = 0;
  benih.forEach((b, i) => { if (Math.hypot(b[0] - titik[0], b[1] - titik[1]) < Math.hypot(benih[i0]![0] - titik[0], benih[i0]![1] - titik[1])) i0 = i; });
  return i0;
};

const kunciTanggal = (d: Tanggal) => d.join("-");
const nilaiSapu = (z: Zona, l: Langkah): { asal: Titik; lama: number } | null => {
  const nilai = SAPU[`${z.id}@${kunciTanggal(l.dari)}`];
  if (!nilai) return null;
  const ganda = Array.isArray(nilai[0]);
  return { asal: (ganda ? nilai[0] : nilai) as Titik, lama: ganda ? (nilai[1] as number) : 31 };
};
const sapuanBaru = (id: string, bentuk: Bentuk, l: Langkah, asal: Titik, mulai: number, akhir: number, rAwal?: number): Sapuan[] =>
  pLangkah(l) > 0 && akhir > mulai ? [{ id, bentuk, asal, mulai: mulai / HARI, akhir: akhir / HARI, warna: warnaLangkah(l), rAwal }] : [];

/** Zona tanpa benih: satu sel, perluasan dari titik pendaratan seperti sebelumnya. */
function selUtuh(z: Zona): Sel {
  const sapuan: Sapuan[] = [];
  z.langkah.forEach((l, i) => {
    const s = i > 0 ? nilaiSapu(z, l) : null;
    if (s) sapuan.push(...sapuanBaru(`s-${z.id}-${i}`, z.bentuk, l, s.asal, ke(l.dari) - s.lama, ke(l.dari)));
  });
  return { id: z.id, daerah: z.daerah, bentuk: z.bentuk, langkah: z.langkah.map((l) => ({ ...l, hari: ke(l.dari) })), sapuan };
}

const slug = (t: string) => t.toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");

function pecahZona(z: Zona, benih: Benih[]): Sel[] {
  const titik = benih.map((b): Titik => [b.lat, b.lng]);
  const bentukSel = voronoi(z.bentuk, titik);
  const ada = benih.map((b, i) => ({ b, t: titik[i]!, bentuk: bentukSel[i]! })).filter((x) => x.bentuk.length > 0);
  if (ada.length === 0) return [selUtuh(z)];
  const titikAda = ada.map((x) => x.t);

  // hari tiap langkah di tiap sel (null = dilewati), lalu sapuannya
  const hari: (number | null)[][] = ada.map(() => z.langkah.map((l) => ke(l.dari)));
  const sapu: (Omit<Sapuan, "id" | "bentuk" | "warna"> | null)[][] = ada.map(() => z.langkah.map(() => null));

  z.langkah.forEach((l, i) => {
    const kunci = kunciTanggal(l.dari);
    const s = i > 0 ? nilaiSapu(z, l) : null;
    const E = ke(l.dari);
    if (s) {
      const S = E - s.lama;
      const jarak = ada.map((x) => jarakSel(s.asal, x.bentuk));
      const v = Math.max(...jarak.map((d) => d.jauh), 1e-6) / Math.max(s.lama, 0.5);
      const penyerbu = PENYERBU[l.pihak];
      const jejak = penyerbu ? sampelPasukan(penyerbu, S - 1, E + LEWAT_KONTAK) : [];
      ada.forEach((x, n) => {
        const kontak = jejak.length ? kontakSel(x.bentuk, jejak) : null;
        if (kontak) {
          const { jauh } = jarakSel([kontak.lat, kontak.lng], x.bentuk);
          const tiba = Math.ceil(kontak.t + Math.max(0.5, Math.min(5, jauh / 0.5)));
          hari[n]![i] = tiba;
          sapu[n]![i] = { asal: [kontak.lat, kontak.lng], mulai: kontak.t, akhir: tiba };
        } else {
          const d = jarak[n]!;
          const tiba = Math.max(S + 1, Math.ceil(S + d.jauh / v));
          hari[n]![i] = tiba;
          sapu[n]![i] = { asal: s.asal, mulai: S + d.dekat / v, akhir: tiba, rAwal: d.dekat > 0 ? d.dekat : undefined };
        }
      });
    }
    // langkah yang hanya berlaku di sebagian sel
    if (l.sel || l.kecuali) {
      ada.forEach((x, n) => {
        if ((l.sel && !l.sel.includes(x.b.nama)) || l.kecuali?.includes(x.b.nama)) { hari[n]![i] = null; sapu[n]![i] = null; }
      });
    }
    // penundaan per sel
    ada.forEach((x, n) => {
      const t = x.b.tunda?.[kunci];
      if (t === undefined || hari[n]![i] === null) return;
      if (t === null) { hari[n]![i] = null; sapu[n]![i] = null; return; }
      hari[n]![i] = ke(t);
      sapu[n]![i] = s ? { asal: x.t, mulai: ke(t) - 10, akhir: ke(t) } : null;
    });
  });

  // kabar langkah: sel di titik pendaratan (atau yang lebih dulu berganti); label: sel yang memuat titik label
  const kabarDi = z.langkah.map((l, i) => {
    const s = i > 0 ? nilaiSapu(z, l) : null;
    if (s) {
      const n = titikTerdekat(s.asal, titikAda);
      if (hari[n]![i] != null) return n;
    }
    let n0 = -1;
    hari.forEach((h, n) => { const v = h[i]; if (v != null && (n0 < 0 || v < hari[n0]![i]!)) n0 = n; });
    return n0;
  });

  return ada.map((x, n) => {
    const id = `${z.id}~${slug(x.b.nama)}`;
    const daerah = `${x.b.nama}, ${z.daerah}`;
    const langkah: LangkahSel[] = [];
    const sapuan: Sapuan[] = [];
    let dulu = -Infinity;
    z.langkah.forEach((l, i) => {
      let h = hari[n]![i];
      if (h == null) return;
      const berikut = z.langkah[i + 1] ? ke(z.langkah[i + 1]!.dari) : Infinity;
      h = Math.max(h, dulu + 1);
      if (h >= berikut) h = berikut - 1;
      if (h <= dulu) return;
      const labelDi = l.label ? titikTerdekat(l.label, titikAda) === n : false;
      langkah.push({ ...l, hari: h, label: labelDi ? l.label : undefined, kabar: kabarDi[i] === n ? l.kabar : undefined });
      const s = sapu[n]![i];
      if (s) sapuan.push(...sapuanBaru(`s-${id}-${i}`, x.bentuk, l, s.asal, Math.max(s.mulai, dulu), h, s.rAwal));
      dulu = h;
    });
    return { id, daerah, bentuk: x.bentuk, langkah, sapuan, potongan: true };
  });
}

function selPapua(): Sel[] {
  const bentuk = [...geo("papua"), ...geo("papuabarat")];
  const sel = voronoi(bentuk, PAPUA.map((b) => [b.lat, b.lng]));
  return PAPUA.flatMap((b, n) => {
    const bentukSel = sel[n]!;
    const lokal = b.langkah[0]?.pihak === "lokal";
    if (bentukSel.length === 0) return [];
    const id = `papua~${slug(b.nama)}`;
    const sapuan: Sapuan[] = [];
    const langkah = [...b.langkah, ...PAPUA_LANJUT(lokal, b.nama)].map((l, i): LangkahSel => {
      const hari = ke(l.dari);
      if (l.sapu && i > 0) sapuan.push(...sapuanBaru(`s-${id}-${i}`, bentukSel, l, l.sapu[0], hari - l.sapu[1], hari));
      return { ...l, hari };
    });
    return [{ id, daerah: `${b.nama}, Papua`, bentuk: bentukSel, langkah, sapuan, potongan: true }];
  });
}

// ——— Filipina dan Nugini timur ———

const geoP = (kunci: string): Bentuk => GEO_PASIFIK[kunci] ?? [];
const JP_FIL = "Di bawah pemerintahan militer Tentara ke-14 Jepang. Kota-kota dan jalan utama dijaga, tetapi gerilya tetap aktif di banyak pulau.";
const JP_NUG = "Diduduki Tentara ke-8 dan Armada Wilayah Tenggara Jepang yang bermarkas di Rabaul. Pangkalan ini menjadi benteng terbesar Jepang di Pasifik selatan.";
const REPUBLIK_KEDUA = "Republik Filipina Kedua (di bawah Jepang)";
const CAT_REPUBLIK_KEDUA = "Pada 14 Oktober 1943 Jepang memberi Filipina kemerdekaan resmi di bawah Presiden José P. Laurel. Tentara Jepang tetap berkuasa, dan pemerintahan Persemakmuran di pengasingan di Washington tidak mengakuinya.";
const BEBAS: Omit<Langkah, "dari" | "pihak"> = { catatan: "Direbut kembali oleh pasukan Amerika dan gerilyawan Filipina. Pemerintahan sipil Persemakmuran dipulihkan setelah pertempuran usai." };
const PERSEMAKMURAN_PULIH = (dari: Tanggal = [1945, 7, 5], label?: Titik) =>
  L(dari, "persemakmuran", { label, catatan: "Pemerintahan Persemakmuran dipulihkan di Manila pada 27 Februari 1945. MacArthur mengumumkan seluruh Filipina dibebaskan pada 5 Juli 1945, walaupun pasukan Yamashita di pegunungan Luzon utara baru menyerah pada 2 September.", kabar: label ? "MacArthur mengumumkan Filipina telah dibebaskan" : undefined });
const MERDEKA_FIL = (label?: Titik) => L([1946, 7, 4], "filipina", { label, kabar: label ? "Republik Filipina merdeka; Manuel Roxas menjadi presiden" : undefined });
const SEMAKMUR = (label?: Titik) => L([1935, 11, 15], "persemakmuran", { label, kabar: label ? "Persemakmuran Filipina diresmikan; Manuel Quezon menjadi presiden" : undefined });
const AS = (dari: Tanggal, lain: Omit<Langkah, "dari" | "pihak"> = {}) => L(dari, "as", lain);
const MORO: Omit<Langkah, "dari" | "pihak"> = {
  nama: "Kesultanan Sulu dan para datu Moro", warna: "#6f8f5a", grup: "moro", chip: "Kesultanan lokal", p: 0.5,
  catatan: "Perjanjian Bates (1899) mengakui Sultan Jamalul Kiram II di Sulu asal ia tidak melawan Amerika. Di Mindanao para datu dan sultan Maguindanao serta Lanao tetap memerintah rakyatnya sendiri.",
};
const PROVINSI_MORO = (dari: Tanggal, label?: Titik) => AS(dari, {
  nama: "Provinsi Moro (pemerintahan militer AS)", label, p: 0.65,
  catatan: "Sejak Juni 1903 Mindanao dan Sulu diperintah perwira Angkatan Darat AS sebagai Provinsi Moro. Perlawanan di Bud Dajo (1906) dan Bud Bagsak (1913) dipadamkan dengan korban besar di pihak Moro.",
  kabar: label ? "Amerika membentuk Provinsi Moro di bawah pemerintahan militer" : undefined,
});
const MINDANAO_SIPIL = AS([1914, 1], { catatan: "Provinsi Moro dibubarkan pada akhir 1913 dan diganti Departemen Mindanao dan Sulu yang dipimpin gubernur sipil." });
const pedalamanNugini = (nama: string, catatan: string, label?: Titik) =>
  L([1900, 1], "lokal", { nama, warna: "#8f9a6e", grup: "papua-pedalaman", chip: "Belum dijangkau pemerintahan", p: 0.35, catatan, label });
const NUGINI_JERMAN = (lain: Omit<Langkah, "dari" | "pihak"> = {}) => L([1900, 1], "jerman", lain);
const PAPUA_INGGRIS = (label?: Titik) => L([1900, 1], "inggris", { nama: "Nugini Britania", p: 0.55, label, catatan: "Nugini Britania menjadi protektorat Inggris pada 1884 dan koloni pada 1888. Biaya pemerintahannya dibayar koloni-koloni Australia." });
const PAPUA_AUSTRALIA = (label?: Titik) => L([1906, 9, 1], "australia", { nama: "Teritori Papua (Australia)", p: 0.6, label, kabar: label ? "Nugini Britania diserahkan kepada Australia menjadi Teritori Papua" : undefined });
const DUDUK_AUSTRALIA = (dari: Tanggal, lain: Omit<Langkah, "dari" | "pihak"> = {}) =>
  L(dari, "australia", { nama: "Nugini (pendudukan militer Australia)", p: 0.55, catatan: "Pasukan Ekspedisi Laut dan Militer Australia merebut Nugini Jerman pada September 1914 dan memerintahnya dengan pemerintahan militer sampai 1921.", ...lain });
const MANDAT = (label?: Titik) => L([1921, 5, 9], "australia", { nama: "Wilayah Mandat Nugini (Australia)", p: 0.6, label, catatan: "Liga Bangsa-Bangsa menyerahkan bekas Nugini Jerman kepada Australia sebagai wilayah mandat kelas C. Ibu kotanya Rabaul, lalu dipindah ke Lae pada 1941.", kabar: label ? "Australia menerima Nugini sebagai wilayah mandat Liga Bangsa-Bangsa" : undefined });
const JP_NUGINI = (dari: Tanggal, lain: Omit<Langkah, "dari" | "pihak"> = {}) => L(dari, "jepang", { catatan: JP_NUG, ...lain });
const JP_FILIPINA = (dari: Tanggal, lain: Omit<Langkah, "dari" | "pihak"> = {}) => L(dari, "jepang", { catatan: JP_FIL, ...lain });
const SEKUTU_NUGINI = (dari: Tanggal, lain: Omit<Langkah, "dari" | "pihak"> = {}) => L(dari, "sekutu", { catatan: "Direbut kembali pasukan Australia dan Amerika. ANGAU (Unit Administrasi Nugini Australia) memerintah penduduk dan merekrut buruh angkut.", ...lain });
const PEMERINTAHAN_SEMENTARA = L([1945, 10, 30], "australia", { nama: "Pemerintahan Sementara Papua-Nugini", p: 0.6, catatan: "Pemerintahan sipil Australia menggantikan ANGAU pada 30 Oktober 1945 dan memerintah Papua dan Nugini sebagai satu wilayah." });
const TPNG = (label?: Titik) => L([1949, 7, 1], "australia", { nama: "Teritori Papua dan Nugini", p: 0.65, label, kabar: label ? "Undang-Undang Papua dan Nugini menyatukan kedua wilayah di bawah Australia" : undefined, catatan: "Undang-Undang Papua dan Nugini 1949 menyatukan Teritori Papua dan wilayah perwalian PBB Nugini dalam satu pemerintahan yang beribu kota di Port Moresby." });
const PASCA_PERANG = (label?: Titik) => [PEMERINTAHAN_SEMENTARA, TPNG(label)];

// Kepulauan Solomon: protektorat Inggris, Jepang 1942, Sekutu 1942–1943
const NAMA_SOLOMON = "Protektorat Kepulauan Solomon (Inggris)";
const SOLOMON_INGGRIS = (lain: Omit<Langkah, "dari" | "pihak"> = {}) => L([1900, 1], "inggris", { nama: NAMA_SOLOMON, grup: "solomon-inggris", p: 0.55,
  catatan: "Inggris menjadikan Kepulauan Solomon selatan protektorat pada 1893; Choiseul, Isabel, dan Kepulauan Shortland diserahkan Jerman pada 1899–1900. Ibu kotanya Tulagi.", ...lain });
const JP_SOLOMON = (dari: Tanggal, lain: Omit<Langkah, "dari" | "pihak"> = {}) => L(dari, "jepang", {
  catatan: "Dikuasai Armada ke-8 dan Tentara ke-17 Jepang dari Rabaul. Pangkalan di sini dimaksudkan untuk memutus jalur laut Amerika–Australia.", ...lain });
const SEKUTU_SOLOMON = (dari: Tanggal, lain: Omit<Langkah, "dari" | "pihak"> = {}) => L(dari, "sekutu", {
  catatan: "Direbut pasukan Amerika dan Selandia Baru. Pemerintahan protektorat bekerja lagi di belakang garis depan, dan ribuan orang Solomon bekerja sebagai buruh dan pengintai.", ...lain });
const SOLOMON_PULIH = L([1945, 9, 2], "inggris", { nama: NAMA_SOLOMON, grup: "solomon-inggris", p: 0.55,
  catatan: "Setelah perang ibu kota dipindah dari Tulagi yang hancur ke Honiara, di dekat bekas Lapangan Henderson." });

const ZONA_PASIFIK: Zona[] = [
  // Luzon
  {
    id: "ph-luzon-tengah", daerah: "Luzon Tengah", bentuk: geoP("ph-luzon-tengah"),
    langkah: [
      L([1900, 1], "revfil", { label: [15.6, 120.75], kabar: "Perang Filipina-Amerika: Republik Filipina beralih ke perang gerilya" }),
      AS([1901, 4, 19], { label: [15.6, 120.75], kabar: "Aguinaldo yang tertangkap menyerukan rakyat Filipina menerima kekuasaan Amerika" }),
      SEMAKMUR([15.6, 120.75]),
      JP_FILIPINA([1942, 1, 2], { kabar: "Jepang memasuki Manila; USAFFE bertahan di Bataan" }),
      L([1943, 10, 14], "jepang", { nama: REPUBLIK_KEDUA, label: [15.6, 120.75], catatan: CAT_REPUBLIK_KEDUA, kabar: "Jepang memproklamasikan Republik Filipina di bawah Presiden Laurel", kecuali: ["Bataan", "Mariveles"] }),
      L([1945, 2, 20], "sekutu", { ...BEBAS, label: [15.6, 120.75] }),
      PERSEMAKMURAN_PULIH([1945, 7, 5], [15.6, 120.75]),
      MERDEKA_FIL([15.6, 120.75]),
      L([1946, 8, 24], "huk", { sel: ["Pampanga", "Tarlac", "Nueva Ecija", "Bulacan"], label: [15.25, 120.75], kabar: "Huk kembali mengangkat senjata setelah pemimpin petani Juan Feleo dibunuh" }),
      L([1954, 5, 17], "filipina", { sel: ["Pampanga", "Tarlac", "Nueva Ecija", "Bulacan"], kabar: "Luis Taruc menyerah; pemberontakan Huk surut" }),
    ],
  },
  {
    id: "ph-manila", daerah: "Manila", bentuk: geoP("ph-manila"),
    langkah: [AS([1900, 1], { catatan: "Manila dipegang Angkatan Darat AS sejak Agustus 1898 dan menjadi pusat Pemerintahan Insular." }), SEMAKMUR(), JP_FILIPINA([1942, 1, 2]), L([1943, 10, 14], "jepang", { nama: REPUBLIK_KEDUA, catatan: CAT_REPUBLIK_KEDUA }),
      L([1945, 3, 3], "sekutu", { ...BEBAS, kabar: "Pertempuran Manila berakhir; kota hancur dan sekitar 100.000 warga sipil tewas" }), L([1945, 7, 5], "persemakmuran"), MERDEKA_FIL()],
  },
  {
    id: "kota-corregidor", daerah: "Corregidor", bentuk: kotak(14.385, 120.575, 0.05),
    langkah: [AS([1900, 1], { catatan: "Pulau benteng di mulut Teluk Manila. Angkatan Darat AS membangun Fort Mills dan terowongan Malinta di sini." }), SEMAKMUR(),
      JP_FILIPINA([1942, 5, 6], { kabar: "Corregidor menyerah; Jenderal Wainwright menyerahkan seluruh pasukan di Filipina" }),
      L([1945, 2, 26], "sekutu", { ...BEBAS, kabar: "Corregidor direbut kembali oleh pasukan payung dan pendaratan laut" }), L([1945, 7, 5], "persemakmuran"), MERDEKA_FIL()],
  },
  {
    id: "ph-ilocos", daerah: "Ilocos dan Pangasinan", bentuk: geoP("ph-ilocos"),
    langkah: [L([1900, 1], "revfil"), AS([1901, 5]), SEMAKMUR(), JP_FILIPINA([1941, 12, 28]), L([1943, 10, 14], "jepang", { nama: REPUBLIK_KEDUA, catatan: CAT_REPUBLIK_KEDUA }),
      L([1945, 4, 1], "sekutu", { ...BEBAS, catatan: "Divisi Amerika mendarat di Teluk Lingayen pada 9 Januari 1945. Pesisir Ilocos dibebaskan gerilyawan USAFIP-NL pimpinan Kolonel Volckmann." }), PERSEMAKMURAN_PULIH(), MERDEKA_FIL()],
  },
  {
    id: "ph-cordillera", daerah: "Cordillera", bentuk: geoP("ph-cordillera"),
    langkah: [AS([1900, 1], { p: 0.5, catatan: "Pegunungan Cordillera dihuni suku-suku Igorot yang belum pernah ditaklukkan Spanyol. Amerika membentuk Provinsi Pegunungan pada 1908." }), SEMAKMUR(),
      JP_FILIPINA([1942, 1, 15]), L([1943, 10, 14], "jepang", { nama: REPUBLIK_KEDUA, catatan: CAT_REPUBLIK_KEDUA }),
      L([1945, 9, 2], "sekutu", { ...BEBAS, kabar: "Jenderal Yamashita menyerah di Kiangan, Ifugao" }), PERSEMAKMURAN_PULIH([1945, 10]), MERDEKA_FIL()],
  },
  {
    id: "ph-cagayan", daerah: "Lembah Cagayan", bentuk: geoP("ph-cagayan"),
    langkah: [L([1900, 1], "revfil"), AS([1901, 3, 23], { kabar: "Aguinaldo tertangkap di Palanan, Isabela" }), SEMAKMUR(), JP_FILIPINA([1941, 12, 31]), L([1943, 10, 14], "jepang", { nama: REPUBLIK_KEDUA, catatan: CAT_REPUBLIK_KEDUA }),
      L([1945, 6, 26], "sekutu", BEBAS), PERSEMAKMURAN_PULIH(), MERDEKA_FIL()],
  },
  {
    id: "ph-calabarzon", daerah: "Tagalog Selatan", bentuk: geoP("ph-calabarzon"),
    langkah: [L([1900, 1], "revfil"), AS([1902, 4, 16], { kabar: "Jenderal Miguel Malvar menyerah di Batangas" }), SEMAKMUR(), JP_FILIPINA([1942, 1, 2]), L([1943, 10, 14], "jepang", { nama: REPUBLIK_KEDUA, catatan: CAT_REPUBLIK_KEDUA }),
      L([1945, 4, 30], "sekutu", BEBAS), PERSEMAKMURAN_PULIH(), MERDEKA_FIL()],
  },
  {
    id: "ph-bicol", daerah: "Bicol", bentuk: geoP("ph-bicol"),
    langkah: [L([1900, 1], "revfil"), AS([1901, 7]), SEMAKMUR(), JP_FILIPINA([1941, 12, 20]), L([1943, 10, 14], "jepang", { nama: REPUBLIK_KEDUA, catatan: CAT_REPUBLIK_KEDUA }),
      L([1945, 4, 30], "sekutu", BEBAS), PERSEMAKMURAN_PULIH(), MERDEKA_FIL()],
  },
  {
    id: "ph-mimaropa", daerah: "Mindoro dan Palawan", bentuk: geoP("ph-mimaropa"),
    langkah: [L([1900, 1], "revfil", { p: 0.45 }), AS([1901, 6]), SEMAKMUR(), JP_FILIPINA([1942, 3, 5]),
      L([1945, 3, 31], "sekutu", { ...BEBAS, catatan: "Pasukan Amerika mendarat di Mindoro pada 15 Desember 1944 dan di Puerto Princesa, Palawan, pada 28 Februari 1945." }), PERSEMAKMURAN_PULIH(), MERDEKA_FIL()],
  },
  // Visayas
  {
    id: "ph-visayas-barat", daerah: "Panay dan Negros", bentuk: geoP("ph-visayas-barat"),
    langkah: [L([1900, 1], "revfil"), AS([1901, 2]), SEMAKMUR(), JP_FILIPINA([1942, 4, 20]),
      L([1943, 1], "gerfil", { catatan: "Gerilyawan Kolonel Macario Peralta menguasai sebagian besar pedalaman Panay; Jepang hanya memegang kota-kota pesisir." }),
      L([1945, 4, 15], "sekutu", BEBAS), PERSEMAKMURAN_PULIH(), MERDEKA_FIL()],
  },
  {
    id: "ph-visayas-tengah", daerah: "Cebu dan Bohol", bentuk: geoP("ph-visayas-tengah"),
    langkah: [L([1900, 1], "revfil"), AS([1901, 10]), SEMAKMUR(), JP_FILIPINA([1942, 4, 10]),
      L([1945, 4, 20], "sekutu", BEBAS), PERSEMAKMURAN_PULIH(), MERDEKA_FIL()],
  },
  {
    id: "ph-visayas-timur", daerah: "Leyte dan Samar", bentuk: geoP("ph-visayas-timur"),
    langkah: [L([1900, 1], "revfil"), AS([1902, 4, 27], { kabar: "Gerilya Samar menyerah setelah kampanye hukuman Jenderal Jacob Smith" }), SEMAKMUR(), JP_FILIPINA([1942, 5, 25]),
      L([1943, 6], "gerfil", { catatan: "Gerilyawan Kolonel Ruperto Kangleon menguasai pedalaman Leyte dan mengirim kabar tentang kekuatan Jepang kepada MacArthur." }),
      L([1944, 12, 31], "sekutu", { ...BEBAS, kabar: "Kampanye Leyte selesai; Tentara ke-8 AS mengambil alih pembersihan" }), L([1945, 3], "persemakmuran", { catatan: "Presiden Osmeña memulihkan pemerintahan Persemakmuran di Tacloban sejak 23 Oktober 1944." }), MERDEKA_FIL()],
  },
  // Mindanao dan Sulu
  {
    id: "ph-mindanao-utara", daerah: "Mindanao Utara", bentuk: geoP("ph-mindanao-utara"),
    langkah: [L([1900, 1], "revfil", { p: 0.45 }), AS([1901, 3]), SEMAKMUR(), JP_FILIPINA([1942, 5, 10]),
      L([1943, 1], "gerfil", { label: [8.2, 125.0], catatan: "Wendell Fertig, insinyur Amerika yang menolak menyerah, menyatukan gerilyawan Mindanao. Pada 1944 mereka menguasai sebagian besar pulau di luar kota-kota pelabuhan." }),
      L([1945, 6, 15], "sekutu", BEBAS), PERSEMAKMURAN_PULIH(), MERDEKA_FIL()],
  },
  {
    id: "ph-zamboanga", daerah: "Zamboanga", bentuk: geoP("ph-zamboanga"),
    langkah: [AS([1900, 1], { p: 0.6 }), PROVINSI_MORO([1903, 6, 1]), MINDANAO_SIPIL, SEMAKMUR(), JP_FILIPINA([1942, 3, 2]), L([1943, 1], "gerfil"),
      L([1945, 3, 31], "sekutu", BEBAS), PERSEMAKMURAN_PULIH(), MERDEKA_FIL()],
  },
  {
    id: "ph-moro", daerah: "Lanao, Maguindanao, dan Sulu", bentuk: geoP("ph-moro"),
    langkah: [L([1900, 1], "lokal", { ...MORO, label: [6.6, 121.5] }), PROVINSI_MORO([1903, 6, 1], [7.0, 124.0]),
      L([1906, 3, 8], "as", { nama: "Provinsi Moro (pemerintahan militer AS)", p: 0.65, kabar: "Pembantaian Bud Dajo: ratusan warga Tausug tewas di kawah gunung Jolo" }),
      L([1913, 6, 15], "as", { nama: "Provinsi Moro (pemerintahan militer AS)", p: 0.65, kabar: "Pertempuran Bud Bagsak mengakhiri perlawanan bersenjata Moro di Jolo" }),
      MINDANAO_SIPIL, SEMAKMUR(), JP_FILIPINA([1942, 5, 3]), L([1943, 6], "gerfil"),
      L([1945, 5, 31], "sekutu", BEBAS), PERSEMAKMURAN_PULIH(), MERDEKA_FIL()],
  },
  {
    id: "ph-davao", daerah: "Davao dan Cotabato", bentuk: geoP("ph-davao"),
    langkah: [L([1900, 1], "lokal", MORO), PROVINSI_MORO([1903, 6, 1]), MINDANAO_SIPIL, SEMAKMUR(),
      JP_FILIPINA([1942, 1, 10], { catatan: "Jepang mendarat di Davao pada 20 Desember 1941. Kota ini sudah lama dihuni hampir 20.000 orang Jepang yang bekerja di perkebunan abaka." }),
      L([1945, 6, 10], "sekutu", BEBAS), PERSEMAKMURAN_PULIH(), MERDEKA_FIL()],
  },

  // Papua (selatan) — Nugini Britania, lalu Teritori Papua
  {
    id: "png-papua-selatan", daerah: "Papua selatan (Port Moresby)", bentuk: geoP("png-papua-selatan"),
    langkah: [PAPUA_INGGRIS([-8.4, 144.6]), PAPUA_AUSTRALIA([-8.4, 144.6]),
      L([1942, 2], "australia", { nama: "Papua (pemerintahan militer ANGAU)", p: 0.6, catatan: "Sejak Februari 1942 pemerintahan sipil Papua dihentikan dan diganti pemerintahan militer. Port Moresby menjadi pangkalan utama Sekutu di Nugini." }),
      ...PASCA_PERANG([-8.4, 144.6])],
  },
  {
    id: "png-oro", daerah: "Oro (Buna dan Kokoda)", bentuk: geoP("png-oro"),
    langkah: [PAPUA_INGGRIS(), PAPUA_AUSTRALIA(),
      JP_NUGINI([1942, 8, 13], { sel: ["Buna", "Gona", "Kokoda", "Popondetta", "Sanananda"], kabar: "Detasemen Laut Selatan mendarat di Buna dan Gona, lalu bergerak ke Kokoda" }),
      SEKUTU_NUGINI([1943, 1, 22], { sel: ["Buna", "Gona", "Kokoda", "Popondetta", "Sanananda"], kabar: "Sanananda jatuh; Jepang tersingkir dari Papua" }),
      ...PASCA_PERANG()],
  },
  {
    id: "png-milne", daerah: "Teluk Milne", bentuk: geoP("png-milne"),
    langkah: [PAPUA_INGGRIS(), PAPUA_AUSTRALIA(), ...PASCA_PERANG()],
  },
  {
    id: "png-tinggi-papua", daerah: "Dataran Tinggi Selatan", bentuk: geoP("png-tinggi-papua"),
    langkah: [pedalamanNugini("Dataran tinggi Papua", "Lembah-lembah padat penduduk di pegunungan tengah belum dikenal orang luar. Patroli Jack Hides dan Jim O'Malley pada 1935 adalah rombongan pertama yang melintasinya."),
      L([1935, 5], "australia", { nama: "Dataran tinggi Papua (patroli Australia)", p: 0.35, catatan: "Sejak patroli Hides–O'Malley 1935 petugas Australia mulai menjelajahi dataran tinggi selatan, tetapi pos pemerintahan baru dibuka sesudah perang." }),
      ...PASCA_PERANG()],
  },
  // Nugini (utara) — Nugini Jerman, lalu mandat Australia
  {
    id: "png-tinggi-nugini", daerah: "Dataran Tinggi Timur", bentuk: geoP("png-tinggi-nugini"),
    langkah: [pedalamanNugini("Dataran tinggi Nugini", "Sekitar sejuta orang tinggal di lembah-lembah dataran tinggi yang belum diketahui dunia luar. Peta kolonial menggambarnya sebagai pegunungan kosong.", [-5.9, 144.9]),
      L([1933, 4], "australia", { nama: "Dataran tinggi Nugini (patroli Australia)", p: 0.4, catatan: "Pencari emas Michael dan Dan Leahy bersama petugas Jim Taylor mencapai Lembah Wahgi dan Gunung Hagen pada 1933. Pos pemerintahan dan misi menyusul, tetapi sebagian besar wilayah baru diawasi sesudah perang.", kabar: "Leahy bersaudara dan Jim Taylor tiba di Lembah Wahgi, dataran tinggi Nugini" }),
      ...PASCA_PERANG()],
  },
  {
    id: "png-morobe", daerah: "Morobe (Lae, Salamaua, Wau)", bentuk: geoP("png-morobe"),
    langkah: [NUGINI_JERMAN(), DUDUK_AUSTRALIA([1914, 11]), MANDAT(),
      JP_NUGINI([1942, 3, 8], { sel: ["Lae", "Salamaua", "Finschhafen"], kabar: "Jepang mendarat di Lae dan Salamaua" }),
      SEKUTU_NUGINI([1943, 9, 11], { sel: ["Salamaua"] }),
      SEKUTU_NUGINI([1943, 9, 16], { sel: ["Lae"], kabar: "Lae direbut Divisi 7 dan 9 Australia" }),
      SEKUTU_NUGINI([1943, 10, 2], { sel: ["Finschhafen"] }),
      ...PASCA_PERANG()],
  },
  {
    id: "png-madang", daerah: "Madang", bentuk: geoP("png-madang"),
    langkah: [NUGINI_JERMAN(), DUDUK_AUSTRALIA([1914, 9, 24]), MANDAT(), JP_NUGINI([1942, 12, 31]), SEKUTU_NUGINI([1944, 4, 24], { kabar: "Australia memasuki Madang" }), ...PASCA_PERANG()],
  },
  {
    id: "png-sepik-timur", daerah: "Sepik Timur (Wewak)", bentuk: geoP("png-sepik-timur"),
    langkah: [NUGINI_JERMAN(), DUDUK_AUSTRALIA([1914, 12]), MANDAT(), JP_NUGINI([1942, 12, 31]),
      SEKUTU_NUGINI([1945, 5, 11], { kabar: "Divisi 6 Australia merebut Wewak", catatan: "Divisi 6 Australia merebut Wewak pada Mei 1945. Sisa Tentara ke-18 Jepang di Pegunungan Prince Alexander baru menyerah pada 13 September 1945." }),
      ...PASCA_PERANG()],
  },
  {
    id: "png-sepik-barat", daerah: "Sepik Barat (Aitape)", bentuk: geoP("png-sepik-barat"),
    langkah: [NUGINI_JERMAN(), DUDUK_AUSTRALIA([1914, 12]), MANDAT(), JP_NUGINI([1943, 1, 31]), SEKUTU_NUGINI([1944, 6, 15]), ...PASCA_PERANG()],
  },
  {
    id: "png-britania-timur", daerah: "Britania Baru Timur (Rabaul)", bentuk: geoP("png-britania-timur"),
    langkah: [NUGINI_JERMAN({ label: [-4.9, 151.8], catatan: "Rabaul (sebelumnya Herbertshöhe) adalah ibu kota Nugini Jerman, dengan perkebunan kopra di Semenanjung Gazelle." }),
      DUDUK_AUSTRALIA([1914, 9, 21], { label: [-4.9, 151.8], kabar: "Pasukan Australia merebut Rabaul setelah pertempuran Bita Paka" }),
      MANDAT([-4.9, 151.8]),
      JP_NUGINI([1942, 1, 23], { kabar: "Detasemen Laut Selatan merebut Rabaul; Lark Force tercerai-berai" }),
      SEKUTU_NUGINI([1945, 9, 6], { kabar: "Jenderal Imamura menyerahkan Rabaul di atas HMS Glory", catatan: "Sekitar 100.000 tentara Jepang di Rabaul tidak pernah diserbu; Sekutu memilih mengepung dan membiarkannya. Mereka menyerah pada 6 September 1945." }),
      ...PASCA_PERANG([-4.9, 151.8])],
  },
  {
    id: "png-britania-barat", daerah: "Britania Baru Barat", bentuk: geoP("png-britania-barat"),
    langkah: [NUGINI_JERMAN(), DUDUK_AUSTRALIA([1914, 10]), MANDAT(), JP_NUGINI([1942, 2, 28]),
      SEKUTU_NUGINI([1944, 4, 30], { catatan: "Divisi Marinir 1 AS mendarat di Tanjung Gloucester pada 26 Desember 1943. Jepang mundur ke arah Rabaul sampai April 1944." }), ...PASCA_PERANG()],
  },
  {
    id: "png-irlandia", daerah: "Irlandia Baru (Kavieng)", bentuk: geoP("png-irlandia"),
    langkah: [NUGINI_JERMAN(), DUDUK_AUSTRALIA([1914, 10, 17]), MANDAT(), JP_NUGINI([1942, 1, 23]), SEKUTU_NUGINI([1945, 9, 19]), ...PASCA_PERANG()],
  },
  {
    id: "png-manus", daerah: "Kepulauan Admiralty (Manus)", bentuk: geoP("png-manus"),
    langkah: [NUGINI_JERMAN(), DUDUK_AUSTRALIA([1914, 11]), MANDAT(), JP_NUGINI([1942, 4, 8]),
      SEKUTU_NUGINI([1944, 3, 25], { kabar: "Kepulauan Admiralty direbut; Manus menjadi pangkalan armada Sekutu" }), ...PASCA_PERANG()],
  },
  {
    id: "png-bougainville", daerah: "Bougainville", bentuk: geoP("png-bougainville"),
    langkah: [NUGINI_JERMAN(), DUDUK_AUSTRALIA([1914, 12, 9]), MANDAT(),
      JP_NUGINI([1942, 7, 31], { kabar: "Jepang menduduki Bougainville" }),
      SEKUTU_NUGINI([1943, 11, 1], { sel: ["Torokina"], kabar: "Divisi Marinir 3 AS mendarat di Tanjung Torokina" }),
      SEKUTU_NUGINI([1945, 9, 8], { kecuali: ["Torokina"], catatan: "Korps II Australia mengambil alih Bougainville dari Amerika pada akhir 1944 dan bertempur sampai perang berakhir. Jepang di Bougainville menyerah pada 8 September 1945." }),
      ...PASCA_PERANG()],
  },
  {
    id: "slb-tengah", daerah: "Tulagi dan Kepulauan Nggela", bentuk: geoP("slb-tengah"),
    langkah: [SOLOMON_INGGRIS(), JP_SOLOMON([1942, 5, 3], { kabar: "Jepang menduduki Tulagi, ibu kota Protektorat Solomon" }),
      SEKUTU_SOLOMON([1942, 8, 8], { sel: ["Tulagi", "Savo"], kabar: "Marinir AS merebut Tulagi, Gavutu, dan Tanambogo" }),
      SEKUTU_SOLOMON([1943, 2, 21], { sel: ["Russell"], catatan: "Pasukan AS mendarat di Kepulauan Russell tanpa perlawanan dua minggu setelah Jepang meninggalkan Guadalkanal." }),
      SOLOMON_PULIH],
  },
  {
    id: "slb-guadalcanal", daerah: "Guadalkanal", bentuk: geoP("slb-guadalcanal"),
    langkah: [SOLOMON_INGGRIS({ label: [-9.62, 160.15] }),
      JP_SOLOMON([1942, 7, 6], { sel: ["Lunga", "Koli", "Kokumbona"], kabar: "Jepang mulai membangun lapangan terbang di Lunga, Guadalkanal" }),
      SEKUTU_SOLOMON([1942, 8, 8], { sel: ["Lunga"], kabar: "Marinir AS merebut lapangan terbang Lunga dan menamainya Lapangan Henderson" }),
      JP_SOLOMON([1942, 8, 31], { sel: ["Esperance"], catatan: "Bala bantuan Jepang diturunkan malam hari oleh kapal perusak di pantai barat dan timur Guadalkanal." }),
      SEKUTU_SOLOMON([1942, 11, 5], { sel: ["Aola"], catatan: "Batalion Raider 2 Marinir (Carlson) mendarat di Teluk Aola pada 4 November 1942 lalu berpatroli sebulan di belakang garis Jepang." }),
      SEKUTU_SOLOMON([1942, 11, 12], { sel: ["Koli"], catatan: "Pasukan Jepang yang mendarat di Tanjung Koli dihalau pada 3–12 November 1942." }),
      SEKUTU_SOLOMON([1943, 1, 23], { sel: ["Kokumbona"], kabar: "Pasukan AS merebut Kokumbona, markas Tentara ke-17 Jepang" }),
      SEKUTU_SOLOMON([1943, 2, 9], { sel: ["Esperance"], kabar: "Guadalkanal dinyatakan aman; Jepang diam-diam mengungsikan sekitar 10.600 prajurit" }),
      SOLOMON_PULIH],
  },
  {
    id: "slb-barat", daerah: "Georgia Baru dan Solomon barat", bentuk: geoP("slb-barat"),
    langkah: [SOLOMON_INGGRIS(),
      JP_SOLOMON([1942, 7, 31], { sel: ["Shortland", "Mono"], catatan: "Kepulauan Shortland menjadi pangkalan kapal perusak dan pesawat amfibi Jepang. Tanggal pendudukan adalah perkiraan." }),
      JP_SOLOMON([1942, 11, 15], { kecuali: ["Shortland", "Mono"], kabar: "Jepang diam-diam membangun lapangan terbang di Munda, Georgia Baru" }),
      SEKUTU_SOLOMON([1943, 6, 30], { sel: ["Rendova", "Segi"], kabar: "Pasukan AS mendarat di Rendova dan Georgia Baru" }),
      SEKUTU_SOLOMON([1943, 8, 5], { sel: ["Munda"], kabar: "Lapangan terbang Munda jatuh ke tangan Amerika" }),
      SEKUTU_SOLOMON([1943, 10, 7], { sel: ["Vella Lavella", "Kolombangara", "Gizo"], catatan: "Pasukan AS dan Selandia Baru merebut Vella Lavella sejak 15 Agustus 1943. Jepang mengungsikan Kolombangara dan Vella Lavella pada awal Oktober." }),
      SEKUTU_SOLOMON([1943, 10, 27], { sel: ["Mono"], kabar: "Brigade 8 Selandia Baru merebut Kepulauan Treasury" }),
      SOLOMON_PULIH],
  },
  {
    id: "slb-choiseul", daerah: "Choiseul", bentuk: geoP("slb-choiseul"),
    langkah: [SOLOMON_INGGRIS(), JP_SOLOMON([1942, 10, 1], { p: 0.45, catatan: "Jepang menempatkan pos dan tempat singgah tongkang di pesisir Choiseul. Tanggal adalah perkiraan." }),
      L([1944, 3, 1], "inggris", { nama: NAMA_SOLOMON, grup: "solomon-inggris", p: 0.5, catatan: "Jepang meninggalkan Choiseul pada awal 1944 (perkiraan). Sekutu tidak mendudukinya; serbuan Batalion Payung 2 Marinir pada akhir Oktober 1943 hanya pengalih perhatian." }),
      SOLOMON_PULIH],
  },
  {
    id: "slb-isabel", daerah: "Santa Isabel", bentuk: geoP("slb-isabel"),
    langkah: [SOLOMON_INGGRIS(), JP_SOLOMON([1942, 8, 15], { p: 0.45, catatan: "Pangkalan pesawat amfibi Jepang di Teluk Rekata. Tanggal adalah perkiraan." }),
      L([1944, 1, 1], "inggris", { nama: NAMA_SOLOMON, grup: "solomon-inggris", p: 0.5, catatan: "Jepang meninggalkan Teluk Rekata menjelang akhir 1943 (perkiraan)." }),
      SOLOMON_PULIH],
  },
  {
    id: "slb-malaita", daerah: "Malaita", bentuk: geoP("slb-malaita"),
    langkah: [SOLOMON_INGGRIS({ catatan: "Tidak diduduki Jepang. Pejabat protektorat dan pengamat pantai bertahan di sini, dan banyak orang Malaita bekerja di Korps Buruh Solomon. Setelah perang gerakan Maasina Rule tumbuh di pulau ini." })],
  },
  {
    id: "slb-selatan", daerah: "Makira dan Rennell", bentuk: geoP("slb-selatan"),
    langkah: [SOLOMON_INGGRIS({ catatan: "Tidak diduduki Jepang. Pertempuran Pulau Rennell (29–30 Januari 1943) terjadi di laut di sebelah utaranya." })],
  },
];

const SEL: Sel[] = [...[...ZONA, ...ZONA_PASIFIK].map(lengkapi).flatMap((z) => (BENIH_ZONA[z.id] ? pecahZona(z, BENIH_ZONA[z.id]!) : [selUtuh(z)])), ...selPapua()];
// kantong kota digambar paling atas
SEL.sort((a, b) => Number(a.id.startsWith("kota-") || a.id === "morotai") - Number(b.id.startsWith("kota-") || b.id === "morotai"));

export const SAPUAN_MERDEKA: Sapuan[] = SEL.flatMap((s) => s.sapuan);

/** Zona yang belum dimulai sejak 1900 (kantong kota) cukup kosong sebelum langkah pertamanya. */
export const WILAYAH_MERDEKA: Kerajaan[] = SEL.flatMap(keKerajaan).filter((k) => k.kekuatan.some(([, p]) => p > 0));

const VAN_MOOK = { mulai: bln(1947, 8), akhir: bln(1948, 12) };

/** Garis Van Mook (status quo) 1947–1948, mengikuti garis potong zona di atas. Perkiraan. */
export const GARIS_MERDEKA: GarisDepan[] = [
  { id: "vm-jateng-barat", nama: "Garis Van Mook", ...VAN_MOOK, titik: [[[-6.86, 109.55], [-7.72, 109.55]]] },
  { id: "vm-jateng-pesisir", nama: "", ...VAN_MOOK, titik: [[[-7.05, 109.55], [-7.05, 110.9], [-6.75, 110.9]]] },
  { id: "vm-jatim", nama: "", ...VAN_MOOK, titik: [[[-6.88, 112.35], [-8.3, 112.35]]] },
  { id: "vm-sumut", nama: "Garis status quo", ...VAN_MOOK, titik: [[[3.55, 98.0], [1.8, 100.2]]] },
];
