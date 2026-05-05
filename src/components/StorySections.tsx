"use client";

import { useScroll, useTransform, motion } from "framer-motion";

export default function StorySections() {
  const { scrollYProgress } = useScroll();

  // HERO (0 - 15%)
  const heroOpacity = useTransform(scrollYProgress, [0, 0.1, 0.15], [1, 1, 0]);
  const heroY = useTransform(scrollYProgress, [0, 0.15], [0, -50]);

  // ENGINEERING (15% - 40%)
  const engOpacity = useTransform(scrollYProgress, [0.12, 0.2, 0.35, 0.42], [0, 1, 1, 0]);
  const engX = useTransform(scrollYProgress, [0.12, 0.2, 0.35, 0.42], [-50, 0, 0, -50]);

  // NOISE CANCELLING (40% - 65%)
  const ncOpacity = useTransform(scrollYProgress, [0.38, 0.45, 0.6, 0.67], [0, 1, 1, 0]);
  const ncX = useTransform(scrollYProgress, [0.38, 0.45, 0.6, 0.67], [50, 0, 0, 50]);

  // SOUND & UPSCALING (65% - 85%)
  const soundOpacity = useTransform(scrollYProgress, [0.63, 0.7, 0.8, 0.87], [0, 1, 1, 0]);
  const soundY = useTransform(scrollYProgress, [0.63, 0.7, 0.8, 0.87], [50, 0, 0, 50]);

  // REASSEMBLY (85% - 100%)
  const ctaOpacity = useTransform(scrollYProgress, [0.85, 0.95, 1], [0, 1, 1]);
  const ctaY = useTransform(scrollYProgress, [0.85, 0.95], [50, 0]);

  return (
    <div className="fixed inset-0 pointer-events-none z-10 font-sans tracking-tight">
      {/* 0-15% Hero */}
      <motion.div
        style={{ opacity: heroOpacity, y: heroY }}
        className="absolute inset-x-0 top-1/2 -translate-y-1/2 flex flex-col items-center justify-center text-center px-6 md:px-24 -mt-24 md:-mt-32"
      >
        <h1 className="text-5xl md:text-7xl font-bold tracking-tighter text-white/95 mb-4 drop-shadow-[0_0_15px_rgba(255,255,255,0.1)]">
          Sony WH-1000XM6
        </h1>
        <p className="text-2xl md:text-3xl text-white/80 font-medium mb-3 drop-shadow-lg">
          Silence, perfected.
        </p>
        <p className="text-sm md:text-base text-white/50 max-w-lg mt-2 font-light">
          Flagship wireless noise cancelling, re-engineered for a world that never stops.
        </p>
      </motion.div>

      {/* 15-40% Engineering Reveal */}
      <motion.div
        style={{ opacity: engOpacity, x: engX }}
        className="absolute left-6 md:left-24 top-1/2 -translate-y-1/2 max-w-sm md:max-w-md"
      >
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-transparent bg-clip-text bg-gradient-to-br from-white to-[#00D6FF]/80 mb-6 drop-shadow-xl">
          Precision-engineered <br /> for silence.
        </h2>
        <p className="text-base text-white/60 mb-5 leading-relaxed">
          Custom drivers, sealed acoustic chambers, and optimized airflow deliver studio-grade clarity.
        </p>
        <p className="text-base text-white/60 leading-relaxed">
          Every component is tuned for balance, power, and comfort—hour after hour.
        </p>
      </motion.div>

      {/* 40-65% Noise Cancelling */}
      <motion.div
        style={{ opacity: ncOpacity, x: ncX }}
        className="absolute right-6 md:right-24 top-1/2 -translate-y-1/2 max-w-sm md:max-w-md text-right flex flex-col items-end"
      >
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-6">
          Adaptive noise <br/> cancelling, redefined.
        </h2>
        <ul className="text-base text-white/60 space-y-4 leading-relaxed max-w-xs text-right">
          <li className="flex gap-3 justify-end items-start text-right">
            <span className="opacity-90">Multi-microphone array listens in every direction.</span>
          </li>
          <li className="flex gap-3 justify-end items-start text-right">
            <span className="opacity-90">Real-time noise analysis adjusts to your environment.</span>
          </li>
          <li className="flex gap-3 justify-end items-start text-right">
            <span className="opacity-90">Your music stays pure—planes, trains, and crowds fade away.</span>
          </li>
        </ul>
      </motion.div>

      {/* 65-85% Sound & Upscaling */}
      <motion.div
        style={{ opacity: soundOpacity, y: soundY }}
        className="absolute left-6 md:left-24 top-1/2 -translate-y-1/2 max-w-sm md:max-w-md"
      >
        <h2 className="text-3xl md:text-5xl font-bold tracking-tight text-white mb-6 pt-12">
          Immersive, <br /> lifelike sound.
        </h2>
        <p className="text-base text-white/60 mb-5 leading-relaxed">
          High-performance drivers unlock detail, depth, and texture in every track.
        </p>
        <p className="text-base text-white/60 leading-relaxed">
          AI-enhanced upscaling restores clarity to compressed audio, so every note feels alive.
        </p>
      </motion.div>

      {/* 85-100% CTA */}
      <motion.div
        style={{ opacity: ctaOpacity, y: ctaY }}
        className="absolute inset-0 flex flex-col items-center justify-end pb-[15vh] text-center pointer-events-auto"
      >
        <h2 className="text-4xl md:text-6xl font-bold tracking-tight mb-5 flex flex-wrap justify-center gap-3 drop-shadow-2xl text-white">
          <span>Hear everything.</span>
          <span className="text-transparent bg-clip-text bg-gradient-to-r from-white/30 to-white/10">
             Feel nothing else.
          </span>
        </h2>
        <p className="text-xl text-white/70 mb-12 font-medium tracking-wide">
          WH-1000XM6. Designed for focus, crafted for comfort.
        </p>
        <div className="flex flex-col sm:flex-row gap-8 items-center">
          <button className="bg-white text-[#050505] px-8 py-3.5 rounded-full font-semibold hover:bg-gray-200 transition-all shadow-[0_0_20px_rgba(255,255,255,0.2)] hover:shadow-[0_0_35px_rgba(255,255,255,0.5)] active:scale-95">
            Experience WH-1000XM6
          </button>
          <a href="#" className="text-white/60 hover:text-white transition-colors underline underline-offset-[6px] text-sm tracking-widest font-medium uppercase">
            See full specs
          </a>
        </div>
      </motion.div>
    </div>
  );
}
