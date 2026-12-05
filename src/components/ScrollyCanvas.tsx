"use client";

import React, { useCallback, useEffect, useRef, useState } from "react";
import { MotionValue, useMotionValueEvent, useScroll } from "framer-motion";
import { TOTAL_FRAMES, getFramePath } from "@/data/portfolio";

interface ScrollyCanvasProps {
  children?: (scrollYProgress: MotionValue<number>, currentFrame: number) => React.ReactNode;
}

/**
 * Draws an image onto a 2D canvas using CSS `object-fit: cover` geometry.
 * Biases vertical framing slightly above center (0.42) on wide viewports so
 * portrait subjects remain cleanly framed across ultrawide and desktop screens.
 */
function drawCoverImage(
  ctx: CanvasRenderingContext2D,
  img: HTMLImageElement,
  canvasWidth: number,
  canvasHeight: number
) {
  if (!img.complete || img.naturalWidth === 0 || img.naturalHeight === 0) return;

  const imgAspect = img.naturalWidth / img.naturalHeight;
  const canvasAspect = canvasWidth / canvasHeight;

  let drawWidth: number;
  let drawHeight: number;
  let offsetX: number;
  let offsetY: number;

  if (canvasAspect > imgAspect) {
    drawWidth = canvasWidth;
    drawHeight = canvasWidth / imgAspect;
    offsetX = 0;
    offsetY = (canvasHeight - drawHeight) * 0.42;
  } else {
    drawHeight = canvasHeight;
    drawWidth = canvasHeight * imgAspect;
    offsetX = (canvasWidth - drawWidth) * 0.5;
    offsetY = 0;
  }

  ctx.clearRect(0, 0, canvasWidth, canvasHeight);
  ctx.drawImage(img, offsetX, offsetY, drawWidth, drawHeight);
}

export default function ScrollyCanvas({ children }: ScrollyCanvasProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const imagesRef = useRef<(HTMLImageElement | null)[]>(
    Array.from({ length: TOTAL_FRAMES }, () => null)
  );
  const currentFrameRef = useRef<number>(0);
  const rafRef = useRef<number | null>(null);
  const sizeRef = useRef<{ width: number; height: number; dpr: number }>({
    width: 0,
    height: 0,
    dpr: 1,
  });

  const [loadedCount, setLoadedCount] = useState(0);
  const [activeFrame, setActiveFrame] = useState(0);

  const { scrollYProgress } = useScroll({
    target: containerRef,
    offset: ["start start", "end end"],
  });

  const renderFrame = useCallback((frameIndex: number) => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const { width, height, dpr } = sizeRef.current;
    if (width === 0 || height === 0) return;

    let img = imagesRef.current[frameIndex];
    // Fallback to nearest already-loaded frame so fast scrubbing never flashes blank
    if (!img || !img.complete || img.naturalWidth === 0) {
      for (let offset = 1; offset < TOTAL_FRAMES; offset++) {
        const lower = imagesRef.current[frameIndex - offset];
        if (lower && lower.complete && lower.naturalWidth > 0) {
          img = lower;
          break;
        }
        const upper = imagesRef.current[frameIndex + offset];
        if (upper && upper.complete && upper.naturalWidth > 0) {
          img = upper;
          break;
        }
      }
    }

    if (!img) return;

    ctx.save();
    ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    ctx.imageSmoothingEnabled = true;
    ctx.imageSmoothingQuality = "high";
    drawCoverImage(ctx, img, width, height);
    ctx.restore();
  }, []);

  // Size canvas cleanly to match container & devicePixelRatio
  const syncCanvasSize = useCallback(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const width = window.innerWidth;
    const height = window.innerHeight;
    const dpr = Math.min(window.devicePixelRatio || 1, 2);

    sizeRef.current = { width, height, dpr };
    canvas.width = Math.floor(width * dpr);
    canvas.height = Math.floor(height * dpr);
    canvas.style.width = `${width}px`;
    canvas.style.height = `${height}px`;

    renderFrame(currentFrameRef.current);
  }, [renderFrame]);

  // Preload all 67 sequence frames in useEffect to avoid scroll flickering
  useEffect(() => {
    let cancelled = false;
    let completed = 0;

    syncCanvasSize();
    window.addEventListener("resize", syncCanvasSize, { passive: true });

    const loadFrame = (index: number) => {
      const img = new Image();
      img.decoding = "async";
      img.src = getFramePath(index);

      const handleReady = () => {
        if (cancelled) return;
        imagesRef.current[index] = img;
        completed += 1;
        setLoadedCount(completed);

        // Immediately paint frame 0 (or currently visible frame) once ready
        if (index === currentFrameRef.current || (index === 0 && currentFrameRef.current === 0)) {
          renderFrame(currentFrameRef.current);
        }
      };

      img.onload = handleReady;
      img.onerror = () => {
        if (cancelled) return;
        completed += 1;
        setLoadedCount(completed);
      };
    };

    // Prioritize frame 0 first, then load the remaining sequence frames
    loadFrame(0);
    for (let i = 1; i < TOTAL_FRAMES; i++) {
      loadFrame(i);
    }

    return () => {
      cancelled = true;
      window.removeEventListener("resize", syncCanvasSize);
      if (rafRef.current !== null) {
        cancelAnimationFrame(rafRef.current);
      }
    };
  }, [renderFrame, syncCanvasSize]);

  // Map scroll progress (0 -> 1) to frame index (0 -> TOTAL_FRAMES - 1)
  useMotionValueEvent(scrollYProgress, "change", (latest) => {
    const nextIndex = Math.min(
      TOTAL_FRAMES - 1,
      Math.max(0, Math.round(latest * (TOTAL_FRAMES - 1)))
    );

    if (nextIndex === currentFrameRef.current) return;
    currentFrameRef.current = nextIndex;
    setActiveFrame(nextIndex);

    if (rafRef.current !== null) {
      cancelAnimationFrame(rafRef.current);
    }
    rafRef.current = requestAnimationFrame(() => {
      renderFrame(nextIndex);
      rafRef.current = null;
    });
  });

  const loadProgress = Math.round((loadedCount / TOTAL_FRAMES) * 100);
  const isFullyLoaded = loadedCount >= TOTAL_FRAMES;

  return (
    <section
      ref={containerRef}
      aria-label="Interactive scrollytelling showcase"
      className="relative h-[500vh] w-full bg-[#121212]"
    >
      <div className="sticky top-0 h-screen w-full overflow-hidden bg-[#121212]">
        {/* Sequence Canvas */}
        <canvas
          ref={canvasRef}
          className="block h-full w-full select-none bg-[#121212]"
        />

        {/* Atmospheric editorial vignettes for contrast and seamless #121212 blending */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_32%,rgba(10,10,12,0.58)_100%)]"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 top-0 h-32 bg-gradient-to-b from-[#121212]/70 to-transparent"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#121212] via-[#121212]/55 to-transparent"
        />

        {/* Subtle non-blocking preload hairline until all 67 frames are cached */}
        {!isFullyLoaded && (
          <div
            aria-live="polite"
            className="pointer-events-none fixed bottom-6 right-6 z-30 flex items-center gap-2.5 rounded-full border border-white/10 bg-[#121212]/80 px-3.5 py-1.5 font-mono text-[11px] tracking-wider text-zinc-300 backdrop-blur-md"
          >
            <span className="h-1.5 w-1.5 animate-pulse rounded-full bg-amber-400" />
            <span>BUFFERING {loadProgress}%</span>
          </div>
        )}

        {/* Parallax Overlay Layer */}
        {children?.(scrollYProgress, activeFrame)}
      </div>
    </section>
  );
}
