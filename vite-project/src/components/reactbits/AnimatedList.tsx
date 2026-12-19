// Diadaptasi dari React Bits "AnimatedList" (reactbits.dev, MIT): butir muncul membesar saat masuk layar,
// dengan gradasi atas-bawah sebagai penanda masih bisa digulir. Navigasi papan ketik bawaan tidak dipakai
// karena tiap butir di sini sudah berupa kotak centang.
import { useRef, useState, type ReactNode } from "react";
import { motion, useInView } from "motion/react";
import "./AnimatedList.css";

function Butir({ children, delay = 0 }: { children: ReactNode; delay?: number }) {
  const ref = useRef<HTMLLIElement>(null);
  const terlihat = useInView(ref, { amount: 0.4, once: false });
  return (
    <motion.li
      ref={ref}
      initial={{ scale: 0.82, opacity: 0 }}
      animate={terlihat ? { scale: 1, opacity: 1 } : { scale: 0.82, opacity: 0 }}
      transition={{ duration: 0.2, delay }}
      className="animated-list__butir"
    >
      {children}
    </motion.li>
  );
}

interface Props<T> {
  items: T[];
  getKey: (item: T) => string;
  render: (item: T, index: number) => ReactNode;
  className?: string;
  /** warna latar di belakang daftar, untuk gradasi tepi */
  fadeColor?: string;
}

export default function AnimatedList<T>({ items, getKey, render, className = "", fadeColor = "#f6efe4" }: Props<T>) {
  const [atas, setAtas] = useState(0);
  const [bawah, setBawah] = useState(1);
  const gulir = (e: React.UIEvent<HTMLUListElement>) => {
    const { scrollTop, scrollHeight, clientHeight } = e.currentTarget;
    setAtas(Math.min(scrollTop / 50, 1));
    const sisa = scrollHeight - (scrollTop + clientHeight);
    setBawah(scrollHeight <= clientHeight ? 0 : Math.min(sisa / 50, 1));
  };
  return (
    <div className={`animated-list ${className}`.trim()} style={{ ["--al-fade" as string]: fadeColor }}>
      <ul className="animated-list__isi" onScroll={gulir}>
        {items.map((item, i) => (
          <Butir key={getKey(item)} delay={Math.min(i, 8) * 0.02}>{render(item, i)}</Butir>
        ))}
      </ul>
      <div className="animated-list__pudar animated-list__pudar--atas" style={{ opacity: atas }} aria-hidden="true" />
      <div className="animated-list__pudar animated-list__pudar--bawah" style={{ opacity: bawah }} aria-hidden="true" />
    </div>
  );
}
