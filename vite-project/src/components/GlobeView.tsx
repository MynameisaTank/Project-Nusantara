import { Suspense, useEffect, useMemo, useState } from "react";
import { Canvas } from "@react-three/fiber";
import { Html, OrbitControls, useTexture } from "@react-three/drei";
import * as THREE from "three";
import { KATEGORI } from "../data/era";
import { isUtama } from "../lib/jenis";
import type { SejarahEvent } from "../types";
import { useLayarKecil } from "../lib/layar";
import "../styles/globe.css";

// Blue Marble (NASA, domain publik) dari Wikimedia Commons. Versi kecil untuk perangkat lemah.
const TEKSTUR_BESAR = "https://upload.wikimedia.org/wikipedia/commons/5/56/Blue_Marble_Next_Generation_%2B_topography_%2B_bathymetry.jpg";
const TEKSTUR_KECIL = "https://thumb.wikimedia.org/wikipedia/commons/thumb/5/56/Blue_Marble_Next_Generation_%2B_topography_%2B_bathymetry.jpg/1280px-Blue_Marble_Next_Generation_%2B_topography_%2B_bathymetry.jpg";

const RADIUS = 1;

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

function Adegan({ active, hemat, onPick }: { active: SejarahEvent[]; hemat: boolean; onPick: (id: string) => void }) {
  const [hover, setHover] = useState<string | null>(null);
  const url = hemat ? TEKSTUR_KECIL : TEKSTUR_BESAR;
  const terpilih = hover ? active.find((e) => e.id === hover) : undefined;
  const posisiLabel = terpilih ? titikBumi(terpilih.lokasi.lat, terpilih.lokasi.lng, RADIUS * 1.06) : null;

  return (
    <>
      <color attach="background" args={["#0d0906"]} />
      <ambientLight intensity={0.85} />
      <directionalLight position={[3, 2, 4]} intensity={1.1} />
      <group rotation={[0, PUTARAN_AWAL, 0]}>
        <Permukaan url={url} />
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
        enablePan={false}
        enableDamping
        dampingFactor={0.08}
        rotateSpeed={0.6}
        zoomSpeed={0.7}
        minDistance={1.35}
        maxDistance={4.2}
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

/** Tampilan bumi 3D di atas peta. Dibuka dari tombol bumi atau dengan memperkecil peta terus-menerus. */
export function GlobeView({ active, year, done, hemat, onPick, onClose }: Props) {
  const [webgl] = useState(adaWebGL);
  const kecil = useLayarKecil();
  useEffect(() => {
    const tutup = (e: KeyboardEvent) => {
      if (e.key === "Escape") onClose();
    };
    window.addEventListener("keydown", tutup);
    return () => {
      window.removeEventListener("keydown", tutup);
      document.body.style.cursor = "";
    };
  }, [onClose]);

  const sudahSelesai = active.filter((e) => done[e.id]).length;

  return (
    <div className="globe" role="dialog" aria-label="Bumi 3D">
      {webgl ? (
        <Canvas
          className="globe__kanvas"
          dpr={hemat ? 1 : [1, 1.5]}
          camera={{ position: [0, 0.35, kecil ? 3.9 : 3.1], fov: 40 }}
          gl={{ antialias: !hemat, powerPreference: hemat ? "low-power" : "high-performance" }}
        >
          <Suspense fallback={null}>
            <Adegan active={active} hemat={hemat} onPick={onPick} />
          </Suspense>
        </Canvas>
      ) : (
        <p className="globe__galat">Bumi 3D tidak didukung di perangkat ini.</p>
      )}

      <header className="globe__bar">
        <button type="button" className="globe__kembali" onClick={onClose}>← Kembali ke peta</button>
        <div className="globe__info">
          <strong>Bumi</strong>
          <span>{active.length} peristiwa pada {year} · {sudahSelesai} selesai</span>
        </div>
      </header>

      <p className="globe__petunjuk">Seret untuk memutar, gulir untuk memperbesar, ketuk penanda untuk membuka peristiwa.</p>
    </div>
  );
}
