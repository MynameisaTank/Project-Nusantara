import { lazy, Suspense, useCallback, useEffect, useLayoutEffect, useMemo, useRef, useState } from "react";
import type { SejarahEvent } from "./types";
import { CloudTransition } from "./components/CloudTransition";
import { Header } from "./components/Header";
import { LoadingScreen, MIN_LOADING_MS } from "./components/LoadingScreen";
import { bacaMode, deteksiPerangkat, LABEL_TINGKAT, ringkasanDeteksi, simpanMode, tingkatAktif, tingkatHemat, tingkatOtomatis, type Deteksi, type ModeGrafis, type Tingkat } from "./lib/perangkat";
import { siapkanGrafis, type Kemajuan } from "./lib/persiapan";
import { GrafisHematContext } from "./lib/grafis";
import { aturSuasana } from "./lib/suara";
import "./styles/perangkat.css";
import "./styles/overlay-peta.css";
import { LevelDock } from "./components/LevelDock";
import { LegendaEropa } from "./components/LegendaEropa";
import { PembaruanVersi } from "./components/PembaruanVersi";
import { PemutarMusik } from "./components/PemutarMusik";
import { kekuatanPadaTahun } from "./lib/kekuasaan";
import { JalurKelasCard } from "./components/JalurKelasCard";
import { HasilBelajar } from "./components/HasilBelajar";
import { bacaKelasDariHash, buatTautanKelas, hapusKelasDariHash, type JalurKelas } from "./lib/kelas";
import "./styles/guru.css";
import "./components/reactbits/GlareHover.css";

const ERA_MIN_LOADING_MS = 4000;
import { MainMenu } from "./components/MainMenu";
const EraSelect = lazy(() => import("./components/EraSelect").then((module) => ({ default: module.EraSelect })));
const GlobeView = lazy(() => import("./components/GlobeView").then((module) => ({ default: module.GlobeView })));
import { ScreenCurtain } from "./components/ScreenCurtain";
const QuizMode = lazy(() => import("./components/QuizMode").then((module) => ({ default: module.QuizMode })));
import { QuizClipTransition } from "./components/QuizClipTransition";
const GuruScreen = lazy(() => import("./components/GuruScreen").then((module) => ({ default: module.GuruScreen })));
const ExamReview = lazy(() => import("./components/ExamReview").then((module) => ({ default: module.ExamReview })));
import { useScreenTransition, type Screen } from "./hooks/useScreenTransition";
import { layarKecil } from "./lib/layar";
import { saatSenggang } from "./lib/senggang";
const MapView = lazy(() => import("./components/MapView").then((module) => ({ default: module.MapView })));
import { KingdomPanel } from "./components/KingdomPanel";
import type { PilihanMiliter } from "./components/ProfilMiliter";
const ProfilMiliter = lazy(() => import("./components/ProfilMiliter").then((module) => ({ default: module.ProfilMiliter })));
import { NowList } from "./components/NowList";
import { TimelineDrawer } from "./components/TimelineDrawer";
import { StoryPanel } from "./components/StoryPanel";
import { Timebar } from "./components/Timebar";
import { YearBadge } from "./components/YearBadge";
import { Icon } from "./components/Icon";
import { ERA } from "./data/era";
import { muatEra, type DataEra } from "./data/muatEra";
import type { Kerajaan } from "./data/kerajaan";

const TANPA_WILAYAH: Kerajaan[] = [];
const DATA_KOSONG: DataEra = { era: ERA, events: [], wilayah: TANPA_WILAYAH };
import { useAutoplay } from "./hooks/useAutoplay";
import { useProgress } from "./hooks/useProgress";
import { isActive } from "./lib/events";
import { aturRentangHarian, bulatkanWaktu, faktorLambat, jedaLangkahMs, labelWaktu, majuWaktu } from "./lib/waktu";

export default function App() {
  const { screen, goTo, cut, curtainPhase, curtainVariant } = useScreenTransition("menu");
  // musik peta saat peta tampil, musik menu di layar lain (menu, pilih era, kuis, materi)
  useEffect(() => {
    aturSuasana(screen === "game" ? "peta" : "menu");
  }, [screen]);
  // tema putih-coklat (styles/peta-coklat.css) hanya untuk layar peta; dipasang sebelum digambar supaya warna lama tidak sempat muncul
  useLayoutEffect(() => {
    document.documentElement.classList.toggle("layar-peta", screen === "game");
  }, [screen]);
  // tanda untuk pesan cadangan di index.html
  useEffect(() => {
    document.documentElement.dataset.siap = "1";
    try { sessionStorage.removeItem("nusantara-ulang-otomatis"); } catch { /* abaikan */ }
  }, []);
  const [klip, setKlip] = useState<{ asal: DOMRect; tujuan: Screen; kata: [string, string] } | null>(null);
  // Di ponsel tombol menu memakai transisi clip seperti Mode kuis.
  const bukaDariMenu = (tujuan: Screen, kata: [string, string], asal?: DOMRect) => {
    if (asal && layarKecil()) setKlip({ asal, tujuan, kata });
    else goTo(tujuan, "pixel");
  };
  const { level, setLevel, done, choices, markQuizDone, choose, resetChoice } = useProgress();
  const [eraId, setEraId] = useState(ERA.id);
  // Data era baru diunduh saat era dipilih (data/muatEra.ts).
  const [dataTermuat, setDataTermuat] = useState<DataEra | null>(null);
  const dataEra = dataTermuat && dataTermuat.era.id === eraId ? dataTermuat : DATA_KOSONG;
  const eraSiap = dataEra !== DATA_KOSONG;
  const era = dataEra.era;
  const bulanan = era.satuan === "bulan";
  // kalender harian dibaca modul waktu (label, langkah, pembulatan) sebelum anak-anaknya dirender
  aturRentangHarian(bulanan ? era.harian : undefined);
  // Mode guru: jalur kelas dari tautan (#kelas=...) atau dari layar mode guru.
  // Selama jalur kelas aktif, siswa hanya melihat peristiwa pilihan guru.
  const [kelas, setKelas] = useState<JalurKelas | null>(() => bacaKelasDariHash(window.location.hash));
  const [kelasPerluMulai, setKelasPerluMulai] = useState(() => kelas !== null);
  const kelasSudahDibuka = useRef(false);
  const kelasAktif = kelas && kelas.era === era.id ? kelas : null;
  const events = useMemo(
    () => (kelasAktif ? dataEra.events.filter((ev) => kelasAktif.ids.includes(ev.id)) : dataEra.events),
    [dataEra.events, kelasAktif]
  );
  const eventById = useMemo(() => Object.fromEntries(events.map((ev) => [ev.id, ev])), [events]);
  const [year, setYear] = useState(ERA.tahunAwal);
  const [playing, setPlaying] = useState(false);
  const [speed, setSpeed] = useState(1);
  const [selectedId, setSelectedId] = useState<string | null>(null);
  const [kingdomId, setKingdomId] = useState<string | null>(null);
  // profil satuan / pertempuran (era dengan pasukan) dan permintaan battle zoom ke peta
  const [militer, setMiliter] = useState<PilihanMiliter | null>(null);
  const [fokusPeta, setFokusPeta] = useState<{ batas: [[number, number], [number, number]]; n: number } | undefined>(undefined);
  const [wrong, setWrong] = useState<Record<string, number[]>>({});
  const [bannerOpen, setBannerOpen] = useState(false);
  const [hasilTerbuka, setHasilTerbuka] = useState(false);
  // Awal belajar untuk lama waktu di halaman hasil; diulang tiap ganti era atau jalur kelas.
  const [mulaiBelajar, setMulaiBelajar] = useState(() => Date.now());
  const [mapLoading, setMapLoading] = useState(false);
  const [showClouds, setShowClouds] = useState(false);
  const [eraReady, setEraReady] = useState(false);
  const [bumiTerbuka, setBumiTerbuka] = useState(false);
  const [eraMinDone, setEraMinDone] = useState(false);
  const [deteksi, setDeteksi] = useState<Deteksi | null>(null);
  const [modeGrafis, setModeGrafis] = useState<ModeGrafis>(() => bacaMode());
  const [kemajuanGrafis, setKemajuanGrafis] = useState<Kemajuan | null>(null);
  const [grafisSiap, setGrafisSiap] = useState(false);
  const tingkat: Tingkat | null = deteksi ? tingkatAktif(modeGrafis, deteksi) : null;
  useEffect(() => {
    let batal = false;
    (async () => {
      const d = await deteksiPerangkat();
      if (batal) return;
      setDeteksi(d);
      await siapkanGrafis(tingkatAktif(bacaMode(), d), d.hemat, (k) => { if (!batal) setKemajuanGrafis(k); });
      if (!batal) setGrafisSiap(true);
    })();
    return () => { batal = true; };
  }, []);
  const hemat = tingkat !== null && tingkatHemat(tingkat);
  useEffect(() => {
    document.documentElement.classList.toggle("grafis-ringan", hemat);
  }, [hemat]);
  const [tampilkanWilayah, setTampilkanWilayah] = useState(true);
  const [darkMap, setDarkMap] = useState<boolean>(() => {
    try { return window.localStorage.getItem("peta-gelap") === "1"; } catch { return false; }
  });
  useEffect(() => {
    try { window.localStorage.setItem("peta-gelap", darkMap ? "1" : "0"); } catch { /* abaikan */ }
    document.documentElement.classList.toggle("ui-dark", darkMap);
  }, [darkMap]);
  const [awan, setAwan] = useState<boolean>(() => {
    try { return window.localStorage.getItem("peta-awan") !== "0"; } catch { return true; }
  });
  useEffect(() => {
    try { window.localStorage.setItem("peta-awan", awan ? "1" : "0"); } catch { /* abaikan */ }
  }, [awan]);
  const [jalur, setJalur] = useState<boolean>(() => {
    try { return window.localStorage.getItem("peta-jalur") !== "0"; } catch { return true; }
  });
  useEffect(() => {
    try { window.localStorage.setItem("peta-jalur", jalur ? "1" : "0"); } catch { /* abaikan */ }
  }, [jalur]);
  // Satu tombol untuk menyembunyikan label kerajaan, antarmuka, dan jendela (peta bersih untuk presentasi atau tangkapan layar)
  const [uiSembunyi, setUiSembunyi] = useState(false);
  useLayoutEffect(() => {
    document.documentElement.classList.toggle("ui-sembunyi", uiSembunyi && screen === "game");
  }, [uiSembunyi, screen]);
  const alihUiSembunyi = () => {
    if (!uiSembunyi) {
      setSelectedId(null);
      setKingdomId(null);
      setMiliter(null);
      setBannerOpen(false);
    }
    setUiSembunyi((v) => !v);
  };
  const wilayah = dataEra.wilayah.length > 0 ? dataEra.wilayah : TANPA_WILAYAH;

  const [mapMinDone, setMapMinDone] = useState(false);
  useEffect(() => {
    if (!mapLoading) return;
    const timer = window.setTimeout(() => setMapMinDone(true), MIN_LOADING_MS);
    return () => window.clearTimeout(timer);
  }, [mapLoading]);
  useEffect(() => {
    if (!mapLoading || !mapMinDone || !eraSiap) return;
    setMapLoading(false);
    // Tirai awan dilewati di perangkat lemah dan ponsel: puluhan lapisan gradien besar membuat peta tersendat.
    setShowClouds(!hemat && !layarKecil());
    setMapMinDone(false);
  }, [mapLoading, mapMinDone, eraSiap, hemat]);

  // Buang pilihan keputusan yang id-nya sudah tidak ada.
  useEffect(() => {
    for (const ev of events) {
      const pilihan = choices[ev.id];
      if (pilihan && !ev.keputusan.pilihan.some((p) => p.id === pilihan)) resetChoice(ev.id);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [events]);

  useEffect(() => {
    if (screen !== "eras") return;
    setEraReady(false);
    setEraMinDone(false);
    const timer = window.setTimeout(() => setEraMinDone(true), ERA_MIN_LOADING_MS);
    return () => window.clearTimeout(timer);
  }, [screen]);

  const active = useMemo(() => events.filter((ev) => isActive(ev, year)), [events, year]);

  // selesai = kuis benar dan keputusan sudah dipilih
  const selesai = useMemo(() => {
    const r: Record<string, true> = {};
    for (const ev of events) if (done[ev.id] && choices[ev.id]) r[ev.id] = true;
    return r;
  }, [done, choices, events]);
  const selesaiCount = Object.keys(selesai).length;
  const sejalanCount = events.filter(
    (ev) => ev.keputusan.pilihan.find((p) => p.id === choices[ev.id])?.historis
  ).length;

  const selected = selectedId ? eventById[selectedId] : undefined;
  const panelEvent = selected && isActive(selected, year) ? selected : undefined;
  const panelId = panelEvent?.id ?? null;

  const nearby = useMemo(() => {
    if (!panelEvent) return [];
    const { lat, lng } = panelEvent.lokasi;
    const k = Math.cos((lat * Math.PI) / 180);
    const d = (e: (typeof events)[number]) => Math.hypot(e.lokasi.lat - lat, (e.lokasi.lng - lng) * k);
    return events.filter((e) => e.id !== panelEvent.id).sort((a, b) => d(a) - d(b)).slice(0, 3);
  }, [panelEvent, events]);

  const stop = useCallback(() => setPlaying(false), []);
  // 1x = 1 tahun per 2 detik; 0.25x = 8 detik, 8x = 4 tahun per detik
  // era bulanan: 1 bulan per 0,7 detik pada 1x
  // rentang harian: 1 hari per 0,26 detik, jadi sebulan pertempuran berjalan sekitar 8 detik
  const majuPutar = useCallback((y: number) => majuWaktu(y, bulanan), [bulanan]);
  // masa yang diperlambat (mis. serbuan Jepang) tetap normal di 8x supaya ada cara melewatinya dengan cepat
  const lambat = speed < 8 ? faktorLambat(year, era.lambat) : 1;
  useAutoplay(playing, year, era.akhir, setYear, stop, (jedaLangkahMs(year, bulanan) * lambat) / speed, majuPutar);

  const changeYear = (y: number) => {
    setPlaying(false);
    setYear(Math.max(era.mulai, Math.min(era.akhir, bulatkanWaktu(y, bulanan))));
  };

  const pickEvent = (id: string) => {
    const ev = eventById[id];
    if (ev && !isActive(ev, year)) { setPlaying(false); setYear(ev.mulai); }
    setKingdomId(null);
    setMiliter(null);
    setSelectedId(id);
  };

  const pickKingdom = (id: string) => {
    setSelectedId(null);
    setMiliter(null);
    setKingdomId(id);
  };

  // Dari silsilah: buka kerajaan lain; kalau belum/tidak aktif pada tahun ini, geser ke tahun ia berkuasa.
  const pilihKerajaanSilsilah = (id: string) => {
    const k = wilayah.find((w) => w.id === id);
    if (k && kekuatanPadaTahun(k, year) <= 0) {
      const awal = k.kekuatan.find(([, p]) => p > 0)?.[0];
      if (awal !== undefined) changeYear(awal);
    }
    pickKingdom(id);
  };

  const kingdom = kingdomId ? wilayah.find((k) => k.id === kingdomId) : undefined;
  // muat panel profil militer lebih dulu supaya klik pertama pada pasukan langsung terbuka
  const adaPasukan = !!dataEra.pasukan?.length;
  useEffect(() => {
    if (adaPasukan) saatSenggang(() => void import("./components/ProfilMiliter"), 6000);
  }, [adaPasukan]);
  const pilihMiliter = (p: PilihanMiliter) => {
    setSelectedId(null);
    setKingdomId(null);
    setMiliter(p);
  };
  const zoomPertempuran = (batas: [[number, number], [number, number]], waktu?: number) => {
    if (waktu !== undefined && Math.abs(waktu - year) > 1e-6) changeYear(waktu);
    setFokusPeta((f) => ({ batas, n: (f?.n ?? 0) + 1 }));
  };
  const kunciBelajar = `${era.id}|${kelasAktif?.ids.join(",") ?? ""}`;
  useEffect(() => { setMulaiBelajar(Date.now()); setHasilTerbuka(false); }, [kunciBelajar]);
  const langkahHasil = useMemo(
    () => (kelasAktif ? kelasAktif.ids.map((id) => eventById[id]).filter((e): e is SejarahEvent => !!e) : [...events].sort((a, b) => a.mulai - b.mulai)),
    [kelasAktif, eventById, events],
  );
  // Untuk silsilah: id dan grup kerajaan di peta era ini → id potongan pertamanya.
  const kerajaanTersedia = useMemo(() => {
    const peta = new Map<string, string>();
    for (const k of wilayah) {
      if (!peta.has(k.id)) peta.set(k.id, k.id);
      if (k.grup && !peta.has(k.grup)) peta.set(k.grup, k.id);
    }
    return peta;
  }, [wilayah]);

  const togglePlay = () => {
    if (playing) { setPlaying(false); return; }
    if (year >= era.akhir) setYear(era.mulai);
    setPlaying(true);
  };

  const answer = (idx: number) => {
    if (!panelEvent || done[panelEvent.id]) return;
    if (idx === panelEvent.kuis.benar) {
      markQuizDone(panelEvent.id);
    } else {
      setWrong((w) => {
        const list = w[panelEvent.id] ?? [];
        return list.includes(idx) ? w : { ...w, [panelEvent.id]: [...list, idx] };
      });
    }
  };

  const decide = (pilihanId: string) => {
    if (!panelEvent || !done[panelEvent.id] || choices[panelEvent.id]) return;
    choose(panelEvent.id, pilihanId);
    if (selesaiCount + 1 === events.length) {
      setBannerOpen(true);
      // Jalur kelas selesai: langsung tampilkan hasil untuk disalin ke guru.
      if (kelasAktif) setHasilTerbuka(true);
    }
  };

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        setUiSembunyi(false);
        setSelectedId(null);
        setKingdomId(null);
        setMiliter(null);
      }
    };
    document.addEventListener("keydown", onKey);
    return () => document.removeEventListener("keydown", onKey);
  }, []);

  function bukaEra(id: string) {
    const janji = muatEra(id);
    if (!janji) return false;
    setEraId(id);
    setSelectedId(null);
    setKingdomId(null);
    setMiliter(null);
    setPlaying(false);
    setBannerOpen(false);
    setMapLoading(true);
    setShowClouds(false);
    goTo("game");
    janji
      .then((data) => {
        setDataTermuat(data);
        setYear(data.era.tahunAwal);
      })
      .catch((galat) => {
        console.error("[era] data gagal diunduh:", galat);
        setMapLoading(false);
        window.alert("Data era belum bisa diunduh. Periksa sambungan internet, lalu coba lagi.");
        goTo("eras");
      });
    return true;
  }

  // Siswa membuka tautan jalur kelas: langsung masuk ke eranya setelah grafik siap.
  useEffect(() => {
    if (!grafisSiap || !kelas || kelasSudahDibuka.current || screen !== "menu") return;
    kelasSudahDibuka.current = true;
    if (!bukaEra(kelas.era)) {
      setKelas(null);
      hapusKelasDariHash();
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [grafisSiap, kelas, screen]);

  // Setelah data era termuat, buka langkah pertama jalur kelas.
  useEffect(() => {
    if (!kelasPerluMulai || !kelas || !eraSiap || era.id !== kelas.era || mapLoading) return;
    setKelasPerluMulai(false);
    const pertama = kelas.ids.find((id) => eventById[id]);
    if (pertama) pickEvent(pertama);
    else { setKelas(null); hapusKelasDariHash(); }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [kelasPerluMulai, kelas, eraSiap, era.id, mapLoading, eventById]);

  // Guru mencoba jalurnya dari layar mode guru: masuk ke era seperti siswa yang membuka tautan.
  const cobaKelas = (k: JalurKelas) => {
    setKelas(k);
    try { history.replaceState(null, "", buatTautanKelas(k)); } catch { /* abaikan */ }
    setKelasPerluMulai(true);
    kelasSudahDibuka.current = true;
    bukaEra(k.era);
  };
  // Jalur kelas berakhir saat kembali ke menu utama.
  const keluarKelas = () => {
    setKelas(null);
    setKelasPerluMulai(false);
    hapusKelasDariHash();
  };

  let content;
  if (screen === "menu") {
    content = <MainMenu onStart={() => goTo("eras", "pixel")} onChooseEra={(asal) => bukaDariMenu("eras", ["PILIH", "ERA"], asal)} onOpenMateri={(asal) => bukaDariMenu("materi", ["MATERI", "UJIAN"], asal)} onOpenKuis={(asal) => setKlip({ asal, tujuan: "kuis", kata: ["MODE", "QUIZ"] })} onOpenGuru={(asal) => bukaDariMenu("guru", ["MODE", "GURU"], asal)} tingkat={tingkat ?? "dasar"} mode={modeGrafis} terdeteksi={deteksi ? tingkatOtomatis(deteksi) : "dasar"} onModeChange={(m) => { setModeGrafis(m); simpanMode(m); }} diagnosis={deteksi ? ringkasanDeteksi(deteksi) : undefined} />;
  } else if (screen === "materi") {
    content = <ExamReview onBack={() => goTo("menu")} />;
  } else if (screen === "guru") {
    content = <GuruScreen awal={kelas} onBack={() => goTo("menu")} onCoba={cobaKelas} />;
  } else if (screen === "kuis") {
    content = <QuizMode onBack={() => goTo("menu")} />;
  } else if (screen === "eras") {
    content = <EraSelect tingkat={tingkat ?? "dasar"} onBack={() => goTo("menu")} onReady={() => setEraReady(true)} onSelectEra={bukaEra} />;
  } else if (!eraSiap) {

    content = <LoadingScreen />;
  } else {
    content = (
    <>
      <Header onMenu={() => { setPlaying(false); setSelectedId(null); setUiSembunyi(false); if (kelas) keluarKelas(); goTo("menu"); }} />

      <main className={"stage" + (panelEvent || kingdom || militer ? " stage--panel" : "")}>
        <LevelDock level={level} onLevel={setLevel} />
        {wilayah.some((k) => k.jenis === "kolonial") && <LegendaEropa wilayah={wilayah} />}
        {mapLoading && <LoadingScreen />}
        {showClouds && <CloudTransition ready onDone={() => setShowClouds(false)} />}
        <Suspense fallback={<LoadingScreen />}>
          <MapView
            active={active}
            events={events}
            year={year}
            done={selesai}
            selectedId={panelId}
            onSelect={pickEvent}
            wilayah={wilayah}
            tampilkanWilayah={tampilkanWilayah}
            onKingdomSelect={pickKingdom}
            darkMap={darkMap}
            awan={awan}
            jalur={jalur}
            ringan={hemat}
            onBumi={() => setBumiTerbuka(true)}
            bulanan={bulanan}
            garis={dataEra.garis}
            sapuan={dataEra.sapuan}
            bentrok={dataEra.bentrok}
            pasukan={dataEra.pasukan}
            onPilihMiliter={dataEra.pasukan?.length ? (jenis, id) => pilihMiliter({ jenis, id }) : undefined}
            fokus={fokusPeta}
          />
        </Suspense>
        {bumiTerbuka && (
          <Suspense fallback={<div className="globe globe--masuk" />}>
            <GlobeView
              active={active}
              year={year}
              labelTahun={labelWaktu(year, bulanan)}
              done={selesai}
              hemat={hemat}
              onPick={(id) => {
                setBumiTerbuka(false);
                pickEvent(id);
              }}
              onClose={() => setBumiTerbuka(false)}
            />
          </Suspense>
        )}
        <NowList active={active} events={events} year={year} era={era} bulanan={bulanan} done={selesai} selectedId={panelId} onPick={pickEvent} onYear={changeYear} />
        <YearBadge year={year} playing={playing} bulanan={bulanan} />
        <TimelineDrawer events={events} year={year} selectedId={panelId} onPick={pickEvent} />

        {panelEvent && (
          <StoryPanel
            key={panelEvent.id}
            event={panelEvent}
            nearby={nearby}
            onPickNearby={pickEvent}
            level={level}
            quizDone={!!done[panelEvent.id]}
            wrong={wrong[panelEvent.id] ?? []}
            choice={choices[panelEvent.id]}
            onClose={() => setSelectedId(null)}
            onAnswer={answer}
            onChoose={decide}
            onResetChoice={() => resetChoice(panelEvent.id)}
          />
        )}

        {kelasAktif && (
          <JalurKelasCard kelas={kelasAktif} eventById={eventById} selectedId={panelId} selesai={selesai} onPick={pickEvent} onHasil={() => setHasilTerbuka(true)} />
        )}

        <button
          type="button"
          className={"ui-sembunyi-toggle glare-hover" + (uiSembunyi ? " is-aktif" : "")}
          aria-pressed={uiSembunyi}
          aria-label={uiSembunyi ? "Tampilkan lagi antarmuka, label, dan jendela" : "Sembunyikan label kerajaan, antarmuka, dan jendela"}
          title={uiSembunyi ? "Tampilkan antarmuka" : "Sembunyikan label, antarmuka, dan jendela"}
          onClick={alihUiSembunyi}
        >
          <svg viewBox="0 0 24 24" width="18" height="18" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round">
            {uiSembunyi ? (
              <><path d="M2 12s3.6-7 10-7 10 7 10 7-3.6 7-10 7S2 12 2 12Z" /><circle cx="12" cy="12" r="3" /></>
            ) : (
              <><path d="M3 3l18 18" /><path d="M10.6 5.1A10.6 10.6 0 0 1 12 5c6.4 0 10 7 10 7a17.6 17.6 0 0 1-3.2 4.2M6.6 6.6C3.8 8.5 2 12 2 12s3.6 7 10 7a10 10 0 0 0 5.4-1.6" /><path d="M9.9 9.9a3 3 0 0 0 4.2 4.2" /></>
            )}
          </svg>
          <span>{uiSembunyi ? "Tampilkan" : "Sembunyikan"}</span>
        </button>

        {militer && dataEra.pasukan && (
          <Suspense fallback={null}>
            <ProfilMiliter
              pilihan={militer}
              year={year}
              pasukan={dataEra.pasukan}
              bentrok={dataEra.bentrok ?? []}
              onClose={() => setMiliter(null)}
              onPilih={pilihMiliter}
              onZoom={zoomPertempuran}
              bulanan={bulanan}
              onBukaEvent={pickEvent}
            />
          </Suspense>
        )}

        {kingdom && (
          <KingdomPanel key={kingdom.id} kerajaan={kingdom} year={year} onClose={() => setKingdomId(null)} tersedia={kerajaanTersedia} onPilihKerajaan={pilihKerajaanSilsilah} />
        )}

        {bannerOpen && (
          <div className="banner">
            <strong>Era selesai.</strong> Kamu sudah menyelesaikan semua misi di era “{era.nama}”.
            Keputusanmu sejalan dengan sejarah pada {sejalanCount} dari {events.length} peristiwa.
            <button type="button" className="banner__hasil" onClick={() => setHasilTerbuka(true)}>Lihat hasil</button>
            <button type="button" className="x" aria-label="Tutup" onClick={() => setBannerOpen(false)}>
              <Icon name="tutup" size={14} />
            </button>
          </div>
        )}

        {hasilTerbuka && screen === "game" && langkahHasil.length > 0 && (
          <HasilBelajar
            judul={kelasAktif?.judul ?? era.nama}
            langkah={langkahHasil}
            done={done}
            wrong={wrong}
            choices={choices}
            mulai={mulaiBelajar}
            onClose={() => setHasilTerbuka(false)}
          />
        )}
      </main>

      <Timebar
        era={era}
        bulanan={bulanan}
        events={events}
        year={year}
        playing={playing}
        progress={`Misi selesai: ${selesaiCount}/${events.length}`}
        speed={speed}
        onSpeed={setSpeed}
        onYear={changeYear}
        onTogglePlay={togglePlay}
        wilayahTersedia={wilayah.length > 0}
        tampilkanWilayah={tampilkanWilayah}
        onToggleWilayah={() => setTampilkanWilayah((v) => !v)}
        darkMap={darkMap}
        onToggleDark={() => setDarkMap((v) => !v)}
        awan={awan}
        onToggleAwan={() => setAwan((v) => !v)}
        jalur={jalur}
        onToggleJalur={() => setJalur((v) => !v)}
        onBumi={() => setBumiTerbuka(true)}
      />
    </>
    );
  }

  if (!grafisSiap || tingkat === null) {
    return (
      <LoadingScreen
        label="Menyiapkan grafik untuk perangkatmu…"
        polos={tingkat === null || hemat}
        progres={kemajuanGrafis}
        detail={tingkat ? `Mode grafis: ${LABEL_TINGKAT[tingkat]}${kemajuanGrafis ? ` · ${kemajuanGrafis.keterangan}` : ""}` : "Memeriksa kemampuan perangkat…"}
      />
    );
  }

  return (
    <GrafisHematContext.Provider value={hemat}>
      <ScreenCurtain phase={curtainPhase} variant={curtainVariant} />
      <PembaruanVersi />
      <PemutarMusik layar={screen} />
      {klip && <QuizClipTransition asal={klip.asal} kata={klip.kata} onCover={() => cut(klip.tujuan)} onDone={() => setKlip(null)} />}
      {screen === "eras" && !(eraReady && eraMinDone) && <LoadingScreen />}
      <Suspense fallback={<div style={{ position: "fixed", inset: 0, background: "#050606" }} />}>
        {content}
      </Suspense>
    </GrafisHematContext.Provider>
  );
}
