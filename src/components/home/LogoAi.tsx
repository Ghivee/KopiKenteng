"use client";

import { useId } from "react";
import { motion } from "framer-motion";

/* Logo asisten: biji kopi dengan kilau bintang, di lencana cokelat. Kilau berdenyut hanya saat asisten bekerja. */
export default function LogoAi({ sibuk, ukuran = 28 }: { sibuk?: boolean; ukuran?: number }) {
  const id = useId().replace(/:/g, "");
  return (
    <svg aria-hidden="true" viewBox="0 0 48 48" width={ukuran} height={ukuran} className="shrink-0">
      <defs>
        <radialGradient id={`${id}l`} cx="30%" cy="25%" r="90%">
          <stop offset="0" stopColor="#4a2c18" />
          <stop offset="1" stopColor="#1c0e05" />
        </radialGradient>
        <linearGradient id={`${id}e`} x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#f3d29e" />
          <stop offset="1" stopColor="#b07a3c" />
        </linearGradient>
      </defs>
      <circle cx="24" cy="24" r="23" fill={`url(#${id}l)`} stroke={`url(#${id}e)`} strokeWidth="1.5" />
      <g transform="rotate(-32 24 25)">
        <ellipse cx="24" cy="25" rx="10.5" ry="14" fill={`url(#${id}e)`} />
        <path d="M24 11.4c-4 4.2 4 8.3 0 12.6s4 8.4 0 15.6" fill="none" stroke="#2b1708" strokeWidth="2.2" strokeLinecap="round" />
      </g>
      <motion.path
        d="M37 6.5l1.6 4 4 1.6-4 1.6-1.6 4-1.6-4-4-1.6 4-1.6z"
        fill="#fff3d6"
        style={{ transformOrigin: "37px 12px", transformBox: "view-box" }}
        animate={sibuk ? { scale: [0.7, 1.25, 0.7], rotate: [0, 90, 180], opacity: [0.7, 1, 0.7] } : { scale: 1, rotate: 0, opacity: 1 }}
        transition={sibuk ? { duration: 1.4, repeat: Infinity, ease: "easeInOut" } : { duration: 0.3 }}
      />
    </svg>
  );
}
