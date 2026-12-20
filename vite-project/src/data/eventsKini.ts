/* Era "Orde Baru sampai Kini" (1967–2026): kalender maju per bulan, supaya operasi militer bisa ditampilkan per hari. */
import type { Era, SejarahEvent } from "../types";
import { bln } from "../lib/waktu";
import { EVENTS_KINI_A } from "./eventsKiniA";
import { EVENTS_KINI_B } from "./eventsKiniB";
import { EVENTS_KINI_C } from "./eventsKiniC";
import { EVENTS_MELAYU_KINI } from "./eventsMelayuD";
import { EVENTS_TP_KINI } from "./eventsTimorPapuaC";
import { EVENTS_PAPUA_KINI } from "./eventsTimorPapuaD";

export const ERA_KINI: Era = {
  id: "era-kini",
  nama: "Orde Baru sampai Kini",
  mulai: 1967,
  akhir: bln(2026, 12),
  tahunAwal: 1967,
  satuan: "bulan",
  // Kalender maju per hari selama operasi militer; di luar itu per bulan.
  harian: [
    [bln(1975, 10), bln(1975, 11)], // Operasi Flamboyan: Batugade dan Balibo
    [bln(1975, 12), bln(1976, 1)], // Operasi Seroja: Dili dan Baucau
  ],
  // Flamboyan dan Seroja diputar 2,5 kali lebih pelan (kecuali di kecepatan 8x).
  lambat: [
    [bln(1975, 10), bln(1975, 11), 2.5],
    [bln(1975, 12), bln(1976, 1), 2.5],
  ],
};

export const EVENTS_KINI: SejarahEvent[] = [...EVENTS_KINI_A, ...EVENTS_KINI_B, ...EVENTS_KINI_C, ...EVENTS_MELAYU_KINI, ...EVENTS_TP_KINI, ...EVENTS_PAPUA_KINI].sort((a, b) => a.mulai - b.mulai);
