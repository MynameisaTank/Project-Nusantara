import { Suspense, useEffect, useMemo, useRef, useState } from "react";
import { Canvas, useFrame } from "@react-three/fiber";
import { Html, OrbitControls, useTexture } from "@react-three/drei";
import * as THREE from "three";
import { KATEGORI } from "../data/era";
import { isUtama } from "../lib/jenis";
import type { SejarahEvent } from "../types";
import { useLayarKecil } from "../lib/layar";
import { gambarAwanDunia } from "../lib/awanOwm";
import "../styles/globe.css";

// Blue Marble (NASA, domain publik) dari Wikimedia Commons. Versi kecil untuk perangkat lemah.
const TEKSTUR_BESAR = "https://upload.wikimedia.org/wikipedia/commons/5/56/Blue_Marble_Next_Generation_%2B_topography_%2B_bathymetry.jpg";
const TEKSTUR_KECIL = "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Blue_Marble_Next_Generation_%2B_topography_%2B_bathymetry.jpg/1280px-Blue_Marble_Next_Generation_%2B_topography_%2B_bathymetry.jpg";

const RADIUS = 1;
/** jarak kamera saat bumi tampak kecil, seperti dari luar angkasa */
const JARAK_AWAL = 6;
/** batas zoom dekat dan jauh, sama dengan batas di OrbitControls */
const JARAK_MIN = 1.35;
const JARAK_MAKS = 4.2;
const DURASI_TRANSISI_MS = 650;
/**
 * Saat bumi sudah paling dekat, gulir atau cubit ke dalam dijumlahkan (dalam piksel). Kalau mencapai ambang,
 * bumi kembali ke peta. Jumlahnya direset kalau pengguna berhenti lebih lama dari jeda ini. Jedanya longgar
 * karena di perangkat lambat (frame ratusan milidetik) kejadian gulir datang berjauhan.
 * Satu takik roda tetikus sekitar 100 piksel, jadi kira-kira tiga takik.
 */
const JEDA_KE_PETA_MS = 1500;
const AMBANG_KE_PETA = 300;

type Fase = "masuk" | "keluar" | "ke-peta";

/** Titik di permukaan bola untuk lintang dan bujur. Rumusnya sama dengan pemetaan tekstur equirectangular. */
export function titikBumi(lat: number, lng: number, jari: number): THREE.Vector3 {
  const phi = ((90 - lat) * Math.PI) / 180;
  const theta = ((lng + 180) * Math.PI) / 180;
  return new THREE.Vector3(
    -jari * Math.sin(phi) * Math.cos(theta),
    jari * Math.cos(phi),
    jari * Math.sin(phi) * Math.sin(theta)
  );
}

// Sudut putar supaya Indonesia (sekitar 2°LS, 115°BT) menghadap kamera.
const PUTARAN_AWAL = (() => {
  const v = titikBumi(-2, 115, 1);
  return -Math.atan2(v.x, v.z);
})();

interface Props {
  active: SejarahEvent[];
  year: number;
  /** teks waktu siap tampil (mis. "Mar 1942" di era bulanan) */
  labelTahun?: string;
  done: Record<string, true>;
  hemat: boolean;
  onPick: (id: string) => void;
  onClose: () => void;
}

function Permukaan({ url }: { url: string }) {
  const tekstur = useTexture(url);
  tekstur.colorSpace = THREE.SRGBColorSpace;
  return (
    <mesh>
      <sphereGeometry args={[RADIUS, 96, 64]} />
      <meshStandardMaterial map={tekstur} roughness={0.95} metalness={0} />
    </mesh>
  );
}

/**
 * Awan nyata dari OpenWeatherMap, menempel pada posisi geografisnya (sama dengan awan di peta 2D).
 * Tidak tampil kalau kunci API belum diatur atau ubinnya gagal dimuat. Tidak menangkap klik penanda.
 */
function Awan() {
  const [tekstur, setTekstur] = useState<THREE.CanvasTexture | null>(null);
  useEffect(() => {
    let aktif = true;
    let dibuat: THREE.CanvasTexture | null = null;
    void gambarAwanDunia().then((gambar) => {
      if (!aktif || !gambar) return;
      dibuat = new THREE.CanvasTexture(gambar);
      dibuat.colorSpace = THREE.SRGBColorSpace;
      setTekstur(dibuat);
    });
    return () => {
      aktif = false;
      dibuat?.dispose();
    };
  }, []);
  if (!tekstur) return null;
  return (
    <mesh raycast={() => null}>
      <sphereGeometry args={[RADIUS * 1.007, 96, 64]} />
      <meshStandardMaterial map={tekstur} transparent depthWrite={false} roughness={1} metalness={0} />
    </mesh>
  );
}

function Penanda({ event, onPick, onHover }: { event: SejarahEvent; onPick: (id: string) => void; onHover: (id: string | null) => void }) {
  const posisi = useMemo(() => titikBumi(event.lokasi.lat, event.lokasi.lng, RADIUS * 1.012), [event]);
  const warna = KATEGORI[event.kategori]?.warna ?? "#d9a441";
  const besar = isUtama(event) ? 0.032 : 0.022;
  return (
    <mesh
      position={posisi}
      onClick={(e) => {
        e.stopPropagation();
        onPick(event.id);
      }}
      onPointerOver={(e) => {
        e.stopPropagation();
        onHover(event.id);
        document.body.style.cursor = "pointer";
      }}
      onPointerOut={() => {
        onHover(null);
        document.body.style.cursor = "";
      }}
    >
      <sphereGeometry args={[besar, 16, 12]} />
      <meshStandardMaterial color={warna} emissive={warna} emissiveIntensity={0.6} />
    </mesh>
  );
}

/**
 * Kamera bergerak ke jarak tujuan saat bumi dibuka atau ditutup. Setelah sampai, kamera dilepas
 * ke kontrol pengguna. Kalau tujuan null (saat kembali ke peta), kamera tidak ditarik sama sekali.
 */
function AnimasiKamera({
  tujuan,
  dilepas,
  jarakKini,
}: {
  tujuan: number | null;
  dilepas: { current: boolean };
  /** diisi tiap frame dari kamera yang sedang aktif, dibaca oleh logika kembali ke peta */
  jarakKini: { current: number };
}) {
  const berjalan = useRef(true);
  useEffect(() => {
    berjalan.current = tujuan !== null;
  }, [tujuan]);
  useFrame((state) => {
    jarakKini.current = state.camera.position.length();
    if (!berjalan.current || tujuan === null) return;
    // begitu pengguna ikut menggulir atau menyeret, kamera tidak lagi ditarik otomatis
    if (dilepas.current) {
      berjalan.current = false;
      return;
    }
    const kamera = state.camera;
    const jarak = kamera.position.length();
    const baru = jarak + (tujuan - jarak) * 0.07;
    kamera.position.multiplyScalar(baru / jarak);
    if (Math.abs(tujuan - baru) < 0.005) berjalan.current = false;
  });
  return null;
}

function Adegan({
  active,
  hemat,
  onPick,
  tujuanJarak,
  interaktif,
  dilepas,
  jarakKini,
}: {
  active: SejarahEvent[];
  hemat: boolean;
  onPick: (id: string) => void;
  tujuanJarak: number | null;
  interaktif: boolean;
  dilepas: { current: boolean };
  jarakKini: { current: number };
}) {
  const [hover, setHover] = useState<string | null>(null);
  const url = hemat ? TEKSTUR_KECIL : TEKSTUR_BESAR;
  const terpilih = hover ? active.find((e) => e.id === hover) : undefined;
  const posisiLabel = terpilih ? titikBumi(terpilih.lokasi.lat, terpilih.lokasi.lng, RADIUS * 1.06) : null;

  return (
    <>
      <AnimasiKamera tujuan={tujuanJarak} dilepas={dilepas} jarakKini={jarakKini} />
      <color attach="background" args={["#0d0906"]} />
      <ambientLight intensity={0.85} />
      <directionalLight position={[3, 2, 4]} intensity={1.1} />
      <group rotation={[0, PUTARAN_AWAL, 0]}>
        <Permukaan url={url} />
        <Awan />
        {/* lapisan atmosfer tipis berwarna emas */}
        <mesh scale={1.04}>
          <sphereGeometry args={[RADIUS, 48, 32]} />
          <meshBasicMaterial color="#d9a441" transparent opacity={0.07} side={THREE.BackSide} depthWrite={false} />
        </mesh>
        {active.map((ev) => (
          <Penanda key={ev.id} event={ev} onPick={onPick} onHover={setHover} />
        ))}
        {terpilih && posisiLabel && (
          <Html position={posisiLabel} center style={{ pointerEvents: "none" }}>
            <div className="globe-label">
              <strong>{terpilih.judul}</strong>
              <span>{terpilih.tahun} · {terpilih.lokasi.nama}</span>
            </div>
          </Html>
        )}
      </group>
      <OrbitControls
        enabled={interaktif}
        enablePan={false}
        enableDamping
        dampingFactor={0.08}
        rotateSpeed={0.6}
        zoomSpeed={1.8}
        minDistance={JARAK_MIN}
        maxDistance={JARAK_MAKS}
      />
    </>
  );
}

function adaWebGL(): boolean {
  try {
    const kanvas = document.createElement("canvas");
    return !!(kanvas.getContext("webgl2") || kanvas.getContext("webgl"));
  } catch {
    return false;
  }
}

/** Tampilan bumi 3D di atas peta. Peta mengecil saat bumi dibuka, dan kembali membesar saat ditutup. */
export function GlobeView({ active, year, labelTahun, done, hemat, onPick, onClose }: Props) {
  const [webgl] = useState(adaWebGL);
  const kecil = useLayarKecil();
  const [fase, setFase] = useState<Fase>("masuk");
  const keluarRef = useRef(false);
  const akarRef = useRef<HTMLDivElement>(null);
  /** jarak kamera dari pusat bumi, diperbarui tiap frame di dalam kanvas */
  const jarakKini = useRef(JARAK_AWAL);
  const dorongan = useRef({ total: 0, terakhir: 0 });
  /** true setelah pengguna menggulir atau menyeret bumi, supaya animasi kamera otomatis berhenti */
  const kameraDilepas = useRef(false);

  const jarakNormal = kecil ? 3.9 : 3.1;
  // null berarti kamera tidak ditarik, dipakai saat kembali ke peta (bumi membesar, bukan kamera yang bergerak)
  const tujuanJarak = fase === "masuk" ? jarakNormal : fase === "keluar" ? JARAK_MAKS : null;

  useEffect(() => {
    const peta = document.getElementById("map");
    peta?.classList.add("peta--ke-bumi");
    return () => {
      peta?.classList.remove("peta--ke-bumi");
      document.body.style.cursor = "";
    };
  }, []);

  const tutup = (lanjut?: () => void, arah: "keluar" | "ke-peta" = "keluar") => {
    if (keluarRef.current) return;
    keluarRef.current = true;
    kameraDilepas.current = false;
    setFase(arah);
    document.getElementById("map")?.classList.remove("peta--ke-bumi");
    window.setTimeout(() => (lanjut ? lanjut() : onClose()), DURASI_TRANSISI_MS);
  };
  const tutupRef = useRef(tutup);
  tutupRef.current = tutup;

  useEffect(() => {
    const saatEsc = (e: KeyboardEvent) => {
      if (e.key === "Escape") tutupRef.current();
    };
    window.addEventListener("keydown", saatEsc);
    return () => window.removeEventListener("keydown", saatEsc);
  }, []);

  /** Dipanggil saat kamera sudah di jarak terdekat dan pengguna terus mendorong ke dalam. */
  const dorongKePeta = (kekuatan: number) => {
    const sekarang = performance.now();
    const d = dorongan.current;
    if (sekarang - d.terakhir > JEDA_KE_PETA_MS) d.total = 0;
    d.total += kekuatan;
    d.terakhir = sekarang;
    if (d.total >= AMBANG_KE_PETA) {
      d.total = 0;
      tutupRef.current(undefined, "ke-peta");
    }
  };

  const sudahDekat = () => jarakKini.current <= JARAK_MIN + 0.04;

  /**
   * Gulir dan cubit ke dalam dihitung hanya saat sudah paling dekat; di luar itu hitungannya direset.
   * Dipasang sekali di elemen akar (kejadian dari kanvas ikut naik ke sini). Semua yang dibaca adalah ref,
   * jadi aman walau fungsinya dari render pertama.
   */
  useEffect(() => {
    const akar = akarRef.current;
    if (!akar) return;
    const lepas = () => {
      kameraDilepas.current = true;
    };
    const saatGulir = (e: WheelEvent) => {
      lepas();
      // Firefox bisa melapor dalam baris atau halaman, bukan piksel
      const skala = e.deltaMode === 1 ? 40 : e.deltaMode === 2 ? 800 : 1;
      if (e.deltaY < 0 && sudahDekat()) dorongKePeta(-e.deltaY * skala);
      else dorongan.current.total = 0;
    };
    let jarakJari: number | null = null;
    const saatSentuh = (e: TouchEvent) => {
      lepas();
      const a = e.touches[0];
      const b = e.touches[1];
      if (e.touches.length !== 2 || !a || !b) {
        jarakJari = null;
        return;
      }
      const jarak = Math.hypot(a.clientX - b.clientX, a.clientY - b.clientY);
      if (jarakJari !== null && jarak > jarakJari && sudahDekat()) dorongKePeta(jarak - jarakJari);
      jarakJari = jarak;
    };
    akar.addEventListener("pointerdown", lepas, { passive: true });
    akar.addEventListener("wheel", saatGulir, { passive: true });
    akar.addEventListener("touchmove", saatSentuh, { passive: true });
    return () => {
      akar.removeEventListener("pointerdown", lepas);
      akar.removeEventListener("wheel", saatGulir);
      akar.removeEventListener("touchmove", saatSentuh);
    };
  }, []);

  const pilih = (id: string) => tutup(() => onPick(id));

  const sudahSelesai = active.filter((e) => done[e.id]).length;

  return (
    <div ref={akarRef} className={"globe globe--" + fase} role="dialog" aria-label="Bumi 3D">
      {webgl ? (
        <Canvas
          className="globe__kanvas"
          dpr={hemat ? 1 : [1, 1.5]}
          camera={{ position: [0, 0.35, JARAK_AWAL], fov: 40 }}
          gl={{ antialias: !hemat, powerPreference: hemat ? "low-power" : "high-performance" }}
        >
          <Suspense fallback={null}>
            <Adegan
              active={active}
              hemat={hemat}
              onPick={pilih}
              tujuanJarak={tujuanJarak}
              interaktif={fase === "masuk"}
              dilepas={kameraDilepas}
              jarakKini={jarakKini}
            />
          </Suspense>
        </Canvas>
      ) : (
        <p className="globe__galat">Bumi 3D tidak didukung di perangkat ini.</p>
      )}

      <header className="globe__bar">
        <button type="button" className="globe__kembali" onClick={() => tutup()}>← Kembali ke peta</button>
        <div className="globe__info">
          <strong>Bumi</strong>
          <span>{active.length} peristiwa pada {labelTahun ?? year} · {sudahSelesai} selesai</span>
        </div>
      </header>

      <p className="globe__petunjuk">Seret untuk memutar, gulir untuk memperbesar. Saat sudah paling dekat, gulir lagi untuk kembali ke peta.</p>
    </div>
  );
}
