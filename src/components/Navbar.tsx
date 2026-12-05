"use client";

import React from "react";
import { motion } from "framer-motion";
import { ArrowUpRight } from "lucide-react";

export default function Navbar() {
  return (
    <motion.header
      initial={{ opacity: 0, y: -16 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.7, ease: [0.22, 1, 0.36, 1] }}
      className="fixed inset-x-0 top-4 z-40 mx-auto flex max-w-6xl items-center justify-between px-4 sm:px-6"
    >
      <nav
        aria-label="Primary navigation"
        className="flex w-full items-center justify-between rounded-full border border-white/[0.08] bg-[#121212]/65 px-4 py-2.5 shadow-[0_8px_32px_rgba(0,0,0,0.45)] backdrop-blur-xl sm:px-6"
      >
        <a
          href="#"
          className="group flex items-center gap-2.5 text-sm font-medium tracking-tight text-white"
        >
          <span className="relative flex h-2.5 w-2.5 items-center justify-center">
            <span className="absolute inline-flex h-full w-full animate-ping rounded-full bg-amber-400 opacity-40" />
            <span className="relative inline-flex h-2 w-2 rounded-full bg-amber-400" />
          </span>
          <span className="font-semibold tracking-[-0.02em]">CodeLith</span>
        </a>

        <div className="hidden items-center gap-7 text-xs font-medium tracking-wide text-zinc-400 sm:flex">
          <a href="#work" className="transition-colors hover:text-white">
            Work
          </a>
          <a href="#craft" className="transition-colors hover:text-white">
            Craft
          </a>
          <a href="#contact" className="transition-colors hover:text-white">
            Contact
          </a>
        </div>

        <a
          href="#contact"
          className="group inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/[0.06] px-3.5 py-1.5 text-xs font-medium text-zinc-100 transition-all hover:border-amber-400/50 hover:bg-amber-500/15 hover:text-white"
        >
          <span>Let&apos;s Talk</span>
          <ArrowUpRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-0.5 group-hover:-translate-y-0.5" />
        </a>
      </nav>
    </motion.header>
  );
}
