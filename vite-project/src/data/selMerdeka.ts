/*
 * Kota benih untuk memecah zona era "Jalan Menuju Kemerdekaan" menjadi sel seukuran kabupaten.
 * Tiap sel = bagian zona yang paling dekat ke kotanya (diagram Voronoi), jadi batasnya perkiraan,
 * bukan batas kabupaten yang sebenarnya. Koordinat [lat, lng] dibulatkan.
 */

export type TanggalSel = [number, number] | [number, number, number];

export interface Benih {
  nama: string;
  lat: number;
  lng: number;
  /**
   * Ganti tanggal langkah zona untuk sel ini. Kunci = tanggal langkah zona ("1945-7-21");
   * nilai null = sel melewati langkah itu, tanggal = sel baru berganti pada tanggal itu.
   */
  tunda?: Record<string, TanggalSel | null>;
}

type Baris = [string, number, number, Benih["tunda"]?];
const b = (daftar: Baris[]): Benih[] => daftar.map(([nama, lat, lng, tunda]) => ({ nama, lat, lng, tunda }));

/** Jepang di pedalaman Kalimantan Timur baru menyerah kepada Australia setelah 15 Agustus 1945. */
const KALTIM_MENYERAH: Benih["tunda"] = { "1945-7-21": [1945, 9, 10] };

export const BENIH_ZONA: Record<string, Benih[]> = {
  // ——— Sumatra ———
  aceh: b([
    ["Kutaraja", 5.55, 95.32], ["Sigli", 5.38, 95.96], ["Bireuen", 5.2, 96.7], ["Lhokseumawe", 5.18, 97.15], ["Langsa", 4.47, 97.97],
    ["Takengon", 4.63, 96.84], ["Meulaboh", 4.14, 96.13], ["Calang", 4.63, 95.58], ["Tapaktuan", 3.26, 97.18], ["Blangkejeren", 3.99, 97.34],
    ["Kutacane", 3.49, 97.8], ["Singkil", 2.28, 97.78], ["Simeulue", 2.62, 96.08],
  ]),
  "sumut-timur": b([
    ["Medan", 3.59, 98.67], ["Binjai", 3.6, 98.49], ["Tanjung Pura", 3.9, 98.42], ["Tebing Tinggi", 3.33, 99.16], ["Pematangsiantar", 2.96, 99.06],
    ["Kisaran", 2.98, 99.62], ["Tanjungbalai", 2.97, 99.8], ["Labuhan Bilik", 2.5, 100.17], ["Rantau Prapat", 2.1, 99.83],
  ]),
  "sumut-barat": b([
    ["Kabanjahe", 3.1, 98.49], ["Sidikalang", 2.74, 98.31], ["Balige", 2.33, 99.07], ["Tarutung", 2.02, 98.97], ["Barus", 2.0, 98.4],
    ["Sibolga", 1.74, 98.78], ["Padang Sidempuan", 1.38, 99.27], ["Panyabungan", 0.84, 99.57], ["Gunung Sitoli", 1.29, 97.61], ["Teluk Dalam", 0.56, 97.82],
  ]),
  sumbar: b([
    ["Padang", -0.95, 100.36], ["Pariaman", -0.62, 100.12], ["Bukittinggi", -0.3, 100.37], ["Payakumbuh", -0.22, 100.63], ["Lubuk Sikaping", 0.14, 100.17],
    ["Simpang Empat", 0.1, 99.8], ["Batusangkar", -0.46, 100.6], ["Solok", -0.8, 100.66], ["Sawahlunto", -0.68, 100.78], ["Sijunjung", -0.69, 100.95],
    ["Painan", -1.35, 100.57], ["Muara Labuh", -1.5, 101.05], ["Mentawai", -1.6, 99.2],
  ]),
  riau: b([
    ["Pekanbaru", 0.53, 101.45], ["Siak", 0.8, 102.05], ["Bengkalis", 1.47, 102.1], ["Dumai", 1.67, 101.45], ["Bagansiapiapi", 2.16, 100.81],
    ["Pasir Pengaraian", 0.86, 100.3], ["Bangkinang", 0.33, 101.02], ["Teluk Kuantan", -0.53, 101.56], ["Rengat", -0.38, 102.55], ["Tembilahan", -0.32, 103.16],
    ["Pangkalan Kerinci", 0.4, 101.85], ["Selat Panjang", 1.0, 102.71],
  ]),
  kepri: b([
    ["Tanjung Pinang", 0.92, 104.45], ["Batam", 1.08, 104.03], ["Karimun", 1.0, 103.43], ["Lingga", -0.2, 104.6], ["Tarempa", 3.22, 106.22], ["Natuna", 3.94, 108.38],
  ]),
  jambi: b([
    ["Jambi", -1.6, 103.6], ["Muara Bulian", -1.7, 103.28], ["Sarolangun", -2.3, 102.7], ["Bangko", -2.08, 102.28], ["Sungai Penuh", -2.06, 101.39],
    ["Muara Bungo", -1.47, 102.12], ["Muara Tebo", -1.49, 102.45], ["Kuala Tungkal", -0.82, 103.46], ["Muara Sabak", -1.12, 103.82],
  ]),
  sumsel: b([
    ["Palembang", -2.99, 104.76], ["Sungsang", -2.36, 104.9], ["Sekayu", -2.89, 103.85], ["Prabumulih", -3.43, 104.23], ["Muara Enim", -3.65, 103.77],
    ["Lahat", -3.8, 103.53], ["Pagaralam", -4.02, 103.25], ["Tebing Tinggi", -3.62, 103.07], ["Lubuk Linggau", -3.3, 102.86], ["Baturaja", -4.13, 104.17],
    ["Martapura", -4.31, 104.35], ["Kayu Agung", -3.39, 104.83], ["Pedamaran", -3.5, 105.6],
  ]),
  babel: b([
    ["Pangkal Pinang", -2.13, 106.11], ["Muntok", -2.06, 105.17], ["Sungailiat", -1.85, 106.12], ["Koba", -2.49, 106.4], ["Toboali", -3.0, 106.46],
    ["Tanjung Pandan", -2.75, 107.65], ["Manggar", -2.87, 108.27],
  ]),
  bengkulu: b([
    ["Bengkulu", -3.8, 102.27], ["Curup", -3.47, 102.52], ["Kepahiang", -3.64, 102.6], ["Argamakmur", -3.44, 102.19], ["Mukomuko", -2.58, 101.11], ["Manna", -4.47, 102.9],
  ]),
  lampung: b([
    ["Tanjung Karang", -5.43, 105.26], ["Kalianda", -5.73, 105.59], ["Metro", -5.11, 105.31], ["Sukadana", -5.07, 105.55], ["Gunung Sugih", -4.98, 105.22],
    ["Menggala", -4.47, 105.28], ["Kotabumi", -4.83, 104.9], ["Blambangan Umpu", -4.47, 104.57], ["Kota Agung", -5.5, 104.62], ["Liwa", -5.03, 104.07], ["Krui", -5.19, 103.93],
  ]),

  // ——— Jawa ———
  banten: b([
    ["Serang", -6.12, 106.15], ["Merak", -5.95, 106.0], ["Pandeglang", -6.31, 106.1], ["Rangkasbitung", -6.36, 106.25], ["Labuan", -6.38, 105.83],
    ["Ujung Kulon", -6.75, 105.4], ["Malingping", -6.78, 106.02], ["Bayah", -6.93, 106.25], ["Balaraja", -6.2, 106.45], ["Tangerang", -6.18, 106.63],
  ]),
  jabar: b([
    ["Bekasi", -6.24, 107.0], ["Karawang", -6.3, 107.3], ["Bogor", -6.6, 106.8], ["Pelabuhan Ratu", -6.99, 106.54], ["Sukabumi", -6.92, 106.93],
    ["Cianjur", -6.82, 107.14], ["Sindangbarang", -7.45, 107.13], ["Purwakarta", -6.56, 107.44], ["Subang", -6.57, 107.76], ["Bandung", -6.91, 107.61],
    ["Garut", -7.22, 107.9], ["Pameungpeuk", -7.65, 107.7], ["Sumedang", -6.86, 107.92], ["Indramayu", -6.33, 108.32], ["Majalengka", -6.84, 108.23],
    ["Cirebon", -6.73, 108.55], ["Kuningan", -6.98, 108.48], ["Tasikmalaya", -7.33, 108.22], ["Ciamis", -7.33, 108.35], ["Pangandaran", -7.69, 108.65],
  ]),
  "jateng-barat": b([
    ["Brebes", -6.87, 109.04], ["Tegal", -6.87, 109.14], ["Pemalang", -6.89, 109.38], ["Bumiayu", -7.25, 109.0], ["Majenang", -7.3, 108.76],
    ["Purwokerto", -7.42, 109.23], ["Purbalingga", -7.39, 109.36], ["Cilacap", -7.72, 109.0],
  ]),
  "jateng-pesisir": b([
    ["Pekalongan", -6.89, 109.67], ["Weleri", -6.97, 110.07], ["Kendal", -6.92, 110.2], ["Semarang", -6.99, 110.42], ["Demak", -6.89, 110.64],
    ["Jepara", -6.59, 110.67], ["Kudus", -6.8, 110.84],
  ]),
  "jateng-tengah": b([
    ["Banjarnegara", -7.4, 109.7], ["Wonosobo", -7.36, 109.9], ["Kebumen", -7.67, 109.65], ["Purworejo", -7.71, 110.01], ["Temanggung", -7.31, 110.17],
    ["Magelang", -7.47, 110.22], ["Ungaran", -7.14, 110.4], ["Ambarawa", -7.26, 110.4], ["Salatiga", -7.33, 110.5], ["Boyolali", -7.53, 110.6],
    ["Klaten", -7.7, 110.6], ["Surakarta", -7.57, 110.82], ["Purwodadi", -7.09, 110.91], ["Sragen", -7.43, 111.02], ["Wonogiri", -7.81, 110.92], ["Cepu", -7.15, 111.59],
  ]),
  "jateng-timurlaut": b([["Pati", -6.75, 111.04], ["Rembang", -6.71, 111.34], ["Blora", -6.97, 111.42]]),
  yogya: b([["Yogyakarta", -7.8, 110.36], ["Sleman", -7.68, 110.35], ["Bantul", -7.92, 110.33], ["Wates", -7.86, 110.16], ["Wonosari", -7.97, 110.6]]),
  "jatim-barat": b([
    ["Tuban", -6.9, 112.05], ["Bojonegoro", -7.15, 111.88], ["Babat", -7.11, 112.17], ["Ngawi", -7.4, 111.45], ["Magetan", -7.65, 111.33],
    ["Madiun", -7.63, 111.52], ["Nganjuk", -7.6, 111.9], ["Jombang", -7.55, 112.23], ["Ponorogo", -7.87, 111.46], ["Pacitan", -8.2, 111.1],
    ["Trenggalek", -8.05, 111.71], ["Tulungagung", -8.07, 111.9], ["Kediri", -7.82, 112.01], ["Blitar", -8.1, 112.17],
  ]),
  "jatim-timur": b([
    ["Lamongan", -7.12, 112.42], ["Gresik", -7.16, 112.65], ["Surabaya", -7.25, 112.75], ["Mojokerto", -7.47, 112.43], ["Sidoarjo", -7.45, 112.72],
    ["Batu", -7.87, 112.52], ["Malang", -7.98, 112.63], ["Dampit", -8.21, 112.75], ["Pasuruan", -7.64, 112.9], ["Probolinggo", -7.75, 113.21],
    ["Lumajang", -8.13, 113.22], ["Jember", -8.17, 113.7], ["Bondowoso", -7.91, 113.82], ["Situbondo", -7.71, 114.0], ["Banyuwangi", -8.22, 114.37],
    ["Bangkalan", -7.04, 112.74], ["Sampang", -7.19, 113.24], ["Pamekasan", -7.16, 113.47], ["Sumenep", -7.0, 113.86], ["Kangean", -6.9, 115.3],
  ]),

  // ——— Bali dan Nusa Tenggara ———
  bali: b([
    ["Denpasar", -8.65, 115.22], ["Tabanan", -8.54, 115.12], ["Negara", -8.36, 114.62], ["Singaraja", -8.11, 115.09], ["Bangli", -8.45, 115.35],
    ["Gianyar", -8.54, 115.33], ["Klungkung", -8.54, 115.4], ["Karangasem", -8.45, 115.61], ["Nusa Penida", -8.73, 115.54],
  ]),
  ntb: b([
    ["Mataram", -8.58, 116.1], ["Praya", -8.71, 116.27], ["Selong", -8.65, 116.53], ["Taliwang", -8.74, 116.86], ["Sumbawa Besar", -8.5, 117.42],
    ["Dompu", -8.54, 118.46], ["Bima", -8.46, 118.73],
  ]),
  ntt: b([
    ["Kupang", -10.17, 123.6], ["Soe", -9.86, 124.28], ["Kefamenanu", -9.45, 124.48], ["Atambua", -9.1, 124.89], ["Rote", -10.73, 123.05], ["Sabu", -10.5, 121.85],
    ["Labuan Bajo", -8.49, 119.89], ["Ruteng", -8.61, 120.46], ["Bajawa", -8.79, 120.98], ["Ende", -8.84, 121.66], ["Maumere", -8.62, 122.21],
    ["Larantuka", -8.34, 122.98], ["Lembata", -8.38, 123.43], ["Alor", -8.22, 124.52], ["Waikabubak", -9.64, 119.41], ["Waingapu", -9.65, 120.26],
  ]),
  /** Pos-pos dan kerajaan utama Timor Portugis; dipakai untuk Perang Manufahi 1912 dan gerilya 1942. */
  timor: b([
    ["Dili", -8.55, 125.58], ["Liquiçá", -8.59, 125.34], ["Maubara", -8.61, 125.21], ["Batugade", -8.95, 125.07], ["Maliana", -8.99, 125.22],
    ["Bobonaro", -9.03, 125.32], ["Atsabe", -8.93, 125.4], ["Ermera", -8.75, 125.4], ["Aileu", -8.73, 125.57], ["Maubisse", -8.84, 125.6],
    ["Ainaro", -8.99, 125.51], ["Suai", -9.31, 125.26], ["Same", -9.0, 125.65], ["Alas", -9.02, 125.78], ["Turiscai", -8.81, 125.72],
    ["Manatuto", -8.51, 126.01], ["Laclubar", -8.75, 125.91], ["Barique", -8.97, 126.05], ["Baucau", -8.47, 126.45], ["Venilale", -8.64, 126.38],
    ["Viqueque", -8.86, 126.37], ["Uato-Lari", -8.83, 126.6], ["Lospalos", -8.52, 127.0], ["Tutuala", -8.4, 127.25], ["Oecusse", -9.2, 124.35],
  ]),

  // ——— Kalimantan ———
  kalbar: b([
    ["Sambas", 1.36, 109.3], ["Singkawang", 0.9, 108.98], ["Bengkayang", 0.82, 109.48], ["Mempawah", 0.36, 108.96], ["Pontianak", 0.03, 109.33],
    ["Ngabang", 0.38, 109.95], ["Sanggau", 0.12, 110.6], ["Sintang", 0.07, 111.5], ["Putussibau", 0.84, 112.93], ["Nanga Pinoh", -0.33, 111.73],
    ["Sukadana", -1.23, 110.0], ["Ketapang", -1.85, 109.98],
  ]),
  kalteng: b([
    ["Pangkalan Bun", -2.68, 111.62], ["Lamandau", -1.83, 111.24], ["Kuala Pembuang", -3.38, 112.55], ["Sampit", -2.53, 112.95], ["Kasongan", -1.9, 113.4],
    ["Palangkaraya", -2.21, 113.92], ["Kuala Kapuas", -3.0, 114.38], ["Kuala Kurun", -1.1, 113.88], ["Buntok", -1.71, 114.85], ["Muara Teweh", -0.95, 114.89],
    ["Puruk Cahu", -0.63, 114.57],
  ]),
  kalsel: b([
    ["Banjarmasin", -3.32, 114.59], ["Marabahan", -2.98, 114.76], ["Martapura", -3.41, 114.85], ["Pelaihari", -3.8, 114.76], ["Rantau", -2.94, 115.16],
    ["Kandangan", -2.78, 115.27], ["Barabai", -2.58, 115.38], ["Amuntai", -2.42, 115.25], ["Tanjung", -2.17, 115.38], ["Batulicin", -3.44, 116.0], ["Kotabaru", -3.24, 116.22],
  ]),
  kaltim: b([
    ["Balikpapan", -1.27, 116.83], ["Tanah Grogot", -1.91, 116.19, KALTIM_MENYERAH], ["Samarinda", -0.5, 117.15, KALTIM_MENYERAH],
    ["Tenggarong", -0.42, 116.99, KALTIM_MENYERAH], ["Kota Bangun", -0.27, 116.58, KALTIM_MENYERAH], ["Melak", -0.23, 115.7, KALTIM_MENYERAH],
    ["Long Apari", 0.4, 114.3, KALTIM_MENYERAH], ["Bontang", 0.13, 117.5, KALTIM_MENYERAH], ["Sangatta", 0.5, 117.55, KALTIM_MENYERAH],
    ["Muara Wahau", 1.0, 116.85, KALTIM_MENYERAH], ["Tanjung Redeb", 2.15, 117.49, KALTIM_MENYERAH], ["Tanjung Selor", 2.84, 117.37, KALTIM_MENYERAH],
    ["Tarakan", 3.3, 117.6, { "1945-7-21": [1945, 6, 24] }], ["Malinau", 3.58, 116.65, KALTIM_MENYERAH], ["Nunukan", 4.13, 117.66, KALTIM_MENYERAH],
    ["Long Bawan", 3.9, 115.7, KALTIM_MENYERAH],
  ]),

  // ——— Sulawesi ———
  sulut: b([
    ["Manado", 1.49, 124.84], ["Bitung", 1.44, 125.18], ["Tomohon", 1.32, 124.83], ["Amurang", 1.19, 124.58], ["Ratahan", 1.0, 124.8],
    ["Kotamobagu", 0.73, 124.32], ["Boroko", 0.87, 123.9], ["Bolaang Uki", 0.42, 124.6], ["Tahuna", 3.6, 125.5], ["Talaud", 4.0, 126.68],
  ]),
  gorontalo: b([["Gorontalo", 0.54, 123.06], ["Kwandang", 0.84, 122.9], ["Tilamuta", 0.5, 122.34], ["Marisa", 0.47, 121.94]]),
  sulteng: b([
    ["Palu", -0.9, 119.87], ["Donggala", -0.68, 119.74], ["Kulawi", -1.45, 119.99], ["Parigi", -0.8, 120.17], ["Toli-Toli", 1.04, 120.82],
    ["Buol", 1.15, 121.43], ["Poso", -1.39, 120.75], ["Tentena", -1.77, 120.64], ["Ampana", -0.87, 121.58], ["Luwuk", -0.95, 122.79],
    ["Banggai", -1.6, 123.5], ["Kolonodale", -2.0, 121.35], ["Bungku", -2.55, 121.97],
  ]),
  sulbar: b([["Pasangkayu", -1.18, 119.37], ["Topoyo", -2.2, 119.25], ["Mamuju", -2.68, 118.89], ["Mamasa", -2.95, 119.37], ["Majene", -3.54, 118.97], ["Polewali", -3.41, 119.33]]),
  sulsel: b([
    ["Makassar", -5.14, 119.42], ["Maros", -5.0, 119.57], ["Pangkajene", -4.83, 119.55], ["Barru", -4.42, 119.62], ["Parepare", -4.01, 119.62],
    ["Pinrang", -3.79, 119.65], ["Rappang", -3.93, 119.8], ["Enrekang", -3.56, 119.79], ["Makale", -3.1, 119.86], ["Palopo", -2.99, 120.2],
    ["Masamba", -2.55, 120.33], ["Malili", -2.63, 121.07], ["Sengkang", -4.13, 120.03], ["Watansoppeng", -4.35, 119.89], ["Watampone", -4.54, 120.33],
    ["Sinjai", -5.12, 120.25], ["Malino", -5.25, 119.85], ["Bulukumba", -5.55, 120.2], ["Jeneponto", -5.68, 119.73], ["Selayar", -6.12, 120.46],
  ]),
  sultra: b([
    ["Kendari", -3.97, 122.51], ["Unaaha", -3.87, 122.07], ["Lasolo", -3.4, 122.25], ["Kolaka", -4.05, 121.6], ["Lasusua", -3.47, 121.0],
    ["Rumbia", -4.95, 121.99], ["Raha", -4.84, 122.72], ["Baubau", -5.47, 122.62], ["Wakatobi", -5.32, 123.54],
  ]),

  // ——— Maluku ———
  maluku: b([
    ["Ambon", -3.7, 128.17], ["Piru", -3.07, 128.18], ["Masohi", -3.3, 128.96], ["Bula", -3.1, 130.48], ["Namlea", -3.25, 127.09],
    ["Banda", -4.52, 129.9], ["Tual", -5.63, 132.75], ["Dobo", -5.76, 134.22], ["Saumlaki", -7.98, 131.3], ["Kisar", -8.07, 127.17], ["Wetar", -7.92, 126.4],
  ]),
  malut: b([
    ["Ternate", 0.79, 127.38], ["Jailolo", 1.08, 127.48], ["Kao", 1.18, 127.9], ["Tobelo", 1.73, 128.01], ["Morotai", 2.05, 128.3],
    ["Maba", 0.82, 128.3], ["Weda", 0.33, 127.87], ["Labuha", -0.63, 127.48], ["Sanana", -2.06, 125.98],
  ]),

  // ——— Semenanjung dan Kalimantan Utara (konteks) ———
  "malaya-utara": b([
    ["Kangar", 6.44, 100.2], ["Alor Setar", 6.12, 100.37], ["Pulau Pinang", 5.41, 100.33], ["Taiping", 4.85, 100.74], ["Ipoh", 4.6, 101.08],
    ["Gua Musang", 4.88, 101.97], ["Kota Bharu", 6.13, 102.24], ["Kuala Krai", 5.53, 102.2], ["Kuala Terengganu", 5.33, 103.14],
  ]),
  "malaya-tengah": b([
    ["Teluk Intan", 4.03, 101.02], ["Kuala Lipis", 4.18, 102.05], ["Kemaman", 4.23, 103.42], ["Kuala Lumpur", 3.14, 101.69], ["Klang", 3.04, 101.45],
    ["Temerloh", 3.45, 102.42], ["Kuantan", 3.81, 103.33], ["Seremban", 2.73, 101.94],
  ]),
  "malaya-selatan": b([
    ["Melaka", 2.19, 102.25], ["Muar", 2.05, 102.57], ["Segamat", 2.5, 102.82], ["Batu Pahat", 1.85, 102.93], ["Kluang", 2.03, 103.32],
    ["Mersing", 2.43, 103.84], ["Johor Bahru", 1.49, 103.74],
  ]),
  sarawak: b([
    ["Kuching", 1.55, 110.35], ["Sri Aman", 1.24, 111.46], ["Sibu", 2.3, 111.82], ["Kapit", 2.0, 112.93], ["Bintulu", 3.17, 113.03],
    ["Belaga", 2.7, 113.78], ["Miri", 4.4, 114.0], ["Limbang", 4.75, 115.0],
  ]),
  sabah: b([
    ["Beaufort", 5.35, 115.75], ["Jesselton", 5.98, 116.07], ["Kudat", 6.88, 116.84], ["Keningau", 5.34, 116.16], ["Sandakan", 5.84, 118.12],
    ["Lahad Datu", 5.03, 118.33], ["Tawau", 4.24, 117.89],
  ]),
  // ——— Filipina ———
  /** Bataan dan Mariveles bertahan sampai 9 April 1942. */
  "ph-luzon-tengah": b([
    ["Bataan", 14.68, 120.5, { "1942-1-2": [1942, 4, 9] }], ["Mariveles", 14.45, 120.48, { "1942-1-2": [1942, 4, 9] }],
    ["Zambales", 15.33, 119.98], ["Pampanga", 15.03, 120.69], ["Tarlac", 15.48, 120.6], ["Bulacan", 14.86, 120.9],
    ["Nueva Ecija", 15.55, 120.98], ["Aurora", 15.76, 121.56],
  ]),
  "ph-visayas-timur": b([
    ["Tacloban", 11.24, 125.0], ["Ormoc", 11.0, 124.6], ["Maasin", 10.13, 124.84], ["Catbalogan", 11.78, 124.88], ["Borongan", 11.6, 125.43], ["Catarman", 12.5, 124.64],
  ]),
  "ph-calabarzon": b([
    ["Cavite", 14.4, 120.88], ["Batangas", 13.76, 121.06], ["Laguna", 14.27, 121.41], ["Rizal", 14.6, 121.25], ["Lucena", 13.94, 121.62], ["Infanta", 14.74, 121.65],
  ]),

  // ——— Nugini timur ———
  "png-oro": b([
    ["Buna", -8.66, 148.4, { "1943-1-22": [1943, 1, 2] }], ["Gona", -8.62, 148.25, { "1943-1-22": [1942, 12, 9] }], ["Sanananda", -8.7, 148.32],
    ["Popondetta", -8.77, 148.2, { "1943-1-22": [1942, 11, 20] }], ["Kokoda", -8.88, 147.74, { "1942-8-13": [1942, 8, 10], "1943-1-22": [1942, 11, 2] }],
    ["Tufi", -9.08, 149.32], ["Afore", -9.14, 148.39], ["Ioma", -8.37, 147.84],
  ]),
  "png-morobe": b([
    ["Lae", -6.73, 147.0], ["Salamaua", -7.05, 147.05], ["Finschhafen", -6.6, 147.85], ["Wau", -7.34, 146.72], ["Kaiapit", -6.27, 146.25],
    ["Menyamya", -7.2, 146.0], ["Morobe", -7.8, 147.6], ["Wasu", -5.96, 147.2],
  ]),
  "png-bougainville": b([
    ["Buka", -5.43, 154.67], ["Kieta", -6.22, 155.63], ["Torokina", -6.23, 155.05], ["Buin", -6.75, 155.68], ["Numa Numa", -5.9, 155.17],
  ]),

  // ——— Kepulauan Solomon ———
  "slb-guadalcanal": b([
    ["Lunga", -9.43, 160.06], ["Koli", -9.41, 160.22], ["Kokumbona", -9.39, 159.88], ["Esperance", -9.27, 159.72],
    ["Aola", -9.53, 160.48], ["Marau", -9.8, 160.8], ["Pantai Cuaca", -9.78, 160.1],
  ]),
  "slb-tengah": b([["Tulagi", -9.1, 160.15], ["Savo", -9.13, 159.81], ["Russell", -9.07, 159.15]]),
  "slb-barat": b([
    ["Munda", -8.33, 157.26], ["Rendova", -8.55, 157.32], ["Segi", -8.6, 157.9], ["Kolombangara", -7.98, 157.08],
    ["Vella Lavella", -7.75, 156.65], ["Gizo", -8.1, 156.84], ["Shortland", -7.05, 155.85], ["Mono", -7.4, 155.56],
  ]),
};
