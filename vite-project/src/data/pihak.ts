/** Nama dan warna tiap pihak yang tampil di peta pasukan dan profil militer. */
import type { PihakPasukan } from "../types";

export const NAMA_PIHAK: Record<PihakPasukan, string> = {
  jepang: "Jepang", belanda: "Belanda", inggris: "Inggris dan Persemakmuran", amerika: "Amerika Serikat", australia: "Australia",
  indonesia: "Indonesia", malaysia: "Malaysia", pbb: "PBB", pemberontak: "Gerakan bersenjata",
  jawa: "Jawa", champa: "Champa", sriwijaya: "Sriwijaya", chola: "Chola", yuan: "Yuan (Mongol)", majapahit: "Majapahit",
  kediri: "Kediri (Daha)", sunda: "Sunda", portugis: "Portugis", melaka: "Melaka", demak: "Demak", singhasari: "Tumapel (Singhasari)",
  voc: "VOC", mataram: "Mataram", gowa: "Gowa-Tallo", bone: "Bone", johor: "Johor", trunajaya: "Pasukan Trunajaya",
  diponegoro: "Pasukan Diponegoro", aceh: "Aceh", lombok: "Mataram-Lombok", padri: "Padri",
};

export const WARNA_PIHAK: Record<PihakPasukan, string> = {
  jepang: "#8f1d2c", belanda: "#a4520f", indonesia: "#b3121f", inggris: "#47398a", amerika: "#1f4479",
  australia: "#2c6537", malaysia: "#1b2a78", pbb: "#2c6fb5", pemberontak: "#5a4a2a",
  jawa: "#8a3b12", champa: "#1f6b66", sriwijaya: "#9a6a08", chola: "#6d2c6b", yuan: "#24497a", majapahit: "#a3271f",
  kediri: "#4c6a1e", sunda: "#23744a", portugis: "#1c5b8f", melaka: "#7d5c0c", demak: "#2f6b2a", singhasari: "#8c5a14",
  voc: "#c2570c", mataram: "#7b2340", gowa: "#1d5470", bone: "#6a3d8c", johor: "#40507f", trunajaya: "#5d4a1a",
  diponegoro: "#1f6a3b", aceh: "#1d5a3a", lombok: "#8a4a12", padri: "#3f5f22",
};

/** Isi pucat untuk token pasukan: warna pihak dicampur putih. */
export function isiPucat(hex: string, campur = 0.8): string {
  const n = parseInt(hex.slice(1), 16);
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.round(v + (255 - v) * campur));
  return `rgb(${c.join(",")})`;
}
