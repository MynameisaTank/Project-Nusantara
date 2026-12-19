import { useEffect, useSyncExternalStore } from "react";
import type { SejarahEvent } from "../types";
import { isUtama } from "./jenis";

/** 4 = era kuno (400–800), 0 = era awal (800–1200) */
export type NomorEra = 0 | 1 | 2 | 3 | 4 | 5;
export const NAMA_ERA: Record<NomorEra, string> = { 4: "Era Kuno", 0: "Era Awal", 1: "Era I", 2: "Era II", 3: "Era III", 5: "Jalan Kemerdekaan" };

/** Kuis dibagi per 200 tahun. Nilainya tahun awal periode; periode terakhir berakhir di 2026. */
export const PERIODE_AWAL = [400, 600, 800, 1000, 1200, 1400, 1600, 1800, 2000] as const;
export type EraKuis = "semua" | (typeof PERIODE_AWAL)[number];
export const TAHUN_AKHIR_KUIS = 2026;

/** Rentang tahun periode, misalnya [1800, 2000]. */
export function rentangPeriode(awal: (typeof PERIODE_AWAL)[number]): [number, number] {
  return [awal, Math.min(awal + 200, TAHUN_AKHIR_KUIS)];
}
export type Kesulitan = "mudah" | "campur" | "sulit";

export interface Soal {
  id: string;
  era: NomorEra;
  /** Tahun mulai peristiwa, untuk membagi soal per periode. */
  tahunMulai: number;
  /** Data soal belum punya tingkat kesulitan, jadi peristiwa utama dianggap sulit. */
  tingkat: "mudah" | "sulit";
  judul: string;
  tahun: string;
  lokasi: string;
  tanya: string;
  pilihan: string[];
  benar: number;
  penjelasan: string;
  gambar?: string;
}

/** Tahun pertama yang tertulis di kolom tahun ("sekitar 825", "1825–1830"); kalau tidak ada, pakai awal rentang tampil di peta. */
function tahunPeristiwa(ev: SejarahEvent): number {
  const cocok = ev.tahun.match(/\d{3,4}/);
  const tahun = cocok ? Number(cocok[0]) : NaN;
  return tahun >= 300 && tahun <= TAHUN_AKHIR_KUIS ? tahun : ev.mulai;
}

function dariEvent(ev: SejarahEvent, era: NomorEra): Soal {
  return {
    id: ev.id,
    era,
    tahunMulai: tahunPeristiwa(ev),
    tingkat: isUtama(ev) ? "sulit" : "mudah",
    judul: ev.judul,
    tahun: ev.tahun,
    lokasi: ev.lokasi.nama,
    tanya: ev.kuis.tanya,
    pilihan: [...ev.kuis.pilihan],
    benar: ev.kuis.benar,
    penjelasan: ev.kuis.penjelasan,
    gambar: ev.gambar?.url,
  };
}

// Data peristiwa besar, jadi bank soal baru dimuat saat kuis dibuka.
let bank: Soal[] = [];
let bankSiap = false;
let janjiBank: Promise<void> | null = null;
const pendengarBank = new Set<() => void>();

export function muatBankSoal(): Promise<void> {
  janjiBank ??= Promise.all([import("../data/eventsKuno"), import("../data/events0"), import("../data/events"), import("../data/events2"), import("../data/events3"), import("../data/eventsMerdeka")])
    .then(([kuno, awal, satu, dua, tiga, merdeka]) => {
      bank = [
        ...kuno.EVENTS_KUNO.map((ev) => dariEvent(ev, 4)),
        ...awal.EVENTS0.map((ev) => dariEvent(ev, 0)),
        ...satu.EVENTS.map((ev) => dariEvent(ev, 1)),
        ...dua.EVENTS2.map((ev) => dariEvent(ev, 2)),
        ...tiga.EVENTS3.map((ev) => dariEvent(ev, 3)),
        ...merdeka.EVENTS_MERDEKA.map((ev) => dariEvent(ev, 5)),
      ];
      bankSiap = true;
      pendengarBank.forEach((beri) => beri());
    })
    .catch((galat) => {
      janjiBank = null; // coba lagi di pemanggilan berikutnya
      throw galat;
    });
  return janjiBank;
}

export function useBankSoalSiap(): boolean {
  useEffect(() => {
    void muatBankSoal().catch(() => undefined);
  }, []);
  return useSyncExternalStore(
    (beri) => {
      pendengarBank.add(beri);
      return () => pendengarBank.delete(beri);
    },
    () => bankSiap,
    () => false,
  );
}

function kocok<T>(daftar: T[]): T[] {
  const hasil = [...daftar];
  for (let i = hasil.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    const a = hasil[i] as T;
    const b = hasil[j] as T;
    hasil[i] = b;
    hasil[j] = a;
  }
  return hasil;
}

function dalamPeriode(s: Soal, periode: EraKuis): boolean {
  if (periode === "semua") return true;
  // periode terakhir juga menampung peristiwa yang mulai tepat di tahun akhir
  const akhir = periode === PERIODE_AWAL[PERIODE_AWAL.length - 1] ? Infinity : periode + 200;
  return s.tahunMulai >= periode && s.tahunMulai < akhir;
}

function saring(periode: EraKuis, kesulitan: Kesulitan): Soal[] {
  return bank.filter((s) => dalamPeriode(s, periode) && (kesulitan === "campur" || s.tingkat === kesulitan));
}

export function jumlahTersedia(era: EraKuis, kesulitan: Kesulitan): number {
  return saring(era, kesulitan).length;
}

/** Soal acak, dengan urutan jawaban juga diacak. */
export function ambilSoal(era: EraKuis, kesulitan: Kesulitan, jumlah: number): Soal[] {
  return kocok(saring(era, kesulitan)).slice(0, jumlah).map((s) => {
    const urutan = kocok(s.pilihan.map((_, i) => i));
    return { ...s, pilihan: urutan.map((i) => s.pilihan[i] ?? ""), benar: urutan.indexOf(s.benar) };
  });
}
