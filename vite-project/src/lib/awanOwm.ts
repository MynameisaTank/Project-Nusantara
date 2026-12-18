// Awan nyata dari OpenWeatherMap (lapisan "clouds_new"), dipakai peta 2D dan bumi 3D.
// Ubin diambil lewat /api/awan (api/awan.ts), yang memegang kunci OWM_API_KEY di server,
// jadi kuncinya tidak pernah sampai ke peramban. Tanpa kunci, awan tidak ditampilkan.

const URL_UBIN = "/api/awan?z={z}&x={x}&y={y}";

export const ATRIBUSI_AWAN = 'Awan &copy; <a href="https://openweathermap.org/" target="_blank" rel="noopener">OpenWeatherMap</a>';

/** Templat URL ubin untuk Leaflet. */
export function urlUbinAwan(): string {
  return URL_UBIN;
}

/** Gambar transparan 1x1, supaya ubin yang gagal dimuat (mis. kunci belum diatur) tidak tampil sebagai gambar rusak. */
export const UBIN_KOSONG = "data:image/gif;base64,R0lGODlhAQABAIAAAAAAAP///yH5BAEAAAAALAAAAAABAAEAAAIBRAA7";

/** Zoom 2 = 4 x 4 ubin (16 permintaan), cukup tajam untuk seluruh bola. */
const ZOOM_BUMI = 2;
const UKURAN_UBIN = 256;

function muatUbin(z: number, x: number, y: number): Promise<HTMLImageElement | null> {
  return new Promise((selesai) => {
    const img = new Image();
    img.onload = () => selesai(img);
    img.onerror = () => selesai(null);
    img.src = URL_UBIN.replace("{z}", String(z)).replace("{x}", String(x)).replace("{y}", String(y));
  });
}

async function buatGambarAwanDunia(): Promise<HTMLCanvasElement | null> {
  const n = 2 ** ZOOM_BUMI;
  const ubin = await Promise.all(
    Array.from({ length: n * n }, (_, i) => muatUbin(ZOOM_BUMI, i % n, Math.floor(i / n)))
  );
  if (ubin.every((u) => !u)) return null;

  // Susun ubin menjadi satu gambar Web Mercator.
  const mercator = document.createElement("canvas");
  mercator.width = n * UKURAN_UBIN;
  mercator.height = n * UKURAN_UBIN;
  const ctxMercator = mercator.getContext("2d");
  if (!ctxMercator) return null;
  ubin.forEach((img, i) => {
    if (img) ctxMercator.drawImage(img, (i % n) * UKURAN_UBIN, Math.floor(i / n) * UKURAN_UBIN, UKURAN_UBIN, UKURAN_UBIN);
  });

  // Ubah ke equirectangular (2:1) seperti tekstur bumi: tiap baris lintang diambil dari baris Mercator yang sesuai.
  const lebar = mercator.width;
  const tinggi = lebar / 2;
  const hasil = document.createElement("canvas");
  hasil.width = lebar;
  hasil.height = tinggi;
  const ctx = hasil.getContext("2d");
  if (!ctx) return null;
  for (let y = 0; y < tinggi; y++) {
    const lintang = 90 - ((y + 0.5) / tinggi) * 180;
    if (Math.abs(lintang) > 85) continue; // di luar jangkauan Web Mercator
    const rad = (lintang * Math.PI) / 180;
    const yMercator = ((1 - Math.log(Math.tan(Math.PI / 4 + rad / 2)) / Math.PI) / 2) * mercator.height;
    const sumber = Math.min(mercator.height - 1, Math.max(0, Math.floor(yMercator)));
    ctx.drawImage(mercator, 0, sumber, lebar, 1, 0, y, lebar, 1);
  }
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
