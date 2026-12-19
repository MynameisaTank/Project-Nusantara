/*
 * Waktu peta disimpan sebagai angka tahun. Era bulanan memakai pecahan 1/12 per bulan:
 * Maret 1942 = (1942 * 12 + 2) / 12. Semua nilai dibentuk dengan rumus yang sama (bilangan bulat / 12),
 * jadi perbandingan antar nilai tetap tepat tanpa galat pembulatan.
 */
export const NAMA_BULAN = ["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"] as const;
export const NAMA_BULAN_PANJANG = ["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"] as const;

/** Nilai waktu untuk bulan tertentu (bulan 1–12). */
export function bln(tahun: number, bulan = 1): number {
  return (tahun * 12 + bulan - 1) / 12;
}

/** Bulatkan ke bulan terdekat. */
export function bulatkanBulan(t: number): number {
  return Math.round(t * 12) / 12;
}

/** Tahun dan bulan (1–12) dari nilai waktu. */
export function pecahBulan(t: number): { tahun: number; bulan: number } {
  const idx = Math.round(t * 12);
  return { tahun: Math.floor(idx / 12), bulan: (((idx % 12) + 12) % 12) + 1 };
}

/** "Mar 1942" untuk era bulanan, "1942" untuk era tahunan. */
export function labelWaktu(t: number, bulanan: boolean, panjang = false): string {
  if (!bulanan) return String(Math.round(t));
  const { tahun, bulan } = pecahBulan(t);
  return `${(panjang ? NAMA_BULAN_PANJANG : NAMA_BULAN)[bulan - 1]} ${tahun}`;
}

/** Langkah waktu satu putaran: sebulan atau setahun. */
export function langkahWaktu(bulanan: boolean): number {
  return bulanan ? 1 / 12 : 1;
}

/** Pembulatan sesuai satuan era. */
export function bulatkanWaktu(t: number, bulanan: boolean): number {
  return bulanan ? bulatkanBulan(t) : Math.round(t);
}
