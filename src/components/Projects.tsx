"use client";

import React, { useState } from "react";
import Image from "next/image";
import { AnimatePresence, motion } from "framer-motion";
import { ArrowUpRight, Layers, Sparkles, X } from "lucide-react";
import { CRAFT_PILLARS, PROJECTS, ProjectCaseStudy } from "@/data/portfolio";

type FilterCategory = "All" | ProjectCaseStudy["category"];

const CATEGORIES: FilterCategory[] = ["All", "WebGL", "Systems", "Audio", "Interface"];

function ProjectCard({
  project,
  index,
  onSelect,
}: {
  project: ProjectCaseStudy;
  index: number;
  onSelect: (project: ProjectCaseStudy) => void;
}) {
  const [coords, setCoords] = useState({ x: 50, y: 50 });

  const handleMouseMove = (e: React.MouseEvent<HTMLElement>) => {
    const rect = e.currentTarget.getBoundingClientRect();
    const x = ((e.clientX - rect.left) / rect.width) * 100;
    const y = ((e.clientY - rect.top) / rect.height) * 100;
    setCoords({ x, y });
  };

  return (
    <motion.article
      layout
      initial={{ opacity: 0, y: 36 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, amount: 0.2 }}
      transition={{
        duration: 0.65,
        delay: index * 0.08,
        ease: [0.22, 1, 0.36, 1],
      }}
      onMouseMove={handleMouseMove}
      onClick={() => onSelect(project)}
      role="button"
      tabIndex={0}
      onKeyDown={(e) => {
        if (e.key === "Enter" || e.key === " ") {
          e.preventDefault();
          onSelect(project);
        }
      }}
      aria-label={`Inspect ${project.title} case study`}
      className="group relative flex cursor-pointer flex-col overflow-hidden rounded-3xl border border-white/[0.08] bg-white/[0.025] p-5 backdrop-blur-xl transition-all duration-500 hover:border-white/20 hover:bg-white/[0.045] focus:outline-none focus-visible:ring-2 focus-visible:ring-amber-400/70 sm:p-6"
    >
      {/* Dynamic cursor-tracking glass glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 opacity-0 transition-opacity duration-500 group-hover:opacity-100"
        style={{
          background: `radial-gradient(520px circle at ${coords.x}% ${coords.y}%, rgba(249, 115, 22, 0.14), rgba(29, 78, 216, 0.06) 40%, transparent 70%)`,
        }}
      />

      {/* Top metadata bar */}
      <div className="relative z-10 mb-4 flex items-center justify-between text-xs">
        <div className="flex items-center gap-2.5">
          <span className="font-mono text-zinc-400">{project.index}</span>
          <span className="h-1 w-1 rounded-full bg-zinc-600" />
          <span className="rounded-full border border-white/10 bg-white/[0.04] px-2.5 py-0.5 font-mono text-[11px] text-zinc-300">
            {project.category}
          </span>
        </div>
        <span className="font-mono text-zinc-500">{project.year}</span>
      </div>

      {/* Case study visual */}
      <div className="relative z-10 mb-5 aspect-[16/10] w-full overflow-hidden rounded-2xl border border-white/[0.07] bg-[#0b0b0d]">
        <Image
          src={project.image}
          alt={project.title}
          fill
          sizes="(max-width: 768px) 100vw, 50vw"
          className="object-cover transition-transform duration-700 ease-out group-hover:scale-[1.04]"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#121212]/70 via-transparent to-transparent"
        />

        {/* Floating metric pill */}
        <div className="absolute bottom-3 left-3 flex items-center gap-2 rounded-full border border-white/10 bg-[#121212]/75 px-3 py-1 backdrop-blur-md">
          <span
            className="h-1.5 w-1.5 rounded-full"
            style={{ backgroundColor: project.accentHex }}
          />
          <span className="font-mono text-[10px] tracking-wider text-zinc-200">
            {project.metrics[0].label}: {project.metrics[0].value}
          </span>
        </div>

        {/* Hover action icon */}
        <div className="absolute right-3 top-3 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-black/50 text-white opacity-0 backdrop-blur-md transition-all duration-300 group-hover:translate-x-0 group-hover:opacity-100">
          <ArrowUpRight className="h-4 w-4" />
        </div>
      </div>

      {/* Card copy */}
      <div className="relative z-10 flex flex-1 flex-col justify-between">
        <div>
          <h3 className="text-xl font-semibold tracking-tight text-white transition-colors group-hover:text-amber-100 sm:text-2xl">
            {project.title}
          </h3>
          <p className="mt-2 text-sm leading-relaxed text-zinc-400">
            {project.tagline}
          </p>
        </div>

        <div className="mt-6 flex flex-wrap items-center gap-2 border-t border-white/[0.06] pt-4">
          {project.stack.slice(0, 4).map((tech) => (
            <span
              key={tech}
              className="rounded-md border border-white/[0.06] bg-white/[0.025] px-2.5 py-1 font-mono text-[11px] text-zinc-300"
            >
              {tech}
            </span>
          ))}
        </div>
      </div>
    </motion.article>
  );
}

export default function Projects() {
  const [activeCategory, setActiveCategory] = useState<FilterCategory>("All");
  const [selectedProject, setSelectedProject] = useState<ProjectCaseStudy | null>(null);

  const filteredProjects =
    activeCategory === "All"
      ? PROJECTS
      : PROJECTS.filter((item) => item.category === activeCategory);

  return (
    <section
      id="work"
      className="relative z-20 bg-[#121212] px-6 pb-28 pt-20 sm:px-10 md:px-16 lg:px-24"
    >
      {/* Subtle atmospheric top divider glow */}
      <div
        aria-hidden="true"
        className="pointer-events-none mx-auto mb-16 h-px max-w-6xl bg-gradient-to-r from-transparent via-white/15 to-transparent"
      />

      <div className="mx-auto max-w-6xl">
        {/* Section Header + Filter Pills */}
        <div className="flex flex-col justify-between gap-8 md:flex-row md:items-end">
          <div>
            <div className="mb-3 inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/[0.03] px-3.5 py-1 font-mono text-[11px] uppercase tracking-[0.2em] text-amber-300/90">
              <Sparkles className="h-3 w-3" />
              <span>Selected Case Studies</span>
            </div>
            <h2 className="text-4xl font-semibold tracking-[-0.03em] text-white sm:text-5xl md:text-6xl">
              Engineered to feel alive.
            </h2>
            <p className="mt-4 max-w-xl text-sm leading-relaxed text-zinc-400 sm:text-base">
              A curated archive of interactive systems, GPU experiments, and design architectures
              built for brands and products that refuse generic templates.
            </p>
          </div>

          <div
            role="tablist"
            aria-label="Filter projects by discipline"
            className="flex flex-wrap gap-2"
          >
            {CATEGORIES.map((category) => {
              const active = activeCategory === category;
              return (
                <button
                  key={category}
                  role="tab"
                  aria-selected={active}
                  onClick={() => setActiveCategory(category)}
                  className={`rounded-full border px-4 py-1.5 font-mono text-xs transition-all ${
                    active
                      ? "border-amber-400/50 bg-amber-500/15 text-amber-200 shadow-[0_0_24px_rgba(249,115,22,0.18)]"
                      : "border-white/10 bg-white/[0.02] text-zinc-400 hover:border-white/25 hover:text-white"
                  }`}
                >
                  {category}
                </button>
              );
            })}
          </div>
        </div>

        {/* Glass-morphism Case Study Grid */}
        <motion.div
          layout
          className="mt-12 grid grid-cols-1 gap-6 md:grid-cols-2 lg:gap-8"
        >
          {filteredProjects.map((project, idx) => (
            <ProjectCard
              key={project.id}
              project={project}
              index={idx}
              onSelect={setSelectedProject}
            />
          ))}
        </motion.div>

        {/* Engineering Craft Strip */}
        <div id="craft" className="mt-28">
          <div className="mb-10 flex items-center justify-between border-b border-white/[0.08] pb-5">
            <div className="flex items-center gap-2.5 font-mono text-xs uppercase tracking-[0.2em] text-zinc-400">
              <Layers className="h-3.5 w-3.5 text-sky-400" />
              <span>Technical Craft</span>
            </div>
            <span className="font-mono text-xs text-zinc-500">NEXT.JS 14 · CANVAS · MOTION</span>
          </div>

          <div className="grid grid-cols-1 gap-5 md:grid-cols-3">
            {CRAFT_PILLARS.map((pillar, i) => (
              <motion.div
                key={pillar.number}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, amount: 0.3 }}
                transition={{ duration: 0.55, delay: i * 0.08 }}
                className="rounded-2xl border border-white/[0.07] bg-white/[0.02] p-6 backdrop-blur-md"
              >
                <span className="font-mono text-xs text-amber-400/90">{pillar.number}</span>
                <h3 className="mt-3 text-lg font-medium tracking-tight text-white">
                  {pillar.title}
                </h3>
                <p className="mt-2 text-sm leading-relaxed text-zinc-400">
                  {pillar.description}
                </p>
              </motion.div>
            ))}
          </div>
        </div>
      </div>

      {/* Interactive Case Study Glass Modal */}
      <AnimatePresence>
        {selectedProject && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setSelectedProject(null)}
            className="fixed inset-0 z-50 flex items-center justify-center bg-black/75 p-4 backdrop-blur-md sm:p-6"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 18 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 12 }}
              transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
              onClick={(e) => e.stopPropagation()}
              role="dialog"
              aria-modal="true"
              aria-labelledby="modal-project-title"
              className="relative max-h-[90vh] w-full max-w-2xl overflow-y-auto rounded-3xl border border-white/15 bg-[#161619]/95 p-6 shadow-[0_24px_80px_rgba(0,0,0,0.75)] backdrop-blur-2xl sm:p-8"
            >
              <button
                onClick={() => setSelectedProject(null)}
                aria-label="Close case study"
                className="absolute right-5 top-5 flex h-9 w-9 items-center justify-center rounded-full border border-white/15 bg-white/[0.05] text-zinc-300 transition hover:bg-white/15 hover:text-white"
              >
                <X className="h-4 w-4" />
              </button>

              <div className="flex items-center gap-3 font-mono text-xs text-zinc-400">
                <span>CASE {selectedProject.index}</span>
                <span>·</span>
                <span>{selectedProject.category}</span>
                <span>·</span>
                <span>{selectedProject.year}</span>
              </div>

              <h3
                id="modal-project-title"
                className="mt-3 text-2xl font-semibold tracking-tight text-white sm:text-3xl"
              >
                {selectedProject.title}
              </h3>
              <p className="mt-1 font-mono text-xs text-amber-300/90">{selectedProject.role}</p>

              <div className="relative mt-5 aspect-[16/9] overflow-hidden rounded-2xl border border-white/10 bg-[#0b0b0d]">
                <Image
                  src={selectedProject.image}
                  alt={selectedProject.title}
                  fill
                  sizes="(max-width: 768px) 100vw, 672px"
                  className="object-cover"
                />
              </div>

              <p className="mt-6 text-sm leading-relaxed text-zinc-300 sm:text-base">
                {selectedProject.description}
              </p>

              <div className="mt-6 grid grid-cols-2 gap-3">
                {selectedProject.metrics.map((metric) => (
                  <div
                    key={metric.label}
                    className="rounded-2xl border border-white/[0.08] bg-white/[0.03] p-4"
                  >
                    <div className="font-mono text-[11px] uppercase tracking-wider text-zinc-400">
                      {metric.label}
                    </div>
                    <div className="mt-1 text-xl font-semibold text-white">{metric.value}</div>
                  </div>
                ))}
              </div>

              <div className="mt-6">
                <div className="font-mono text-[11px] uppercase tracking-[0.18em] text-zinc-400">
                  Architecture Highlights
                </div>
                <ul className="mt-3 space-y-2.5 text-sm text-zinc-300">
                  {selectedProject.highlights.map((item) => (
                    <li key={item} className="flex items-start gap-2.5">
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-amber-400" />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-6 flex flex-wrap gap-2 border-t border-white/10 pt-5">
                {selectedProject.stack.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-full border border-white/10 bg-white/[0.04] px-3 py-1 font-mono text-xs text-zinc-200"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </section>
  );
}
