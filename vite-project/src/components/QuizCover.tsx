import { useEffect, useRef } from "react";
import gsap from "gsap";
import { NoiseBackground } from "./ui/noise-background";
import { amankan } from "../lib/clientLog";
import { gambarResponsif } from "../lib/gambar";

const QC_FRAME_CTA = "block w-full rounded-md p-[3px] bg-[#0f1f1d] dark:bg-[#0f1f1d] shadow-none";
const QC_GLOW_CTA = ["#000000", "#0b1f1c", "#2dd4bf"];
import { jumlahTersedia, type EraKuis, type Kesulitan } from "../lib/kuis";
import "../styles/quiz-cover.css";
import "../styles/quiz-kinetic.css";

export const JUMLAH_OPSI = [5, 10, 15, 20];
export const WAKTU_OPSI = [
  { detik: 15, label: "15" },
  { detik: 20, label: "20" },
  { detik: 30, label: "30" },
  { detik: 0, label: "∞" },
];
/** Kartu periode kuis, masing-masing 200 tahun. */
export const ERA_OPSI: { nilai: EraKuis; judul: string; rentang: string; deskripsi: string; gambar: string }[] = [
  {
    nilai: "semua",
    judul: "Semua periode",
    rentang: "400–2026",
    deskripsi: "Seluruh peristiwa di peta, dari yupa Kutai sampai tahun 2026.",
    gambar: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/30/Mendut_Java_Indonesia_Candi-Mendut-02.jpg/1280px-Mendut_Java_Indonesia_Candi-Mendut-02.jpg",
  },
  {
    nilai: 400,
    judul: "400–600",
    rentang: "Abad ke-5–6",
    deskripsi: "Yupa Kutai, prasasti Purnawarman, dan kabar pertama Jawa dalam catatan Tiongkok.",
    gambar: "https://upload.wikimedia.org/wikipedia/commons/thumb/b/b3/Ciaruteun_Inscription_as_it_is.jpg/960px-Ciaruteun_Inscription_as_it_is.jpg",
  },
  {
    nilai: 600,
    judul: "600–800",
    rentang: "Abad ke-7–8",
    deskripsi: "Kalingga, bangkitnya Sriwijaya, Prasasti Canggal, dan awal Wangsa Syailendra.",
    gambar: "https://upload.wikimedia.org/wikipedia/commons/thumb/4/4d/Kalasan_Temple_from_the_north-east%2C_23_November_2013.jpg/960px-Kalasan_Temple_from_the_north-east%2C_23_November_2013.jpg",
  },
  {
    nilai: 800,
    judul: "800–1000",
    rentang: "Abad ke-9–10",
    deskripsi: "Borobudur, Prambanan, Medang pindah ke timur, dan Bali Kuno.",
    gambar: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/b2/Borobudur%2C_Java%2C_Indonesia%2C_20220817_1058_8808.jpg/1280px-Borobudur%2C_Java%2C_Indonesia%2C_20220817_1058_8808.jpg",
  },
  {
    nilai: 1000,
    judul: "1000–1200",
    rentang: "Abad ke-11–12",
    deskripsi: "Pralaya, serangan Chola, Airlangga, lalu Janggala dan Kadiri.",
    gambar: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/39/Candi_Belahan_1.jpg/960px-Candi_Belahan_1.jpg",
  },
  {
    nilai: 1200,
    judul: "1200–1400",
    rentang: "Abad ke-13–14",
    deskripsi: "Singhasari, serbuan Mongol, Majapahit, dan Samudra Pasai.",
    gambar: "https://thumb.wikimedia.org/wikipedia/commons/thumb/9/98/Candi_penataran.jpg/1280px-Candi_penataran.jpg",
  },
  {
    nilai: 1400,
    judul: "1400–1600",
    rentang: "Abad ke-15–16",
    deskripsi: "Melaka, Demak, datangnya Portugis, dan perebutan jalur rempah.",
    gambar: "https://thumb.wikimedia.org/wikipedia/commons/thumb/3/33/Masjid_Agung_Demak_DiKab.Demak_Jateng_Indonesia.jpg/960px-Masjid_Agung_Demak_DiKab.Demak_Jateng_Indonesia.jpg",
  },
  {
    nilai: 1600,
    judul: "1600–1800",
    rentang: "Abad ke-17–18",
    deskripsi: "VOC, Mataram, Gowa, Banten, dan persaingan di pesisir.",
    gambar: "https://thumb.wikimedia.org/wikipedia/commons/thumb/b/bf/Benteng_Fort_Rotterdam_Makassar.jpg/1280px-Benteng_Fort_Rotterdam_Makassar.jpg",
  },
  {
    nilai: 1800,
    judul: "1800–2000",
    rentang: "Abad ke-19–20",
    deskripsi: "Perang Jawa, Padri, pergerakan nasional, Proklamasi, sampai Reformasi.",
    gambar: "https://thumb.wikimedia.org/wikipedia/commons/thumb/0/01/Gedung_Sate_Bandung.jpg/1280px-Gedung_Sate_Bandung.jpg",
  },
  {
    nilai: 2000,
    judul: "2000–2026",
    rentang: "Abad ke-21",
    deskripsi: "Otonomi daerah, tsunami Aceh, pembangunan, dan peristiwa sampai 2026.",
    gambar: "https://upload.wikimedia.org/wikipedia/commons/thumb/8/8b/KCIC_400-5_with_Whoosh_logo.jpg/960px-KCIC_400-5_with_Whoosh_logo.jpg",
  },
];
export const KESULITAN_OPSI: { nilai: Kesulitan; judul: string; catatan: string; deskripsi: string }[] = [
  { nilai: "mudah", judul: "Mudah", catatan: "Sampingan", deskripsi: "Peristiwa pendukung yang lebih sederhana." },
  { nilai: "campur", judul: "Campuran", catatan: "Semua", deskripsi: "Gabungan peristiwa utama dan sampingan." },
  { nilai: "sulit", judul: "Sulit", catatan: "Utama", deskripsi: "Peristiwa besar yang menentukan arah sejarah." },
];

interface Props {
  era: EraKuis;
  onEra: (era: EraKuis) => void;
  kesulitan: Kesulitan;
  onKesulitan: (k: Kesulitan) => void;
  jumlah: number;
  onJumlah: (n: number) => void;
  waktu: number;
  onWaktu: (detik: number) => void;
  onMulai: () => void;
  onBack: () => void;
}

/** Pilih periode dan atur kuis, gaya "cover page" dari Codrops. */
export function QuizCover({ era, onEra, kesulitan, onKesulitan, jumlah, onJumlah, waktu, onWaktu, onMulai, onBack }: Props) {
  const gridRef = useRef<HTMLDivElement>(null);
  const barisRef = useRef<HTMLDivElement>(null);
  const pratinjauRef = useRef<HTMLElement>(null);
  const kinetikRef = useRef<HTMLDivElement>(null);
  const typeRef = useRef<HTMLDivElement>(null);
  const lineRefs = useRef<HTMLDivElement[]>([]);
  const tlRef = useRef<gsap.core.Timeline | null>(null);
  const terbukaRef = useRef(false);

  const tersedia = jumlahTersedia(era, kesulitan);
  const jumlahEfektif = Math.min(jumlah, tersedia);
  const eraAktif = ERA_OPSI.find((o) => o.nilai === era) ?? ERA_OPSI[0]!;

  const teksPratinjau = () => Array.from(pratinjauRef.current?.querySelectorAll<HTMLElement>(".qc-reveal") ?? []);

  const isiGaris = (judul: string) => {
    const teks = `${judul.toUpperCase()} · `.repeat(5);
    lineRefs.current.forEach((el) => {
      if (el) el.textContent = teks;
    });
  };

  const buka = (pilihan: EraKuis) => {
    const grid = gridRef.current;
    const pratinjau = pratinjauRef.current;
    if (!grid || !pratinjau) return;
    tlRef.current?.kill();
    onEra(pilihan);
    terbukaRef.current = true;

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      grid.classList.add("is-hidden");
      pratinjau.classList.add("is-open");
      return;
    }

    const kin = kinetikRef.current as HTMLDivElement;
    const type = typeRef.current as HTMLDivElement;
    const garis = lineRefs.current.filter(Boolean);
    const kartu = Array.from(grid.querySelectorAll<HTMLElement>(".qc-item"));
    isiGaris(ERA_OPSI.find((o) => o.nilai === pilihan)?.judul ?? "");

    const tl = gsap.timeline();
    tl.set(kin, { opacity: 1 })
      .to(kartu, { duration: 0.8, ease: "power2.inOut", opacity: 0, y: (pos: number) => (pos % 2 ? "25%" : "-25%") }, 0)
      .to(type, { duration: 1.4, ease: "power2.inOut", scale: 2.7, rotate: -90 }, 0.3)
      .to(garis, { keyframes: [{ x: "20%", duration: 1, ease: "power1.inOut" }, { x: "-200%", duration: 1.5, ease: "power1.in" }], stagger: 0.04 }, 0.3)
      .to(garis, { keyframes: [{ opacity: 1, duration: 1, ease: "power1.in" }, { opacity: 0, duration: 1.5, ease: "power1.in" }], stagger: 0.04 }, 0.3)
      .add(() => {
        grid.classList.add("is-hidden");
        pratinjau.classList.add("is-open");
      }, 1.9)
      .fromTo(teksPratinjau(), { yPercent: 101 }, { yPercent: 0, duration: 1, ease: "expo", stagger: 0.05 }, 2.2)
      .set(type, { scale: 1, rotate: 0 }, 2.4)
      .set(kin, { opacity: 0 }, 2.6);
    tlRef.current = tl;
  };

  const tutup = () => {
    const grid = gridRef.current;
    const pratinjau = pratinjauRef.current;
    if (!grid || !pratinjau) return;
    tlRef.current?.kill();
    terbukaRef.current = false;

    const selesai = () => {
      pratinjau.classList.remove("is-open");
      grid.classList.remove("is-hidden");
    };

    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      selesai();
      return;
    }

    const kin = kinetikRef.current as HTMLDivElement;
    const type = typeRef.current as HTMLDivElement;
    const garis = lineRefs.current.filter(Boolean);
    const kartu = Array.from(grid.querySelectorAll<HTMLElement>(".qc-item"));
    const tl = gsap.timeline();
    tl.set(garis, { opacity: 0 })
      .set(type, { scale: 1, rotate: 0 })
      .set(kin, { opacity: 0, backgroundColor: "#5fd4cf" })
      .to(kin, { opacity: 1, duration: 0.35, ease: "power2.in" })
      .add(() => {
        selesai();
        gsap.set(kartu, { opacity: 1, y: "0%" });
      })
      .to(kin, { opacity: 0, duration: 0.6, ease: "power2.out" })
      .set(kin, { backgroundColor: "rgba(0,0,0,0)" });
    tlRef.current = tl;
  };

  const bukaAman = amankan("cover:buka-era", buka);
  const tutupAman = amankan("cover:tutup-era", tutup);

  // Roda tetikus vertikal menggeser deretan kartu ke samping.
  useEffect(() => {
    const baris = barisRef.current;
    if (!baris) return;
    const onWheel = (e: WheelEvent) => {
      if (Math.abs(e.deltaY) <= Math.abs(e.deltaX)) return;
      const maks = baris.scrollWidth - baris.clientWidth;
      if (maks <= 0) return;
      const ke = baris.scrollLeft + e.deltaY;
      // di ujung deretan, biarkan halaman bergulir seperti biasa
      if ((e.deltaY < 0 && baris.scrollLeft <= 0) || (e.deltaY > 0 && baris.scrollLeft >= maks - 1)) return;
      e.preventDefault();
      baris.scrollLeft = Math.max(0, Math.min(maks, ke));
    };
    baris.addEventListener("wheel", onWheel, { passive: false });
    return () => baris.removeEventListener("wheel", onWheel);
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape" && terbukaRef.current) tutup();
    };
    window.addEventListener("keydown", onKey);
    return () => {
      window.removeEventListener("keydown", onKey);
      tlRef.current?.kill();
    };
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  return (
    <main className="qc">
      <header className="qc-bar">
        <button type="button" className="qc-link" onClick={onBack}>← Menu</button>
        <span className="qc-brand">Mode kuis</span>
      </header>

      <div ref={gridRef} className="qc-grid-wrap">
        <div className="qc-intro">
          <h1 className="qc-title">Pilih periode</h1>
          <p className="qc-lede">Soal dibagi per 200 tahun. Geser ke samping untuk melihat semua periode.</p>
        </div>
        <div ref={barisRef} className="qc-grid qc-grid--geser" aria-label="Periode kuis">
          {ERA_OPSI.map((o, i) => (
            <article className="qc-item" key={String(o.nilai)}>
              <div className="qc-item-img">
                <div className="qc-item-inner" style={{ backgroundImage: `url("${gambarResponsif(o.gambar, 330)}")` }} />
              </div>
              <div className="qc-item-meta">
                <span>{String(i + 1).padStart(2, "0")}</span>
                <span>{o.rentang} · {jumlahTersedia(o.nilai, "campur")} soal</span>
              </div>
              <h2 className="qc-item-judul">{o.judul}</h2>
              <p className="qc-item-desc">{o.deskripsi}</p>
              <button type="button" className="qc-item-link" onClick={() => bukaAman(o.nilai)}>Pilih periode</button>
            </article>
          ))}
        </div>
      </div>

      <section ref={pratinjauRef} className="qc-preview" aria-label={`Konfigurasi ${eraAktif.judul}`}>
        <button type="button" className="qc-preview-back" onClick={tutupAman}>← Pilih periode lain</button>
        <div className="qc-preview-img">
          <div className="qc-preview-img-inner" style={{ backgroundImage: `url("${gambarResponsif(eraAktif.gambar, 1280)}")` }} />
        </div>

        <div className="qc-preview-judul">
          <div className="qc-oh"><h2 className="qc-reveal">{eraAktif.judul}</h2></div>
          <div className="qc-oh"><p className="qc-reveal qc-rentang">{eraAktif.rentang} · {eraAktif.deskripsi}</p></div>
        </div>

        <div className="qc-preview-kontrol">
          <div className="qc-baris">
            <div className="qc-oh"><div className="qc-reveal">
              <p className="qc-kicker">Jumlah pertanyaan</p>
              <div className="qc-seg">
                {JUMLAH_OPSI.map((n) => (
                  <button key={n} type="button" className={"qc-seg-btn" + (jumlah === n ? " is-on" : "")} aria-pressed={jumlah === n} onClick={() => onJumlah(n)}>
                    {String(n).padStart(2, "0")}
                  </button>
                ))}
              </div>
            </div></div>

            <div className="qc-oh"><div className="qc-reveal">
              <p className="qc-kicker">Batas waktu per pertanyaan</p>
              <div className="qc-seg">
                {WAKTU_OPSI.map((o) => (
                  <button key={o.detik} type="button" className={"qc-seg-btn" + (waktu === o.detik ? " is-on" : "")} aria-pressed={waktu === o.detik} aria-label={o.detik === 0 ? "Tanpa batas waktu" : `${o.detik} detik`} onClick={() => onWaktu(o.detik)}>
                    {o.label}
                    {o.detik > 0 && <span className="qc-seg-satuan">dtk</span>}
                  </button>
                ))}
              </div>
            </div></div>
          </div>

          <div className="qc-oh"><div className="qc-reveal">
            <p className="qc-kicker">Tingkat kesulitan</p>
            <div className="qc-tingkat">
              {KESULITAN_OPSI.map((o) => (
                <button key={o.nilai} type="button" data-tingkat={o.nilai} className={"qc-tingkat-btn" + (kesulitan === o.nilai ? " is-on" : "")} aria-pressed={kesulitan === o.nilai} onClick={() => onKesulitan(o.nilai)}>
                  <span className="qc-tingkat-judul">{o.judul} <small>{o.catatan}</small></span>
                  <span className="qc-tingkat-desk">{o.deskripsi}</span>
                </button>
              ))}
            </div>
          </div></div>

          <div className="qc-oh"><div className="qc-reveal qc-aksi">
            <NoiseBackground containerClassName={QC_FRAME_CTA} gradientColors={QC_GLOW_CTA} glow={2.4}>
            <button type="button" className="qc-cta" onClick={onMulai} disabled={tersedia === 0}>
              MULAI KUIS ({jumlahEfektif} SOAL) →
            </button>
            </NoiseBackground>
            {tersedia === 0 &&<p className="qc-catatan">Belum ada soal untuk periode ini. Pilih periode lain untuk mulai kuis.</p>}
          </div></div>
        </div>
      </section>

      <div ref={kinetikRef} className="qk" aria-hidden="true">
        <div ref={typeRef} className="qk-type">
          {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
            <div key={i} className="qk-line" ref={(el) => { if (el) lineRefs.current[i] = el; }} />
          ))}
        </div>
      </div>
    </main>
  );
}
