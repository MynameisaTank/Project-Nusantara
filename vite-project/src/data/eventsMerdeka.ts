/* Era khusus "Jalan Menuju Kemerdekaan" (1900–1949): kalender maju per bulan. */
import type { Era, SejarahEvent } from "../types";
import { bln } from "../lib/waktu";
import { EVENTS_MERDEKA_A } from "./eventsMerdekaA";
import { EVENTS_MERDEKA_B } from "./eventsMerdekaB";
import { EVENTS_MERDEKA_C } from "./eventsMerdekaC";
import { EVENTS_MERDEKA_D } from "./eventsMerdekaD";
import { EVENTS_MERDEKA_E } from "./eventsMerdekaE";
import { EVENTS_MERDEKA_F } from "./eventsMerdekaF";
import { EVENTS_MERDEKA_G } from "./eventsMerdekaG";

export const ERA_MERDEKA: Era = {
  id: "era-merdeka",
  nama: "Jalan Menuju Kemerdekaan",
  mulai: 1900,
  akhir: bln(1949, 12),
  tahunAwal: 1900,
  satuan: "bulan",
};

export const EVENTS_MERDEKA: SejarahEvent[] = [
  ...EVENTS_MERDEKA_A, ...EVENTS_MERDEKA_B, ...EVENTS_MERDEKA_C,
  ...EVENTS_MERDEKA_D, ...EVENTS_MERDEKA_E, ...EVENTS_MERDEKA_F, ...EVENTS_MERDEKA_G,
].sort((a, b) => a.mulai - b.mulai);
