import type { PihakPasukan } from "../types";
import { INDUK_LAMA, KOMANDO_LAMA } from "./komandoLama";

/** Komando tingkat atas yang tidak digambar di peta, tetapi membawahi satuan di peta. */
export interface Komando {
  nama: string;
  pihak: PihakPasukan;
  /** id TOKOH_MILITER atau nama bebas */
  komandan?: string;
  /** id komando di atasnya */
  induk?: string;
  catatan?: string;
}

export const KOMANDO_MERDEKA: Record<string, Komando> = {
  // ——— Ekspedisi kolonial ———
  "k-nl-1904": { nama: "KNIL (masa Van Heutsz)", pihak: "belanda", komandan: "van-heutsz" },

  // ——— Jepang 1941–1942 ———
  "k-jp-selatan": { nama: "Tentara Wilayah Selatan", pihak: "jepang", komandan: "Marsekal Hisaichi Terauchi" },
  "k-jp-ta25": { nama: "Tentara ke-25", pihak: "jepang", komandan: "yamashita", induk: "k-jp-selatan" },
  "k-jp-ta16": { nama: "Tentara ke-16", pihak: "jepang", komandan: "imamura", induk: "k-jp-selatan" },
  "k-jp-udara3": { nama: "Kelompok Udara ke-3", pihak: "jepang", komandan: "Letnan Jenderal Michio Sugawara", induk: "k-jp-selatan" },
  "k-jp-gabungan": { nama: "Armada Gabungan", pihak: "jepang", komandan: "Laksamana Isoroku Yamamoto" },
  "k-jp-armada2": { nama: "Pasukan Selatan (Armada ke-2)", pihak: "jepang", komandan: "Laksamana Madya Nobutake Kondo", induk: "k-jp-gabungan" },
  "k-jp-armada3": { nama: "Armada ke-3", pihak: "jepang", komandan: "Laksamana Madya Ibo Takahashi", induk: "k-jp-armada2" },
  "k-jp-udara11": { nama: "Armada Udara ke-11", pihak: "jepang", komandan: "Laksamana Madya Nishizo Tsukahara", induk: "k-jp-gabungan" },

  // ——— Sekutu 1941–1942 ———
  "k-uk-malaya": { nama: "Komando Malaya", pihak: "inggris", komandan: "percival" },
  "k-uk-korps3": { nama: "Korps III India", pihak: "inggris", komandan: "Letnan Jenderal Lewis Heath", induk: "k-uk-malaya" },
  "k-nl-knil42": { nama: "KNIL", pihak: "belanda", komandan: "ter-poorten",
    catatan: "Komando ABDA bubar pada 25 Februari 1942; sesudahnya pertahanan Jawa dipimpin langsung oleh Ter Poorten." },
  "k-abda-laut": { nama: "Angkatan Laut Sekutu (ABDAFLOAT)", pihak: "belanda", komandan: "helfrich",
    catatan: "Sebelum 12 Februari 1942 angkatan laut ABDA dipimpin Laksamana Thomas C. Hart dari AS." },
  "k-abda-udara": { nama: "Angkatan Udara ABDA (ABDAIR)", pihak: "inggris", komandan: "Marsekal Udara Richard Peirse" },

  // ——— Pasifik 1944–1945 ———
  "k-us-swpa": { nama: "Kawasan Pasifik Barat Daya", pihak: "amerika", komandan: "macarthur" },
  "k-us-ta6": { nama: "Tentara ke-6 AS", pihak: "amerika", komandan: "krueger", induk: "k-us-swpa" },
  "k-us-korps1": { nama: "Korps I AS (Reckless Task Force)", pihak: "amerika", komandan: "eichelberger", induk: "k-us-ta6" },
  "k-us-korps11": { nama: "Korps XI AS (Tradewind Task Force)", pihak: "amerika", komandan: "Mayor Jenderal Charles P. Hall", induk: "k-us-ta6" },
  "k-us-poa": { nama: "Kawasan Samudra Pasifik", pihak: "amerika", komandan: "Laksamana Chester Nimitz" },
  "k-us-armada5": { nama: "Armada Kelima AS", pihak: "amerika", komandan: "spruance", induk: "k-us-poa" },
  "k-uk-timur": { nama: "Armada Timur Inggris", pihak: "inggris", komandan: "somerville" },
  "k-uk-pasifik": { nama: "Armada Pasifik Inggris", pihak: "inggris", komandan: "Laksamana Bruce Fraser" },
  "k-au-korps1": { nama: "Korps I Australia", pihak: "australia", komandan: "morshead" },
  "k-au-div9": { nama: "Divisi 9 Australia", pihak: "australia", komandan: "Mayor Jenderal George Wootten", induk: "k-au-korps1" },
  "k-au-div7": { nama: "Divisi 7 Australia", pihak: "australia", komandan: "milford", induk: "k-au-korps1" },
  "k-jp-wil2": { nama: "Tentara Wilayah ke-2", pihak: "jepang", komandan: "anami" },
  "k-jp-ta2": { nama: "Tentara ke-2", pihak: "jepang", komandan: "Letnan Jenderal Fusataro Teshima", induk: "k-jp-wil2" },

  // ——— Revolusi 1945–1949 ———
  "k-afnei": { nama: "AFNEI (Sekutu di Hindia Belanda)", pihak: "inggris", komandan: "christison" },
  "k-uk-div5": { nama: "Divisi 5 India", pihak: "inggris", komandan: "mansergh", induk: "k-afnei" },
  "k-uk-bde49": { nama: "Brigade 49 India", pihak: "inggris", komandan: "mallaby", induk: "k-uk-div5",
    catatan: "Mallaby tewas pada 30 Oktober 1945; batalionnya lalu dipimpin langsung oleh Divisi 5 India." },
  "k-uk-div23": { nama: "Divisi 23 India", pihak: "inggris", komandan: "hawthorn", induk: "k-afnei" },
  "k-uk-div26": { nama: "Divisi 26 India", pihak: "inggris", komandan: "Mayor Jenderal H.M. Chambers", induk: "k-afnei" },
  "k-jp-ta16-45": { nama: "Tentara ke-16 (1945)", pihak: "jepang", komandan: "nagano" },
  "k-id-sby": { nama: "Pertahanan Kota Surabaya", pihak: "indonesia", komandan: "sungkono",
    catatan: "Koordinasi longgar: laskar seperti PRI, BPRI, dan Hizbullah bertempur bersama TKR tetapi tidak berada di bawah perintahnya." },
  "k-id-smg": { nama: "Pejuang Semarang", pihak: "indonesia",
    catatan: "Pertempuran Lima Hari tidak dipimpin satu komando; TKR, AMRI, dan polisi bergerak sendiri-sendiri." },
  "k-id-amb": { nama: "Front Ambarawa", pihak: "indonesia", komandan: "soedirman",
    catatan: "Soedirman mengambil alih pimpinan setelah Letkol Isdiman gugur pada 26 November 1945." },
  "k-id-mdn": { nama: "Front Medan Area", pihak: "indonesia", komandan: "achmad-tahir",
    catatan: "Laskar Medan Area berjuang bersama TKR, tetapi tidak sepenuhnya di bawah perintahnya." },
  "k-id-bdg": { nama: "Front Bandung", pihak: "indonesia", komandan: "nasution" },
  "k-id-plg": { nama: "Front Palembang", pihak: "indonesia", komandan: "bambang-utoyo" },
  "k-id-apri": { nama: "Angkatan Perang RI", pihak: "indonesia", komandan: "soedirman" },
  "k-id-mbkd": { nama: "Markas Besar Komando Djawa", pihak: "indonesia", komandan: "nasution", induk: "k-id-apri" },
  "k-id-gm3": { nama: "Divisi III / Gubernur Militer III", pihak: "indonesia", komandan: "bambang-sugeng", induk: "k-id-mbkd" },
  "k-id-gm2": { nama: "Divisi II / Gubernur Militer Surakarta", pihak: "indonesia", komandan: "gatot-subroto", induk: "k-id-mbkd" },
  "k-id-auri47": { nama: "AURI", pihak: "indonesia", komandan: "suryadarma", induk: "k-id-apri" },
  "k-nl-tentara": { nama: "Tentara Belanda di Indonesia (KNIL dan KL)", pihak: "belanda", komandan: "spoor" },

  // ——— 1950–1966 ———
  "k-id-tti": { nama: "Tentara dan Teritorium Indonesia Timur", pihak: "indonesia", komandan: "kawilarang" },
  "k-rms": { nama: "Republik Maluku Selatan", pihak: "pemberontak", komandan: "soumokil" },
  "k-nii": { nama: "Negara Islam Indonesia", pihak: "pemberontak", komandan: "kartosuwiryo",
    catatan: "Gerakan di Aceh dan Sulawesi Selatan menyatakan bergabung dengan NII, tetapi bertempur sendiri-sendiri." },
  "k-prri": { nama: "PRRI", pihak: "pemberontak", komandan: "sjafruddin",
    catatan: "Permesta bergabung dengan PRRI pada Februari 1958, tetapi tetap berperang terpisah di Sulawesi Utara." },
  "k-id-ap58": { nama: "Angkatan Perang RI (1958)", pihak: "indonesia", komandan: "soekarno" },
  "k-id-kasad58": { nama: "Angkatan Darat (KSAD)", pihak: "indonesia", komandan: "nasution", induk: "k-id-ap58" },
  "k-id-auri58": { nama: "AURI", pihak: "indonesia", komandan: "suryadarma", induk: "k-id-ap58" },
  "k-id-trikora": { nama: "Komando Tertinggi Pembebasan Irian Barat", pihak: "indonesia", komandan: "soekarno" },
  "k-id-au-mandala": { nama: "Angkatan Udara Mandala", pihak: "indonesia", komandan: "Kolonel Udara Leo Wattimena", induk: "mandala" },
  "k-nl-ng": { nama: "Pasukan Belanda di Nugini", pihak: "belanda", komandan: "reeser" },
  "k-prb": { nama: "Partai Rakyat Brunei", pihak: "pemberontak", komandan: "azahari" },
  "k-uk-borneo": { nama: "Direktur Operasi Borneo", pihak: "inggris", komandan: "walker",
    catatan: "Satuan Inggris, Gurkha, Australia, Selandia Baru, dan Malaysia di Kalimantan Utara berada di bawah komando operasi Walker sampai 1965." },
  "k-id-kolaga": { nama: "Komando Mandala Siaga (Kolaga)", pihak: "indonesia", komandan: "omar-dani",
    catatan: "Susunan komando berubah: Koga dibentuk pada 1964 dan menjadi Kolaga pada 1965. Serangan lintas batas 1963 terjadi sebelum komando ini ada." },

  // ——— Timor Timur 1975 ———
  "k-hankam75": { nama: "Departemen Pertahanan dan Keamanan / ABRI", pihak: "indonesia", komandan: "Jenderal Maraden Panggabean",
    catatan: "Perencanaan penyusupan dan serbuan dipegang Benny Moerdani dari intelijen Hankam; Kolonel Dading Kalbuadi memimpin di lapangan." },
  "k-seroja": { nama: "Komando Tugas Gabungan Seroja", pihak: "indonesia", komandan: "dading-kalbuadi", induk: "k-hankam75" },
  "k-flamboyan": { nama: "Operasi Flamboyan", pihak: "indonesia", komandan: "dading-kalbuadi", induk: "k-hankam75" },
  "k-falintil": { nama: "Falintil", pihak: "pemberontak", komandan: "rogerio-lobato",
    catatan: "Rogério Lobato berangkat ke luar negeri pada 4 Desember 1975. Perlawanan di dalam negeri kemudian dipimpin Nicolau Lobato dan para komandan sektor." },
  ...KOMANDO_LAMA,
};

/** Satuan di peta → induknya (id satuan lain di peta atau id KOMANDO_MERDEKA). Satuan tanpa induk tidak dimuat. */
export const INDUK_SATUAN: Record<string, string> = {
  "nl-gayo": "k-nl-1904", "nl-bone": "k-nl-1904", "nl-badung": "k-nl-1904", "nl-klungkung": "k-nl-1904",

  "jp-div5": "k-jp-ta25", "jp-div18": "k-jp-ta25", "jp-konoe": "k-jp-ta25", "jp-kawaguchi": "k-jp-ta25", "jp-konoe-aceh": "jp-konoe",
  "jp-div2": "k-jp-ta16", "jp-div38": "k-jp-ta16", "jp-div48": "k-jp-ta16", "jp-sakaguchi": "k-jp-ta16", "jp-shoji": "k-jp-ta16",
  "jp-kanai": "jp-sakaguchi", "jp-div2-batavia": "jp-div2", "jp-div48-malang": "jp-div48", "jp-kanemura": "jp-div48",
  "jp-div38-lampung": "jp-div38", "jp-div38-bengkulu": "jp-div38", "jp-ito": "jp-div38", "jp-dili": "jp-ito",
  "jp-payung": "k-jp-udara3", "jp-air-palembang": "k-jp-udara3",
  "jp-ozawa": "k-jp-armada2", "jp-kurita": "jp-ozawa", "jp-kidobutai": "k-jp-gabungan",
  "jp-takagi": "k-jp-armada3", "jp-sasebo": "k-jp-armada3", "jp-yokosuka1": "k-jp-armada3", "jp-yokosuka3": "k-jp-armada3",
  "jp-genzan": "k-jp-udara11", "jp-air-kendari": "k-jp-udara11",

  "uk-div11": "k-uk-korps3", "uk-div9": "k-uk-korps3", "uk-div18": "k-uk-korps3", "au-div8": "k-uk-malaya",
  "nl-kalbar": "k-nl-knil42", "nl-tarakan": "k-nl-knil42", "nl-balikpapan": "k-nl-knil42", "nl-manado": "k-nl-knil42",
  "nl-ambon": "k-nl-knil42", "au-gull": "nl-ambon", "nl-palembang": "k-nl-knil42", "nl-sumut": "k-nl-knil42",
  "nl-div1": "k-nl-knil42", "nl-div2": "k-nl-knil42", "nl-div3": "k-nl-knil42", "nl-bandung": "k-nl-knil42",
  "au-blackforce": "k-nl-knil42", "us-131": "au-blackforce", "au-sparrow": "k-nl-knil42", "au-kompi22": "au-sparrow",
  "ml-knil": "k-nl-knil42",
  "nl-doorman": "k-abda-laut", "ab-houston-perth": "k-abda-laut", "uk-exeter": "k-abda-laut", "us-desdiv59": "k-abda-laut", "nl-kxvi": "k-abda-laut",
  "us-19bg": "k-abda-udara",

  "us-div24": "k-us-korps1", "us-div41": "k-us-korps1", "us-162": "us-div41", "us-186": "us-div41",
  "us-163": "k-us-ta6", "us-div6": "k-us-ta6", "us-158": "k-us-ta6", "us-503": "k-us-ta6", "us-morotai": "k-us-korps11",
  "us-armada7": "k-us-swpa", "us-5af": "k-us-swpa", "us-tf58": "k-us-armada5",
  "uk-cockpit": "k-uk-timur", "uk-transom": "k-uk-timur", "uk-meridian": "k-uk-pasifik",
  "au-tarakan": "k-au-div9", "au-b18": "k-au-div7", "au-b21": "k-au-div7", "au-b25": "k-au-div7",
  "jp-hollandia": "k-jp-wil2", "jp-air6": "k-jp-wil2", "jp-div36": "k-jp-ta2", "jp-div32": "k-jp-ta2",
  "jp-biak": "jp-div36", "jp-biak-tank": "jp-biak", "jp-ibdi": "jp-biak",

  "sby-6mahratta": "k-uk-bde49", "sby-4mahratta": "k-uk-bde49", "sby-rajputana": "k-uk-bde49",
  "sby-brigade9": "k-uk-div5", "sby-brigade123": "k-uk-div5", "sby-tank": "k-uk-div5",
  "amb-310gr": "k-uk-div23", "amb-sekutu": "k-uk-div23", "bdg-inggris": "k-uk-div23", "mdn-26div": "k-uk-div26", "raf-jawa": "k-afnei",
  "smg-kido": "k-jp-ta16-45", "smg-jepang-kota": "k-jp-ta16-45",
  "sby-tkr": "k-id-sby", "sby-pri": "k-id-sby", "sby-bpri": "k-id-sby", "sby-polisi": "k-id-sby", "sby-trip": "k-id-sby",
  "sby-hizbullah": "k-id-sby", "sby-tkrlaut": "k-id-sby",
  "smg-tkr": "k-id-smg", "smg-amri": "k-id-smg", "smg-polisi": "k-id-smg",
  "amb-kedu": "k-id-amb", "amb-banyumas": "k-id-amb", "amb-isdiman": "amb-banyumas", "amb-yogya": "k-id-amb", "amb-salatiga": "k-id-amb",
  "mdn-tkr": "k-id-mdn", "mdn-laskar": "k-id-mdn",
  "bdg-tri": "k-id-bdg", "bdg-mp3": "k-id-bdg", "bdg-toha": "bdg-mp3",
  "plg-tri": "k-id-plg", "plg-laskar": "k-id-plg",
  "id-soedirman": "k-id-apri", "id-siliwangi": "k-id-mbkd", "id-su1maret": "k-id-gm3",
  "su-barat": "id-su1maret", "su-selatan": "id-su1maret", "su-utara": "id-su1maret", "su-kota": "id-su1maret",
  "slo-riyadi": "k-id-gm2", "slo-tp": "slo-riyadi",
  "auri-29juli": "k-id-auri47", "vt-cla": "k-id-auri47",
  "nl-agresi1-barat": "k-nl-tentara", "nl-agresi1-timur": "k-nl-tentara", "nl-agresi1-sumatra": "k-nl-tentara",
  "nl-kraai": "k-nl-tentara", "su-magelang": "nl-kraai", "slo-nl": "k-nl-tentara", "plg-nl": "k-nl-tentara", "bali-knil": "k-nl-tentara",
  "ml-knil-47": "k-nl-tentara", "nl-dakota-kraai": "ml-knil-47",

  "apris-worang": "k-id-tti", "apris-senopati": "k-id-tti", "alri-senopati": "apris-senopati",
  "rms-pasukan": "k-rms",
  "tii-jabar": "k-nii", "tii-aceh": "k-nii", "tii-sulsel": "k-nii",
  "prri-banteng": "k-prri", "prri-tapanuli": "k-prri", "permesta": "k-prri", "permesta-morotai": "permesta", "aurev": "permesta", "pope-b26": "aurev",
  "op-tegas": "k-id-kasad58", "op-17agustus": "k-id-kasad58", "op-saptamarga": "k-id-kasad58", "op-merdeka": "k-id-kasad58",
  "op-17agustus-payung": "op-17agustus", "op-17agustus-kko": "op-17agustus", "alri-17agustus": "op-17agustus",
  "op-mena": "op-merdeka", "alri-merdeka": "op-merdeka",
  "auri-barat": "k-id-auri58", "auri-tegas": "k-id-auri58", "auri-timur": "k-id-auri58",
  "mandala": "k-id-trikora", "kri-macantutul": "k-id-trikora", "kri-mtb": "kri-macantutul",
  "op-banteng-fakfak": "mandala", "op-banteng-kaimana": "mandala", "op-serigala": "mandala", "op-naga": "mandala",
  "jayawijaya": "mandala", "alri-tjakra": "jayawijaya", "auri-naga": "k-id-au-mandala", "auri-tu16": "k-id-au-mandala",
  "nl-kapal-ng": "k-nl-ng", "nl-marinir-ng": "k-nl-ng", "nl-pvk": "k-nl-ng", "nl-hunter": "k-nl-ng", "nl-neptune": "k-nl-ng",
  "tnku": "k-prb",
  "uk-1-2gr": "k-uk-borneo", "uk-qoh": "k-uk-borneo", "uk-42cdo": "k-uk-borneo", "uk-1-10gr": "k-uk-borneo", "nz-1rnzir": "k-uk-borneo",
  "uk-2para": "k-uk-borneo", "au-3rar": "k-uk-borneo", "my-3rmr": "k-uk-borneo",
  "id-kolaga-kalbar": "k-id-kolaga", "inf-plamanmapu": "id-kolaga-kalbar", "inf-tebedu": "k-id-kolaga", "inf-longjawi": "k-id-kolaga",
  "inf-kalabakan": "k-id-kolaga", "id-kko-sebatik": "k-id-kolaga", "inf-pontian": "k-id-kolaga", "inf-labis": "k-id-kolaga",
  "auri-labis": "k-id-kolaga", "alri-riau": "k-id-kolaga",

  "seroja-flamboyan": "k-flamboyan",
  "seroja-armada": "k-seroja", "seroja-marinir": "k-seroja", "seroja-payung": "k-seroja", "seroja-hercules": "k-seroja", "seroja-baucau": "k-seroja",
  "falintil-balibo": "k-falintil", "falintil-dili": "k-falintil", "falintil-baucau": "k-falintil",
  ...INDUK_LAMA,
};
