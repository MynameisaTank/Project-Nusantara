// Proxy ubin awan OpenWeatherMap. Kunci API (OWM_API_KEY) hanya ada di server,
// jadi tidak ikut terbawa ke kode peramban. Dipakai Vercel (folder api/) dan oleh
// middleware dev di vite.config.ts.

const URL_UBIN = "https://tile.openweathermap.org/map/clouds_new";
const ZOOM_MAKS = 10;

function bilangan(nilai: string | null): number | null {
  return nilai !== null && /^\d{1,7}$/.test(nilai) ? Number(nilai) : null;
}

export async function GET(request: Request): Promise<Response> {
  const kunci = (process.env.OWM_API_KEY ?? "").trim();
  if (!kunci) return new Response("OWM_API_KEY belum diatur", { status: 404, headers: { "Cache-Control": "no-store" } });

  const params = new URL(request.url).searchParams;
  const z = bilangan(params.get("z"));
  const x = bilangan(params.get("x"));
  const y = bilangan(params.get("y"));
  // Hanya ubin yang sah, supaya fungsi ini tidak bisa dipakai sebagai proxy bebas.
  if (z === null || x === null || y === null || z > ZOOM_MAKS || x >= 2 ** z || y >= 2 ** z) {
    return new Response("Ubin tidak valid", { status: 400, headers: { "Cache-Control": "no-store" } });
  }

  try {
    const hulu = await fetch(`${URL_UBIN}/${z}/${x}/${y}.png?appid=${encodeURIComponent(kunci)}`);
    if (!hulu.ok) return new Response("Gagal mengambil ubin awan", { status: 502, headers: { "Cache-Control": "no-store" } });
    return new Response(hulu.body, {
      status: 200,
      headers: {
        "Content-Type": "image/png",
        // Awan diperbarui tiap beberapa menit; CDN Vercel membagi satu ubin ke semua pengunjung,
        // jadi jatah 60 permintaan/menit di OWM tidak cepat habis.
        "Cache-Control": "public, max-age=600, s-maxage=900, stale-while-revalidate=3600",
      },
    });
  } catch {
    return new Response("Gagal menghubungi OpenWeatherMap", { status: 502, headers: { "Cache-Control": "no-store" } });
  }
}
