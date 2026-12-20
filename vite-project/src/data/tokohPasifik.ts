import type { TokohMiliter } from "./tokohMiliter";

/** Komandan dan pemimpin bersenjata di Filipina dan Nugini timur, 1900–1954. */
export const TOKOH_PASIFIK: Record<string, TokohMiliter> = {
  // ——— Perang Filipina-Amerika dan Moro ———
  "aguinaldo": { nama: "Emilio Aguinaldo", pangkat: "Presiden Republik Filipina Pertama dan panglima tentaranya", pihak: "revfil", hidup: "1869–1964", wiki: "en:Emilio Aguinaldo",
    tentang: "Pemimpin revolusi melawan Spanyol yang memproklamasikan kemerdekaan Filipina pada 12 Juni 1898. Ketika Amerika menolak mengakui republiknya, ia memimpin perang melawan Amerika sampai tertangkap di Palanan pada Maret 1901 dan bersumpah setia kepada Amerika Serikat." },
  "funston": { nama: "Frederick Funston", pangkat: "Brigadir Jenderal Sukarelawan AS", pihak: "amerika", hidup: "1865–1917", wiki: "en:Frederick Funston",
    tentang: "Merencanakan penangkapan Aguinaldo dengan tipu daya: anak buahnya dari suku Macabebe menyamar sebagai pasukan republik yang membawa tawanan Amerika, lalu menyergap markas Aguinaldo di Palanan." },
  "lukban": { nama: "Vicente Lukban", pangkat: "Jenderal, panglima Republik Filipina di Samar dan Leyte", pihak: "revfil", hidup: "1860–1916", wiki: "en:Vicente Lukban",
    tentang: "Memimpin perang gerilya di Samar dan diyakini Amerika sebagai otak serangan Balangiga. Ia tertangkap pada Februari 1902 dan kemudian menjadi gubernur Tayabas di bawah pemerintahan Amerika." },
  "malvar": { nama: "Miguel Malvar", pangkat: "Jenderal, panglima terakhir Republik Filipina", pihak: "revfil", hidup: "1865–1911", wiki: "en:Miguel Malvar",
    tentang: "Melanjutkan perlawanan di Batangas dan Laguna setelah Aguinaldo tertangkap. Ia menyerah pada April 1902 setelah Jenderal Bell memaksa penduduk masuk kamp konsentrasi dan membakar desa-desa di luarnya." },
  "jacob-smith": { nama: "Jacob H. Smith", pangkat: "Brigadir Jenderal AS, komandan Brigade 6 di Samar", pihak: "amerika", hidup: "1840–1918", wiki: "en:Jacob H. Smith",
    tentang: "Setelah serangan Balangiga ia memerintahkan agar Samar dijadikan \"belantara yang meraung\" dan semua lelaki di atas sepuluh tahun yang mampu memanggul senjata dibunuh. Ia diadili mahkamah militer dan dipensiunkan." },
  "pershing": { nama: "John J. Pershing", pangkat: "Brigadir Jenderal, Gubernur Provinsi Moro", pihak: "amerika", hidup: "1860–1948", wiki: "en:John J. Pershing",
    tentang: "Gubernur Provinsi Moro (1909–1913) yang melucuti senjata penduduk Mindanao dan Sulu. Pada Juni 1913 ia memimpin serbuan ke Bud Bagsak dengan Pengintai Filipina. Kemudian ia memimpin pasukan Amerika di Prancis dalam Perang Dunia I." },

  // ——— Filipina 1941–1942 ———
  "homma": { nama: "Masaharu Homma", pangkat: "Letnan Jenderal, Panglima Tentara ke-14 Jepang", pihak: "jepang", hidup: "1887–1946", wiki: "en:Masaharu Homma",
    tentang: "Memimpin serbuan ke Filipina pada Desember 1941. Bataan bertahan jauh lebih lama dari rencananya, sehingga ia ditarik pulang pada Agustus 1942. Setelah perang ia dihukum mati atas Mars Maut Bataan." },
  "wainwright": { nama: "Jonathan M. Wainwright", pangkat: "Letnan Jenderal, Panglima Pasukan AS di Filipina", pihak: "amerika", hidup: "1883–1953", wiki: "en:Jonathan M. Wainwright (general)",
    tentang: "Memimpin Korps I di Bataan, lalu seluruh pasukan di Filipina setelah MacArthur berangkat ke Australia. Ia menyerahkan Corregidor pada 6 Mei 1942 dan menjadi tawanan perwira Amerika berpangkat tertinggi." },

  // ——— Nugini 1942–1945 ———
  "horii": { nama: "Tomitaro Horii", pangkat: "Mayor Jenderal, komandan Detasemen Laut Selatan", pihak: "jepang", hidup: "1890–1942", wiki: "en:Tomitarō Horii",
    tentang: "Merebut Guam dan Rabaul, lalu memimpin serbuan lewat Jalur Kokoda ke arah Port Moresby. Pasukannya sampai di Ioribaiwa sebelum diperintahkan mundur. Ia tenggelam saat menyeberangi Sungai Kumusi pada November 1942." },
  "potts": { nama: "Arnold Potts", pangkat: "Brigadir, komandan Brigade 21 Australia", pihak: "australia", hidup: "1896–1968", wiki: "en:Arnold Potts",
    tentang: "Memimpin Brigade 21 dalam pertempuran mundur di Jalur Kokoda, dari Isurava sampai Brigade Hill. Ia dicopot oleh Blamey walaupun pasukannya berhasil memperlambat Jepang." },
  "clowes": { nama: "Cyril Clowes", pangkat: "Mayor Jenderal, komandan Milne Force", pihak: "australia", hidup: "1892–1968", wiki: "en:Cyril Clowes",
    tentang: "Memimpin pertahanan Teluk Milne pada Agustus–September 1942, kekalahan darat pertama Jepang dalam Perang Pasifik. Atasannya mengkritik kehati-hatiannya walaupun pertempuran itu dimenangkan." },
  "vasey": { nama: "George Vasey", pangkat: "Mayor Jenderal, Panglima Divisi 7 Australia", pihak: "australia", hidup: "1895–1945", wiki: "en:George Alan Vasey",
    tentang: "Memimpin Divisi 7 dalam pengejaran di Jalur Kokoda, pertempuran Gona dan Sanananda, lalu Lae dan lembah Markham-Ramu. Ia tewas dalam kecelakaan pesawat pada Maret 1945." },
  "blamey": { nama: "Thomas Blamey", pangkat: "Jenderal, Panglima Angkatan Darat Australia", pihak: "australia", hidup: "1884–1951", wiki: "en:Thomas Blamey",
    tentang: "Panglima pasukan darat Sekutu di bawah MacArthur dan panglima Angkatan Darat Australia. Ia memimpin langsung Pasukan Nugini pada akhir 1942 dan dikritik karena mencopot komandan-komandan di Kokoda." },
  "adachi": { nama: "Hatazo Adachi", pangkat: "Letnan Jenderal, Panglima Tentara ke-18 Jepang", pihak: "jepang", hidup: "1890–1947", wiki: "en:Hatazō Adachi",
    tentang: "Memimpin Tentara ke-18 di Nugini dari Lae sampai Wewak. Dari sekitar 140.000 tentaranya hanya sekitar 13.000 yang masih hidup ketika ia menyerah pada September 1945. Ia bunuh diri di penjara Rabaul pada 1947." },
  "halsey": { nama: "William Halsey", pangkat: "Laksamana, Panglima Pasifik Selatan lalu Armada Ketiga AS", pihak: "amerika", hidup: "1882–1959", wiki: "en:William Halsey Jr.",
    tentang: "Memimpin kampanye Solomon dan Bougainville pada 1943, lalu Armada Ketiga di Teluk Leyte. Keputusannya mengejar kapal induk umpan Ozawa membuat Selat San Bernardino tidak dijaga ketika Kurita lewat." },
  "fletcher": { nama: "Frank Jack Fletcher", pangkat: "Laksamana Muda, komandan Gugus Tugas 17", pihak: "amerika", hidup: "1885–1973", wiki: "en:Frank Jack Fletcher",
    tentang: "Memimpin kapal induk Amerika dalam Pertempuran Laut Karang, pertempuran laut pertama yang kapal-kapalnya tidak pernah saling melihat. Ia kehilangan Lexington, tetapi memaksa Jepang membatalkan pendaratan di Port Moresby." },

  // ——— Filipina 1944–1945 ———
  "sprague": { nama: "Clifton Sprague", pangkat: "Laksamana Muda, komandan Taffy 3", pihak: "amerika", hidup: "1896–1955", wiki: "en:Clifton Sprague",
    tentang: "Kapal induk pengawal dan kapal perusaknya yang kecil tiba-tiba berhadapan dengan kapal tempur Kurita di lepas Samar. Serangan nekat kapal-kapal perusak dan pesawatnya membuat Kurita mundur." },
  "oldendorf": { nama: "Jesse Oldendorf", pangkat: "Laksamana Muda, komandan gugus bombardemen", pihak: "amerika", hidup: "1887–1974", wiki: "en:Jesse B. Oldendorf",
    tentang: "Menyusun kapal tempurnya melintang di ujung Selat Surigao, sehingga pasukan Nishimura yang masuk berbaris ditembaki dari depan dan samping. Itu adalah pertempuran antar-kapal tempur yang terakhir dalam sejarah." },
  "nishimura-shoji": { nama: "Shoji Nishimura", pangkat: "Laksamana Madya, komandan Pasukan Selatan", pihak: "jepang", hidup: "1889–1944", wiki: "en:Shōji Nishimura",
    tentang: "Memimpin kapal tempur Yamashiro dan Fuso ke Selat Surigao pada malam 24–25 Oktober 1944. Ia tewas bersama hampir seluruh pasukannya." },
  "iwabuchi": { nama: "Sanji Iwabuchi", pangkat: "Laksamana Muda, komandan Pasukan Pertahanan Laut Manila", pihak: "jepang", hidup: "1893–1945", wiki: "en:Sanji Iwabuchi",
    tentang: "Menolak perintah Yamashita untuk mundur dari Manila dan bertahan di kota itu selama sebulan. Pasukannya membantai ribuan warga sipil. Ia bunuh diri ketika Intramuros jatuh." },
  "fertig": { nama: "Wendell Fertig", pangkat: "Kolonel, komandan gerilya Mindanao", pihak: "amerika", hidup: "1900–1975", wiki: "en:Wendell Fertig",
    tentang: "Insinyur tambang dan perwira cadangan yang menolak menyerah pada 1942. Ia menyatukan kelompok-kelompok gerilya Mindanao, mencetak uang sendiri, dan membangun jaringan radio yang melapor ke markas MacArthur." },
  "volckmann": { nama: "Russell Volckmann", pangkat: "Kolonel, komandan USAFIP-NL", pihak: "amerika", hidup: "1911–1982", wiki: "en:Russell W. Volckmann",
    tentang: "Lolos dari Bataan dan membangun pasukan gerilya Luzon Utara yang pada 1945 berjumlah sekitar 20.000 orang, kebanyakan orang Ilokano dan Igorot. Pasukannya merebut Bessang Pass tanpa bantuan divisi Amerika." },
  "kangleon": { nama: "Ruperto Kangleon", pangkat: "Kolonel, komandan gerilya Leyte", pihak: "filipina", hidup: "1890–1958", wiki: "en:Ruperto Kangleon",
    tentang: "Perwira Tentara Filipina yang lolos dari kamp tawanan dan memimpin gerilya Leyte. Laporannya membantu MacArthur memilih Leyte sebagai tempat pendaratan. Setelah perang ia menjadi Menteri Pertahanan." },

  // ——— Huk ———
  "taruc": { nama: "Luis Taruc", pangkat: "Panglima Hukbalahap", pihak: "huk", hidup: "1913–2005", wiki: "en:Luis Taruc",
    tentang: "Anak petani Pampanga yang memimpin Hukbalahap melawan Jepang. Ia terpilih menjadi anggota Kongres pada 1946 tetapi tidak diizinkan duduk, lalu kembali ke hutan. Ia menyerah pada Mei 1954 dan dipenjara sampai 1968." },
  "magsaysay": { nama: "Ramon Magsaysay", pangkat: "Menteri Pertahanan, lalu Presiden Filipina", pihak: "filipina", hidup: "1907–1957", wiki: "en:Ramon Magsaysay",
    tentang: "Bekas pemimpin gerilya yang sebagai Menteri Pertahanan (1950–1953) membersihkan tentara dari korupsi dan menawarkan tanah kepada Huk yang menyerah. Ia terpilih menjadi presiden pada 1953 dan tewas dalam kecelakaan pesawat pada 1957." },
};
