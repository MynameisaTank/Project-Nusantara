export type KategoriId = "politik" | "perang" | "perdagangan" | "budaya" | "agama" | "diplomasi";
export type Level = 1 | 2 | 3;
export type Moda = "kuda" | "kafilah" | "perahu" | "jong" | "kapal-eropa" | "kapal-uap" | "kereta" | "pesawat";

export interface Era {
  id: string;
  nama: string;
  mulai: number;
  akhir: number;
  /** tahun saat game dibuka */
  tahunAwal: number;
  /** "bulan": kalender maju per bulan (nilai waktu pecahan 1/12, lihat lib/waktu.ts) */
  satuan?: "bulan";
  /** rentang [mulai, akhir) yang kalendernya maju per hari (hanya era bulanan) */
  harian?: [number, number][];
  /** rentang [mulai, akhir, kali]: autoplay diperlambat sekian kali, kecuali di kecepatan tertinggi */
  lambat?: [number, number, number][];
}

export interface Kategori {
  label: string;
  warna: string;
}
export type KategoriMap = Record<KategoriId, Kategori>;

/** kunci huruf kecil */
export type Glosarium = Record<string, string>;

export interface Kuis {
  tanya: string;
  pilihan: string[];
  benar: number;
  penjelasan: string;
}

export interface Pilihan {
  id: string;
  teks: string;
  konsekuensi: string;
  /** tepat satu pilihan bernilai true */
  historis?: boolean;
}

export interface Keputusan {
  /** mis. "Ken Arok, penguasa Tumapel" */
  peran: string;
  situasi: string;
  pilihan: Pilihan[];
  hasilHistoris: string;
}

/** Seberapa tepat lokasinya; menentukan zoom. */
export type Presisi = "pulau" | "kawasan" | "kota" | "situs";

/** Isi hanya kalau ada dasar sumbernya. */
export interface Rute {
  nama: string;
  titik: [number, number][];
  kepastian: "pasti" | "perkiraan";
}

export interface GambarEvent {
  url: string;
  alt: string;
  sumber: string;
}

/** Garis depan atau garis demarkasi yang digambar di peta selama rentang waktunya. */
export interface GarisDepan {
  id: string;
  nama: string;
  mulai: number;
  akhir: number;
  /** satu atau lebih potongan garis [lat, lng] */
  titik: [number, number][][];
  warna?: string;
}

/** Perebutan wilayah yang menyebar dari titik pendaratan (warna baru meluas selama mulai→akhir). */
export interface Sapuan {
  id: string;
  bentuk: [number, number][][];
  asal: [number, number];
  mulai: number;
  akhir: number;
  warna: string;
  /** jari-jari awal (derajat, bujur dikali cos lintang asal) bila asal berada di luar bentuk */
  rAwal?: number;
}

export type JenisSatuan = "infanteri" | "lintas-udara" | "marinir" | "artileri" | "komando" | "laskar" | "zeni" | "lapis-baja" | "kavaleri" | "kapal" | "kapal-induk" | "kapal-selam" | "kapal-angkut"
  | "pesawat-pemburu" | "pesawat-pembom" | "pesawat-angkut" | "pesawat-intai";
export type EselonSatuan = "tentara" | "korps" | "divisi" | "brigade" | "resimen" | "batalion" | "kompi" | "peleton";
/** Bendera yang dikibarkan satuan (bendera militer atau negara pada masanya). */
export type BenderaSatuan =
  | "jepang-ad" | "jepang-al" | "belanda" | "indonesia" | "inggris" | "india" | "amerika-48" | "amerika-50"
  | "australia" | "selandia-baru" | "malaysia" | "pbb" | "portugal" | "rms" | "nii" | "fretilin" | "filipina" | "jerman" | "tanpa";
/** Cara satuan meninggalkan peta: keluar dari wilayah peta, menyerah, hancur, pemimpinnya ditangkap, melebur ke satuan lain, atau mundur untuk bergerilya. */
export type AkhirSatuan = "keluar" | "menyerah" | "hancur" | "ditangkap" | "bergabung" | "gerilya";

/** "pemberontak": gerakan bersenjata melawan pemerintah RI (APRA, RMS, DI/TII, PRRI, Permesta, TNKU) */
export type PihakPasukan = "jepang" | "belanda" | "inggris" | "amerika" | "australia" | "indonesia" | "malaysia" | "pbb" | "pemberontak"
  // era-era lama (sebelum 1900): kerajaan dan kekuatan pada masanya
  | "jawa" | "champa" | "sriwijaya" | "chola" | "yuan" | "majapahit" | "kediri" | "sunda" | "portugis" | "melaka" | "demak"
  | "singhasari" | "voc" | "mataram" | "gowa" | "bone" | "johor" | "trunajaya" | "diponegoro" | "aceh" | "lombok" | "padri"
  | "brunei" | "spanyol" | "siam" | "kedah" | "patani" | "naning" | "perak" | "iban" | "pahang" | "eic" | "sarawak" | "kompeni-bu" | "matsalleh"
  // Filipina dan Nugini timur, 1900–1954
  | "revfil" | "filipina" | "moro" | "huk" | "jerman"
  // Timor Portugis: perlawanan Manufahi 1911–1912
  | "manufahi";

/** Pasukan yang bergerak di peta; tiap titik: [waktu, lat, lng, jumlah?]. Jumlah adalah perkiraan. */
export interface Pasukan {
  id: string;
  nama: string;
  pihak: PihakPasukan;
  /** nama singkat yang tampil di atas bendera, mis. "Divisi 48" */
  satuan?: string;
  /** jenis satuan untuk simbol peta militer; bawaan infanteri */
  jenis?: JenisSatuan;
  /** tingkat satuan (tanda di atas simbol) */
  eselon?: EselonSatuan;
  /** bawaan: bendera pihaknya */
  bendera?: BenderaSatuan;
  /** apa yang terjadi setelah titik terakhir; menyerah/hancur ditandai beberapa hari dan dikabarkan */
  akhir?: AkhirSatuan;
  titik: [number, number, number, number?][];
}

/** Pertempuran atau pendaratan: kabar muncul saat waktu animasi tiba, penanda tampil beberapa hari di titiknya. */
export interface Bentrok {
  id: string;
  waktu: number;
  lat: number;
  lng: number;
  nama: string;
  /** lama penanda tampil (tahun); bawaan 3 hari (era tahunan: setahun) */
  lama?: number;
  /** tanggal yang ditampilkan di rangkaian peristiwa bila lebih rinci dari waktu peta, mis. "24 Agustus 1511" */
  ket?: string;
}

export interface SejarahEvent {
  id: string;
  judul: string;
  tahun: string;
  /** rentang tahun peristiwa tampil di peta */
  mulai: number;
  akhir: number;
  lokasi: { nama: string; lat: number; lng: number; presisi?: Presisi };
  rute?: Rute[];
  kategori: KategoriId;
  moda?: Moda;
  penting?: boolean;
  /** field lama era 1, lihat lib/jenis.ts */
  jenis?: "utama" | "sampingan";
  gambar?: GambarEvent;
  ringkas: string;
  cerita: { L1: string; L2: string; L3: string };
  catatan: string;
  sumber: string[];
  kuis: Kuis;
  keputusan: Keputusan;
}

