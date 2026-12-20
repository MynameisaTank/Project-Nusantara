import { useCallback, useEffect, useRef, useState } from "react";
import L from "leaflet";
import "leaflet/dist/leaflet.css";
import { KATEGORI } from "../data/era";
import type { Kerajaan } from "../data/kerajaan";
import type { Bentrok, GarisDepan, Pasukan, Sapuan, SejarahEvent } from "../types";
import { buatLapisanGerak, type LapisanGerak } from "../lib/gerakPasukan";
import { gerakDikurangi } from "./reactbits/gerak";
import { KISI_HARI, labelWaktu } from "../lib/waktu";
import { isUtama } from "../lib/jenis";
import { kekuatanPadaTahun, opasitasWilayah } from "../lib/kekuasaan";
import { JALUR_DAGANG, LABEL_JENIS_JALUR, WARNA_JALUR, type JalurDagang } from "../data/jalurDagang";
import { warnaCerah } from "../lib/warnaCerah";
import { MODA_LABEL, MODA_SVG } from "../lib/moda";
import { perjalananDekat } from "../lib/perjalanan";
import { layarKecil } from "../lib/layar";
import { ATRIBUSI_AWAN, muatUbinAwan, putihkanAwan, UKURAN_UBIN } from "../lib/awanOwm";
import "../styles/jenis-event.css";
import "../styles/penanda-pin.css";
import "../styles/perjalanan.css";
import "../styles/wilayah.css";

const DURASI_PERJALANAN_MS = 9000;
const BAGIAN_JALAN = 0.85;
const AMBANG_LABEL_WILAYAH = 0.12;

interface Props {
  active: SejarahEvent[];
  events: SejarahEvent[];
  year: number;
  done: Record<string, true>;
  selectedId: string | null;
  onSelect: (id: string) => void;
  wilayah: Kerajaan[];
  tampilkanWilayah: boolean;
  onKingdomSelect: (id: string) => void;
  darkMap?: boolean;
  /** awan nyata dari OpenWeatherMap; false = dimatikan lewat tombol */
  awan?: boolean;
  /** jalur dagang yang aktif pada tahun berjalan */
  jalur?: boolean;
  /** perangkat lemah: tanpa relief dan animasi ubin, bentuk wilayah lebih sederhana */
  ringan?: boolean;
  /** dipanggil saat tombol bumi ditekan atau peta diperkecil terus-menerus */
  onBumi?: () => void;
  /** era bulanan: kabar dan label memakai nama bulan */
  bulanan?: boolean;
  /** garis depan/demarkasi era ini */
  garis?: GarisDepan[];
  /** perebutan wilayah yang meluas dari titik pendaratan */
  sapuan?: Sapuan[];
  /** pertempuran/pendaratan yang kabarnya muncul saat pasukan tiba */
  bentrok?: Bentrok[];
  /** penanda pasukan bergerak dengan jumlahnya */
  pasukan?: Pasukan[];
  /** klik penanda satuan atau pertempuran */
  onPilihMiliter?: (jenis: "satuan" | "bentrok", id: string) => void;
  /** permintaan zoom ke medan tempur; n berubah tiap permintaan */
  fokus?: { batas: [[number, number], [number, number]]; n: number };
}

const RETINA_ASLI = L.Browser.retina;

// Lebar label diperkirakan dari jumlah huruf supaya tidak perlu mengukur DOM.
const LEBAR_HURUF_LABEL = 6.4;
const PADDING_LABEL = 20;
const TINGGI_LABEL = 20;

/** Di layar sempit, sembunyikan label yang menabrak label kerajaan yang lebih kuat. */
function tipiskanLabel(
  map: L.Map,
  layer: L.LayerGroup,
  labels: Map<string, L.Marker>,
  kekuatan: Map<string, number>,
  nama: Map<string, string>
): void {
  const kandidat = [...labels].filter(([, marker]) => layer.hasLayer(marker));
  kandidat.sort((a, b) => (kekuatan.get(b[0]) ?? 0) - (kekuatan.get(a[0]) ?? 0));
  const terpakai: [number, number, number, number][] = [];
  for (const [id, marker] of kandidat) {
    const titik = map.latLngToContainerPoint(marker.getLatLng());
    const setengahLebar = ((nama.get(id)?.length ?? 8) * LEBAR_HURUF_LABEL + PADDING_LABEL) / 2;
    const kotak: [number, number, number, number] = [
      titik.x - setengahLebar,
      titik.y - TINGGI_LABEL / 2,
      titik.x + setengahLebar,
      titik.y + TINGGI_LABEL / 2
    ];
    const bentrok = terpakai.some(
      (k) => kotak[0] < k[2] && kotak[2] > k[0] && kotak[1] < k[3] && kotak[3] > k[1]
    );
    marker.getElement()?.classList.toggle("is-tersembunyi", bentrok);
    if (!bentrok) terpakai.push(kotak);
  }
}

function centroid(ring: [number, number][]): [number, number] {
  if (ring.length === 0) return [0, 0];
  let lat = 0, lng = 0;
  for (const [a, b] of ring) { lat += a; lng += b; }
  return [lat / ring.length, lng / ring.length];
}

/*
 * Animasi perbatasan: bentuk wilayah mengembang dari pusatnya saat kekuatan naik dan menyusut saat turun.
 * Bentuk penuh = wilayah terluas yang digambar; ukuran di antaranya hanya perkiraan visual dari angka kekuatan.
 */
const SKALA_MIN = 0.42;
const LAMA_TWEEN_MS = 320;

function skalaBentuk(bentuk: [number, number][][], f: number): [number, number][][] {
  if (f >= 0.999) return bentuk;
  return bentuk.map((ring) => {
    const [cy, cx] = centroid(ring);
    return ring.map(([a, b]) => [cy + (a - cy) * f, cx + (b - cx) * f] as [number, number]);
  });
}

function skalaKekuatan(k: Kerajaan, power: number): number {
  if (k.jenis === "kolonial" || k.bentukTetap) return 1;
  let puncak = 0.01;
  for (const [, v] of k.kekuatan) if (v > puncak) puncak = v;
  return SKALA_MIN + (1 - SKALA_MIN) * Math.sqrt(Math.min(1, power / puncak));
}

/** Jalur dagang: pane SVG sendiri (bukan kanvas) supaya garis putus-putusnya bisa dianimasikan dengan CSS. */
function pasangJalur(map: L.Map): { grup: Map<string, L.LayerGroup>; data: JalurDagang[] } {
  const pane = map.createPane("jalur");
  pane.style.zIndex = "430";
  const renderer = L.svg({ pane: "jalur" });
  const grup = new Map<string, L.LayerGroup>();
  for (const j of JALUR_DAGANG) {
    const warna = WARNA_JALUR[j.jenis];
    const g = L.layerGroup();
    const tip = `<strong>${j.nama}</strong><br><span class="jalur-tip__jenis">${LABEL_JENIS_JALUR[j.jenis]} · ${j.mulai}–${j.akhir}</span><br>${j.barang}${j.catatan ? `<br><em>${j.catatan}</em>` : ""}`;
    for (const garis of j.bagian) {
      g.addLayer(L.polyline(garis, { pane: "jalur", renderer, color: "#fffaf0", weight: 6, opacity: 0.55, interactive: false, className: "jalur-alas" }));
      const atas = L.polyline(garis, { pane: "jalur", renderer, color: warna, weight: 2.6, opacity: 0.95, dashArray: "7 9", lineCap: "round", className: `jalur-dagang jalur-dagang--${j.jenis}` });
      atas.bindTooltip(tip, { sticky: true, className: "jalur-tip", direction: "top", offset: L.point(0, -6) });
      g.addLayer(atas);
    }
    grup.set(j.id, g);
  }
  return { grup, data: JALUR_DAGANG };
}

interface TampilWilayah { f: number; op: number; fTerpasang: number }

function geraklahPelan(): boolean {
  return typeof window !== "undefined" && (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false);
}

/** Kabar singkat di atas peta saat kerajaan muncul atau memudar selama waktu berjalan. */
function tampilkanKabar(wadah: HTMLElement, teks: string) {
  let tumpuk = wadah.querySelector<HTMLDivElement>(".wilayah-kabar-tumpuk");
  if (!tumpuk) {
    tumpuk = document.createElement("div");
    tumpuk.className = "wilayah-kabar-tumpuk";
    tumpuk.setAttribute("aria-live", "polite");
    wadah.appendChild(tumpuk);
  }
  while (tumpuk.children.length >= 3) tumpuk.firstElementChild?.remove();
  const el = document.createElement("div");
  el.className = "wilayah-kabar";
  el.textContent = teks;
  tumpuk.appendChild(el);
  window.setTimeout(() => el.classList.add("is-pergi"), 3200);
  window.setTimeout(() => el.remove(), 3700);
}

const EVENT_SYMBOLS: Record<string, string> = {
  politik: `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 13 16 6l11 7H5Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M7 26h18M9 14v10m5-10v10m4-10v10m5-10v10M6 27h20" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  perang: `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="m8 5 3 1 13 17-2 3L6 9l2-4Zm16 0-3 1L8 23l2 3L26 9l-2-4Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="m5 7 3-3 3 3M21 25l3 3 3-3M24 7l3-3 3 3M5 25l3 3 3-3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  perdagangan: `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 4v19M16 6 7 20h9M18 10l8 10h-8M5 23c3 3 6 3 11 3s8 0 11-3" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="M4 28h24" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round"/></svg>`,
  agama: `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M16 4v24M7 11h18M9 11c0 7 3 11 7 11s7-4 7-11" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  diplomasi: `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M5 9h22v14H5zM9 14h14M9 18h9" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/><path d="m12 5 4 4 4-4" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>`,
  budaya: `<svg viewBox="0 0 32 32" aria-hidden="true"><path d="M4 8c5-2 9-1 12 2v17c-3-3-7-4-12-2V8Zm24 0c-5-2-9-1-12 2v17c3-3 7-4 12-2V8Z" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linejoin="round"/><path d="M8 13c2-.4 4 0 5 1m-5 3c2-.4 4 0 5 1m6-4c2-1 3-1 5-1m-5 5c2-1 3-1 5-1" fill="none" stroke="currentColor" stroke-width="1.4" stroke-linecap="round"/></svg>`
};

function makeEventIcon(categoryId: string, color: string, kind: "utama" | "sampingan") {
  const symbol = EVENT_SYMBOLS[categoryId] ?? EVENT_SYMBOLS.politik;

  const utama = kind === "utama";
  // Pin peta lama berwarna lilin; ujung pin (bukan tengahnya) menunjuk lokasi.
  const [w, h] = utama ? [38, 48] : [27, 34];
  return L.divIcon({
    className: "atlas-marker-shell",
    html: `
      <span class="atlas-marker atlas-marker--${categoryId} atlas-marker--${kind}" style="--marker-color:${color}" role="img">
        <svg class="atlas-pin" viewBox="0 0 38 48" aria-hidden="true"><path class="atlas-pin__badan" d="M19 46C19 46 3 29 3 18a16 16 0 0 1 32 0c0 11-16 28-16 28Z"/>${utama ? `<circle class="atlas-pin__cincin" cx="19" cy="18" r="12"/>` : ""}<path class="atlas-pin__kilap" d="M9 11a12 12 0 0 1 8-5"/></svg>
        <span class="atlas-marker-symbol">${symbol}</span>
      </span>
      <span class="atlas-pin-tali" style="--marker-color:${color}" aria-hidden="true"></span>
    `,
    iconSize: L.point(w, h),
    iconAnchor: L.point(w / 2, h * 46 / 48)
  });
}

/** Jarak layar (px) di bawah ini dianggap bertumpuk. */
const JARAK_TUMPUK = 30;

/**
 * Pin yang bertumpuk di layar disebar melingkar di sekitar titik pusat kelompoknya.
 * Lokasi aslinya tetap ditandai titik kecil dan tali ke ujung pin. Dipanggil ulang setiap zoom
 * dan setiap kali daftar penanda berubah, jadi saat peta diperbesar kelompoknya bubar sendiri.
 */
function rapikanPin(map: L.Map, layer: L.LayerGroup) {
  const daftar: { el: HTMLElement; p: L.Point }[] = [];
  layer.eachLayer((l) => {
    const el = l instanceof L.Marker ? l.getElement() : undefined;
    if (el) daftar.push({ el, p: map.latLngToLayerPoint((l as L.Marker).getLatLng()) });
  });
  const induk = daftar.map((_, i) => i);
  const akar = (i: number): number => (induk[i] === i ? i : (induk[i] = akar(induk[i]!)));
  for (let i = 0; i < daftar.length; i++) {
    for (let j = i + 1; j < daftar.length; j++) {
      if (daftar[i]!.p.distanceTo(daftar[j]!.p) < JARAK_TUMPUK) induk[akar(i)] = akar(j);
    }
  }
  const kelompok = new Map<number, number[]>();
  daftar.forEach((_, i) => {
    const k = akar(i);
    kelompok.set(k, [...(kelompok.get(k) ?? []), i]);
  });
  for (const anggota of kelompok.values()) {
    const n = anggota.length;
    const pusat = anggota.reduce((a, i) => a.add(daftar[i]!.p), L.point(0, 0)).divideBy(n);
    // tali busur antar-pin minimal 40 px, sedikit lebih lebar dari pin utama (38 px)
    const jari = n === 1 ? 0 : Math.max(26, 40 / (2 * Math.sin(Math.PI / n)));
    // Urutkan menurut sudut dari pusat supaya tiap pin bergeser ke arah yang paling dekat.
    const urut = [...anggota].sort((a, b) => {
      const pa = daftar[a]!.p.subtract(pusat), pb = daftar[b]!.p.subtract(pusat);
      return Math.atan2(pa.y, pa.x) - Math.atan2(pb.y, pb.x);
    });
    urut.forEach((i, k) => {
      const { el, p } = daftar[i]!;
      const sudut = n === 2 ? Math.PI * k : -Math.PI / 2 + (2 * Math.PI * k) / n;
      const tujuan = n === 1 ? p : pusat.add(L.point(Math.cos(sudut) * jari, Math.sin(sudut) * jari));
      const dx = Math.round(tujuan.x - p.x), dy = Math.round(tujuan.y - p.y);
      const geser = dx !== 0 || dy !== 0;
      el.classList.toggle("is-geser", geser);
      el.style.setProperty("--geser-x", `${dx}px`);
      el.style.setProperty("--geser-y", `${dy}px`);
      el.style.setProperty("--tali-panjang", `${Math.hypot(dx, dy)}px`);
      el.style.setProperty("--tali-sudut", `${Math.atan2(dy, dx)}rad`);
    });
  }
}

/**
 * Awan menipis saat peta diperbesar, lalu hilang (seperti turun ke bawah awan).
 * Dibuat cukup tembus pandang supaya awan putih tidak menyilaukan dan warna wilayah di bawahnya tetap terbaca.
 */
function opasitasAwan(zoom: number): number {
  if (zoom <= 6) return 0.7;
  if (zoom <= 7) return 0.38;
  if (zoom <= 8) return 0.18;
  return 0;
}

/**
 * Jari-jari pelembut awan dalam px layar (dipakai filter blur pada .leaflet-awan-pane di style.css).
 * Di atas zoom 5 ubin diperbesar sehingga petak datanya ikut membesar, jadi pelembutnya juga.
 */
function pelembutAwan(zoom: number): number {
  return zoom <= 5 ? 2 : Math.min(10, 2 * 2 ** (zoom - 5));
}

/**
 * Ubin awan digambar ke kanvas lalu diputihkan sekali saat dimuat (putihkanAwan),
 * jadi tidak ada biaya tambahan saat peta digeser. Ubin yang gagal dimuat dibiarkan kosong.
 */
class LapisanAwan extends L.GridLayer {
  protected override createTile(coords: L.Coords, selesai: L.DoneCallback): HTMLElement {
    const kanvas = document.createElement("canvas");
    kanvas.width = UKURAN_UBIN;
    kanvas.height = UKURAN_UBIN;
    void muatUbinAwan(coords.z, coords.x, coords.y).then((img) => {
      const ctx = img ? kanvas.getContext("2d", { willReadFrequently: true }) : null;
      if (img && ctx) {
        ctx.drawImage(img, 0, 0, UKURAN_UBIN, UKURAN_UBIN);
        putihkanAwan(ctx, UKURAN_UBIN, UKURAN_UBIN);
      }
      selesai(undefined, kanvas);
    });
    return kanvas;
  }
}

/**
 * Awan nyata dari OpenWeatherMap (lewat /api/awan). Panenya sendiri: di atas wilayah (400),
 * di bawah penanda (600), dan tidak ikut dibalik warnanya oleh mode gelap (filter hanya pada tile pane).
 * Mengembalikan fungsi pembersih.
 */
function pasangAwan(map: L.Map, hemat: boolean, aktif: () => boolean): { lepas: () => void; atur: () => void } {
  const pane = map.createPane("awan");
  pane.style.zIndex = "450";
  pane.style.pointerEvents = "none";
  const lapisan = new LapisanAwan({
    pane: "awan",
    // Data awannya kasar, jadi ubin zoom 5 cukup diperbesar: jauh lebih sedikit permintaan ke API.
    maxNativeZoom: 5,
    attribution: ATRIBUSI_AWAN,
    ...(hemat ? { keepBuffer: 1, updateWhenZooming: false } : {})
  });
  const atur = () => {
    const zoom = map.getZoom();
    const opasitas = aktif() ? opasitasAwan(zoom) : 0;
    if (opasitas === 0) {
      // dilepas, bukan cuma disembunyikan, supaya tidak meminta ubin yang tidak terlihat
      if (map.hasLayer(lapisan)) lapisan.remove();
      return;
    }
    pane.style.setProperty("--awan-blur", `${pelembutAwan(zoom)}px`);
    lapisan.setOpacity(opasitas);
    if (!map.hasLayer(lapisan)) lapisan.addTo(map);
  };
  map.on("zoomend", atur);
  atur();
  return {
    atur,
    lepas: () => {
      map.off("zoomend", atur);
      lapisan.remove();
    }
  };
}

export function MapView({ active, events, year, done, selectedId, onSelect, wilayah, tampilkanWilayah, onKingdomSelect, darkMap, awan = true, jalur = true, ringan = false, onBumi, bulanan = false, garis, sapuan, pasukan, bentrok, onPilihMiliter, fokus }: Props) {
  const elRef = useRef<HTMLDivElement>(null);
  const mapRef = useRef<L.Map | null>(null);
  const layerRef = useRef<L.LayerGroup | null>(null);
  const markersRef = useRef<Map<string, L.Marker>>(new Map());
  const wilayahLayerRef = useRef<L.LayerGroup | null>(null);
  const wilayahPolyRef = useRef<Map<string, L.Polygon>>(new Map());
  const wilayahLabelRef = useRef<Map<string, L.Marker>>(new Map());
  const kekuatanLabelRef = useRef<Map<string, number>>(new Map());
  const namaLabelRef = useRef<Map<string, string>>(new Map());
  const tampilRef = useRef<Map<string, TampilWilayah>>(new Map());
  const rafWilayahRef = useRef<number | null>(null);
  const tahunSebelumRef = useRef<number | null>(null);
  const onSelectRef = useRef(onSelect);
  onSelectRef.current = onSelect;
  const onKingdomRef = useRef(onKingdomSelect);
  onKingdomRef.current = onKingdomSelect;
  const onBumiRef = useRef(onBumi);
  onBumiRef.current = onBumi;
  // Dibaca saat peta dibuat.
  const ringanRef = useRef(ringan);
  ringanRef.current = ringan;
  const bulananRef = useRef(bulanan);
  bulananRef.current = bulanan;
  const gerakRef = useRef<LapisanGerak | null>(null);
  const onPilihMiliterRef = useRef(onPilihMiliter);
  onPilihMiliterRef.current = onPilihMiliter;
  const waktuVisualRef = useRef(year);
  // Wilayah mengikuti waktu visual: di era bulanan pergantian penguasa baru tampil saat animasi tiba di bulannya.
  const [tahunWilayah, setTahunWilayah] = useState(year);
  const garisLayerRef = useRef<{ grup: L.LayerGroup; per: Map<string, L.Layer> } | null>(null);
  const awanRef = useRef(awan);
  awanRef.current = awan;
  const aturAwanRef = useRef<(() => void) | null>(null);
  const jalurRef = useRef<{ grup: Map<string, L.LayerGroup>; data: JalurDagang[] } | null>(null);
  const aturJalur = useCallback(() => {
    const map = mapRef.current;
    const j = jalurRef.current;
    if (!map || !j) return;
    for (const d of j.data) {
      const g = j.grup.get(d.id);
      if (!g) continue;
      const tampak = jalurPropRef.current && tahunRef.current >= d.mulai && tahunRef.current <= d.akhir;
      if (tampak && !map.hasLayer(g)) g.addTo(map);
      if (!tampak && map.hasLayer(g)) g.remove();
    }
  }, []);
  const jalurPropRef = useRef(jalur);
  jalurPropRef.current = jalur;
  const tahunRef = useRef(year);
  tahunRef.current = year;

  useEffect(() => {
    const el = elRef.current;
    if (!el || mapRef.current) return;

    const hemat = ringanRef.current;
    // Kanvas 1x di perangkat lemah: garis sedikit lebih lembut, tapi jauh lebih ringan.
    (L.Browser as { retina: boolean }).retina = hemat ? false : RETINA_ASLI;
    const map = L.map(el, {
      zoomControl: false,
      minZoom: 4,
      maxZoom: 14,
      maxBounds: L.latLngBounds([[-18, 88], [22, 168]]),
      maxBoundsViscosity: 0.72,
      scrollWheelZoom: true,
      preferCanvas: true,
      fadeAnimation: !hemat,
      markerZoomAnimation: !hemat
    });

    mapRef.current = map;

    L.control.zoom({ position: "bottomright" }).addTo(map);

    map.fitBounds([[-10.5, 95], [6, 141]]);

    // World_Topo_Map sudah punya label, jadi tidak perlu lapisan referensi lagi.
    L.tileLayer(
      "https://server.arcgisonline.com/ArcGIS/rest/services/World_Topo_Map/MapServer/tile/{z}/{y}/{x}",
      {
        maxZoom: 14,
        opacity: 1,
        ...(hemat ? { keepBuffer: 1, updateWhenZooming: false } : {}),
        attribution:
          "Tiles &copy; Esri, HERE, Garmin, USGS, Intermap, INCREMENT P, and the GIS user community"
      }
    ).addTo(map);

    // Relief tipis; dilewati di ponsel karena menggandakan permintaan ubin.
    if (!hemat && !layarKecil()) {
      L.tileLayer(
        "https://server.arcgisonline.com/ArcGIS/rest/services/Elevation/World_Hillshade/MapServer/tile/{z}/{y}/{x}",
        {
          maxZoom: 14,
          // Relief Esri hanya sampai zoom 13; di atasnya ubin 13 diperbesar.
          maxNativeZoom: 13,
          opacity: 0.12,
          attribution: "Hillshade &copy; Esri"
        }
      ).addTo(map);
    }

    const awanPeta = pasangAwan(map, hemat, () => awanRef.current);
    aturAwanRef.current = awanPeta.atur;
    jalurRef.current = pasangJalur(map);
    aturJalur();

    const layer = L.layerGroup().addTo(map);
    const markers = new Map<string, L.Marker>();

    for (const ev of events) {
      const category = KATEGORI[ev.kategori] ?? KATEGORI.politik;
      const icon = makeEventIcon(String(ev.kategori), category.warna, isUtama(ev) ? "utama" : "sampingan");

      const marker = L.marker([ev.lokasi.lat, ev.lokasi.lng], {
        icon,
        title: `${ev.judul} (${ev.tahun})`,
        alt: `${ev.judul}, ${ev.tahun}`,
        riseOnHover: true,
        keyboard: true
      });

      marker.on("click", () => onSelectRef.current(ev.id));
      marker.on("keypress", (event: L.LeafletEvent) => {
        if ((event as unknown as KeyboardEvent).key === "Enter") {
          onSelectRef.current(ev.id);
        }
      });

      markers.set(ev.id, marker);
    }

    layerRef.current = layer;
    markersRef.current = markers;
    map.on("zoomend", () => rapikanPin(map, layer));

    const resize = () => map.invalidateSize({ pan: false });
    const timer = window.setTimeout(resize, 150);
    window.addEventListener("resize", resize);
    // Kontainer bisa berubah ukuran tanpa jendela berubah (mis. timebar disembunyikan).
    const amatiUkuran = typeof ResizeObserver !== "undefined" ? new ResizeObserver(resize) : null;
    amatiUkuran?.observe(el);

    // Memperkecil peta terus-menerus di batas terkecil membuka tampilan bumi 3D.
    let hitungKeluar = 0;
    let waktuKeluar: number | undefined;
    const kePerkecil = (event: WheelEvent) => {
      if (event.deltaY <= 0 || map.getZoom() > map.getMinZoom()) {
        hitungKeluar = 0;
        return;
      }
      hitungKeluar += 1;
      window.clearTimeout(waktuKeluar);
      waktuKeluar = window.setTimeout(() => {
        hitungKeluar = 0;
      }, 900);
      if (hitungKeluar >= 4) {
        hitungKeluar = 0;
        onBumiRef.current?.();
      }
    };
    el.addEventListener("wheel", kePerkecil, { passive: true });

    return () => {
      window.clearTimeout(timer);
      window.clearTimeout(waktuKeluar);
      el.removeEventListener("wheel", kePerkecil);
      window.removeEventListener("resize", resize);
      amatiUkuran?.disconnect();
      awanPeta.lepas();
      aturAwanRef.current = null;
      jalurRef.current = null;
      map.remove();
      mapRef.current = null;
      layerRef.current = null;
      markersRef.current.clear();
    };
  }, [events]);

  useEffect(() => {
    const layer = layerRef.current;
    if (!layer) return;

    const activeIds = new Set(active.map((event) => event.id));
    const terlihat: { event: SejarahEvent; marker: L.Marker }[] = [];

    for (const event of events) {
      const marker = markersRef.current.get(event.id);
      if (!marker) continue;

      if (activeIds.has(event.id)) {
        if (!layer.hasLayer(marker)) layer.addLayer(marker);
        terlihat.push({ event, marker });
      } else if (layer.hasLayer(marker)) {
        layer.removeLayer(marker);
      }
    }

    // Satu frame untuk semua penanda, karena efek ini sering jalan saat autoplay.
    const bingkai = requestAnimationFrame(() => {
      for (const { event, marker } of terlihat) {
        const visual = marker.getElement()?.querySelector(".atlas-marker");
        if (!visual) continue;

        visual.classList.toggle(
          "is-new",
          year - event.mulai >= 0 && year - event.mulai <= 15
        );
        visual.classList.toggle("is-complete", !!done[event.id]);
        visual.classList.toggle("is-selected", selectedId === event.id);
      }
      const map = mapRef.current;
      if (map) rapikanPin(map, layer);
    });
    return () => cancelAnimationFrame(bingkai);
  }, [active, events, year, done, selectedId]);

  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;

    const layer = L.layerGroup();
    const polys = new Map<string, L.Polygon>();
    const labels = new Map<string, L.Marker>();
    const nama = new Map<string, string>();
    for (const k of wilayah) {
      const kolonial = k.jenis === "kolonial";
      const poly = L.polygon(k.wilayah, {
        color: warnaCerah(k.warna),
        weight: kolonial ? 2 : k.garisTipis ? 0.6 : 1,
        dashArray: kolonial ? "4 3" : undefined,
        opacity: 0,
        fillColor: warnaCerah(k.warna),
        fillOpacity: 0,
        interactive: true,
        smoothFactor: ringanRef.current ? 2.5 : 1
      });
      // poligon tak terlihat tidak dipasang (era 3 punya ribuan potongan); `terapkan` memasangnya saat muncul
      polys.set(k.id, poly);

      poly.on("click", () => onKingdomRef.current(k.id));
      if (!kolonial && !k.tanpaLabel) {
        const [lat, lng] = k.labelPoint ?? centroid(k.wilayah[0] ?? []);
        const label = L.marker([lat, lng], {
          icon: L.divIcon({
            className: "wilayah-label-shell",
            html: `<span class="wilayah-label" style="--label-color:${k.warna}">${k.nama}</span>`,
            iconSize: L.point(0, 0),
            iconAnchor: L.point(0, 0)
          }),
          interactive: true,
          keyboard: false
        });
        label.on("click", () => onKingdomRef.current(k.id));
        labels.set(k.id, label);
        nama.set(k.id, k.nama);
      }
    }

    wilayahLayerRef.current = layer;
    wilayahPolyRef.current = polys;
    wilayahLabelRef.current = labels;
    namaLabelRef.current = nama;
    kekuatanLabelRef.current = new Map();

    return () => {
      if (rafWilayahRef.current !== null) cancelAnimationFrame(rafWilayahRef.current);
      rafWilayahRef.current = null;
      tampilRef.current = new Map();
      tahunSebelumRef.current = null;
      layer.remove();
      wilayahLayerRef.current = null;
      wilayahPolyRef.current = new Map();
      wilayahLabelRef.current = new Map();
      namaLabelRef.current = new Map();
      kekuatanLabelRef.current = new Map();
    };
  }, [wilayah]);

  useEffect(() => {
    const map = mapRef.current;
    const layer = wilayahLayerRef.current;
    if (!map || !layer) return;

    if (!tampilkanWilayah) {
      if (map.hasLayer(layer)) layer.remove();
      return;
    }
    if (!map.hasLayer(layer)) layer.addTo(map);

    const terapkan = (k: Kerajaan, s: TampilWilayah) => {
      const poly = wilayahPolyRef.current.get(k.id);
      if (!poly) return;
      if (Math.abs(s.f - s.fTerpasang) > 0.002) {
        poly.setLatLngs(skalaBentuk(k.wilayah, s.f));
        s.fTerpasang = s.f;
      }
      const tampak = s.op > 0.001;
      if (tampak !== layer.hasLayer(poly)) {
        if (tampak) layer.addLayer(poly);
        else layer.removeLayer(poly);
      }
      if (tampak) poly.setStyle({ fillOpacity: s.op, opacity: k.garisTipis ? s.op * 0.35 : Math.min(0.7, s.op + 0.22) });
    };

    const target = new Map<string, { f: number; op: number }>();
    const tahunSebelum = tahunSebelumRef.current;
    const langkahMaju = tahunSebelum !== null && tahunWilayah > tahunSebelum && tahunWilayah - tahunSebelum <= 3;
    const kabar = new Map<string, string>();
    for (const k of wilayah) {
      const poly = wilayahPolyRef.current.get(k.id);
      if (!poly) continue;
      const kekuatan = kekuatanPadaTahun(k, tahunWilayah);
      target.set(k.id, { f: skalaKekuatan(k, kekuatan), op: opasitasWilayah(kekuatan) });

      if (langkahMaju && k.kabarMuncul) {
        // kabar khusus (mis. garis depan bergeser): tampil walau wilayahnya tanpa label
        const dulu = kekuatanPadaTahun(k, tahunSebelum);
        if (dulu <= 0 && kekuatan > 0) kabar.set(k.id, `${labelWaktu(tahunWilayah, bulananRef.current)}${bulananRef.current ? "" : " M"} · ${k.kabarMuncul}`);
      } else if (langkahMaju && k.jenis !== "kolonial" && !k.tanpaLabel && !k.bentukTetap) {
        const dulu = kekuatanPadaTahun(k, tahunSebelum);
        const kunci = k.grup ?? k.nama;
        const kapan = `${labelWaktu(tahunWilayah, bulananRef.current)}${bulananRef.current ? "" : " M"}`;
        if (dulu <= 0 && kekuatan > 0) kabar.set(kunci, `${kapan} · ${k.nama} muncul`);
        else if (dulu > 0 && kekuatan <= 0) kabar.set(kunci, `${kapan} · ${k.nama} memudar`);
      }

      const label = wilayahLabelRef.current.get(k.id);
      if (label) {
        const tampakkanLabel = kekuatan >= AMBANG_LABEL_WILAYAH;
        if (tampakkanLabel && !layer.hasLayer(label)) layer.addLayer(label);
        if (!tampakkanLabel && layer.hasLayer(label)) layer.removeLayer(label);
        kekuatanLabelRef.current.set(k.id, kekuatan);
      }
    }
    if (layarKecil()) tipiskanLabel(map, layer, wilayahLabelRef.current, kekuatanLabelRef.current, namaLabelRef.current);
    tahunSebelumRef.current = tahunWilayah;
    for (const teks of kabar.values()) tampilkanKabar(map.getContainer(), teks);

    const tampil = tampilRef.current;
    const langsung = ringanRef.current || geraklahPelan();
    for (const k of wilayah) {
      const t = target.get(k.id);
      if (!t) continue;
      let s = tampil.get(k.id);
      if (!s || langsung) {
        // pertama kali digambar (atau gerak dikurangi): langsung ke bentuk tujuan
        s = { f: t.f, op: t.op, fTerpasang: s?.fTerpasang ?? 1 };
        tampil.set(k.id, s);
        terapkan(k, s);
      }
    }
    if (langsung) return;

    if (rafWilayahRef.current !== null) cancelAnimationFrame(rafWilayahRef.current);
    let terakhir = performance.now();
    const langkah = (sekarang: number) => {
      const alfa = 1 - Math.exp(-(sekarang - terakhir) / LAMA_TWEEN_MS);
      terakhir = sekarang;
      let bergerak = false;
      for (const k of wilayah) {
        const t = target.get(k.id);
        const s = tampil.get(k.id);
        if (!t || !s) continue;
        if (Math.abs(t.f - s.f) < 0.002 && Math.abs(t.op - s.op) < 0.003) {
          if (s.f === t.f && s.op === t.op) continue;
          s.f = t.f;
          s.op = t.op;
        } else {
          s.f += (t.f - s.f) * alfa;
          s.op += (t.op - s.op) * alfa;
          bergerak = true;
        }
        terapkan(k, s);
      }
      rafWilayahRef.current = bergerak ? requestAnimationFrame(langkah) : null;
    };
    rafWilayahRef.current = requestAnimationFrame(langkah);
  }, [tahunWilayah, tampilkanWilayah, wilayah]);

  // Garis depan/demarkasi: dibuat sekali per era, lalu ditampilkan sesuai rentang waktunya.
  useEffect(() => {
    const map = mapRef.current;
    if (!map) return;
    const grup = L.layerGroup();
    const per = new Map<string, L.Layer>();
    for (const g of garis ?? []) {
      const warna = g.warna ?? "#b3261e";
      const garisAlas = L.polyline(g.titik, { color: "#fff8ec", weight: 6, opacity: 0.85, interactive: false });
      const garisAtas = L.polyline(g.titik, { color: warna, weight: 3, opacity: 1, dashArray: "9 6", interactive: false });
      const satu = L.featureGroup([garisAlas, garisAtas]);
      if (g.nama) garisAtas.bindTooltip(g.nama, { permanent: true, direction: "center", className: "garis-depan-tip", opacity: 1 });
      per.set(g.id, satu);
    }
    garisLayerRef.current = { grup, per };
    return () => {
      grup.remove();
      garisLayerRef.current = null;
    };
  }, [garis]);

  useEffect(() => {
    const map = mapRef.current;
    const data = garisLayerRef.current;
    if (!map || !data) return;
    if (!tampilkanWilayah || !garis?.length) {
      data.grup.remove();
      return;
    }
    if (!map.hasLayer(data.grup)) data.grup.addTo(map);
    for (const g of garis) {
      const lapis = data.per.get(g.id);
      if (!lapis) continue;
      const aktif = year >= g.mulai - 1e-6 && year <= g.akhir + 1e-6;
      if (aktif && !data.grup.hasLayer(lapis)) data.grup.addLayer(lapis);
      if (!aktif && data.grup.hasLayer(lapis)) data.grup.removeLayer(lapis);
    }
  }, [garis, year, tampilkanWilayah]);

  // Pasukan dan perebutan wilayah: digambar pada "waktu visual" yang bergeser halus antarbulan.
  useEffect(() => {
    const map = mapRef.current;
    if (!map || (!sapuan?.length && !pasukan?.length)) return;
    const gerak = buatLapisanGerak(map, sapuan ?? [], pasukan ?? [], bentrok ?? [], (waktu, nama) =>
      tampilkanKabar(map.getContainer(), `${labelWaktu(waktu, bulananRef.current)} · ${nama}`),
      (jenis, id) => onPilihMiliterRef.current?.(jenis, id),
      !bulananRef.current
    );
    gerakRef.current = gerak;
    gerak.gambar(waktuVisualRef.current);
    return () => {
      gerak.hapus();
      gerakRef.current = null;
    };
  }, [sapuan, pasukan, bentrok]);

  // Battle zoom: dekatkan peta ke medan tempur, sisakan ruang untuk panel di kanan.
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !fokus) return;
    const desktop = window.innerWidth > 860;
    map.flyToBounds(fokus.batas, {
      maxZoom: 11,
      duration: gerakDikurangi() ? 0 : 1.1,
      // indeks waktu di kiri layar desktop menutupi sekitar 350 px
      paddingTopLeft: L.point(desktop ? 380 : 40, 90),
      paddingBottomRight: L.point(desktop ? 460 : 40, desktop ? 140 : window.innerHeight * 0.45),
    });
  }, [fokus]);

  useEffect(() => {
    gerakRef.current?.tampil(tampilkanWilayah);
  }, [tampilkanWilayah, sapuan, pasukan, bentrok]);

  useEffect(() => {
    const dari = waktuVisualRef.current;
    const beda = year - dari;
    const gerak = gerakRef.current;
    // era tahunan: langkah setahun dianimasikan supaya pasukan terlihat berbaris menuju medan tempur
    if (!gerak || Math.abs(beda) > (bulanan ? 0.26 : 1.01) || beda === 0 || gerakDikurangi()) {
      waktuVisualRef.current = year;
      gerak?.gambar(year);
      setTahunWilayah(year);
      return;
    }
    const mulai = performance.now();
    // langkah harian lebih pendek supaya putaran otomatis tetap mengalir tanpa tersendat
    const DURASI = !bulanan ? 1300 : Math.abs(beda) < 2 / KISI_HARI ? 240 : 650;
    // wilayah era tahunan langsung berganti; gerak pasukan saja yang dianimasikan
    if (!bulanan) setTahunWilayah(year);
    let bingkai = 0;
    const langkah = (kini: number) => {
      // stempel waktu bingkai bisa sedikit sebelum "mulai"; jangan biarkan waktu visual mundur
      const f = Math.max(0, Math.min(1, (kini - mulai) / DURASI));
      waktuVisualRef.current = f < 1 ? dari + beda * f : year;
      gerak.gambar(waktuVisualRef.current);
      // hari penuh yang sudah dilewati (mundur langsung berganti; maju menunggu tiba)
      const lewat = f < 1 && bulanan ? Math.floor(waktuVisualRef.current * KISI_HARI + 1e-6) / KISI_HARI : year;
      setTahunWilayah((kini) => (Math.abs(kini - lewat) < 1e-6 ? kini : lewat));
      if (f < 1) bingkai = requestAnimationFrame(langkah);
    };
    bingkai = requestAnimationFrame(langkah);
    return () => cancelAnimationFrame(bingkai);
  }, [year, bulanan, sapuan, pasukan, bentrok]);

  // Tabrakan label hanya berubah saat zoom, bukan saat digeser.
  useEffect(() => {
    const map = mapRef.current;
    if (!map || !tampilkanWilayah || !layarKecil()) return;
    const tipiskan = () => {
      const layer = wilayahLayerRef.current;
      if (layer) tipiskanLabel(map, layer, wilayahLabelRef.current, kekuatanLabelRef.current, namaLabelRef.current);
    };
    map.on("zoomend", tipiskan);
    return () => {
      map.off("zoomend", tipiskan);
    };
  }, [tampilkanWilayah, wilayah]);

  useEffect(() => {
    const map = mapRef.current;
    const event = events.find((item) => item.id === selectedId);
    if (!map || !event) return;

    const zoom = Math.max(
      map.getZoom(),
      event.lokasi.presisi === "situs" ? 8 : 6
    );
    const desktop = window.innerWidth > 860;
    const offset = L.point(
      desktop ? 155 : 0,
      desktop ? 0 : window.innerHeight * 0.12
    );
    const target = map
      .project([event.lokasi.lat, event.lokasi.lng], zoom)
      .add(offset);

    map.flyTo(map.unproject(target, zoom), zoom, {
      duration: 0.65,
      easeLinearity: 0.25
    });
  }, [selectedId, events]);

  const aktifKey = active.map((event) => event.id).join(",");

  useEffect(() => {
    const map = mapRef.current;
    const pusat = events.find((event) => event.id === selectedId);
    if (!map || !pusat || !active.some((event) => event.id === pusat.id)) return;

    const layer = L.layerGroup().addTo(map);
    const warna = (KATEGORI[pusat.kategori] ?? KATEGORI.politik).warna;
    const perjalanan = perjalananDekat(pusat, active).map((j) => {
      L.polyline(j.titik, {
        color: warna,
        weight: 2,
        dashArray: "4 6",
        opacity: 0.6,
        interactive: false
      }).addTo(layer);

      const marker = L.marker(j.awal, {
        icon: L.divIcon({
          className: "travel-marker",
          html: `<span class="travel-vessel" role="img" aria-label="${MODA_LABEL[j.moda]}" style="--travel-color:${warna}">${MODA_SVG[j.moda]}</span>`,
          iconSize: L.point(30, 30),
          iconAnchor: L.point(15, 15)
        }),
        interactive: false,
        keyboard: false
      }).addTo(layer);

      return { marker, titik: j.titik };
    });

    if (perjalanan.length === 0) return () => layer.remove();

    const diam = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (diam) {
      for (const { marker, titik } of perjalanan) {
        const tengah = titik[Math.floor(titik.length / 2)];
        if (tengah) marker.setLatLng(tengah);
      }
      return () => layer.remove();
    }

    const mulai = performance.now();
    let frameId = 0;

    const frame = (now: number) => {
      perjalanan.forEach(({ marker, titik }, i) => {
        const fase = ((now - mulai) / DURASI_PERJALANAN_MS + i / perjalanan.length) % 1;
        if (fase > BAGIAN_JALAN) {
          marker.setOpacity(0);
        } else {
          marker.setOpacity(1);
          const posisi = (fase / BAGIAN_JALAN) * (titik.length - 1);
          const segmen = Math.min(Math.floor(posisi), titik.length - 2);
          const u = posisi - segmen;
          const a = titik[segmen];
          const b = titik[segmen + 1];
          if (!a || !b) return;
          const [lat0, lng0] = a;
          const [lat1, lng1] = b;
          marker.setLatLng([lat0 + (lat1 - lat0) * u, lng0 + (lng1 - lng0) * u]);
          const arah = lng1 < lng0 ? -1 : 1;
          const vessel = marker.getElement()?.querySelector<HTMLElement>(".travel-vessel");
          if (vessel) vessel.style.transform = `scaleX(${arah})`;
        }
      });
      frameId = requestAnimationFrame(frame);
    };
    frameId = requestAnimationFrame(frame);

    return () => {
      cancelAnimationFrame(frameId);
      layer.remove();
    };
  }, [selectedId, events, aktifKey]);

  useEffect(() => {
    aturAwanRef.current?.();
  }, [awan]);

  useEffect(() => {
    aturJalur();
  }, [year, jalur, aturJalur]);

  return (
    <div
      id="map"
      ref={elRef}
      className={darkMap ? "map-dark" : undefined}
      role="application"
      aria-label="Peta interaktif Nusantara"
    />
  );
}
