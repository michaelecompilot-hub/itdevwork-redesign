"use client";

import { motion } from "framer-motion";
import { ArrowUp } from "lucide-react";

export default function BackToTop() {
  return (
    <motion.button
      whileHover={{ y: -3 }}
      whileTap={{ scale: 0.92 }}
      onClick={() => window.scrollTo({ top: 0, behavior: "smooth" })}
      className="mt-8 inline-flex items-center gap-2 rounded-full bg-white/10 px-5 py-2.5 text-sm font-bold transition-colors hover:bg-accent hover:text-deep"
      aria-label="Back to top"
    >
      <ArrowUp className="size-4" /> Back to top
    </motion.button>
  );
}
