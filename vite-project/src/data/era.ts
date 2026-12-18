import type { Era, KategoriMap, Glosarium } from "../types";

export const ERA: Era = {
  id: "era-1",
  nama: "Dari Majapahit ke Awal Perdagangan Global",
  mulai: 1200,
  akhir: 1617,
  tahunAwal: 1400
};

export const KATEGORI: KategoriMap = {
  politik:     { label: "Politik", warna: "#8a5a2b" },
  perang:      { label: "Perang", warna: "#a63d2f" },
  perdagangan: { label: "Perdagangan", warna: "#2f6f8f" },
  budaya:      { label: "Budaya", warna: "#6b4f9e" },
  agama:       { label: "Agama", warna: "#3f7a5a" },
  diplomasi:   { label: "Diplomasi", warna: "#b07d2a" }
};

/* Istilah yang bisa diklik di level Menengah dan Lanjut. Kuncinya huruf kecil. */
export const GLOSARIUM: Glosarium = {
  "ekspedisi": "Perjalanan rombongan (pasukan, pedagang, atau peneliti) ke tempat yang jauh untuk tujuan tertentu.",
  "aliansi": "Persekutuan antara dua pihak atau lebih untuk saling membantu.",
  "diplomatik": "Berkaitan dengan hubungan dan perundingan antarnegara, bukan lewat perang.",
  "kakawin": "Puisi panjang berbahasa Jawa Kuno yang gayanya dipengaruhi puisi India.",
  "nisan": "Batu penanda makam.",
  "hijriah": "Penanggalan Islam yang dihitung sejak hijrah Nabi Muhammad ke Madinah pada 622 Masehi.",
  "upeti": "Barang atau hasil bumi yang diserahkan wilayah yang lebih lemah kepada penguasa yang lebih kuat.",
  "dinasti": "Garis keturunan raja-raja yang memerintah secara berurutan.",
  "tradisi lisan": "Cerita yang diwariskan dari mulut ke mulut dan belum tentu dicatat sejak awal.",
  "monopoli": "Keadaan ketika hanya satu pihak yang menguasai suatu barang atau perdagangan.",
  "islamisasi": "Proses masuk dan menyebarnya agama Islam di suatu wilayah.",
  "prasasti": "Tulisan kuno pada batu atau logam yang mencatat suatu peristiwa.",
  "yupa": "Tiang batu untuk upacara kurban Weda; di Kutai dipakai juga untuk mencatat jasa raja.",
  "siddhayatra": "Perjalanan suci yang diharapkan membawa keberhasilan, disebut dalam prasasti Sriwijaya.",
  "perdikan": "Desa yang dibebaskan dari sebagian pajak dengan syarat tertentu, misalnya merawat tempat suci.",
  "lingga": "Tiang batu lambang Dewa Siwa yang dipuja di candi.",
  "stupika": "Stupa mini dari tanah liat yang dibuat dengan cetakan sebagai bentuk kebajikan umat Buddha.",
  "kolano": "Gelar raja di Maluku Utara pada masa awal.",
  "mahapatih": "Pejabat tertinggi di bawah raja atau ratu, semacam perdana menteri.",
  "wreddamantri": "Menteri senior dalam pemerintahan Majapahit.",
  "kidung": "Puisi Jawa Tengahan yang sering dipakai untuk menceritakan kisah dan peristiwa; sebagian kidung ditulis jauh sesudah peristiwa yang diceritakannya.",
  "babad": "Tulisan sejarah tradisional Jawa dan Bali yang memadukan peristiwa nyata dengan legenda.",
  "arca": "Patung, biasanya patung dewa atau tokoh yang dihormati.",
  "propaganda": "Penyebaran gambaran tertentu secara sengaja untuk membentuk pandangan orang, misalnya dengan memuji penguasa.",
  "bodhisattva": "Dalam ajaran Buddha, makhluk yang menunda pencapaian pencerahannya sendiri demi menolong makhluk lain.",
  "intrik": "Upaya rahasia atau persekongkolan untuk menjatuhkan lawan politik.",
  "saptaprabhu": "Dewan pertimbangan agung Majapahit yang beranggotakan kerabat dekat raja.",
  "manca nagara": "Daerah-daerah di luar pusat istana Majapahit yang dipimpin oleh pejabat menteri.",
  "syahbandar": "Pejabat pengawas pelabuhan yang mengurus perdagangan dan kedatangan kapal asing."
};
