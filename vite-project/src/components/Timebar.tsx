import { useMemo } from "react";
import { Icon } from "./Icon";
import { labelWaktu, majuWaktu, mundurWaktu, satuanLangkah } from "../lib/waktu";

export const SPEEDS = [0.25, 0.5, 1, 2, 4, 8];

interface Props {
  era: { mulai: number; akhir: number };
  events: import("../types").SejarahEvent[];
  year: number;
  playing: boolean;
  progress: string;
  speed: number;
  onYear: (y: number) => void;
  onTogglePlay: () => void;
  onSpeed: (speed: number) => void;
  wilayahTersedia?: boolean;
  tampilkanWilayah?: boolean;
  onToggleWilayah?: () => void;
  darkMap?: boolean;
  onToggleDark?: () => void;
  awan?: boolean;
  onToggleAwan?: () => void;
  jalur?: boolean;
  onToggleJalur?: () => void;
  onBumi?: () => void;
  /** kalender bulanan: tombol dan penggeser maju per bulan */
  bulanan?: boolean;
}


export function Timebar({
  era, events, year, playing, progress, speed, onYear, onTogglePlay, onSpeed,
  wilayahTersedia, tampilkanWilayah, onToggleWilayah, darkMap, onToggleDark, awan, onToggleAwan, jalur, onToggleJalur, onBumi, bulanan = false
}: Props) {
  const satuan = satuanLangkah(year, bulanan);
  const span = era.akhir - era.mulai;
  const marks = useMemo(
    () => events.map((event) => ({
      id: event.id,
      judul: event.judul,
      tahun: event.tahun,
      mulai: event.mulai,
      akhir: event.akhir
    })),
    [events]
  );

  return (
    <footer className="timebar" aria-label="Navigasi waktu">
      <div className="timebar-transport">
        <button
          type="button"
          className="transport-button"
          aria-label={`Mundur satu ${satuan}`}
          onClick={() => onYear(Math.max(era.mulai, mundurWaktu(year, bulanan)))}
          disabled={year <= era.mulai}
        >−</button>
        <button
          type="button"
          className="play"
          aria-label={playing ? "Jeda waktu" : "Putar waktu"}
          onClick={onTogglePlay}
        >
          <Icon name={playing ? "jeda" : "putar"} size={17} />
        </button>
        <button
          type="button"
          className="transport-button"
          aria-label={`Maju satu ${satuan}`}
          onClick={() => onYear(Math.min(era.akhir, majuWaktu(year, bulanan)))}
          disabled={year >= era.akhir}
        >+</button>
        <button
          type="button"
          className="transport-button speed"
          aria-label={`Kecepatan waktu ${speed}x, klik untuk mengganti`}
          title="Kecepatan waktu"
          onClick={() => onSpeed(SPEEDS[(SPEEDS.indexOf(speed) + 1) % SPEEDS.length] ?? 1)}
        >{speed}x</button>
        {wilayahTersedia && (
          <button
            type="button"
            className={"transport-button wilayah-toggle" + (tampilkanWilayah ? " active" : "")}
            aria-label={tampilkanWilayah ? "Sembunyikan wilayah kerajaan" : "Tampilkan wilayah kerajaan"}
            aria-pressed={!!tampilkanWilayah}
            title="Wilayah kerajaan"
            onClick={onToggleWilayah}
          >Wilayah</button>
        )}
        {onBumi && (
          <button
            type="button"
            className="transport-button bumi-toggle"
            aria-label="Lihat bumi 3D"
            title="Lihat bumi 3D"
            onClick={onBumi}
          >Bumi</button>
        )}
        {onToggleJalur && (
          <button
            type="button"
            className={"transport-button wilayah-toggle jalur-toggle" + (jalur ? " active" : "")}
            aria-label={jalur ? "Sembunyikan jalur dagang" : "Tampilkan jalur dagang"}
            aria-pressed={!!jalur}
            title="Jalur dagang"
            onClick={onToggleJalur}
          >Jalur</button>
        )}
        {onToggleAwan && (
          <button
            type="button"
            className={"transport-button wilayah-toggle awan-toggle" + (awan ? " active" : "")}
            aria-label={awan ? "Sembunyikan awan" : "Tampilkan awan"}
            aria-pressed={!!awan}
            title="Awan"
            onClick={onToggleAwan}
          >Awan</button>
        )}
        {onToggleDark && (
          <button
            type="button"
            className={"transport-button dark-toggle" + (darkMap ? " active" : "")}
            aria-label={darkMap ? "Matikan mode gelap peta" : "Aktifkan mode gelap peta"}
            aria-pressed={!!darkMap}
            title="Mode gelap peta"
            onClick={onToggleDark}
          >◐</button>
        )}
      </div>

      <div className="slider-wrap">
        <div className="track-marks" aria-hidden="true">
          {marks.map((mark) => (
            <span
              key={mark.id}
              className={"mark" + (year >= mark.mulai && year <= mark.akhir ? " on" : "")}
              style={{ left: `${((mark.mulai - era.mulai) / span) * 100}%` }}
            />
          ))}
        </div>
        <input
          id="yearSlider"
          type="range"
          step={bulanan ? "any" : 1}
          min={era.mulai}
          max={era.akhir}
          value={year}
          aria-label={bulanan ? "Pilih bulan dalam linimasa" : "Pilih tahun dalam linimasa"}
          aria-valuetext={labelWaktu(year, bulanan, true)}
          onChange={(event) => onYear(Number(event.target.value))}
        />
        <div className="range-ends">
          <span>{labelWaktu(era.mulai, bulanan)}</span>
          <span className="progress">{progress}</span>
          <span>{labelWaktu(era.akhir, bulanan)}</span>
        </div>
      </div>
    </footer>
  );
}
