/** True kalau animasi sebaiknya dimatikan: grafis ringan atau pengguna meminta gerak berkurang. */
export function gerakDikurangi(): boolean {
  if (typeof window === "undefined") return true;
  return (
    document.documentElement.classList.contains("grafis-ringan") ||
    (window.matchMedia?.("(prefers-reduced-motion: reduce)").matches ?? false)
  );
}
