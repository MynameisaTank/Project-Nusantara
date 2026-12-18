import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { SpeedInsights } from "@vercel/speed-insights/react";
import "./styles/tailwind.css";
import "./styles/style.css";
import "./styles/noise-frames.css";
import App from "./App";
import "./styles/mobile.css";
import "./styles/ringan.css";
// terakhir: tema putih-coklat layar peta menimpa warna lama (lihat berkasnya)
import "./styles/peta-coklat.css";
import { pasangPenangkapGalat } from "./lib/clientLog";
import { mulaiPwa } from "./lib/pwa";
import { pasangLayarPenuhOtomatis } from "./lib/layarPenuh";
import { mulaiSuara } from "./lib/suara";

pasangPenangkapGalat();
mulaiPwa();
pasangLayarPenuhOtomatis();
mulaiSuara();

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <App />
    <SpeedInsights />
  </StrictMode>
);
