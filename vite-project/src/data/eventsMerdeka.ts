/* Era khusus "Jalan Menuju Kemerdekaan" (1900–1949): kalender maju per bulan. */
import type { Era, SejarahEvent } from "../types";
import { bln } from "../lib/waktu";
import { EVENTS_MERDEKA_A } from "./eventsMerdekaA";
import { EVENTS_MERDEKA_B } from "./eventsMerdekaB";
import { EVENTS_MERDEKA_C } from "./eventsMerdekaC";

export const ERA_MERDEKA: Era = {
  id: "era-merdeka",
  nama: "Jalan Menuju Kemerdekaan",
  mulai: 1900,
  akhir: bln(1949, 12),
  tahunAwal: 1900,
  satuan: "bulan",
};

export const EVENTS_MERDEKA: SejarahEvent[] = [...EVENTS_MERDEKA_A, ...EVENTS_MERDEKA_B, ...EVENTS_MERDEKA_C];
