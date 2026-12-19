/*
 * Lapisan gerak untuk era bulanan: wilayah yang direbut meluas dari titik pendaratan,
 * penanda pasukan (simbol satuan ala peta militer: kotak berisi tanda jenis, tanda eselon dan bendera
 * di atasnya, nama satuan paling atas, jumlah di kanan) bergerak mengikuti waktu visual yang dianimasikan,
 * dan penanda pertempuran muncul (dengan kabarnya) saat waktu visual tiba di tanggalnya.
 */
import L from "leaflet";
import type { Bentrok, EselonSatuan, JenisSatuan, Pasukan, PihakPasukan, Sapuan } from "../types";
import { warnaCerah } from "./warnaCerah";
import { keadaanPasukan } from "./posisiPasukan";

type XY = [number, number];

const SISI_LINGKARAN = 36;
const LINGKARAN: XY[] = Array.from({ length: SISI_LINGKARAN }, (_, i) => {
  const s = (i / SISI_LINGKARAN) * Math.PI * 2;
  return [Math.cos(s), Math.sin(s)];
});

function potongGaris(p: XY, q: XY, a: XY, b: XY): XY {
  const d = (p[0] - q[0]) * (a[1] - b[1]) - (p[1] - q[1]) * (a[0] - b[0]);
  if (Math.abs(d) < 1e-12) return q;
  const t = ((p[0] - a[0]) * (a[1] - b[1]) - (p[1] - a[1]) * (a[0] - b[0])) / d;
  return [p[0] + t * (q[0] - p[0]), p[1] + t * (q[1] - p[1])];
}

/** Sutherland–Hodgman: potong cincin dengan poligon cembung berlawanan arah jarum jam. */
function potongCembung(cincin: XY[], klip: XY[]): XY[] {
  let hasil = cincin;
  for (let i = 0; i < klip.length && hasil.length > 0; i++) {
    const a = klip[i]!;
    const b = klip[(i + 1) % klip.length]!;
    const dalam = (p: XY) => (b[0] - a[0]) * (p[1] - a[1]) - (b[1] - a[1]) * (p[0] - a[0]) >= 0;
    const masuk = hasil;
    hasil = [];
    for (let j = 0; j < masuk.length; j++) {
      const kini = masuk[j]!;
      const dulu = masuk[(j + masuk.length - 1) % masuk.length]!;
      const dk = dalam(kini);
      const dd = dalam(dulu);
      if (dk) {
        if (!dd) hasil.push(potongGaris(dulu, kini, a, b));
        hasil.push(kini);
      } else if (dd) {
        hasil.push(potongGaris(dulu, kini, a, b));
      }
    }
  }
  return hasil;
}

interface SapuanSiap {
  s: Sapuan;
  k: number;
  cincin: XY[][];
  ax: number;
  ay: number;
  rMaks: number;
  poly: L.Polygon | null;
}

function siapkanSapuan(s: Sapuan): SapuanSiap {
  const k = Math.cos((s.asal[0] * Math.PI) / 180);
  const cincin = s.bentuk.map((c) => c.map(([lat, lng]): XY => [lng * k, lat]));
  const ax = s.asal[1] * k;
  const ay = s.asal[0];
  let rMaks = 0;
  for (const c of cincin) for (const [x, y] of c) rMaks = Math.max(rMaks, Math.hypot(x - ax, y - ay));
  return { s, k, cincin, ax, ay, rMaks, poly: null };
}

// ——— Bendera kecil (SVG 30×20) ———
const UNION = `<rect width="30" height="20" fill="#012169"/><path d="M0 0L30 20M30 0L0 20" stroke="#fff" stroke-width="4"/><path d="M0 0L30 20M30 0L0 20" stroke="#c8102e" stroke-width="1.5"/><path d="M15 0V20M0 10H30" stroke="#fff" stroke-width="6"/><path d="M15 0V20M0 10H30" stroke="#c8102e" stroke-width="3.4"/>`;
const BENDERA: Record<PihakPasukan, string> = {
  jepang: `<rect width="30" height="20" fill="#fff"/><circle cx="15" cy="10" r="6" fill="#bc002d"/>`,
  belanda: `<rect width="30" height="20" fill="#21468b"/><rect width="30" height="13.4" fill="#fff"/><rect width="30" height="6.7" fill="#ae1c28"/>`,
  indonesia: `<rect width="30" height="20" fill="#fff"/><rect width="30" height="10" fill="#e70011"/>`,
  inggris: UNION,
  amerika: `<rect width="30" height="20" fill="#fff"/>${[0, 2, 4, 6, 8, 10, 12].map((i) => `<rect y="${(i * 20) / 13}" width="30" height="${20 / 13}" fill="#b22234"/>`).join("")}<rect width="13" height="10.8" fill="#3c3b6e"/>`,
  australia: `<rect width="30" height="20" fill="#012169"/><svg width="15" height="10" viewBox="0 0 30 20">${UNION}</svg><path d="M7.5 13l.9 2.2 2.3-.4-1.4 1.9 1.4 1.9-2.3-.4-.9 2.2-.9-2.2-2.3.4 1.4-1.9-1.4-1.9 2.3.4z" fill="#fff"/><circle cx="23" cy="5" r="1" fill="#fff"/><circle cx="20" cy="10" r="1" fill="#fff"/><circle cx="26" cy="9" r="1" fill="#fff"/><circle cx="23" cy="16" r="1.1" fill="#fff"/>`,
};

// ——— Simbol satuan (kotak 28×18, gaya APP-6/NATO yang disederhanakan) ———
const SILANG = `<path class="tanda" d="M1 1L27 17M27 1L1 17"/>`;
const ISI_SIMBOL: Record<JenisSatuan, string> = {
  infanteri: SILANG,
  "lintas-udara": `${SILANG}<path class="tanda" d="M8.5 15q2.75-4 5.5 0q2.75-4 5.5 0"/>`,
  marinir: `${SILANG}<path class="tanda" d="M6 13.2q2-1.8 4 0t4 0t4 0t4 0"/>`,
  artileri: `<circle class="isi" cx="14" cy="9" r="3.4"/>`,
  komando: `<text class="isi" x="14" y="12.6" text-anchor="middle">SF</text>`,
  laskar: SILANG,
  zeni: `<path class="tanda" d="M7.5 12.5v-7h13v7M14 5.5v7"/>`,
};
const ESELON: Record<EselonSatuan, string> = { tentara: "XXXX", korps: "XXX", divisi: "XX", brigade: "X", resimen: "III", batalion: "II", kompi: "I" };

const simbolSatuan = (jenis: JenisSatuan = "infanteri") =>
  `<svg class="pasukan__simbol" viewBox="0 0 28 18" aria-hidden="true"><rect class="bingkai${jenis === "laskar" ? " bingkai--putus" : ""}" x="1" y="1" width="26" height="16"/>${ISI_SIMBOL[jenis]}</svg>`;

const formatAngka = new Intl.NumberFormat("id-ID");

interface PasukanSiap {
  p: Pasukan;
  m: L.Marker | null;
  angka: HTMLElement | null;
  tampilAngka: number;
  /** label nama satuan sedang disembunyikan karena bertabrakan */
  sembunyi: boolean;
}

type Kotak = [number, number, number, number]; // x1, y1, x2, y2 (piksel kontainer)
const tabrak = (a: Kotak, b: Kotak) => a[0] < b[2] && b[0] < a[2] && a[1] < b[3] && b[1] < a[3];

export interface LapisanGerak {
  gambar: (t: number) => void;
  tampil: (on: boolean) => void;
  hapus: () => void;
}

const SAMA = (teks: string) => teks.replace(/[&<>"]/g, (c) => `&#${c.charCodeAt(0)};`);
const LAMA_BENTROK = 3 / 372;
/** Lompatan waktu terbesar yang masih dianggap "berjalan" (kabar pertempuran ikut muncul). */
const LOMPAT_MAKS = 0.3;

const IKON_BENTROK = `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="m8 5 3 1 13 17-2 3L6 9l2-4Zm16 0-3 1L8 23l2 3L26 9l-2-4Z" fill="currentColor" stroke="currentColor" stroke-width="1.2" stroke-linejoin="round"/></svg>`;

interface BentrokSiap {
  b: Bentrok;
  m: L.Marker | null;
  sembunyi: boolean;
}

export function buatLapisanGerak(
  map: L.Map,
  sapuan: Sapuan[],
  pasukan: Pasukan[],
  bentrok: Bentrok[] = [],
  onBentrok?: (waktu: number, nama: string) => void
): LapisanGerak {
  const grup = L.layerGroup();
  const daftarSapuan = sapuan.map(siapkanSapuan);
  const daftarPasukan: PasukanSiap[] = pasukan.map((p) => ({ p, m: null, angka: null, tampilAngka: -1, sembunyi: false }));
  const daftarBentrok: BentrokSiap[] = [...bentrok].sort((a, b) => a.waktu - b.waktu).map((b) => ({ b, m: null, sembunyi: false }));
  let terlihat = false;
  let tTerakhir = Number.NaN;

  const gambarBentrok = (t: number) => {
    for (const d of daftarBentrok) {
      const { b } = d;
      const aktif = t >= b.waktu - 1e-6 && t <= b.waktu + (b.lama ?? LAMA_BENTROK) + 1e-6;
      if (!aktif) {
        if (d.m) { grup.removeLayer(d.m); d.m = null; d.sembunyi = false; }
        continue;
      }
      if (!d.m) {
        d.m = L.marker([b.lat, b.lng], {
          icon: L.divIcon({
            className: "bentrok-shell",
            html: `<span class="bentrok"><span class="bentrok__ikon">${IKON_BENTROK}</span><span class="bentrok__nama">${SAMA(b.nama)}</span></span>`,
            iconSize: L.point(0, 0),
            iconAnchor: L.point(0, 0),
          }),
          interactive: false,
          keyboard: false,
          zIndexOffset: 400,
        });
        grup.addLayer(d.m);
      }
    }
  };

  /** Kabar pertempuran yang terlewati saat waktu berjalan maju sedikit demi sedikit. */
  const kabarkan = (dari: number, ke: number) => {
    if (!onBentrok || Number.isNaN(dari) || ke <= dari || ke - dari > LOMPAT_MAKS) return;
    for (const { b } of daftarBentrok) {
      if (b.waktu > dari + 1e-6 && b.waktu <= ke + 1e-6) onBentrok(b.waktu, b.nama);
    }
  };

  const gambarSapuan = (t: number) => {
    for (const d of daftarSapuan) {
      const { s } = d;
      const aktif = t > s.mulai + 1e-6 && t < s.akhir - 1e-6;
      if (!aktif) {
        if (d.poly) { grup.removeLayer(d.poly); d.poly = null; }
        continue;
      }
      const f = (t - s.mulai) / (s.akhir - s.mulai);
      const r0 = s.rAwal ?? 0;
      const r = r0 + (d.rMaks - r0) * Math.pow(f, 0.75);
      const klip = LINGKARAN.map(([cx, cy]): XY => [d.ax + cx * r, d.ay + cy * r]);
      const hasil: [number, number][][] = [];
      for (const c of d.cincin) {
        const potong = potongCembung(c, klip);
        if (potong.length >= 3) hasil.push(potong.map(([x, y]): [number, number] => [y, x / d.k]));
      }
      if (hasil.length === 0) {
        if (d.poly) { grup.removeLayer(d.poly); d.poly = null; }
        continue;
      }
      if (!d.poly) {
        const w = warnaCerah(s.warna);
        d.poly = L.polygon(hasil, { color: w, weight: 2, opacity: 0.95, fillColor: w, fillOpacity: 0.5, interactive: false, className: "sapuan-wilayah" });
        grup.addLayer(d.poly);
      } else {
        d.poly.setLatLngs(hasil);
      }
    }
  };

  const gambarPasukan = (t: number) => {
    for (const d of daftarPasukan) {
      const k = keadaanPasukan(d.p, t);
      if (!k) {
        if (d.m) { grup.removeLayer(d.m); d.m = null; d.angka = null; d.tampilAngka = -1; d.sembunyi = false; }
        continue;
      }
      if (!d.m) {
        d.m = L.marker([k.lat, k.lng], {
          icon: L.divIcon({
            className: "pasukan-shell",
            html:
              `<span class="pasukan pasukan--${d.p.pihak}" title="${SAMA(d.p.nama)}">` +
              `<span class="pasukan__atas">${d.p.satuan ? `<i class="pasukan__nama">${SAMA(d.p.satuan)}</i>` : ""}` +
              `<svg class="pasukan__bendera" viewBox="0 0 30 20" aria-hidden="true">${BENDERA[d.p.pihak]}</svg>` +
              `${d.p.eselon ? `<em class="pasukan__eselon">${ESELON[d.p.eselon]}</em>` : ""}</span>` +
              `${simbolSatuan(d.p.jenis)}<b></b></span>`,
            iconSize: L.point(0, 0),
            iconAnchor: L.point(0, 0),
          }),
          interactive: false,
          keyboard: false,
          zIndexOffset: 500,
        });
        grup.addLayer(d.m);
        d.angka = d.m.getElement()?.querySelector("b") ?? null;
      } else {
        d.m.setLatLng([k.lat, k.lng]);
      }
      if (!d.angka) d.angka = d.m.getElement()?.querySelector("b") ?? null;
      const jumlah = k.jumlah === undefined ? -1 : Math.round(k.jumlah);
      if (d.angka && jumlah !== d.tampilAngka) {
        d.tampilAngka = jumlah;
        d.angka.textContent = jumlah < 0 ? "" : formatAngka.format(jumlah);
        d.angka.hidden = jumlah < 0;
      }
    }
  };

  /**
   * Label nama (pertempuran dan satuan) disembunyikan bila menabrak label lain atau penanda pasukan.
   * Prioritas: pertempuran terbaru, lalu satuan terbesar. Perkiraan ukuran dari jumlah huruf supaya
   * tidak perlu membaca tata letak DOM di setiap bingkai.
   */
  const rapikan = () => {
    const terpasang: Kotak[] = [];
    const titik = (m: L.Marker) => map.latLngToContainerPoint(m.getLatLng());
    const pasukanAktif = daftarPasukan.filter((d) => d.m);
    // simbol 28×18 berpusat di titik, jumlah di kanannya, bendera + eselon di atasnya
    for (const d of pasukanAktif) {
      const q = titik(d.m!);
      const angka = d.tampilAngka >= 0 ? 8 + formatAngka.format(d.tampilAngka).length * 6.6 : 0;
      terpasang.push([q.x - 15, q.y - 10, q.x + 15 + angka, q.y + 10]);
      terpasang.push([q.x - 11, q.y - 33, q.x + 11, q.y - 10]);
    }
    const bentrokAktif = daftarBentrok.filter((d) => d.m);
    for (const d of bentrokAktif) {
      const q = titik(d.m!);
      terpasang.push([q.x - 13, q.y - 13, q.x + 13, q.y + 13]);
    }
    const atur = (el: HTMLElement | null | undefined, sembunyi: boolean) => {
      if (el) el.style.visibility = sembunyi ? "hidden" : "";
    };
    for (const d of [...bentrokAktif].sort((a, b) => b.b.waktu - a.b.waktu)) {
      const q = titik(d.m!);
      const w = d.b.nama.length * 5.9 + 14;
      const kotak: Kotak = [q.x - w / 2, q.y + 14, q.x + w / 2, q.y + 31];
      const sembunyi = terpasang.some((k) => tabrak(k, kotak));
      if (!sembunyi) terpasang.push(kotak);
      if (sembunyi !== d.sembunyi) {
        d.sembunyi = sembunyi;
        atur(d.m!.getElement()?.querySelector<HTMLElement>(".bentrok__nama"), sembunyi);
      }
    }
    for (const d of [...pasukanAktif].filter((d) => d.p.satuan).sort((a, b) => b.tampilAngka - a.tampilAngka)) {
      const q = titik(d.m!);
      const w = d.p.satuan!.length * 5.6 + 12;
      const kotak: Kotak = [q.x - w / 2, q.y - 49, q.x + w / 2, q.y - 34];
      const sembunyi = terpasang.some((k) => tabrak(k, kotak));
      if (!sembunyi) terpasang.push(kotak);
      if (sembunyi !== d.sembunyi) {
        d.sembunyi = sembunyi;
        atur(d.m!.getElement()?.querySelector<HTMLElement>(".pasukan__nama"), sembunyi);
      }
    }
  };
  const saatZoom = () => { if (terlihat) rapikan(); };
  map.on("zoomend", saatZoom);

  return {
    gambar(t) {
      const dulu = tTerakhir;
      tTerakhir = t;
      if (!terlihat) return;
      kabarkan(dulu, t);
      gambarSapuan(t);
      gambarBentrok(t);
      gambarPasukan(t);
      rapikan();
    },
    tampil(on) {
      if (on === terlihat) return;
      terlihat = on;
      if (on) {
        grup.addTo(map);
        if (!Number.isNaN(tTerakhir)) { gambarSapuan(tTerakhir); gambarBentrok(tTerakhir); gambarPasukan(tTerakhir); rapikan(); }
      } else {
        // elemen penanda dibuat ulang Leaflet saat ditambah lagi, jadi lepaskan semua rujukan
        grup.remove();
        grup.clearLayers();
        for (const d of daftarSapuan) d.poly = null;
        for (const d of daftarPasukan) { d.m = null; d.angka = null; d.tampilAngka = -1; d.sembunyi = false; }
        for (const d of daftarBentrok) { d.m = null; d.sembunyi = false; }
      }
    },
    hapus() {
      map.off("zoomend", saatZoom);
      grup.remove();
      grup.clearLayers();
    },
  };
}
