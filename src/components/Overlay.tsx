"use client";

import React from "react";
import { motion, MotionValue, useTransform } from "framer-motion";
import { ArrowDown } from "lucide-react";
import { TOTAL_FRAMES } from "@/data/portfolio";

interface OverlayProps {
  scrollYProgress: MotionValue<number>;
  currentFrame: number;
}

export default function Overlay({ scrollYProgress, currentFrame }: OverlayProps) {
  // Section 1 (0% scroll): Center — visible immediately on load, glides up and fades by ~24%
  const s1Opacity = useTransform(scrollYProgress, [0, 0.12, 0.23], [1, 1, 0]);
  const s1Y = useTransform(scrollYProgress, [0, 0.23], [0, -90]);
  const s1Scale = useTransform(scrollYProgress, [0, 0.23], [1, 0.96]);

  // Section 2 (30% scroll): Left aligned — enters around 18%, peaks 28-40%, exits 50%
  const s2Opacity = useTransform(scrollYProgress, [0.17, 0.27, 0.4, 0.5], [0, 1, 1, 0]);
  const s2Y = useTransform(scrollYProgress, [0.17, 0.5], [70, -75]);

  // Section 3 (60% scroll): Right aligned — enters around 49%, peaks 59-74%, exits 88%
  const s3Opacity = useTransform(scrollYProgress, [0.49, 0.59, 0.74, 0.88], [0, 1, 1, 0]);
  const s3Y = useTransform(scrollYProgress, [0.49, 0.88], [75, -65]);

  // Scroll cue fades away right after scrolling begins
  const cueOpacity = useTransform(scrollYProgress, [0, 0.08], [1, 0]);
  // Progress bar scale
  const progressWidth = useTransform(scrollYProgress, [0, 1], ["0%", "100%"]);

  const formattedFrame = String(currentFrame + 1).padStart(2, "0");

  return (
    <div className="pointer-events-none absolute inset-0 z-10 flex flex-col justify-between">
      {/* Top subtle sequence progress hairline */}
      <div className="fixed inset-x-0 top-0 z-30 h-[2px] bg-white/[0.04]">
        <motion.div
          style={{ width: progressWidth }}
          className="h-full bg-gradient-to-r from-amber-500 via-orange-400 to-sky-400"
        />
      </div>

      {/* SECTION 1 (0% scroll) — Center */}
      <motion.div
        style={{ opacity: s1Opacity, y: s1Y, scale: s1Scale }}
        className="absolute inset-0 flex flex-col items-center justify-center px-6 text-center"
      >
        <div className="mb-5 inline-flex items-center gap-2 rounded-full border border-white/15 bg-black/35 px-4 py-1.5 backdrop-blur-md">
          <span className="h-1.5 w-1.5 rounded-full bg-amber-400 shadow-[0_0_10px_#fb923c]" />
          <span className="font-mono text-[11px] uppercase tracking-[0.22em] text-zinc-200">
            Interactive Portfolio · 2026
          </span>
        </div>

        <h1 className="max-w-4xl text-balance text-5xl font-semibold tracking-[-0.04em] text-white drop-shadow-[0_12px_36px_rgba(0,0,0,0.75)] sm:text-7xl md:text-8xl">
          CodeLith.
          <span className="mt-1 block bg-gradient-to-r from-white via-zinc-200 to-amber-200/90 bg-clip-text font-normal text-transparent">
            Creative Developer.
          </span>
        </h1>

        <p className="mt-6 max-w-lg text-pretty text-sm leading-relaxed text-zinc-300/90 drop-shadow-[0_2px_12px_rgba(0,0,0,0.85)] sm:text-base">
          Crafting high-frame-rate web experiences where tactile motion meets engineering precision.
        </p>
      </motion.div>

      {/* SECTION 2 (30% scroll) — Left Aligned */}
      <motion.div
        style={{ opacity: s2Opacity, y: s2Y }}
        className="absolute inset-0 flex items-center px-6 sm:px-12 md:px-20 lg:px-28"
      >
        <div className="max-w-xl rounded-3xl border border-white/[0.08] bg-black/35 p-7 backdrop-blur-md sm:p-9">
          <div className="mb-4 flex items-center gap-3">
            <span className="font-mono text-xs tracking-[0.2em] text-amber-400">01 / CRAFT</span>
            <span className="h-px w-10 bg-white/20" />
          </div>
          <h2 className="text-balance text-3xl font-semibold tracking-[-0.03em] text-white sm:text-5xl md:text-6xl">
            I build digital experiences.
          </h2>
          <p className="mt-4 text-pretty text-sm leading-relaxed text-zinc-300 sm:text-base">
            From frame-accurate canvas storytelling to responsive WebGL shaders, every interaction is
            engineered for fluid 60fps immersion across desktop and mobile.
          </p>
        </div>
      </motion.div>

      {/* SECTION 3 (60% scroll) — Right Aligned */}
      <motion.div
        style={{ opacity: s3Opacity, y: s3Y }}
        className="absolute inset-0 flex items-center justify-end px-6 sm:px-12 md:px-20 lg:px-28"
      >
        <div className="max-w-xl rounded-3xl border border-white/[0.08] bg-black/35 p-7 text-right backdrop-blur-md sm:p-9">
          <div className="mb-4 flex items-center justify-end gap-3">
            <span className="h-px w-10 bg-white/20" />
            <span className="font-mono text-xs tracking-[0.2em] text-sky-400">02 / ETHOS</span>
          </div>
          <h2 className="text-balance text-3xl font-semibold tracking-[-0.03em] text-white sm:text-5xl md:text-6xl">
            Bridging design and engineering.
          </h2>
          <p className="mt-4 text-pretty text-sm leading-relaxed text-zinc-300 sm:text-base">
            Typography, lighting, and spring physics treated as first-class code—turning complex
            architectures into effortless human interfaces.
          </p>
        </div>
      </motion.div>

      {/* Bottom HUD: Scroll Cue (0%) + Frame Telemetry */}
      <div className="absolute inset-x-0 bottom-8 flex items-end justify-between px-6 sm:px-12">
        <div className="hidden items-center gap-3 font-mono text-[11px] tracking-[0.18em] text-zinc-400 sm:flex">
          <span className="text-zinc-200">SEQ</span>
          <span>
            {formattedFrame} / {TOTAL_FRAMES}
          </span>
        </div>

        <motion.div
          style={{ opacity: cueOpacity }}
          className="mx-auto flex flex-col items-center gap-2 sm:mx-0"
        >
          <span className="font-mono text-[10px] uppercase tracking-[0.24em] text-zinc-300">
            Scroll to scrub
          </span>
          <motion.div
            animate={{ y: [0, 6, 0] }}
            transition={{ duration: 1.8, repeat: Infinity, ease: "easeInOut" }}
            className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-zinc-200 backdrop-blur-md"
          >
            <ArrowDown className="h-3.5 w-3.5" />
          </motion.div>
        </motion.div>

        <div className="hidden font-mono text-[11px] tracking-[0.18em] text-zinc-400 sm:block">
          CANVAS 2D · COVER
        </div>
      </div>
    </div>
  );
}
