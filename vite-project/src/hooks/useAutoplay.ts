import { useEffect } from "react";

export function useAutoplay(
  playing: boolean,
  year: number,
  max: number,
  setYear: (updater: (y: number) => number) => void,
  stop: () => void,
  intervalMs = 120,
  step: number | ((y: number) => number) = 1
): void {
  useEffect(() => {
    if (!playing) return;
    // langkah pecahan (bulanan) dibulatkan ke kisi 1/12 supaya tidak menumpuk galat
    const maju =
      typeof step === "function" ? step : (y: number) => (step < 1 ? Math.round((y + step) * 12) / 12 : y + step);
    const t = window.setInterval(() => setYear((y) => Math.min(max, maju(y))), intervalMs);
    return () => window.clearInterval(t);
  }, [playing, max, intervalMs, step, setYear]);

  useEffect(() => {
    if (playing && year >= max) stop();
  }, [playing, year, max, stop]);
}
