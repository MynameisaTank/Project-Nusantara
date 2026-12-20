import { useEffect, useMemo, useRef } from "react";
import type { Tingkat } from "../lib/perangkat";
import { GALERI_MENU } from "../data/asetGrafis";
import { useLayarKecil } from "../lib/layar";
import GradientASCII from "./reactbits/GradientASCII";
import SphereGallery, { type SphereGalleryHandle } from "./reactbits/SphereGallery";
import { SplitText } from "./SplitText";
import { NoiseBackground } from "./ui/noise-background";
import "../styles/era-carousel.css";
import "../styles/sphere-gallery.css";

interface Props { onBack: () => void; onSelectEra: (id: string) => void; onReady?: () => void; tingkat?: Tingkat; }

const eras = [
  { id: "era-1", image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/cf/Candi_Bajangratu_Majapahit_%2838451474292%29.jpg/960px-Candi_Bajangratu_Majapahit_%2838451474292%29.jpg", label: "Dari Majapahit ke Perdagangan Global", description: "1200—1617 M", available: true },
  { id: "era-2", image: GALERI_MENU.kolonial, label: "Perdagangan dan Kekuasaan Kolonial", description: "1600—1800 M", available: true },
  { id: "era-3", image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4f/Raden_Saleh_-_Diponegoro_arrest.jpg/960px-Raden_Saleh_-_Diponegoro_arrest.jpg", label: "Kolonialisme Abad ke-19", description: "1800—1900 M", available: true },
  { id: "era-0", image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Borobudur%2C_Java%2C_Indonesia%2C_20220817_1058_8808.jpg/960px-Borobudur%2C_Java%2C_Indonesia%2C_20220817_1058_8808.jpg", label: "Dari Borobudur ke Kadiri", description: "800—1200 M", available: true },
  { id: "era-kuno", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d2/Gunung_Wukir_Canggal_Main_Temple.jpg/960px-Gunung_Wukir_Canggal_Main_Temple.jpg", label: "Dari Yupa Kutai ke Sriwijaya", description: "400—800 M", available: true },
  { id: "era-merdeka", image: "https://upload.wikimedia.org/wikipedia/commons/3/34/Battle_of_Surabaya_-_British_Troops%2C_Impressions_of_the_Fight_..._in_Indonesia%2C_p16.jpg", label: "Jalan Menuju Kemerdekaan", description: "1900—1966 M", available: true },
  { id: "era-kini", image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/45/Pelantikan_Kabinet_Reformasi_Pembangunan_%281998%29.jpg/960px-Pelantikan_Kabinet_Reformasi_Pembangunan_%281998%29.jpg", label: "Orde Baru sampai Kini", description: "1967—2026 M", available: true },
] as const;


const ERA_FRAME_NAV = "w-fit rounded-full p-[6px] bg-[#2a2219] dark:bg-[#2a2219] shadow-none";
const ERA_FRAME_ARROW = "w-fit rounded-full p-[2px] bg-[#111211] dark:bg-[#111211] shadow-none";
const ERA_GLOW = ["#f4a261", "#d8b78c", "#e76f51"];

// Enam gambar per era; disusun selang-seling supaya setiap era tersebar rata di galeri.
const GAMBAR_PER_ERA: { eraIndex: number; place: string; image: string }[][] = [
  [
    { eraIndex: 0, place: "Candi Bajangratu, Trowulan", image: eras[0].image },
    { eraIndex: 0, place: "Candi Singhasari, Malang", image: `https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Singhasari_Temple.jpg/960px-Singhasari_Temple.jpg` },
    { eraIndex: 0, place: "Masjid Agung Demak, Jawa Tengah", image: `https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Masjid_Agung_Demak_DiKab.Demak_Jateng_Indonesia.jpg/960px-Masjid_Agung_Demak_DiKab.Demak_Jateng_Indonesia.jpg` },
    { eraIndex: 0, place: "Istana Pagaruyung, Sumatera Barat", image: `https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e7/Istana_Pagaruyung_17.jpg/960px-Istana_Pagaruyung_17.jpg` },
    { eraIndex: 0, place: "Benteng Kastela, Ternate", image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/79/Benteng_Kastela_di_Kastela%2C_Ternate_7.jpg/960px-Benteng_Kastela_di_Kastela%2C_Ternate_7.jpg" },
    { eraIndex: 0, place: "Keraton Kasepuhan, Cirebon", image: `https://thumb.wikimedia.org/wikipedia/commons/thumb/6/6a/Building_in_Keraton_Kasepuhan.jpg/960px-Building_in_Keraton_Kasepuhan.jpg` },
  ],
  [
    { eraIndex: 1, place: "Batavia (Jakarta)", image: eras[1].image },
    { eraIndex: 1, place: "Pelabuhan Sunda Kelapa, Jakarta", image: `https://thumb.wikimedia.org/wikipedia/commons/thumb/1/12/Collectie_NMvWereldculturen%2C_TM-20028100%2C_Dia%2C_%27Buginese_prauwen_in_de_haven_Sunda_Kelapa%27%2C_fotograaf_Henk_van_Rinsum%2C_1980.jpg/960px-Collectie_NMvWereldculturen%2C_TM-20028100%2C_Dia%2C_%27Buginese_prauwen_in_de_haven_Sunda_Kelapa%27%2C_fotograaf_Henk_van_Rinsum%2C_1980.jpg` },
    { eraIndex: 1, place: "Banda Neira, Maluku", image: `https://thumb.wikimedia.org/wikipedia/commons/thumb/8/85/AMH-6165-NA_Bird%27s_eye_view_of_Bandanaira.jpg/960px-AMH-6165-NA_Bird%27s_eye_view_of_Bandanaira.jpg` },
    { eraIndex: 1, place: "A Famosa, Melaka", image: `https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3b/A_Famosa_Fortress_Melaka_2.jpg/960px-A_Famosa_Fortress_Melaka_2.jpg` },
    { eraIndex: 1, place: "Benteng Oranje, Ternate", image: `https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b7/AMH-2652-NA_Fort_Oranje_and_the_eastern_coast_of_Ternate.jpg/960px-AMH-2652-NA_Fort_Oranje_and_the_eastern_coast_of_Ternate.jpg` },
    { eraIndex: 1, place: "Benteng Fort Marlborough, Bengkulu", image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/25/Cannon_at_Fort_Marlborough%2C_Bengkulu_2015-04-19_04.jpg/960px-Cannon_at_Fort_Marlborough%2C_Bengkulu_2015-04-19_04.jpg" },
  ],
  [
    { eraIndex: 2, place: "Penangkapan Diponegoro, Magelang", image: eras[2].image },
    { eraIndex: 2, place: "Masjid Raya Baiturrahman, Aceh", image: `https://thumb.wikimedia.org/wikipedia/commons/thumb/1/1b/Masjid_Raya_Baiturrahman_di_Banda_Aceh.jpg/960px-Masjid_Raya_Baiturrahman_di_Banda_Aceh.jpg` },
    { eraIndex: 2, place: "Tuanku Imam Bonjol, Sumatera Barat", image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/23/Tuanku_Imam_Bonjol.jpg/960px-Tuanku_Imam_Bonjol.jpg" },
    { eraIndex: 2, place: "Jalan Raya Pos, Pasuruan", image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/ca/COLLECTIE_TROPENMUSEUM_De_grote_postweg_tussen_Pasoeroean_en_Probolinggo_Oost-Java_TMnr_10007632.jpg/960px-COLLECTIE_TROPENMUSEUM_De_grote_postweg_tussen_Pasoeroean_en_Probolinggo_Oost-Java_TMnr_10007632.jpg" },
    { eraIndex: 2, place: "Kaldera Tambora, Sumbawa", image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bd/Caldera_Mt_Tambora_Sumbawa_Indonesia.jpg/960px-Caldera_Mt_Tambora_Sumbawa_Indonesia.jpg" },
    { eraIndex: 2, place: "Ekspedisi Aceh, 1873", image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/12_cm_battery_during_Second_Aceh_Expedition_AKL082845.jpg/960px-12_cm_battery_during_Second_Aceh_Expedition_AKL082845.jpg" },
  ],
  [
    { eraIndex: 3, place: "Candi Borobudur, Magelang", image: eras[3].image },
    { eraIndex: 3, place: "Candi Prambanan, Yogyakarta", image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/6/66/Yogyakarta_Indonesia_Prambanan-temple-complex-02.jpg/960px-Yogyakarta_Indonesia_Prambanan-temple-complex-02.jpg" },
    { eraIndex: 3, place: "Gapura Ratu Boko, Sleman", image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/2/22/Ratu_Boko_front_gate_2014-03-31.jpg/960px-Ratu_Boko_front_gate_2014-03-31.jpg" },
    { eraIndex: 3, place: "Goa Gajah, Gianyar", image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/77/Goa_Gajah%2C_Bedulu%2C_Bali%2C_20220824_0926_0536.jpg/960px-Goa_Gajah%2C_Bedulu%2C_Bali%2C_20220824_0926_0536.jpg" },
    { eraIndex: 3, place: "Candi Muara Takus, Riau", image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/4e/Candi_Muara_Takus_%281%29.jpg/960px-Candi_Muara_Takus_%281%29.jpg" },
    { eraIndex: 3, place: "Candi Plaosan, Klaten", image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/7/70/Plaosan_temple.jpg/960px-Plaosan_temple.jpg" },
  ],
  [
    { eraIndex: 4, place: "Candi Gunung Wukir, Magelang", image: eras[4].image },
    { eraIndex: 4, place: "Prasasti Ciaruteun, Bogor", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Ciaruteun_Inscription_as_it_is.jpg/960px-Ciaruteun_Inscription_as_it_is.jpg" },
    { eraIndex: 4, place: "Prasasti Kedukan Bukit, Palembang", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/7/7a/Prasasti_Kedukan_Bukit_3.jpg/960px-Prasasti_Kedukan_Bukit_3.jpg" },
    { eraIndex: 4, place: "Candi Kalasan, Sleman", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Kalasan_Temple_from_the_north-east%2C_23_November_2013.jpg/960px-Kalasan_Temple_from_the_north-east%2C_23_November_2013.jpg" },
    { eraIndex: 4, place: "Candi Blandongan, Karawang", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/d/d0/Candi_Blandongan.JPG/960px-Candi_Blandongan.JPG" },
    { eraIndex: 4, place: "Candi Badut, Malang", image: "https://upload.wikimedia.org/wikipedia/commons/thumb/f/f6/Candi_Badut.JPG/960px-Candi_Badut.JPG" },
  ],
  [
    { eraIndex: 5, place: "Proklamasi, Jakarta", image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/f1/Indonesia_declaration_of_independence_17_August_1945.jpg/960px-Indonesia_declaration_of_independence_17_August_1945.jpg" },
    { eraIndex: 5, place: "Pertempuran Surabaya, 1945", image: eras[5].image },
    { eraIndex: 5, place: "Tugu 9 November 1945, Banjarmasin", image: `https://thumb.wikimedia.org/wikipedia/commons/thumb/9/96/Monumen_9_November_1945_Banjarmasin_001.jpg/960px-Monumen_9_November_1945_Banjarmasin_001.jpg` },
    { eraIndex: 5, place: "Museum Sumpah Pemuda, Jakarta", image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/e/e2/MuseumSumpahPemuda.jpg/960px-MuseumSumpahPemuda.jpg" },
    { eraIndex: 5, place: "Gedung Pancasila, Jakarta", image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/4/41/Gedpancasila.jpg/960px-Gedpancasila.jpg" },
    { eraIndex: 5, place: "Konferensi Asia-Afrika, Bandung", image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/3c/Asian%E2%80%93African_Conference_at_Bandung_April_1955.jpg/960px-Asian%E2%80%93African_Conference_at_Bandung_April_1955.jpg" },
  ],
  [
    { eraIndex: 6, place: "Pelantikan Kabinet Reformasi, 1998", image: eras[6].image },
    { eraIndex: 6, place: "Gedung DPR, Senayan", image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/8/84/DPR_sahkan_RUU.jpg/960px-DPR_sahkan_RUU.jpg" },
    { eraIndex: 6, place: "Kampus ITB, Bandung", image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/ITB_1.jpg/960px-ITB_1.jpg" },
    { eraIndex: 6, place: "Monumen Bom Bali, Kuta", image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b3/Memorial_to_the_victims_of_the_2002_Bali_bombings%2C_Kuta%2C_20220827_1143_1198.jpg/960px-Memorial_to_the_victims_of_the_2002_Bali_bombings%2C_Kuta%2C_20220827_1143_1198.jpg" },
    { eraIndex: 6, place: "Kapal PLTD Apung, Banda Aceh", image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/c/c0/Generator_ship_lands_5_km_inland_after_2004_Indian_Ocean_earthquake_and_tsunami%3B_Andy_Doyle%3B_July_2008.jpg/960px-Generator_ship_lands_5_km_inland_after_2004_Indian_Ocean_earthquake_and_tsunami%3B_Andy_Doyle%3B_July_2008.jpg" },
    { eraIndex: 6, place: "Mahkamah Konstitusi, Jakarta", image: "https://thumb.wikimedia.org/wikipedia/commons/thumb/f/fa/ConstitutionalCourtIndonesia.jpg/960px-ConstitutionalCourtIndonesia.jpg" },
  ],
];

// urutan putaran: Borobudur, Majapahit, Kutai, Kolonial, Abad 19, Kemerdekaan, Kini
const URUTAN_ERA = [3, 0, 4, 1, 2, 5, 6];
const MENU_SOURCES = [0, 1, 2, 3, 4, 5].flatMap((i) => URUTAN_ERA.flatMap((era) => GAMBAR_PER_ERA[era]?.[i] ?? []));

interface ItemEra { src: string; title: string; description: string }

const MENU_ITEMS: ItemEra[] = MENU_SOURCES.map(source => {
  const era = eras[source.eraIndex];
  return { src: source.image, title: source.place, description: era ? `${era.label} · ${era.description}` : "" };
});

/** Pengganti galeri 3D untuk perangkat tanpa WebGL2. */
function EraGridFallback({ items, onItemClick, onReady }: { items: ItemEra[]; onItemClick: (index: number) => void; onReady?: () => void }) {
  useEffect(() => {
    onReady?.();
    // onReady hanya menandai layar siap; cukup dipanggil sekali saat komponen tampil.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);
  return (
    <ul className="era-grafis-grid">
      {items.map((item, index) => (
        <li key={item.src}>
          <button type="button" onClick={() => onItemClick(index)}>
            <img src={item.src} alt="" loading="lazy" decoding="async" />
            <span className="era-grafis-grid__judul">{item.title}</span>
            <small>{item.description}</small>
          </button>
        </li>
      ))}
    </ul>
  );
}

export function EraSelect({ onBack, onSelectEra, onReady, tingkat = "tinggi" }: Props) {
  const menuRef = useRef<SphereGalleryHandle>(null);
  const ringan = tingkat === "ringan";
  // grafik rendah: tombol kembali tanpa bingkai animasi, dan tanpa tulisan merek di header
  const hemat = ringan || tingkat === "dasar";
  const kecil = useLayarKecil();
  const items = useMemo(
    () => (kecil ? MENU_ITEMS.map((item) => ({ ...item, src: item.src.replace("/960px-", "/500px-") })) : MENU_ITEMS),
    [kecil],
  );
  const pilihItem = (index: number) => {
    const source = MENU_SOURCES[index];
    const era = source ? eras[source.eraIndex] : undefined;
    if (era?.available) onSelectEra(era.id);
  };

  return (
    <main className={"era-select-screen era-select-screen--tunnel" + (hemat ? " era-select-screen--hemat" : "")}>
      {/* di ponsel shader ASCII layar penuh terlalu berat, jadi pakai latar gradien */}
      {(tingkat === "dasar" || ringan || kecil) && <div className="era-grafis-fallback" aria-hidden="true" />}
      {(tingkat === "sedang" || tingkat === "tinggi") && !kecil && <div className="era-ascii-bg" aria-hidden="true">
        <GradientASCII shape="rise" sunSize={0.7} colors={["#5a3d22", "#d8b78c", "#f4eddd"]} characters=" ░▒▓█" cellSize={15} density={0.8} glow={0.25} flow={0.4} speed={0.8} scrambleRadius={0.08} />
      </div>}
      <div className="landing-grain" aria-hidden="true" />
      <header className="era-select-nav">
        {hemat ? (
          <button type="button" className="back-link era-noise-pill era-back-ringan" onClick={onBack}><span>←</span> Menu utama</button>
        ) : (
          <>
            <NoiseBackground containerClassName={ERA_FRAME_NAV} gradientColors={ERA_GLOW} glow={2.6}><button className="back-link era-noise-pill" onClick={onBack}><span>←</span> Menu utama</button></NoiseBackground>
            <div className="landing-brand-copy"><strong><SplitText>NUSANTARA</SplitText></strong></div>
          </>
        )}
      </header>
      <section className="era-select-content era-select-content--gallery">
        {tingkat === "dasar" ? (
          <EraGridFallback items={items} onItemClick={pilihItem} onReady={onReady} />
        ) : (
        <div className="era-carousel">
          <SphereGallery
            ref={menuRef}
            onReady={onReady}
            items={items}
            onItemClick={(_item, index) => pilihItem(index)}
            autoSpin={!ringan}
            dpr={ringan ? 1 : kecil ? [1, 1.5] : [1, 2]}
            antialias={!ringan && !kecil}
            sesuaiKebutuhan={ringan}
          />
          <NoiseBackground containerClassName={`${ERA_FRAME_ARROW} era-noise-arrow era-noise-arrow--left`} gradientColors={ERA_GLOW}><button type="button" className="era-carousel__arrow" aria-label="Era sebelumnya" onClick={() => menuRef.current?.step(-1)}>←</button></NoiseBackground>
          <NoiseBackground containerClassName={`${ERA_FRAME_ARROW} era-noise-arrow era-noise-arrow--right`} gradientColors={ERA_GLOW}><button type="button" className="era-carousel__arrow" aria-label="Era berikutnya" onClick={() => menuRef.current?.step(1)}>→</button></NoiseBackground>
        </div>
        )}
      </section>
    </main>
  );
}
