/* Era "Orde Baru sampai Kini" (1967–2026): kalender maju per bulan, supaya operasi militer bisa ditampilkan per hari. */
import type { Era, SejarahEvent } from "../types";
import { bln } from "../lib/waktu";
import { EVENTS_KINI_A } from "./eventsKiniA";
import { EVENTS_KINI_B } from "./eventsKiniB";

export const ERA_KINI: Era = {
  id: "era-kini",
  nama: "Orde Baru sampai Kini",
  mulai: 1967,
  akhir: bln(2026, 12),
  tahunAwal: 1967,
  satuan: "bulan",
  harian: [],
};

export const EVENTS_KINI: SejarahEvent[] = [...EVENTS_KINI_A, ...EVENTS_KINI_B].sort((a, b) => a.mulai - b.mulai);
