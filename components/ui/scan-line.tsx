"use client";

import { motion } from "framer-motion";

export function ScanLine() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden rounded-[inherit]">
      <motion.div
        className="absolute left-0 right-0 h-8"
        style={{
          background:
            "linear-gradient(180deg, rgba(111,231,255,0) 0%, rgba(111,231,255,0.14) 50%, rgba(111,231,255,0) 100%)",
          filter: "blur(2px)",
        }}
        initial={{ top: "-10%" }}
        animate={{ top: "110%" }}
        transition={{
          duration: 4.5,
          repeat: Infinity,
          ease: "linear",
        }}
      />
    </div>
  );
}