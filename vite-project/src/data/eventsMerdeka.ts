/* Era khusus "Jalan Menuju Kemerdekaan" (1900–1966): kalender maju per bulan, per hari saat pertempuran besar. */
import type { Era, SejarahEvent } from "../types";
import { bln, tgl } from "../lib/waktu";
import { EVENTS_MERDEKA_A } from "./eventsMerdekaA";
import { EVENTS_MERDEKA_B } from "./eventsMerdekaB";
import { EVENTS_MERDEKA_C } from "./eventsMerdekaC";
import { EVENTS_MERDEKA_D } from "./eventsMerdekaD";
import { EVENTS_MERDEKA_E } from "./eventsMerdekaE";
import { EVENTS_MERDEKA_F } from "./eventsMerdekaF";
import { EVENTS_MERDEKA_G } from "./eventsMerdekaG";
import { EVENTS_MERDEKA_H } from "./eventsMerdekaH";
import { EVENTS_MERDEKA_I } from "./eventsMerdekaI";
import { EVENTS_MELAYU_MERDEKA } from "./eventsMelayuD";
import { EVENTS_PASIFIK_A } from "./eventsPasifikA";
import { EVENTS_PASIFIK_B } from "./eventsPasifikB";
import { EVENTS_PASIFIK_C } from "./eventsPasifikC";
import { EVENTS_PASIFIK_D } from "./eventsPasifikD";
import { EVENTS_SOLOMON } from "./eventsSolomon";
import { EVENTS_TP_MERDEKA } from "./eventsTimorPapuaB";

export const ERA_MERDEKA: Era = {
  id: "era-merdeka",
  nama: "Jalan Menuju Kemerdekaan",
  mulai: 1900,
  akhir: bln(1966, 12),
  tahunAwal: 1900,
  satuan: "bulan",
  // Kalender maju per hari selama pertempuran besar; di luar itu per bulan.
  harian: [
    [bln(1901, 3), bln(1901, 4)], // penangkapan Aguinaldo di Palanan
    [bln(1901, 9), bln(1901, 10)], // serangan Balangiga
    [bln(1906, 3), bln(1906, 4)], // Bud Dajo
    [bln(1911, 12), bln(1912, 1)], // Manufahi: serangan malam Natal di Same
    [bln(1912, 8), bln(1912, 9)], // Manufahi: pengepungan Riac dan Leolaco
    [bln(1913, 6), bln(1913, 7)], // Bud Bagsak
    [bln(1914, 9), bln(1914, 10)], // Bita Paka: Australia merebut Nugini Jerman
    [bln(1933, 2), bln(1933, 3)], // pemberontakan kapal De Zeven Provinciën
    [bln(1941, 12), bln(1942, 6)], // serbuan Jepang: Malaya, Filipina, Hindia Belanda, Rabaul, Corregidor, Laut Karang
    [bln(1942, 7), bln(1943, 2)], // Jalur Kokoda, Teluk Milne, Buna-Gona, Wau
    [bln(1943, 3), bln(1943, 5)], // Laut Bismarck dan Yamamoto
    [bln(1943, 9), bln(1946, 1)], // Lae sampai Hollandia, Biak, Morotai, Leyte, Luzon, Tarakan, Balikpapan, proklamasi, Surabaya, Ambarawa
    [bln(1946, 3), bln(1946, 5)], // Bandung Lautan Api, Pertempuran Laut Selat Bali
    [bln(1946, 7), bln(1946, 8)], // ledakan gudang mesiu Dayeuhkolot
    [bln(1946, 11), bln(1946, 12)], // Puputan Margarana
    [bln(1947, 1), bln(1947, 2)], // Pertempuran Laut Cirebon
    [bln(1947, 4), bln(1947, 5)], // Pertempuran Laut Sibolga
    [bln(1947, 7), bln(1947, 9)], // Agresi Militer I
    [bln(1948, 12), bln(1949, 4)], // Agresi Militer II dan Serangan Umum 1 Maret
    [bln(1949, 8), bln(1949, 9)], // Serangan Umum Empat Hari di Surakarta
    [bln(1950, 1), bln(1950, 5)], // APRA, Andi Azis, proklamasi RMS
    [bln(1950, 7), bln(1950, 12)], // Operasi Senopati ke Buru dan Ambon; serangan Huk di Luzon Tengah
    [bln(1958, 2), bln(1958, 8)], // PRRI dan Permesta: Operasi Tegas, 17 Agustus, Sapta Marga, Merdeka
    [bln(1962, 1), bln(1962, 9)], // Trikora: Laut Aru, penerjunan, Operasi Jayawijaya
    [bln(1962, 12), bln(1963, 1)], // pemberontakan Brunei
    [bln(1964, 8), bln(1964, 10)], // pendaratan di Pontian dan Labis
    [bln(1965, 3), bln(1965, 7)], // Plaman Mapu dan operasi Claret
  ],
  // Serbuan Jepang ke Nusantara (Kota Bharu sampai Kalijati dan Sumatra utara) diputar 2,5 kali lebih pelan.
  lambat: [[tgl(1941, 12, 8), bln(1942, 4), 2.5]],
};

export const EVENTS_MERDEKA: SejarahEvent[] = [
  ...EVENTS_MERDEKA_A, ...EVENTS_MERDEKA_B, ...EVENTS_MERDEKA_C,
  ...EVENTS_MERDEKA_D, ...EVENTS_MERDEKA_E, ...EVENTS_MERDEKA_F, ...EVENTS_MERDEKA_G, ...EVENTS_MERDEKA_H, ...EVENTS_MERDEKA_I,
  ...EVENTS_MELAYU_MERDEKA,
  ...EVENTS_PASIFIK_A, ...EVENTS_PASIFIK_B, ...EVENTS_PASIFIK_C, ...EVENTS_PASIFIK_D, ...EVENTS_SOLOMON,
  ...EVENTS_TP_MERDEKA,
].sort((a, b) => a.mulai - b.mulai);
