"use client";

import { useEffect, useState } from "react";
import { motion, useScroll, useTransform } from "framer-motion";

export default function Navbar() {
  const { scrollY } = useScroll();
  const [hasScrolled, setHasScrolled] = useState(false);

  useEffect(() => {
    return scrollY.onChange((latest) => {
      if (latest > 50) {
        setHasScrolled(true);
      } else {
        setHasScrolled(false);
      }
    });
  }, [scrollY]);

  return (
    <motion.nav
      initial={{ opacity: 0 }}
      animate={{ opacity: hasScrolled ? 1 : 0 }}
      transition={{ duration: 0.8, ease: "easeOut" }}
      className="fixed top-0 left-0 right-0 z-50 h-14 flex items-center justify-between px-6 md:px-12 bg-[#050505]/75 backdrop-blur-md border-b-[0.5px] border-white/5"
    >
      <div className="font-semibold text-lg tracking-tight text-white/90">
        WH-1000XM6
      </div>

      <div className="hidden md:flex gap-8 text-xs text-white/60 font-medium tracking-wide">
        <a href="#" className="hover:text-white transition-colors">Overview</a>
        <a href="#" className="hover:text-white transition-colors">Technology</a>
        <a href="#" className="hover:text-white transition-colors">Noise Cancelling</a>
        <a href="#" className="hover:text-white transition-colors">Specs</a>
      </div>

      <div>
        <button className="bg-gradient-to-r from-transparent to-transparent hover:from-[#0050FF]/20 hover:to-[#00D6FF]/20 text-white text-xs font-medium px-4 py-1.5 rounded-full transition-all border border-[#00d6ff]/40 shadow-[0_0_10px_rgba(0,214,255,0.1)] hover:shadow-[0_0_15px_rgba(0,214,255,0.3)] hover:border-[#00d6ff]">
          Experience WH-1000XM6
        </button>
      </div>
    </motion.nav>
  );
}
