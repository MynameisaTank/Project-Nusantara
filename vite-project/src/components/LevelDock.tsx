import { useState } from "react";
import { IconBook, IconBooks, IconChevronsDown, IconChevronsUp, IconSchool } from "@tabler/icons-react";
import type { Level } from "../types";
import { FloatingDock, type DockItem } from "./ui/floating-dock";

const LEVEL_DOCK: { value: Level; title: string; Icon: typeof IconSchool }[] = [
  { value: 1, title: "Dasar", Icon: IconSchool },
  { value: 2, title: "Menengah", Icon: IconBook },
  { value: 3, title: "Lanjut", Icon: IconBooks },
];

const KUNCI_TUTUP = "nusantara.bahasa-tutup";

function bacaTutup() {
  try {
    return window.localStorage.getItem(KUNCI_TUTUP) === "1";
  } catch {
    return false;
  }
}

export function LevelDock({ level, onLevel }: { level: Level; onLevel: (l: Level) => void }) {
  const [tutup, setTutup] = useState(bacaTutup);
  const ubahTutup = (nilai: boolean) => {
    setTutup(nilai);
    try {
      window.localStorage.setItem(KUNCI_TUTUP, nilai ? "1" : "0");
    } catch {
      /* localStorage tidak tersedia: cukup di memori */
    }
  };
  const items: DockItem[] = LEVEL_DOCK.map(({ value, title, Icon }) => ({
    title,
    href: "#",
    aktif: value === level,
    onSelect: () => onLevel(value),
    icon: <Icon className="h-full w-full text-neutral-500 dark:text-neutral-300" />,
  }));
  const aktif = LEVEL_DOCK.find((l) => l.value === level)?.title ?? "";

  if (tutup) {
    return (
      <div className="level-dock level-dock--tutup">
        <button type="button" className="level-dock__buka" aria-expanded={false} aria-label={`Buka pilihan bahasa (sekarang ${aktif})`} onClick={() => ubahTutup(false)}>
          <IconChevronsUp size={14} stroke={2.2} aria-hidden="true" />
          <span>Bahasa: {aktif}</span>
        </button>
      </div>
    );
  }

  return (
    <div className="level-dock" role="group" aria-label="Tingkat bahasa">
      <p className="level-dock__label">Bahasa: {aktif}</p>
      <FloatingDock items={items} />
      <button type="button" className="level-dock__tutup" aria-expanded={true} aria-label="Tutup pilihan bahasa" title="Tutup" onClick={() => ubahTutup(true)}>
        <IconChevronsDown size={18} stroke={2.2} aria-hidden="true" />
      </button>
    </div>
  );
}
