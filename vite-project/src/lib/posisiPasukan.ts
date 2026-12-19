import type { Pasukan } from "../types";

/** Posisi dan jumlah pasukan pada waktu t; null kalau pasukan belum/tidak lagi bergerak. */
export function keadaanPasukan(p: Pasukan, t: number): { lat: number; lng: number; jumlah?: number } | null {
  const ttk = p.titik;
  if (ttk.length === 0) return null;
  const awal = ttk[0]!;
  const akhir = ttk[ttk.length - 1]!;
  if (t < awal[0] - 1e-6 || t > akhir[0] + 1e-6) return null;
  // jumlah terakhir yang diketahui sampai titik i
  const jumlahSampai = (i: number) => {
    for (let j = i; j >= 0; j--) if (ttk[j]![3] !== undefined) return ttk[j]![3];
    return undefined;
  };
  for (let i = 0; i < ttk.length - 1; i++) {
    const a = ttk[i]!;
    const b = ttk[i + 1]!;
    if (t <= b[0] + 1e-9) {
      const f = b[0] > a[0] ? Math.max(0, Math.min(1, (t - a[0]) / (b[0] - a[0]))) : 1;
      const ja = jumlahSampai(i);
      const jb = b[3] ?? ja;
      return {
        lat: a[1] + (b[1] - a[1]) * f,
        lng: a[2] + (b[2] - a[2]) * f,
        jumlah: ja === undefined || jb === undefined ? ja ?? jb : ja + (jb - ja) * f,
      };
    }
  }
  return { lat: akhir[1], lng: akhir[2], jumlah: jumlahSampai(ttk.length - 1) };
}
