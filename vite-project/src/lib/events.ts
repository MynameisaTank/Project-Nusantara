import type { SejarahEvent } from "../types";
import { diHarian, diKisiBulan, KISI_HARI } from "./waktu";

// Nilai di awal bulan dibaca sebagai seluruh bulan itu (kecuali posisi waktu di rentang harian,
// yang menunjuk satu hari). Toleransi kecil untuk pecahan 1/12 dan 1/372.
const SISA_BULAN = 30 / KISI_HARI;

export const isActive = (ev: SejarahEvent, year: number): boolean => {
  const ujungKini = diKisiBulan(year) && !diHarian(year) ? year + SISA_BULAN : year;
  const akhir = diKisiBulan(ev.akhir) ? ev.akhir + SISA_BULAN : ev.akhir;
  return ev.mulai <= ujungKini + 1e-6 && year <= akhir + 1e-6;
};
