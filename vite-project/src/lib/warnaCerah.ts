/**
 * Mencerahkan warna wilayah untuk isian peta: saturasi dinaikkan dan kecerahan diangkat ke kisaran tengah.
 * Warna asli di berkas data tetap dipakai untuk teks label supaya tulisannya tetap terbaca.
 */
const tersimpan = new Map<string, string>();

export function warnaCerah(hex: string): string {
  const ada = tersimpan.get(hex);
  if (ada) return ada;
  const m = /^#?([0-9a-f]{6})$/i.exec(hex.trim());
  if (!m || !m[1]) return hex;
  const n = parseInt(m[1], 16);
  const r = ((n >> 16) & 255) / 255;
  const g = ((n >> 8) & 255) / 255;
  const b = (n & 255) / 255;
  const maks = Math.max(r, g, b);
  const min = Math.min(r, g, b);
  const l = (maks + min) / 2;
  const d = maks - min;
  let h = 0;
  let s = 0;
  if (d > 0) {
    s = d / (1 - Math.abs(2 * l - 1));
    if (maks === r) h = ((g - b) / d) % 6;
    else if (maks === g) h = (b - r) / d + 2;
    else h = (r - g) / d + 4;
    h *= 60;
    if (h < 0) h += 360;
  }
  // abu-abu (mis. pendudukan Jepang) tetap abu-abu, hanya sedikit diterangkan
  const s2 = s < 0.08 ? s : Math.min(0.97, s * 1.5 + 0.12);
  const l2 = Math.min(0.64, Math.max(0.54, l + 0.14));
  const hasil = dariHsl(h, s2, l2);
  tersimpan.set(hex, hasil);
  return hasil;
}

function dariHsl(h: number, s: number, l: number): string {
  const c = (1 - Math.abs(2 * l - 1)) * s;
  const x = c * (1 - Math.abs(((h / 60) % 2) - 1));
  const m = l - c / 2;
  const [r, g, b] =
    h < 60 ? [c, x, 0] : h < 120 ? [x, c, 0] : h < 180 ? [0, c, x] : h < 240 ? [0, x, c] : h < 300 ? [x, 0, c] : [c, 0, x];
  const ke = (v: number) => Math.round((v + m) * 255).toString(16).padStart(2, "0");
  return `#${ke(r)}${ke(g)}${ke(b)}`;
}
