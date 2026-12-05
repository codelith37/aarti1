"use client";

import React, { useState } from "react";
import { Check, Copy, ArrowUpRight } from "lucide-react";

export default function Footer() {
  const [copied, setCopied] = useState(false);
  const email = "hello@codelith.dev";

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(email);
      setCopied(true);
      setTimeout(() => setCopied(false), 2200);
    } catch {
      // Clipboard may be unavailable in restricted contexts
    }
  };

  return (
    <footer
      id="contact"
      className="relative z-20 border-t border-white/[0.08] bg-[#121212] px-6 py-20 sm:px-10 md:px-16 lg:px-24"
    >
      <div className="mx-auto flex max-w-6xl flex-col justify-between gap-12 md:flex-row md:items-end">
        <div>
          <span className="font-mono text-xs uppercase tracking-[0.22em] text-amber-400">
            Available for Select Collaborations
          </span>
          <h2 className="mt-4 max-w-2xl text-balance text-3xl font-semibold tracking-[-0.03em] text-white sm:text-5xl">
            Let&apos;s build something memorable together.
          </h2>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={`mailto:${email}`}
              className="inline-flex items-center gap-2 rounded-full bg-white px-6 py-3 text-sm font-medium text-[#121212] transition-transform duration-300 hover:scale-[1.02]"
            >
              <span>Start a Conversation</span>
              <ArrowUpRight className="h-4 w-4" />
            </a>

            <button
              type="button"
              onClick={copyEmail}
              className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-5 py-3 font-mono text-xs text-zinc-200 backdrop-blur-md transition hover:border-white/30 hover:bg-white/[0.08]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-emerald-400" />
                  <span>Copied {email}</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-zinc-400" />
                  <span>{email}</span>
                </>
              )}
            </button>
          </div>
        </div>

        <div className="flex flex-col gap-3 text-sm text-zinc-400 md:items-end">
          <div className="flex items-center gap-6 font-mono text-xs uppercase tracking-wider">
            <a href="https://github.com" target="_blank" rel="noreferrer" className="hover:text-white">
              GitHub
            </a>
            <a href="https://x.com" target="_blank" rel="noreferrer" className="hover:text-white">
              X / Twitter
            </a>
            <a href="https://linkedin.com" target="_blank" rel="noreferrer" className="hover:text-white">
              LinkedIn
            </a>
          </div>
          <p className="font-mono text-xs text-zinc-500">
            © 2026 CodeLith · Crafted with Next.js 14 &amp; Canvas 2D
          </p>
        </div>
      </div>
    </footer>
  );
}
