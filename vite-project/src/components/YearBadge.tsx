import { useEffect, useState } from "react";
import Shuffle from "./reactbits/Shuffle";
import { labelWaktu } from "../lib/waktu";
import "../styles/atlas-polish.css";

interface Props {
  year: number;
  playing: boolean;
  /** era bulanan: tampil "Mar 1942" */
  bulanan?: boolean;
}

export function YearBadge({ year, playing, bulanan = false }: Props) {
  const [settled, setSettled] = useState(year);

  useEffect(() => {
    if (playing) {
      setSettled(year);
      return;
    }
    // tunda sedikit supaya animasi tidak jalan di setiap langkah slider
    const t = window.setTimeout(() => setSettled(year), 160);
    return () => window.clearTimeout(t);
  }, [year, playing]);

  return (
    <div className={"year-badge" + (bulanan ? " year-badge--bulan" : "")} role="status" aria-label={bulanan ? labelWaktu(year, true, true) : `Tahun ${year} M`}>
      {playing ? (
        <span className="year-plain">{labelWaktu(year, bulanan)}</span>
      ) : (
        <Shuffle
          key={settled}
          text={labelWaktu(settled, bulanan)}
          tag="span"
          className="year-shuffle"
          effect="slide"
          shuffleDirection="up"
          duration={0.45}
          shuffleTimes={2}
          animationMode="sequence"
          stagger={0.04}
          scrambleCharset={bulanan ? "0123456789ABDEFGJLMNOPSTU" : "0123456789"}
          threshold={0}
          rootMargin="0px"
          triggerOnce
          segera
          triggerOnHover={false}
          textAlign="left"
        />
      )}
      {!bulanan && <span className="year-badge-suffix" aria-hidden="true">M</span>}
    </div>
  );
}
