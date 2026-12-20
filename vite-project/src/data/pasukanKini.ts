/* Pasukan dan pertempuran era Orde Baru sampai Kini: Operasi Flamboyan dan Operasi Seroja (1975). Jumlah pasukan perkiraan. */
import type { Bentrok, Pasukan } from "../types";
import { tgl } from "../lib/waktu";

const DILI: [number, number] = [-8.556, 125.578];
const PANTAI_DILI: [number, number] = [-8.548, 125.556];
const TELUK_DILI: [number, number] = [-8.53, 125.585];
const BAUCAU: [number, number] = [-8.466, 126.455];
const LAUT_BAUCAU: [number, number] = [-8.43, 126.5];
const BALIBO: [number, number] = [-8.97, 125.054];
const BATUGADE: [number, number] = [-8.935, 124.99];
const ATAMBUA: [number, number] = [-9.106, 124.893];
const LAUT_ATAPUPU: [number, number] = [-8.97, 124.84];
const ISWAHYUDI: [number, number] = [-7.615, 111.434];
const KUPANG: [number, number] = [-10.171, 123.671];

export const PASUKAN_KINI: Pasukan[] = [
  // ——— Operasi Flamboyan: penyusupan perbatasan, Oktober 1975 ———
  { id: "seroja-flamboyan", nama: "Tim Susi, Tim Umi, dan Tim Tuti Operasi Flamboyan bersama partisan UDT dan Apodeti", satuan: "Operasi Flamboyan", pihak: "indonesia", jenis: "komando", eselon: "batalion", akhir: "bergabung", titik: [
    [tgl(1975, 10, 6), ...ATAMBUA], [tgl(1975, 10, 8), ...BATUGADE], [tgl(1975, 10, 15), ...BATUGADE], [tgl(1975, 10, 16), ...BALIBO],
    [tgl(1975, 11, 30), ...BALIBO]] },
  { id: "falintil-balibo", nama: "Pasukan Falintil yang menjaga Batugade dan Balibo", satuan: "Falintil (Balibo)", pihak: "pemberontak", bendera: "fretilin", jenis: "infanteri", eselon: "kompi", akhir: "gerilya", titik: [
    [tgl(1975, 10, 1), ...BATUGADE], [tgl(1975, 10, 8), ...BATUGADE], [tgl(1975, 10, 9), ...BALIBO], [tgl(1975, 10, 16), ...BALIBO],
    [tgl(1975, 10, 18), -8.86, 125.16]] },

  // ——— Operasi Seroja: Dili, 7 Desember 1975 ———
  { id: "seroja-armada", nama: "Gugus tugas kapal perang dan kapal pendarat ALRI untuk Operasi Seroja", satuan: "Armada Seroja", pihak: "indonesia", jenis: "kapal-angkut", akhir: "keluar", titik: [
    [tgl(1975, 12, 5), ...LAUT_ATAPUPU, 4], [tgl(1975, 12, 7), ...TELUK_DILI, 4], [tgl(1975, 12, 9), ...TELUK_DILI, 4],
    [tgl(1975, 12, 10), ...LAUT_BAUCAU, 4], [tgl(1975, 12, 13), ...LAUT_BAUCAU, 4], [tgl(1975, 12, 16), -8.3, 125.9, 4]] },
  { id: "seroja-marinir", nama: "Batalyon Tim Pendarat 5, Brigade Infanteri 1 Korps Marinir", satuan: "BTP-5 Marinir", pihak: "indonesia", jenis: "marinir", eselon: "batalion", akhir: "bergabung", titik: [
    [tgl(1975, 12, 5), ...LAUT_ATAPUPU], [tgl(1975, 12, 7), ...PANTAI_DILI], [tgl(1975, 12, 8), ...DILI], [tgl(1976, 1, 31), ...DILI]] },
  { id: "seroja-payung", nama: "Pasukan payung Grup 1 Kopassandha dan Batalyon Infanteri Lintas Udara 501", satuan: "Kopassandha dan Linud 501", pihak: "indonesia", jenis: "lintas-udara", eselon: "batalion", akhir: "bergabung", titik: [
    [tgl(1975, 12, 6), ...ISWAHYUDI, 641], [tgl(1975, 12, 7), ...DILI, 641], [tgl(1975, 12, 8), -8.552, 125.574, 584], [tgl(1976, 1, 31), -8.552, 125.574, 584]] },
  { id: "seroja-hercules", nama: "Pesawat angkut C-130 Hercules AURI yang menerjunkan pasukan di Dili dan Baucau", satuan: "Hercules Seroja", pihak: "indonesia", jenis: "pesawat-angkut", akhir: "keluar", titik: [
    [tgl(1975, 12, 6), ...ISWAHYUDI, 9], [tgl(1975, 12, 7), ...DILI, 9], [tgl(1975, 12, 8), ...KUPANG, 9],
    [tgl(1975, 12, 9), ...KUPANG, 9], [tgl(1975, 12, 10), ...BAUCAU, 9], [tgl(1975, 12, 11), ...KUPANG, 9]] },
  { id: "falintil-dili", nama: "Pasukan Falintil di Dili yang mundur ke Dare dan Aileu", satuan: "Falintil (Dili)", pihak: "pemberontak", bendera: "fretilin", jenis: "infanteri", eselon: "batalion", akhir: "gerilya", titik: [
    [tgl(1975, 11, 28), ...DILI], [tgl(1975, 12, 7), ...DILI], [tgl(1975, 12, 9), -8.6, 125.58], [tgl(1975, 12, 20), -8.73, 125.57]] },

  // ——— Baucau, 10 Desember 1975 ———
  { id: "seroja-baucau", nama: "Pasukan marinir dan pasukan payung yang mendarat di Baucau", satuan: "Pendaratan Baucau", pihak: "indonesia", jenis: "marinir", eselon: "batalion", akhir: "bergabung", titik: [
    [tgl(1975, 12, 9), ...LAUT_BAUCAU], [tgl(1975, 12, 10), ...BAUCAU], [tgl(1976, 1, 31), ...BAUCAU]] },
  { id: "falintil-baucau", nama: "Pasukan Falintil di Baucau yang mundur ke pedalaman", satuan: "Falintil (Baucau)", pihak: "pemberontak", bendera: "fretilin", jenis: "infanteri", eselon: "kompi", akhir: "gerilya", titik: [
    [tgl(1975, 11, 28), ...BAUCAU], [tgl(1975, 12, 10), ...BAUCAU], [tgl(1975, 12, 12), -8.64, 126.38]] },
];

export const BENTROK_KINI: Bentrok[] = [
  { id: "b-batugade75", waktu: tgl(1975, 10, 8), lat: BATUGADE[0], lng: BATUGADE[1], nama: "Pasukan Indonesia dan partisan UDT-Apodeti merebut Batugade" },
  { id: "b-balibo75", waktu: tgl(1975, 10, 16), lat: BALIBO[0], lng: BALIBO[1], nama: "Balibo direbut; lima wartawan televisi Australia tewas" },
  { id: "b-dili-laut", waktu: tgl(1975, 12, 7), lat: TELUK_DILI[0], lng: TELUK_DILI[1], nama: "Kapal perang ALRI menembaki Dili sebelum pendaratan" },
  { id: "b-dili-payung", waktu: tgl(1975, 12, 7.3), lat: DILI[0], lng: DILI[1], nama: "Pasukan payung Kopassandha dan Linud 501 diterjunkan di Dili" },
  { id: "b-dili-pantai", waktu: tgl(1975, 12, 7.4), lat: PANTAI_DILI[0], lng: PANTAI_DILI[1], nama: "Marinir mendarat di pantai Dili" },
  { id: "b-baucau75", waktu: tgl(1975, 12, 10), lat: BAUCAU[0], lng: BAUCAU[1], nama: "Pendaratan laut dan udara merebut Baucau" },
];
