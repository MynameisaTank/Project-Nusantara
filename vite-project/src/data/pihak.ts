/** Nama dan warna tiap pihak yang tampil di peta pasukan dan profil militer. */
import type { PihakPasukan } from "../types";

export const NAMA_PIHAK: Record<PihakPasukan, string> = {
  jepang: "Jepang", belanda: "Belanda", inggris: "Inggris dan Persemakmuran", amerika: "Amerika Serikat", australia: "Australia",
  indonesia: "Indonesia", malaysia: "Malaysia", pbb: "PBB", pemberontak: "Gerakan bersenjata",
  jawa: "Jawa", champa: "Champa", sriwijaya: "Sriwijaya", chola: "Chola", yuan: "Yuan (Mongol)", majapahit: "Majapahit",
  kediri: "Kediri (Daha)", sunda: "Sunda", portugis: "Portugis", melaka: "Melaka", demak: "Demak", singhasari: "Tumapel (Singhasari)",
  voc: "VOC", mataram: "Mataram", gowa: "Gowa-Tallo", bone: "Bone", johor: "Johor", trunajaya: "Pasukan Trunajaya",
  diponegoro: "Pasukan Diponegoro", aceh: "Aceh", lombok: "Mataram-Lombok", padri: "Padri",
  brunei: "Brunei", spanyol: "Spanyol", siam: "Siam", kedah: "Kedah", patani: "Patani", naning: "Naning", perak: "Pembesar Perak",
  iban: "Iban (Rentap)", pahang: "Pembesar Pahang", eic: "Kompeni Inggris (EIC)", sarawak: "Sarawak (Brooke)", "kompeni-bu": "Kompeni Borneo Utara", matsalleh: "Pengikut Mat Salleh",
  revfil: "Republik Filipina Pertama", filipina: "Filipina", moro: "Moro", huk: "Hukbalahap", jerman: "Jerman",
  manufahi: "Pejuang Manufahi",
};

export const WARNA_PIHAK: Record<PihakPasukan, string> = {
  jepang: "#8f1d2c", belanda: "#a4520f", indonesia: "#b3121f", inggris: "#47398a", amerika: "#1f4479",
  australia: "#2c6537", malaysia: "#1b2a78", pbb: "#2c6fb5", pemberontak: "#5a4a2a",
  jawa: "#8a3b12", champa: "#1f6b66", sriwijaya: "#9a6a08", chola: "#6d2c6b", yuan: "#24497a", majapahit: "#a3271f",
  kediri: "#4c6a1e", sunda: "#23744a", portugis: "#1c5b8f", melaka: "#7d5c0c", demak: "#2f6b2a", singhasari: "#8c5a14",
  voc: "#c2570c", mataram: "#7b2340", gowa: "#1d5470", bone: "#6a3d8c", johor: "#40507f", trunajaya: "#5d4a1a",
  diponegoro: "#1f6a3b", aceh: "#1d5a3a", lombok: "#8a4a12", padri: "#3f5f22",
  brunei: "#2f5a7a", spanyol: "#9c2b1e", siam: "#5b2a86", kedah: "#4f7f3a", patani: "#a8642f", naning: "#7a5230", perak: "#8a6a14",
  iban: "#6b3a1f", pahang: "#6f6a1e", eic: "#7a1f3d", sarawak: "#3a3a3a", "kompeni-bu": "#2a5f6e", matsalleh: "#5a7a2a",
  revfil: "#8c2f52", filipina: "#1f5aa8", moro: "#3f6f3a", huk: "#7a2626", jerman: "#4a4a4a",
  manufahi: "#7a4a1e",
};

/** Isi pucat untuk token pasukan: warna pihak dicampur putih. */
export function isiPucat(hex: string, campur = 0.8): string {
  const n = parseInt(hex.slice(1), 16);
  const c = [(n >> 16) & 255, (n >> 8) & 255, n & 255].map((v) => Math.round(v + (255 - v) * campur));
  return `rgb(${c.join(",")})`;
}
