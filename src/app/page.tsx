"use client";

import React from "react";
import Navbar from "@/components/Navbar";
import ScrollyCanvas from "@/components/ScrollyCanvas";
import Overlay from "@/components/Overlay";
import Projects from "@/components/Projects";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <main className="relative min-h-screen bg-[#121212] text-zinc-100">
      <Navbar />

      {/* 500vh Sticky Canvas Scroller + Parallax Text Overlay */}
      <ScrollyCanvas>
        {(scrollYProgress, currentFrame) => (
          <Overlay scrollYProgress={scrollYProgress} currentFrame={currentFrame} />
        )}
      </ScrollyCanvas>

      {/* Glass-morphism Case Study Grid & Craft Section */}
      <Projects />

      <Footer />
    </main>
  );
}
