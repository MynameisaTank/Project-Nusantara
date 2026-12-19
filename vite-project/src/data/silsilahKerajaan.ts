/*
 * Silsilah kerajaan: hubungan penerus, pecahan, dan penaklukan antar kekuasaan yang berurutan.
 * Hanya hubungan yang umum diterima dalam historiografi; garis yang masih diperdebatkan tidak dimasukkan.
 * `ids` mencocokkan `id` atau `grup` kerajaan di peta (satu kerajaan bisa punya beberapa potongan per era).
 */
export type JenisHubungan = "penerus" | "pecahan" | "taklukan";

export interface SimpulSilsilah {
  kunci: string;
  nama: string;
  rentang: string;
  ids: string[];
  /** induk di atasnya; kosong berarti akar pohon */
  dari?: { kunci: string; jenis: JenisHubungan }[];
}

export interface Silsilah {
  id: string;
  nama: string;
  simpul: SimpulSilsilah[];
}

export const LABEL_HUBUNGAN: Record<JenisHubungan, string> = {
  penerus: "penerus",
  pecahan: "pecah",
  taklukan: "ditaklukkan",
};

export const SILSILAH: Silsilah[] = [
  {
    id: "jawa",
    nama: "Jawa Tengah dan Timur",
    simpul: [
      { kunci: "medang", nama: "Medang (Jawa Tengah)", rentang: "732–929", ids: ["medang-awal", "medang-tengah"] },
      { kunci: "medang-timur", nama: "Medang (Jawa Timur)", rentang: "929–1016", ids: ["medang-timur"], dari: [{ kunci: "medang", jenis: "penerus" }] },
      { kunci: "kahuripan", nama: "Kahuripan", rentang: "1019–1045", ids: ["kahuripan"], dari: [{ kunci: "medang-timur", jenis: "penerus" }] },
      { kunci: "janggala", nama: "Janggala", rentang: "1045–1136", ids: ["janggala"], dari: [{ kunci: "kahuripan", jenis: "pecahan" }] },
      { kunci: "kadiri", nama: "Panjalu (Kadiri)", rentang: "1045–1222", ids: ["panjalu", "kadiri"], dari: [{ kunci: "kahuripan", jenis: "pecahan" }] },
      { kunci: "singhasari", nama: "Singhasari", rentang: "1222–1292", ids: ["singhasari"], dari: [{ kunci: "kadiri", jenis: "taklukan" }] },
      { kunci: "majapahit", nama: "Majapahit", rentang: "1293–1527", ids: ["majapahit"], dari: [{ kunci: "singhasari", jenis: "penerus" }] },
      { kunci: "blambangan", nama: "Blambangan", rentang: "± 1500–1768", ids: ["blambangan"], dari: [{ kunci: "majapahit", jenis: "pecahan" }] },
      { kunci: "demak", nama: "Demak", rentang: "± 1475–1554", ids: ["demak"], dari: [{ kunci: "majapahit", jenis: "penerus" }] },
      { kunci: "pajang", nama: "Pajang", rentang: "1568–1587", ids: [], dari: [{ kunci: "demak", jenis: "penerus" }] },
      { kunci: "mataram", nama: "Mataram Islam", rentang: "1587–1755", ids: ["mataram"], dari: [{ kunci: "pajang", jenis: "penerus" }] },
      { kunci: "surakarta", nama: "Surakarta", rentang: "1755–1946", ids: ["surakarta"], dari: [{ kunci: "mataram", jenis: "pecahan" }] },
      { kunci: "yogyakarta", nama: "Yogyakarta", rentang: "1755–kini", ids: ["yogyakarta"], dari: [{ kunci: "mataram", jenis: "pecahan" }] },
    ],
  },
  {
    id: "sunda",
    nama: "Tanah Sunda",
    simpul: [
      { kunci: "taruma", nama: "Tarumanagara", rentang: "abad ke-4–669", ids: ["tarumanagara"] },
      { kunci: "sunda", nama: "Sunda", rentang: "669–1579", ids: ["sunda-kuno", "pajajaran"], dari: [{ kunci: "taruma", jenis: "pecahan" }] },
      { kunci: "galuh", nama: "Galuh", rentang: "669–abad ke-16", ids: ["galuh"], dari: [{ kunci: "taruma", jenis: "pecahan" }] },
      { kunci: "cirebon", nama: "Cirebon", rentang: "± 1479–1677", ids: ["cirebon"], dari: [{ kunci: "sunda", jenis: "pecahan" }] },
      { kunci: "banten", nama: "Banten", rentang: "1527–1813", ids: ["banten"], dari: [{ kunci: "sunda", jenis: "taklukan" }] },
    ],
  },
  {
    id: "melayu",
    nama: "Melayu dan Selat Malaka",
    simpul: [
      { kunci: "malayu", nama: "Malayu", rentang: "abad ke-7", ids: ["malayu-awal"] },
      { kunci: "sriwijaya", nama: "Sriwijaya", rentang: "± 671–abad ke-13", ids: ["sriwijaya-kuno", "sriwijaya-awal", "sriwijaya"], dari: [{ kunci: "malayu", jenis: "taklukan" }] },
      { kunci: "dharmasraya", nama: "Malayu-Dharmasraya", rentang: "abad ke-11–14", ids: ["malayu-kuno"], dari: [{ kunci: "sriwijaya", jenis: "penerus" }] },
      { kunci: "pagaruyung", nama: "Pagaruyung", rentang: "1347–1833", ids: ["pagaruyung"], dari: [{ kunci: "dharmasraya", jenis: "penerus" }] },
      { kunci: "jambi", nama: "Jambi", rentang: "abad ke-15–1906", ids: ["jambi"], dari: [{ kunci: "dharmasraya", jenis: "penerus" }] },
      { kunci: "melaka", nama: "Melaka", rentang: "± 1400–1511", ids: ["melaka"], dari: [{ kunci: "sriwijaya", jenis: "penerus" }] },
      { kunci: "johor", nama: "Johor-Riau", rentang: "1528–1824", ids: ["johor"], dari: [{ kunci: "melaka", jenis: "penerus" }] },
      { kunci: "siak", nama: "Siak Sri Indrapura", rentang: "1723–1946", ids: ["siak"], dari: [{ kunci: "johor", jenis: "pecahan" }] },
      { kunci: "riau-lingga", nama: "Riau-Lingga", rentang: "1824–1911", ids: ["riau-lingga"], dari: [{ kunci: "johor", jenis: "pecahan" }] },
    ],
  },
  {
    id: "aceh",
    nama: "Ujung Sumatra",
    simpul: [
      { kunci: "lamuri", nama: "Lamuri", rentang: "abad ke-9–15", ids: ["lamuri"] },
      { kunci: "pasai", nama: "Samudra Pasai", rentang: "± 1267–1524", ids: ["pasai"] },
      { kunci: "aceh", nama: "Aceh Darussalam", rentang: "1496–1903", ids: ["aceh"], dari: [{ kunci: "lamuri", jenis: "penerus" }, { kunci: "pasai", jenis: "taklukan" }] },
    ],
  },
  {
    id: "bali",
    nama: "Bali",
    simpul: [
      { kunci: "bali-kuno", nama: "Bali Kuno (Warmadewa)", rentang: "abad ke-10–1343", ids: ["bali-kuno"] },
      { kunci: "gelgel", nama: "Gelgel", rentang: "± 1380–1686", ids: ["gelgel"], dari: [{ kunci: "bali-kuno", jenis: "taklukan" }] },
      { kunci: "klungkung", nama: "Klungkung", rentang: "1686–1908", ids: ["klungkung"], dari: [{ kunci: "gelgel", jenis: "penerus" }] },
    ],
  },
  {
    id: "kutai",
    nama: "Kutai",
    simpul: [
      { kunci: "martadipura", nama: "Kutai Martadipura", rentang: "abad ke-4–1635", ids: ["kutai-mulawarman"] },
      { kunci: "kartanegara", nama: "Kutai Kartanegara", rentang: "abad ke-13–kini", ids: ["kutai"], dari: [{ kunci: "martadipura", jenis: "taklukan" }] },
    ],
  },
];

/** Silsilah yang memuat kerajaan ini (dicocokkan lewat id atau grup), beserta kunci simpulnya. */
export function cariSilsilah(id: string, grup?: string): { silsilah: Silsilah; kunci: string } | null {
  for (const s of SILSILAH) {
    const simpul = s.simpul.find((n) => n.ids.includes(id) || (grup !== undefined && n.ids.includes(grup)));
    if (simpul) return { silsilah: s, kunci: simpul.kunci };
  }
  return null;
}

/** Kedalaman tiap simpul = jalur terpanjang dari akar, untuk menata baris pohon. */
export function tingkatSimpul(s: Silsilah): Map<string, number> {
  const peta = new Map(s.simpul.map((n) => [n.kunci, n]));
  const hasil = new Map<string, number>();
  const hitung = (kunci: string): number => {
    const ada = hasil.get(kunci);
    if (ada !== undefined) return ada;
    const n = peta.get(kunci);
    const t = n?.dari?.length ? Math.max(...n.dari.map((d) => hitung(d.kunci) + 1)) : 0;
    hasil.set(kunci, t);
    return t;
  };
  s.simpul.forEach((n) => hitung(n.kunci));
  return hasil;
}
