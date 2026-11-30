"use client";

import { motion, type HTMLMotionProps } from "framer-motion";

export const LEMBUT = [0.16, 1, 0.3, 1] as const;

/* Muncul sekali saat masuk layar. Gerak dimatikan oleh MotionConfig bila pengguna memintanya. */
export default function Muncul({ jeda = 0, y = 28, ...props }: HTMLMotionProps<"div"> & { jeda?: number; y?: number }) {
  return <motion.div initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.15 }} transition={{ duration: 0.7, delay: jeda, ease: LEMBUT }} {...props} />;
}
