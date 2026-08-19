"use client";

import { motion } from "framer-motion";
import type { ReactNode } from "react";

export default function MotionSection({ id, children, className = "" }: { id?: string; children: ReactNode; className?: string }) {
  return (
    <motion.section
      id={id}
      className={className}
      initial={{ opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.45, ease: "easeOut" }}
    >
      {children}
    </motion.section>
  );
}
