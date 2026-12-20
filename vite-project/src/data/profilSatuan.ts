import type { PihakPasukan } from "../types";
import { PROFIL_SATUAN_A } from "./profilSatuanA";
import { PROFIL_SATUAN_B } from "./profilSatuanB";
import { PROFIL_UDARA } from "./profilUdara";
import { PROFIL_KINI } from "./profilKini";
import { PROFIL_LAMA } from "./profilLama";
import { PROFIL_PASIFIK } from "./profilPasifik";
import { PROFIL_TIMOR } from "./profilTimor";
import { PROFIL_PAPUA42 } from "./pasukanPapua42";
import { PROFIL_SOLOMON } from "./pasukanSolomon";

export interface ProfilSatuan {
  /** id TOKOH_MILITER, atau nama bebas bila tokohnya belum punya profil */
  komandan?: string;
  /** jenderal/panglima di atas satuan ini (id TOKOH_MILITER atau nama bebas) */
  atasan?: string;
  /** tokoh penting lain di satuan ini (id TOKOH_MILITER) */
  tokohLain?: string[];
  tentang: string;
  komposisi: string[];
  catatan?: string;
}

/** Angka pasti, atau rentang perkiraan [terendah, tertinggi]. */
export type AngkaKorban = number | [number, number];

export interface KorbanSisi {
  /** gugur/tewas dalam pertempuran (KIA) */
  tewas?: AngkaKorban;
  /** hilang (MIA) */
  hilang?: AngkaKorban;
  /** tertawan/menyerah (captured) */
  tertawan?: AngkaKorban;
}

export interface SisiPertempuran {
  nama: string;
  pihak: PihakPasukan;
  /** id satuan di peta */
  satuan: string[];
  korban: KorbanSisi;
}

export interface Pertempuran {
  id: string;
  nama: string;
  /** id bentrok di peta yang termasuk pertempuran ini */
  bentrok: string[];
  tentang: string;
  hasil: string;
  sisi: [SisiPertempuran, SisiPertempuran];
  catatan?: string;
  /** id event yang menceritakan pertempuran ini */
  event?: string;
}

export const PROFIL_SATUAN: Record<string, ProfilSatuan> = { ...PROFIL_SATUAN_A, ...PROFIL_SATUAN_B, ...PROFIL_UDARA, ...PROFIL_KINI, ...PROFIL_LAMA, ...PROFIL_PASIFIK, ...PROFIL_TIMOR, ...PROFIL_PAPUA42, ...PROFIL_SOLOMON };
