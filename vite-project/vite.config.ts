import { defineConfig, loadEnv, type Plugin } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";
import type { IncomingMessage, ServerResponse } from "node:http";
import { GET as ambilUbinAwan } from "./api/awan";
import { serviceWorkerPrecache } from "./vite-sw";

/** Dev saja: layani /api/awan seperti fungsi Vercel, kuncinya dibaca dari .env.local (OWM_API_KEY). */
function apiAwanDev(): Plugin {
  return {
    name: "api-awan-dev",
    apply: "serve",
    configureServer(server) {
      const env = loadEnv(server.config.mode, server.config.envDir || server.config.root, "");
      server.middlewares.use("/api/awan", (req: IncomingMessage, res: ServerResponse) => {
        process.env.OWM_API_KEY = env.OWM_API_KEY ?? "";
        void ambilUbinAwan(new Request(new URL(req.url ?? "", "http://localhost"))).then(async (hasil) => {
          res.statusCode = hasil.status;
          hasil.headers.forEach((nilai, kunci) => res.setHeader(kunci, nilai));
          res.end(Buffer.from(await hasil.arrayBuffer()));
        });
      });
    },
  };
}

/** Dev saja: cetak galat browser di terminal. */
function logGalatKeTerminal(): Plugin {
  return {
    name: "log-galat-ke-terminal",
    apply: "serve",
    configureServer(server) {
      server.middlewares.use("/__client-log", (req: IncomingMessage, res: ServerResponse) => {
        if (req.method !== "POST") {
          res.statusCode = 405;
          res.end();
          return;
        }
        let data = "";
        req.on("data", (chunk: Buffer) => {
          data += chunk.toString();
        });
        req.on("end", () => {
          try {
            const { level, pesan, stack, waktu } = JSON.parse(data) as {
              level?: string;
              pesan?: string;
              stack?: string;
              waktu?: string;
            };
            const warna = level === "warn" ? "\x1b[33m" : "\x1b[31m";
            const label = `${warna}[klien:${level ?? "error"}]\x1b[0m`;
            console.log(`${label} ${waktu ?? ""} ${pesan ?? "(tanpa pesan)"}`);
            if (stack) console.log(stack);
          } catch (err) {
            console.log("[klien] payload log tidak valid:", err);
          }
          res.statusCode = 204;
          res.end();
        });
      });
    },
  };
}

// Host terowongan HTTPS untuk mencoba di HP (Vite memblokir host asing secara bawaan).
const HOST_TEROWONGAN = [".trycloudflare.com", ".ngrok-free.app", ".ngrok-free.dev", ".ngrok.io", ".loca.lt", ".lhr.life", ".serveousercontent.com"];

export default defineConfig({
  plugins: [react(), tailwindcss(), logGalatKeTerminal(), apiAwanDev(), serviceWorkerPrecache()],
  base: "./",
  server: { allowedHosts: HOST_TEROWONGAN },
  preview: { allowedHosts: HOST_TEROWONGAN },
});
