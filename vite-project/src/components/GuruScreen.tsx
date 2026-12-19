import { useEffect, useState } from "react";
import { muatEra, type DataEra } from "../data/muatEra";
import type { JalurKelas } from "../lib/kelas";
import { GuruPanel } from "./GuruPanel";
import { SplitText } from "./SplitText";
import JellyRadio from "./reactbits/JellyRadio";

const DAFTAR_ERA: { id: string; nama: string; rentang: string }[] = [
  { id: "era-kuno", nama: "Yupa Kutai ke Sriwijaya", rentang: "400–800" },
  { id: "era-0", nama: "Borobudur ke Kadiri", rentang: "800–1200" },
  { id: "era-1", nama: "Majapahit ke Perdagangan Global", rentang: "1200–1617" },
  { id: "era-2", nama: "Perdagangan dan Kekuasaan Kolonial", rentang: "1600–1800" },
  { id: "era-3", nama: "Kolonialisme Abad ke-19", rentang: "1800–1900" },
  { id: "era-merdeka", nama: "Jalan Menuju Kemerdekaan", rentang: "1900–1966" },
  { id: "era-kini", nama: "Orde Baru sampai Kini", rentang: "1967–2026" },
];

interface Props {
  /** jalur yang sedang dipakai, supaya bisa disunting ulang */
  awal: JalurKelas | null;
  onBack: () => void;
  onCoba: (kelas: JalurKelas) => void;
}

/** Layar mode guru dari menu utama: pilih era, lalu susun jalur kelas untuk siswa. */
export function GuruScreen({ awal, onBack, onCoba }: Props) {
  const [eraId, setEraId] = useState(awal?.era ?? "era-kuno");
  const [data, setData] = useState<DataEra | null>(null);
  const [galat, setGalat] = useState(false);

  useEffect(() => {
    let batal = false;
    setData(null);
    setGalat(false);
    muatEra(eraId)
      ?.then((d) => { if (!batal) setData(d); })
      .catch(() => { if (!batal) setGalat(true); });
    return () => { batal = true; };
  }, [eraId]);

  return (
    <div className="guru-layar">
      <header className="guru-layar__kepala">
        <button type="button" className="guru-layar__kembali" onClick={onBack}>← Menu</button>
        <h1><SplitText>Buat jalur kelas</SplitText></h1>
      </header>

      <div className="guru-layar__era">
        <JellyRadio
          // JellyRadio (React Bits, JS tanpa tipe) juga menerima {value, label}; tipenya ditebak dari nilai bawaan string[]
          items={DAFTAR_ERA.map((e) => ({ value: e.id, label: e.rentang })) as unknown as string[]}
          value={eraId}
          defaultValue={eraId}
          onChange={(v: string) => setEraId(v)}
          ariaLabel={`Pilih era · ${DAFTAR_ERA.find((e) => e.id === eraId)?.nama ?? ""}`}
          chipColor="#efe3cf"
          activeColor="#7a4a26"
          textColor="#5a4330"
          activeTextColor="#ffffff"
          size="md"
          gap={8}
        />
      </div>

      <div className="guru-layar__isi">
        {galat ? (
          <p className="guru-layar__pesan">Gagal memuat era. Periksa internet, lalu pilih lagi.</p>
        ) : !data || data.era.id !== eraId ? (
          <p className="guru-layar__pesan">Memuat…</p>
        ) : (
          <GuruPanel key={eraId} eraId={eraId} eraNama={data.era.nama} events={data.events} awal={awal} onClose={onBack} onCoba={onCoba} layar />
        )}
      </div>
    </div>
  );
}
