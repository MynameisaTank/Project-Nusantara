/*
 * Waktu peta disimpan sebagai angka tahun. Era bulanan memakai pecahan 1/12 per bulan:
 * Maret 1942 = (1942 * 12 + 2) / 12. Di rentang harian, satu bulan dibagi 31 kisi hari
 * (1/372 tahun), jadi awal bulan tetap tepat di kisi bulan dan tanggal 3 Maret 1942 = Maret 1942 + 2/372.
 * Kisi hari yang tidak ada (mis. 30 Februari) dilewati saat melangkah.
 */
export const NAMA_BULAN = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"] as const;
export const NAMA_BULAN_PANJANG = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"] as const;

/** Kisi hari per tahun (12 bulan × 31). */
export const KISI_HARI = 372;
const HARI = 1 / KISI_HARI;

/** Nilai waktu untuk bulan tertentu (bulan 1–12). */
export function bln(tahun: number, bulan = 1): number {
  return (tahun * 12 + bulan - 1) / 12;
}

/** Nilai waktu untuk tanggal tertentu. Hari boleh pecahan (mis. 1.5 = tengah hari). */
export function tgl(tahun: number, bulan: number, hari: number): number {
  return ((tahun * 12 + bulan - 1) * 31 + (hari - 1)) / KISI_HARI;
}

function jumlahHari(tahun: number, bulan: number): number {
  return new Date(Date.UTC(tahun, bulan, 0)).getUTCDate();
}

// ——— Rentang harian era aktif (diatur App saat era berganti) ———
let rentangHarian: [number, number][] = [];

export function aturRentangHarian(r: [number, number][] | undefined): void {
  rentangHarian = r ?? [];
}

/** Apakah waktu t berada di rentang yang kalendernya maju per hari. */
export function diHarian(t: number): boolean {
  return rentangHarian.some(([a, b]) => t >= a - 1e-9 && t < b - 1e-9);
}

/** Tepat di awal bulan? */
export function diKisiBulan(t: number): boolean {
  return Math.abs(t * 12 - Math.round(t * 12)) < 1e-6;
}

/** Bulatkan ke bulan terdekat. */
export function bulatkanBulan(t: number): number {
  return Math.round(t * 12) / 12;
}

/** Tahun, bulan (1–12), dan hari (1–31) dari nilai waktu. */
export function pecahTanggal(t: number): { tahun: number; bulan: number; hari: number } {
  const idx = Math.floor(t * KISI_HARI + 1e-6);
  const bIdx = Math.floor(idx / 31);
  return { tahun: Math.floor(bIdx / 12), bulan: (((bIdx % 12) + 12) % 12) + 1, hari: idx - bIdx * 31 + 1 };
}

/** Tahun dan bulan (1–12) dari nilai waktu. */
export function pecahBulan(t: number): { tahun: number; bulan: number } {
  const idx = Math.round(t * 12);
  return { tahun: Math.floor(idx / 12), bulan: (((idx % 12) + 12) % 12) + 1 };
}

/** "Mar 1942" untuk era bulanan, "3 Mar 1942" di rentang harian, "1942" untuk era tahunan. */
export function labelWaktu(t: number, bulanan: boolean, panjang = false): string {
  if (!bulanan) return String(Math.round(t));
  const nama = panjang ? NAMA_BULAN_PANJANG : NAMA_BULAN;
  if (diHarian(t) || !diKisiBulan(t)) {
    const { tahun, bulan, hari } = pecahTanggal(t);
    return `${hari} ${nama[bulan - 1]} ${tahun}`;
  }
  const { tahun, bulan } = pecahBulan(t);
  return `${nama[bulan - 1]} ${tahun}`;
}

/** Satuan langkah di waktu t, untuk label tombol. */
export function satuanLangkah(t: number, bulanan: boolean): "hari" | "bulan" | "tahun" {
  if (!bulanan) return "tahun";
  return diHarian(t) ? "hari" : "bulan";
}

/** Langkah maju satu satuan: sehari di rentang harian, sebulan di luar, setahun di era tahunan. */
export function majuWaktu(t: number, bulanan: boolean): number {
  if (!bulanan) return Math.round(t) + 1;
  if (diHarian(t)) {
    let idx = Math.floor(t * KISI_HARI + 1e-6) + 1;
    // lewati kisi hari yang tidak ada di kalender
    for (;;) {
      const { tahun, bulan, hari } = pecahTanggal(idx * HARI);
      if (hari <= jumlahHari(tahun, bulan)) break;
      idx += 1;
    }
    return idx * HARI;
  }
  return (Math.floor(t * 12 + 1e-6) + 1) / 12;
}

/** Langkah mundur satu satuan. */
export function mundurWaktu(t: number, bulanan: boolean): number {
  if (!bulanan) return Math.round(t) - 1;
  const sebelum = t - 1e-6;
  if (diHarian(sebelum)) {
    let idx = Math.ceil(t * KISI_HARI - 1e-6) - 1;
    for (;;) {
      const { tahun, bulan, hari } = pecahTanggal(idx * HARI);
      if (hari <= jumlahHari(tahun, bulan)) break;
      idx -= 1;
    }
    return idx * HARI;
  }
  return (Math.ceil(t * 12 - 1e-6) - 1) / 12;
}

/** Lama satu langkah (detik dasar autoplay pada 1x): hari lebih cepat dari bulan, tapi gerak per bulan jauh lebih pelan. */
export function jedaLangkahMs(t: number, bulanan: boolean): number {
  if (!bulanan) return 2000;
  return diHarian(t) ? 260 : 700;
}

/** Faktor perlambatan autoplay di waktu t (1 = normal). */
export function faktorLambat(t: number, lambat: [number, number, number][] | undefined): number {
  const r = lambat?.find(([a, b]) => t >= a - 1e-9 && t < b - 1e-9);
  return r ? r[2] : 1;
}

/** Langkah waktu satu putaran: sebulan atau setahun. */
export function langkahWaktu(bulanan: boolean): number {
  return bulanan ? 1 / 12 : 1;
}

/** Pembulatan sesuai satuan era: hari di rentang harian, bulan di luarnya. */
export function bulatkanWaktu(t: number, bulanan: boolean): number {
  if (!bulanan) return Math.round(t);
  if (diHarian(t)) return Math.floor(t * KISI_HARI + 1e-6) / KISI_HARI;
  return bulatkanBulan(t);
}
