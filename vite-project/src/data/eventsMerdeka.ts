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
  // Kalender maju per hari selama pertempuran besar; di luar itu per bulan.
  harian: [
    [bln(1941, 12), bln(1942, 5)], // serbuan Jepang: Kota Bharu sampai Sumatra Utara dan pesisir Papua
    [bln(1944, 4), bln(1944, 10)], // Hollandia, Biak, Noemfoor, Sansapor, Morotai
    [bln(1945, 5), bln(1946, 1)], // Tarakan, Balikpapan, proklamasi, Semarang, Surabaya, Ambarawa
    [bln(1947, 7), bln(1947, 9)], // Agresi Militer I
    [bln(1948, 12), bln(1949, 2)], // Agresi Militer II
  ],
};

export const EVENTS_MERDEKA: SejarahEvent[] = [
  ...EVENTS_MERDEKA_A, ...EVENTS_MERDEKA_B, ...EVENTS_MERDEKA_C,
  ...EVENTS_MERDEKA_D, ...EVENTS_MERDEKA_E, ...EVENTS_MERDEKA_F, ...EVENTS_MERDEKA_G,
].sort((a, b) => a.mulai - b.mulai);
