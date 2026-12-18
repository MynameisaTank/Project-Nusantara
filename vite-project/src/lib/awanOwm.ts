// Awan nyata dari OpenWeatherMap (lapisan "clouds_new"), dipakai peta 2D dan bumi 3D.
// Ubin diambil lewat /api/awan (api/awan.ts), yang memegang kunci OWM_API_KEY di server,
// jadi kuncinya tidak pernah sampai ke peramban. Tanpa kunci, awan tidak ditampilkan.

const URL_UBIN = "/api/awan?z={z}&x={x}&y={y}";

export const ATRIBUSI_AWAN = 'Awan &copy; <a href="https://openweathermap.org/" target="_blank" rel="noopener">OpenWeatherMap</a>';

/** Zoom 2 = 4 x 4 ubin (16 permintaan), cukup tajam untuk seluruh bola. */
const ZOOM_BUMI = 2;
export const UKURAN_UBIN = 256;

/** Ubin dari /api/awan (asal yang sama, jadi pikselnya boleh dibaca kanvas). null kalau gagal. */
export function muatUbinAwan(z: number, x: number, y: number): Promise<HTMLImageElement | null> {
  return new Promise((selesai) => {
    const img = new Image();
    img.onload = () => selesai(img);
    img.onerror = () => selesai(null);
    img.src = URL_UBIN.replace("{z}", String(z)).replace("{x}", String(x)).replace("{y}", String(y));
  });
}

/**
 * Ubin OWM berisi putih yang sangat tipis (alfa paling tinggi sekitar 0,5, rata-rata 0,15),
 * jadi di atas peta tampak sebagai kabut abu-abu. Warnanya dijadikan putih bersih dan alfanya
 * dipertebal dengan kurva 1 - (1 - a)^k: awan tipis kira-kira dua kali lipat, awan tebal mendekati pekat.
 */
const PENEBAL_ALFA = 2.3;
const TABEL_ALFA = Uint8ClampedArray.from({ length: 256 }, (_, a) => Math.round(255 * (1 - Math.pow(1 - a / 255, PENEBAL_ALFA))));

/** Memutihkan dan mempertebal awan di kanvas; dipakai peta 2D (per ubin) dan bumi 3D. */
export function putihkanAwan(ctx: CanvasRenderingContext2D, lebar: number, tinggi: number): void {
  const gambar = ctx.getImageData(0, 0, lebar, tinggi);
  const piksel = gambar.data;
  for (let i = 3; i < piksel.length; i += 4) {
    const alfa = piksel[i] ?? 0;
    if (alfa === 0) continue;
    piksel[i - 3] = 255;
    piksel[i - 2] = 255;
    piksel[i - 1] = 255;
    piksel[i] = TABEL_ALFA[alfa] ?? alfa;
  }
  ctx.putImageData(gambar, 0, 0);
}

async function buatGambarAwanDunia(): Promise<HTMLCanvasElement | null> {
  const n = 2 ** ZOOM_BUMI;
  const ubin = await Promise.all(
    Array.from({ length: n * n }, (_, i) => muatUbinAwan(ZOOM_BUMI, i % n, Math.floor(i / n)))
  );
  if (ubin.every((u) => !u)) return null;

  // Susun ubin menjadi satu gambar Web Mercator.
  const mercator = document.createElement("canvas");
  mercator.width = n * UKURAN_UBIN;
  mercator.height = n * UKURAN_UBIN;
  const ctxMercator = mercator.getContext("2d", { willReadFrequently: true });
  if (!ctxMercator) return null;
  ubin.forEach((img, i) => {
    if (img) ctxMercator.drawImage(img, (i % n) * UKURAN_UBIN, Math.floor(i / n) * UKURAN_UBIN, UKURAN_UBIN, UKURAN_UBIN);
  });
  putihkanAwan(ctxMercator, mercator.width, mercator.height);

  // Ubah ke equirectangular (2:1) seperti tekstur bumi: tiap baris lintang diambil dari baris Mercator yang sesuai.
  const lebar = mercator.width;
  const tinggi = lebar / 2;
  const proyeksi = document.createElement("canvas");
  proyeksi.width = lebar;
  proyeksi.height = tinggi;
  const ctxProyeksi = proyeksi.getContext("2d");
  if (!ctxProyeksi) return null;
  for (let y = 0; y < tinggi; y++) {
    const lintang = 90 - ((y + 0.5) / tinggi) * 180;
    if (Math.abs(lintang) > 85) continue; // di luar jangkauan Web Mercator
    const rad = (lintang * Math.PI) / 180;
    const yMercator = ((1 - Math.log(Math.tan(Math.PI / 4 + rad / 2)) / Math.PI) / 2) * mercator.height;
    const sumber = Math.min(mercator.height - 1, Math.max(0, Math.floor(yMercator)));
    ctxProyeksi.drawImage(mercator, 0, sumber, lebar, 1, 0, y, lebar, 1);
  }

  // Dihaluskan sekali di sini (tepi petak data awan dan garis hasil pengambilan per baris).
  // Salinan kiri dan kanan ikut digambar supaya sambungan di garis 180° tidak tampak.
  // Peramban tanpa ctx.filter mengabaikannya dan memakai gambar apa adanya.
  const hasil = document.createElement("canvas");
  hasil.width = lebar;
  hasil.height = tinggi;
  const ctx = hasil.getContext("2d");
  if (!ctx) return proyeksi;
  ctx.filter = "blur(1.5px)";
  for (const geser of [-lebar, 0, lebar]) ctx.drawImage(proyeksi, geser, 0);
  return hasil;
}

let janjiDunia: Promise<HTMLCanvasElement | null> | null = null;

/**
 * Awan seluruh dunia dalam proyeksi equirectangular, untuk dibungkus ke bola.
 * Dimuat sekali per sesi; kalau gagal, dicoba lagi saat bumi dibuka berikutnya.
 */
export function gambarAwanDunia(): Promise<HTMLCanvasElement | null> {
  if (!janjiDunia) {
    janjiDunia = buatGambarAwanDunia()
      .catch(() => null)
      .then((hasil) => {
        if (!hasil) janjiDunia = null;
        return hasil;
      });
  }
  return janjiDunia;
}
