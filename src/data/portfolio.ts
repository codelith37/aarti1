export const TOTAL_FRAMES = 67;

export function getFramePath(index: number): string {
  const clamped = Math.max(0, Math.min(TOTAL_FRAMES - 1, index));
  const padded = String(clamped).padStart(2, "0");
  return `/sequence/frame_${padded}_delay-0.067s.png`;
}

export interface ProjectCaseStudy {
  id: string;
  index: string;
  title: string;
  category: "WebGL" | "Systems" | "Audio" | "Interface";
  year: string;
  tagline: string;
  description: string;
  role: string;
  metrics: { label: string; value: string }[];
  stack: string[];
  image: string;
  accentHex: string;
  highlights: string[];
}

export const PROJECTS: ProjectCaseStudy[] = [
  {
    id: "aether-spatial-engine",
    index: "01",
    title: "Aether Spatial Engine",
    category: "WebGL",
    year: "2026",
    tagline: "Volumetric glass refraction & scroll-choreographed GPU storytelling.",
    description:
      "A custom WebGL2 rendering pipeline built for spatial product launches. Engineered custom ray-marched caustic shaders, adaptive DPR scaling, and zero-stall asset streaming that holds a locked 120fps across desktop and mobile Safari.",
    role: "Lead Creative Technologist",
    metrics: [
      { label: "Frame Budget", value: "4.2 ms" },
      { label: "Lighthouse", value: "100 / 100" },
    ],
    stack: ["Next.js", "WebGL2", "GLSL", "Framer Motion", "TypeScript"],
    image: "/projects/project-1.jpg",
    accentHex: "#f97316",
    highlights: [
      "Custom signed-distance-field refraction shaders compiled with zero runtime frame drops.",
      "Deterministic timeline scrubbing synchronized between DOM typography and GPU uniforms.",
      "Progressive texture mip-streaming reducing initial payload by 68%.",
    ],
  },
  {
    id: "kinetix-design-system",
    index: "02",
    title: "Kinetix Design System",
    category: "Systems",
    year: "2026",
    tagline: "Spring-physics component primitives & multi-brand token architecture.",
    description:
      "Architected a motion-first React component library unifying 48 accessible primitives with calibrated spring physics, glassmorphic surface tokens, and automated visual regression gates.",
    role: "Design Systems Architect",
    metrics: [
      { label: "Components", value: "48 Core" },
      { label: "Bundle Gzip", value: "14.8 kB" },
    ],
    stack: ["React 18", "Tailwind CSS", "Framer Motion", "Radix UI", "Tokens"],
    image: "/projects/project-2.jpg",
    accentHex: "#38bdf8",
    highlights: [
      "Unified spring physics curve dictionary ensuring consistent tactile feedback across surfaces.",
      "Zero-runtime CSS variable theme switching supporting obsidian and high-contrast modes.",
      "WCAG AAA keyboard and reduced-motion accessibility built into every primitive.",
    ],
  },
  {
    id: "solstice-audio-synthesis",
    index: "03",
    title: "Solstice Audio Synthesis",
    category: "Audio",
    year: "2025",
    tagline: "Browser-native granular synthesizer & real-time Canvas harmonic visualizer.",
    description:
      "An expressive WebAudio workstation running custom AudioWorklet DSP nodes paired with a 60fps HTML5 Canvas waveform field. Responds instantaneously to pointer velocity, MIDI input, and ambient harmonic resonance.",
    role: "Creative Developer & DSP",
    metrics: [
      { label: "Audio Latency", value: "< 6 ms" },
      { label: "Render Engine", value: "2D Canvas" },
    ],
    stack: ["WebAudio API", "AudioWorklet", "HTML5 Canvas", "TypeScript", "Next.js"],
    image: "/projects/project-3.jpg",
    accentHex: "#fb923c",
    highlights: [
      "Off-main-thread AudioWorklet DSP engine driving lock-free ring-buffer visualization.",
      "Sub-pixel silk parametric spline renderer running smoothly on mobile devices.",
      "Gesture-driven spatial filter matrix with tactile inertia.",
    ],
  },
  {
    id: "chronos-telemetry-os",
    index: "04",
    title: "Chronos Telemetry OS",
    category: "Interface",
    year: "2025",
    tagline: "High-density orbital telemetry console & sub-millisecond canvas HUD.",
    description:
      "Designed and engineered a mission-critical dark-room telemetry cockpit rendering 100k+ live data points per second on layered HTML5 Canvases with crisp glassmorphic inspection overlays.",
    role: "Principal Frontend Engineer",
    metrics: [
      { label: "Throughput", value: "120k pts/s" },
      { label: "Cold Boot", value: "0.4 s" },
    ],
    stack: ["TypeScript", "Canvas 2D", "WebSockets", "Tailwind CSS", "Next.js"],
    image: "/projects/project-4.jpg",
    accentHex: "#60a5fa",
    highlights: [
      "Dual-canvas dirty-rect compositing layer separating static grids from live telemetry vectors.",
      "Command-palette keyboard workflow enabling zero-mouse anomaly triage.",
      "Strict dark-room contrast calibration eliminating eye fatigue in 24/7 operations.",
    ],
  },
];

export const CRAFT_PILLARS = [
  {
    number: "01",
    title: "60fps Canvas & WebGL",
    description:
      "Hardware-accelerated rendering pipelines, Retina DPR scaling, and zero-flash frame preloading.",
  },
  {
    number: "02",
    title: "Choreographed Motion",
    description:
      "Scroll-linked timelines, spring physics, and parallax depth tuned to feel weightless and intentional.",
  },
  {
    number: "03",
    title: "Systems Engineering",
    description:
      "Strict TypeScript architecture, accessible semantic markup, and production-grade performance budgets.",
  },
];
