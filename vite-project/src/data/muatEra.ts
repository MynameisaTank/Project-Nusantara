/** Data tiap era cukup besar, jadi baru diunduh saat era dipilih lalu disimpan. */
import type { Bentrok, Era, GarisDepan, Pasukan, Sapuan, SejarahEvent } from "../types";
import type { Kerajaan } from "./kerajaan";

export interface DataEra {
  era: Era;
  events: SejarahEvent[];
  wilayah: Kerajaan[];
  /** garis depan/demarkasi (hanya era tertentu) */
  garis?: GarisDepan[];
  /** perebutan wilayah yang meluas dan pasukan bergerak (era bulanan) */
  sapuan?: Sapuan[];
  pasukan?: Pasukan[];
  bentrok?: Bentrok[];
}

/** Wilayah era 3 dipakai dua era; ambil yang pernah berkuasa di dalam rentang era saja. */
function wilayahDalam(wilayah: Kerajaan[], mulai: number, akhir: number): Kerajaan[] {
  return wilayah.filter((k) => k.kekuatan.some(([t, v], i) => {
    const lanjut = k.kekuatan[i + 1];
    return v > 0 && t <= akhir && (lanjut ? lanjut[0] : t) >= mulai;
  }));
}

/** Pasukan dan pertempuran era tahunan (sebelum 1900), dimuat bersama data eranya. */
async function pasukanLama(id: string): Promise<Pick<DataEra, "pasukan" | "bentrok">> {
  const { PASUKAN_LAMA } = await import("./pasukanLama");
  return PASUKAN_LAMA[id] ?? {};
}

const PEMUAT: Record<string, () => Promise<DataEra>> = {
  "era-kuno": async () => {
    const [{ ERA_KUNO, EVENTS_KUNO }, { WILAYAH_ERA_KUNO }, militer] = await Promise.all([import("./eventsKuno"), import("./wilayahEraKuno"), pasukanLama("era-kuno")]);
    return { era: ERA_KUNO, events: EVENTS_KUNO, wilayah: WILAYAH_ERA_KUNO, ...militer };
  },
  "era-0": async () => {
    const [{ ERA0, EVENTS0 }, { WILAYAH_ERA0 }, militer] = await Promise.all([import("./events0"), import("./wilayahEra0"), pasukanLama("era-0")]);
    return { era: ERA0, events: EVENTS0, wilayah: WILAYAH_ERA0, ...militer };
  },
  "era-1": async () => {
    const [{ ERA }, { EVENTS }, { KERAJAAN_ERA1, KOLONIAL_ERA1 }, { KERAJAAN_BARU }, { MELAYU_ERA1 }, militer] = await Promise.all([
      import("./era"),
      import("./events"),
      import("./kerajaan"),
      import("./kerajaanBaru"),
      import("./kerajaanMelayu"),
      pasukanLama("era-1"),
    ]);
    return { era: ERA, events: EVENTS, wilayah: [...MELAYU_ERA1, ...KERAJAAN_ERA1, ...KOLONIAL_ERA1, ...KERAJAAN_BARU], ...militer };
  },
  "era-2": async () => {
    const [{ ERA2, EVENTS2 }, { WILAYAH_ERA2 }, militer] = await Promise.all([import("./events2"), import("./wilayahEra2"), pasukanLama("era-2")]);
    return { era: ERA2, events: EVENTS2, wilayah: WILAYAH_ERA2, ...militer };
  },
  "era-merdeka": async () => {
    const [{ ERA_MERDEKA, EVENTS_MERDEKA }, { WILAYAH_MERDEKA, GARIS_MERDEKA, SAPUAN_MERDEKA }, { PASUKAN_MERDEKA, BENTROK_MERDEKA }] = await Promise.all([
      import("./eventsMerdeka"),
      import("./wilayahMerdeka"),
      import("./pasukanMerdeka"),
    ]);
    return { era: ERA_MERDEKA, events: EVENTS_MERDEKA, wilayah: WILAYAH_MERDEKA, garis: GARIS_MERDEKA, sapuan: SAPUAN_MERDEKA, pasukan: PASUKAN_MERDEKA, bentrok: BENTROK_MERDEKA };
  },
  "era-3": async () => {
    const [{ ERA3, EVENTS3 }, { WILAYAH_ERA3 }, militer] = await Promise.all([import("./events3"), import("./wilayahEra3"), pasukanLama("era-3")]);
    return { era: ERA3, events: EVENTS3, wilayah: wilayahDalam(WILAYAH_ERA3, ERA3.mulai, ERA3.akhir), ...militer };
  },
  "era-kini": async () => {
    const [{ ERA_KINI, EVENTS_KINI }, { WILAYAH_ERA3 }, { PASUKAN_KINI, BENTROK_KINI }] = await Promise.all([
      import("./eventsKini"),
      import("./wilayahEra3"),
      import("./pasukanKini"),
    ]);
    return { era: ERA_KINI, events: EVENTS_KINI, wilayah: wilayahDalam(WILAYAH_ERA3, ERA_KINI.mulai, ERA_KINI.akhir), pasukan: PASUKAN_KINI, bentrok: BENTROK_KINI };
  },
};

const tersimpan = new Map<string, Promise<DataEra>>();

export function muatEra(id: string): Promise<DataEra> | undefined {
  const pemuat = PEMUAT[id];
  if (!pemuat) return undefined;
  let janji = tersimpan.get(id);
  if (!janji) {
    janji = pemuat().catch((galat) => {
      // jangan simpan kegagalan supaya percobaan berikutnya mengunduh lagi
      tersimpan.delete(id);
      throw galat;
    });
    tersimpan.set(id, janji);
  }
  return janji;
}
