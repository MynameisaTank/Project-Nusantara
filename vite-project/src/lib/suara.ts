/**
 * Efek klik dan musik latar.
 * Klik disintesis lewat Web Audio (tanpa berkas). Musik diputar dari daftar di data/musik.ts dengan crossfade
 * antarsuasana. Browser memblokir audio sebelum ada sentuhan, jadi semuanya baru aktif setelah interaksi pertama.
 */
import { useSyncExternalStore } from "react";
import { MUSIK, type Lagu, type Suasana } from "../data/musik";

const KUNCI = "nusantara.suara";
const VOLUME_BAWAAN = 0.35;
const FADE_MS = 1200;

interface Pengaturan {
  musik: boolean;
  efek: boolean;
  /** volume musik, 0 sampai 1 */
  volume: number;
}

function bacaPengaturan(): Pengaturan {
  try {
    const nilai = JSON.parse(window.localStorage.getItem(KUNCI) ?? "{}") as Partial<Pengaturan>;
    const volume = typeof nilai.volume === "number" && nilai.volume >= 0 && nilai.volume <= 1 ? nilai.volume : VOLUME_BAWAAN;
    return { musik: nilai.musik ?? true, efek: nilai.efek ?? true, volume };
  } catch {
    return { musik: true, efek: true, volume: VOLUME_BAWAAN };
  }
}

let pengaturan: Pengaturan = typeof window === "undefined" ? { musik: true, efek: true, volume: VOLUME_BAWAAN } : bacaPengaturan();
const pendengar = new Set<() => void>();

function simpan(baru: Partial<Pengaturan>): void {
  pengaturan = { ...pengaturan, ...baru };
  try {
    window.localStorage.setItem(KUNCI, JSON.stringify(pengaturan));
  } catch {
    /* hanya berlaku untuk sesi ini */
  }
  pendengar.forEach((fn) => fn());
}

export function usePengaturanSuara(): Pengaturan {
  return useSyncExternalStore(
    (fn) => {
      pendengar.add(fn);
      return () => pendengar.delete(fn);
    },
    () => pengaturan,
    () => pengaturan,
  );
}

// ——— Efek klik ———

let konteks: AudioContext | null = null;

function ambilKonteks(): AudioContext | null {
  if (konteks) return konteks;
  const Ctor = window.AudioContext ?? (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctor) return null;
  konteks = new Ctor();
  return konteks;
}

/** Bunyi "tik" pendek dan lembut. */
export function bunyiKlik(): void {
  if (!pengaturan.efek) return;
  const ctx = ambilKonteks();
  if (!ctx) return;
  if (ctx.state === "suspended") void ctx.resume();
  const t = ctx.currentTime;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "triangle";
  osc.frequency.setValueAtTime(880, t);
  osc.frequency.exponentialRampToValueAtTime(520, t + 0.06);
  gain.gain.setValueAtTime(0.0001, t);
  gain.gain.exponentialRampToValueAtTime(0.08, t + 0.005);
  gain.gain.exponentialRampToValueAtTime(0.0001, t + 0.08);
  osc.connect(gain).connect(ctx.destination);
  osc.start(t);
  osc.stop(t + 0.09);
}

// ——— Musik ———

interface Pemutar {
  suasana: Suasana;
  audio: HTMLAudioElement;
  indeks: number;
  putar: (indeks: number, waktu?: number) => void;
}

let suasanaDiminta: Suasana | null = null;
let sudahBerinteraksi = false;
let aktif: Pemutar | null = null;
/** suasana yang semua lagunya gagal dimuat, supaya tidak dicoba terus-menerus */
const gagal = new Set<Suasana>();
/** posisi terakhir tiap suasana, supaya musik lanjut dari tempat berhenti */
const posisi: Record<Suasana, { indeks: number; waktu: number }> = {
  menu: { indeks: 0, waktu: 0 },
  peta: { indeks: 0, waktu: 0 },
};

export interface StatusMusik {
  bermain: boolean;
  indeks: number;
  daftar: Lagu[];
}

let status: StatusMusik = { bermain: false, indeks: 0, daftar: [] };

function umumkan(): void {
  const suasana = suasanaDiminta;
  status = {
    bermain: aktif !== null,
    indeks: aktif?.indeks ?? (suasana ? posisi[suasana].indeks : 0),
    daftar: suasana ? MUSIK[suasana] : [],
  };
  pendengar.forEach((fn) => fn());
}

export function useStatusMusik(): StatusMusik {
  return useSyncExternalStore(
    (fn) => {
      pendengar.add(fn);
      return () => pendengar.delete(fn);
    },
    () => status,
    () => status,
  );
}

/** Nomor pudar terakhir tiap audio; pudar baru membatalkan yang lama. */
const nomorPudar = new WeakMap<HTMLAudioElement, number>();

function pudar(audio: HTMLAudioElement, ke: number, selesai?: () => void): void {
  const nomor = (nomorPudar.get(audio) ?? 0) + 1;
  nomorPudar.set(audio, nomor);
  const dari = audio.volume;
  const mulai = performance.now();
  const langkah = (now: number) => {
    if (nomorPudar.get(audio) !== nomor) return;
    const t = Math.max(0, Math.min(1, (now - mulai) / FADE_MS));
    audio.volume = dari + (ke - dari) * t;
    if (t < 1) requestAnimationFrame(langkah);
    else selesai?.();
  };
  requestAnimationFrame(langkah);
}

function hentikan(p: Pemutar): void {
  posisi[p.suasana] = { indeks: p.indeks, waktu: p.audio.currentTime };
  const lepas = () => {
    p.audio.pause();
    p.audio.removeAttribute("src");
    p.audio.load();
  };
  // requestAnimationFrame tidak berjalan di tab tersembunyi, jadi di sana langsung dihentikan
  if (document.hidden) lepas();
  else pudar(p.audio, 0, lepas);
}

function mulaiSuasana(suasana: Suasana): void {
  const daftar = MUSIK[suasana];
  if (daftar.length === 0 || gagal.has(suasana)) return;
  const audio = new Audio();
  audio.preload = "auto";
  audio.volume = 0;
  const p: Pemutar = { suasana, audio, indeks: 0, putar: () => undefined };
  let gagalBeruntun = 0;
  p.putar = (i, waktu = 0) => {
    p.indeks = (i + daftar.length) % daftar.length;
    audio.src = daftar[p.indeks]!.url;
    if (waktu > 0) audio.currentTime = waktu;
    umumkan();
    void audio.play().then(
      () => {
        gagalBeruntun = 0;
        if (aktif === p) pudar(audio, pengaturan.volume);
      },
      (galat: unknown) => {
        // ditolak browser karena belum ada sentuhan yang sah: tunggu interaksi berikutnya
        if (aktif === p && galat instanceof DOMException && galat.name === "NotAllowedError") {
          aktif = null;
          sudahBerinteraksi = false;
          umumkan();
        }
      },
    );
  };
  audio.addEventListener("ended", () => {
    if (aktif === p) p.putar(p.indeks + 1);
  });
  audio.addEventListener("error", () => {
    if (aktif !== p) return;
    gagalBeruntun += 1;
    if (gagalBeruntun >= daftar.length) {
      gagal.add(suasana);
      aktif = null;
      umumkan();
      return;
    }
    p.putar(p.indeks + 1);
  });
  aktif = p;
  p.putar(posisi[suasana].indeks, posisi[suasana].waktu);
}

function terapkan(): void {
  const ingin = sudahBerinteraksi && pengaturan.musik && !document.hidden ? suasanaDiminta : null;
  if (!aktif || aktif.suasana !== ingin) {
    if (aktif) {
      hentikan(aktif);
      aktif = null;
    }
    if (ingin) mulaiSuasana(ingin);
  }
  umumkan();
}

/** Pilih suasana musik untuk layar yang sedang tampil (null = tanpa musik). */
export function aturSuasana(suasana: Suasana | null): void {
  suasanaDiminta = suasana;
  terapkan();
}

/** Dipanggil dari tombol, jadi sekaligus dihitung sebagai interaksi pertama. */
export function setMusik(nyala: boolean): void {
  sudahBerinteraksi = true;
  if (nyala) gagal.clear();
  simpan({ musik: nyala });
  terapkan();
}

/** Putar lagu ke-`indeks` di suasana sekarang; musik ikut dinyalakan kalau sedang mati. */
export function putarLagu(indeks: number): void {
  if (!suasanaDiminta) return;
  const jumlah = MUSIK[suasanaDiminta].length;
  if (jumlah === 0) return;
  if (aktif) {
    aktif.putar(indeks);
    return;
  }
  posisi[suasanaDiminta] = { indeks: (indeks + jumlah) % jumlah, waktu: 0 };
  setMusik(true);
}

export function setVolume(volume: number): void {
  simpan({ volume });
  if (!aktif) return;
  nomorPudar.set(aktif.audio, (nomorPudar.get(aktif.audio) ?? 0) + 1);
  aktif.audio.volume = volume;
}

/** Posisi lagu dalam detik; durasi 0 berarti belum diketahui. */
export function bacaWaktu(): { waktu: number; durasi: number } {
  if (!aktif) return { waktu: suasanaDiminta ? posisi[suasanaDiminta].waktu : 0, durasi: 0 };
  const { currentTime, duration } = aktif.audio;
  return { waktu: currentTime, durasi: Number.isFinite(duration) ? duration : 0 };
}

export function lompatKe(detik: number): void {
  if (aktif) aktif.audio.currentTime = detik;
}

export function setEfek(nyala: boolean): void {
  simpan({ efek: nyala });
}

/** Panggil sekali saat aplikasi dimulai. */
export function mulaiSuara(): void {
  if (typeof document === "undefined") return;
  const pemicu = (event: Event) => {
    if (sudahBerinteraksi) return;
    // tombol pemutar mengatur musiknya sendiri; tanpa ini klik pertama menyalakan lalu langsung mematikan
    if ((event.target as Element | null)?.closest?.("[data-pemutar]")) return;
    sudahBerinteraksi = true;
    terapkan();
  };
  // pointerup, bukan pointerdown: di layar sentuh baru pointerup yang dianggap interaksi sah untuk memutar audio
  document.addEventListener("pointerup", pemicu, { capture: true });
  document.addEventListener("keydown", pemicu, { capture: true });
  // klik pada tombol, tautan, dan elemen yang berperan sebagai tombol
  document.addEventListener(
    "click",
    (event) => {
      const el = event.target as Element | null;
      if (el?.closest("button, a, [role='button'], summary, select, input[type='range']")) bunyiKlik();
    },
    { capture: true },
  );
  // musik berhenti saat aplikasi tidak dilihat (pindah tab atau aplikasi lain di HP)
  document.addEventListener("visibilitychange", terapkan);
}
