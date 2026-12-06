"use client";

import { motion, type HTMLMotionProps } from "framer-motion";

export const LEMBUT = [0.16, 1, 0.3, 1] as const;

/* Muncul sekali saat masuk layar. Gerak dimatikan oleh MotionConfig bila pengguna memintanya. */
export default function Muncul({ jeda = 0, y = 16, ...props }: HTMLMotionProps<"div"> & { jeda?: number; y?: number }) {
  return <motion.div initial={{ opacity: 0, y }} whileInView={{ opacity: 1, y: 0 }} viewport={{ once: true, amount: 0.1, margin: "0px 0px -40px 0px" }} transition={{ duration: 0.5, delay: jeda, ease: LEMBUT }} {...props} />;
}
