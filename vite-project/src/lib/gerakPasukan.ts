/*
 * Lapisan gerak untuk era bulanan: wilayah yang direbut meluas dari titik pendaratan,
 * dan penanda pasukan (bendera + jumlah) bergerak mengikuti waktu visual yang dianimasikan.
 */
import L from "leaflet";
import type { Pasukan, PihakPasukan, Sapuan } from "../types";
import { warnaCerah } from "./warnaCerah";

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

const formatAngka = new Intl.NumberFormat("id-ID");

interface PasukanSiap {
  p: Pasukan;
  m: L.Marker | null;
  angka: HTMLElement | null;
  tampilAngka: number;
}

/** Posisi dan jumlah pasukan pada waktu t; null kalau pasukan belum/tidak lagi bergerak. */
function keadaanPasukan(p: Pasukan, t: number): { lat: number; lng: number; jumlah?: number } | null {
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

export interface LapisanGerak {
  gambar: (t: number) => void;
  tampil: (on: boolean) => void;
  hapus: () => void;
}

export function buatLapisanGerak(map: L.Map, sapuan: Sapuan[], pasukan: Pasukan[]): LapisanGerak {
  const grup = L.layerGroup();
  const daftarSapuan = sapuan.map(siapkanSapuan);
  const daftarPasukan: PasukanSiap[] = pasukan.map((p) => ({ p, m: null, angka: null, tampilAngka: -1 }));
  let terlihat = false;
  let tTerakhir = Number.NaN;

  const gambarSapuan = (t: number) => {
    for (const d of daftarSapuan) {
      const { s } = d;
      const aktif = t > s.mulai + 1e-6 && t < s.akhir - 1e-6;
      if (!aktif) {
        if (d.poly) { grup.removeLayer(d.poly); d.poly = null; }
        continue;
      }
      const f = (t - s.mulai) / (s.akhir - s.mulai);
      const r = d.rMaks * Math.pow(f, 0.75);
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
        if (d.m) { grup.removeLayer(d.m); d.m = null; d.angka = null; d.tampilAngka = -1; }
        continue;
      }
      if (!d.m) {
        d.m = L.marker([k.lat, k.lng], {
          icon: L.divIcon({
            className: "pasukan-shell",
            html: `<span class="pasukan pasukan--${d.p.pihak}" title="${d.p.nama}"><svg class="pasukan__bendera" viewBox="0 0 30 20" aria-hidden="true">${BENDERA[d.p.pihak]}</svg><b></b></span>`,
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

  return {
    gambar(t) {
      tTerakhir = t;
      if (!terlihat) return;
      gambarSapuan(t);
      gambarPasukan(t);
    },
    tampil(on) {
      if (on === terlihat) return;
      terlihat = on;
      if (on) {
        grup.addTo(map);
        if (!Number.isNaN(tTerakhir)) { gambarSapuan(tTerakhir); gambarPasukan(tTerakhir); }
      } else {
        // elemen penanda dibuat ulang Leaflet saat ditambah lagi, jadi lepaskan semua rujukan
        grup.remove();
        grup.clearLayers();
        for (const d of daftarSapuan) d.poly = null;
        for (const d of daftarPasukan) { d.m = null; d.angka = null; d.tampilAngka = -1; }
      }
    },
    hapus() {
      grup.remove();
      grup.clearLayers();
    },
  };
}
