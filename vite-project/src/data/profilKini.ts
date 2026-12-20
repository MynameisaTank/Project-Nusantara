import type { Pertempuran, ProfilSatuan } from "./profilSatuan";

/** Profil satuan era Orde Baru sampai Kini (Operasi Flamboyan dan Seroja, 1975). */
export const PROFIL_KINI: Record<string, ProfilSatuan> = {
  "seroja-flamboyan": { komandan: "dading-kalbuadi", atasan: "moerdani",
    tentang: "Pasukan khusus yang disusupkan dari Atambua ke Timor Portugis sejak September 1975 tanpa seragam dan tanpa tanda kesatuan. Mereka bergerak bersama partisan UDT dan Apodeti yang lari ke Timor Barat setelah perang saudara Agustus 1975, merebut Batugade, lalu Balibo dan Maliana pada 16 Oktober.",
    komposisi: ["Tim Susi pimpinan Kapten Yunus Yosfiah", "Tim Umi dan Tim Tuti dari Kopassandha", "Ratusan partisan UDT dan Apodeti bersenjata"],
    catatan: "Pemerintah Indonesia waktu itu menyebut pasukan ini sukarelawan. Pengadilan koroner New South Wales (2007) menyimpulkan lima wartawan di Balibo dibunuh dengan sengaja oleh pasukan Indonesia; Indonesia menyatakan mereka tewas dalam baku tembak." },
  "falintil-balibo": { atasan: "rogerio-lobato",
    tentang: "Kompi-kompi Falintil di perbatasan barat yang berusaha menahan penyusupan dari Timor Barat. Kalah senjata dan kalah jumlah, mereka mundur dari Batugade lalu dari Balibo ke arah Atabae.",
    komposisi: ["Bekas prajurit tentara kolonial Portugal", "Milisi Fretilin bersenjata senapan G3 dan Mauser"] },
  "seroja-armada": { atasan: "dading-kalbuadi",
    tentang: "Kapal perang dan kapal pendarat tank ALRI yang membawa marinir dari perairan Atapupu. Pagi 7 Desember kapal-kapal ini menembaki Dili sebelum pendaratan, lalu bergerak ke timur untuk pendaratan di Baucau.",
    komposisi: ["Beberapa kapal perusak kawal dan kapal patroli", "Kapal pendarat tank (LST) pembawa marinir dan kendaraan amfibi"],
    catatan: "Jumlah dan nama kapal berbeda menurut sumber; angka empat kapal perang adalah perkiraan." },
  "seroja-marinir": { atasan: "dading-kalbuadi",
    tentang: "Batalyon pendarat Korps Marinir yang turun di pantai Dili pagi 7 Desember 1975. Marinir menguasai pelabuhan dan pesisir, bergabung dengan pasukan payung di kota, lalu menjadi bagian dari pasukan pendudukan.",
    komposisi: ["Kompi-kompi infanteri marinir", "Kendaraan amfibi pendarat", "Artileri ringan pendukung"],
    catatan: "Nama resmi KKO AL diganti menjadi Korps Marinir pada 15 November 1975, tiga minggu sebelum operasi." },
  "seroja-payung": { komandan: "dading-kalbuadi", atasan: "moerdani",
    tentang: "Operasi lintas udara terbesar ABRI saat itu. Gelombang pertama dari Grup 1 Kopassandha terjun di atas Dili pagi hari dan langsung disambut tembakan; gelombang kedua membawa Yonif Linud 501. Beberapa prajurit tewas karena salah terjun ke laut atau tembakan kawan sendiri.",
    komposisi: ["Grup 1 Kopassandha", "Batalyon Infanteri Lintas Udara 501 Kostrad", "Sekitar 641 penerjun dalam dua gelombang"],
    catatan: "Korban Indonesia sekitar 57 orang (35 dari gelombang pertama, 22 dari gelombang kedua) menurut sumber militer Indonesia." },
  "seroja-hercules": { atasan: "dading-kalbuadi",
    tentang: "Pesawat C-130 Hercules AURI yang berkumpul di Lanud Iswahyudi, Madiun, lalu terbang malam ke Dili. Setelah penerjunan, pesawat kembali lewat Kupang dan menerjunkan pasukan lagi di Baucau pada 10 Desember.",
    komposisi: ["Skadron Udara 31 C-130B Hercules"],
    catatan: "Jumlah pesawat (sembilan) dan rincian penerbangan berbeda menurut sumber." },
  "falintil-dili": { atasan: "rogerio-lobato", tokohLain: ["nicolau-lobato"],
    tentang: "Pasukan Falintil yang mempertahankan Dili setelah Fretilin menyatakan kemerdekaan pada 28 November 1975. Setelah bertempur beberapa jam mereka mundur ke perbukitan Dare dan Aileu, membawa senjata dan amunisi bekas tentara Portugal, lalu memulai perang gerilya yang berlangsung lebih dari dua puluh tahun.",
    komposisi: ["Batalyon bekas tentara kolonial Portugal", "Milisi Fretilin", "Persenjataan G3, Mauser, mortir, dan senapan mesin peninggalan Portugal"],
    catatan: "ABRI mengklaim 122 anggota Fretilin tewas dan 365 tertawan di Dili. Saksi dan laporan CAVR mencatat pembunuhan warga sipil di pelabuhan dan di kota setelah pendaratan." },
  "seroja-baucau": { atasan: "dading-kalbuadi",
    tentang: "Gabungan marinir yang mendarat dari laut dan pasukan payung yang diterjunkan di dekat lapangan terbang Baucau pada 10 Desember 1975. Kota terbesar kedua Timor Timur itu jatuh tanpa pertempuran panjang karena Falintil sudah mundur.",
    komposisi: ["Satuan marinir dari armada pendarat", "Pasukan payung"],
    catatan: "Susunan dan jumlah pasukan pendarat Baucau berbeda menurut sumber." },
  "falintil-baucau": { atasan: "rogerio-lobato",
    tentang: "Pasukan Falintil di Baucau yang mundur ke pedalaman sebelum kota direbut, lalu bergabung dengan basis-basis gerilya di pegunungan bagian timur.",
    komposisi: ["Kompi bekas tentara kolonial Portugal", "Milisi setempat"] },
};

export const PERTEMPURAN_KINI: Pertempuran[] = [
  {
    id: "p-balibo75", nama: "Batugade dan Balibo (Operasi Flamboyan)", bentrok: ["b-batugade75", "b-balibo75"],
    tentang: "Penyusupan pasukan Indonesia bersama partisan UDT dan Apodeti ke wilayah perbatasan Timor Portugis. Batugade jatuh pada 8 Oktober, Balibo dan Maliana pada 16 Oktober 1975.",
    hasil: "Indonesia menguasai jalur perbatasan barat. Lima wartawan televisi Australia tewas di Balibo, dan peristiwa ini menjadi sengketa diplomatik Australia–Indonesia selama puluhan tahun.",
    sisi: [
      { nama: "Indonesia", pihak: "indonesia", satuan: ["seroja-flamboyan"], korban: {} },
      { nama: "Fretilin/Falintil", pihak: "pemberontak", satuan: ["falintil-balibo"], korban: {} },
    ],
    catatan: "Korban militer kedua pihak tidak tercatat dengan pasti. Lima wartawan yang tewas adalah Greg Shackleton, Tony Stewart, Gary Cunningham, Brian Peters, dan Malcolm Rennie.",
  },
  {
    id: "p-dili75", nama: "Pertempuran Dili", bentrok: ["b-dili-laut", "b-dili-payung", "b-dili-pantai"],
    tentang: "Serangan pembuka Operasi Seroja: tembakan kapal perang, penerjunan sekitar 641 pasukan payung dalam dua gelombang, dan pendaratan marinir di pantai Dili pada 7 Desember 1975.",
    hasil: "Dili jatuh dalam sehari. Falintil mundur ke pegunungan dengan sebagian besar persenjataannya, dan ratusan warga sipil terbunuh dalam hari-hari pertama pendudukan.",
    sisi: [
      { nama: "Indonesia", pihak: "indonesia", satuan: ["seroja-payung", "seroja-marinir", "seroja-armada", "seroja-hercules"], korban: { tewas: 57 } },
      { nama: "Fretilin/Falintil", pihak: "pemberontak", satuan: ["falintil-dili"], korban: { tewas: 122, tertawan: 365 } },
    ],
    catatan: "Angka korban Fretilin adalah klaim ABRI dan tidak bisa diperiksa. Korban sipil, termasuk wartawan Australia Roger East yang dibunuh di pelabuhan pada 8 Desember, tidak termasuk dalam tabel.",
  },
  {
    id: "p-baucau75", nama: "Pendaratan di Baucau", bentrok: ["b-baucau75"],
    tentang: "Tiga hari setelah Dili, pasukan Indonesia mendarat dari laut dan udara di Baucau, kota terbesar kedua di Timor Timur.",
    hasil: "Baucau direbut pada 10 Desember 1975 tanpa perlawanan besar; Falintil sudah mundur ke pedalaman.",
    sisi: [
      { nama: "Indonesia", pihak: "indonesia", satuan: ["seroja-baucau", "seroja-armada", "seroja-hercules"], korban: {} },
      { nama: "Fretilin/Falintil", pihak: "pemberontak", satuan: ["falintil-baucau"], korban: {} },
    ],
    catatan: "Korban pendaratan Baucau tidak tercatat dengan pasti dalam sumber yang tersedia.",
  },
];
