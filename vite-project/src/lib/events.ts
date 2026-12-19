import type { SejarahEvent } from "../types";

export const isActive = (ev: SejarahEvent, year: number): boolean =>
  // toleransi kecil untuk nilai bulanan (pecahan 1/12)
  year >= ev.mulai - 1e-6 && year <= ev.akhir + 1e-6;
