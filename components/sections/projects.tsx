"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { ArrowRight, Github, ExternalLink, FileText } from "lucide-react";
import { projects } from "@/content/data";

/* ── Alternating light / dark card themes ───────────────── */
const cardThemes = [
  {
    bg: "bg-[#1a1612]",
    text: "text-[#F5F0E8]",
    sub: "text-[#B8955A]",
    border: "border-[#F5F0E8]/8",
    hoverBorder: "group-hover:border-[#B8955A]/50",
    tagColor: "text-[#B8955A]/70",
    btnBorder: "border-[#F5F0E8]/20 text-[#F5F0E8]/60 hover:border-[#B8955A] hover:text-[#B8955A]",
  },
  {
    bg: "bg-[#F5F0E8]",
    text: "text-[#1a1612]",
    sub: "text-[#8B6B3A]",
    border: "border-[#1a1612]/10",
    hoverBorder: "group-hover:border-[#8B6B3A]/50",
    tagColor: "text-[#8B6B3A]/70",
    btnBorder: "border-[#1a1612]/20 text-[#1a1612]/50 hover:border-[#8B6B3A] hover:text-[#8B6B3A]",
  },
  {
    bg: "bg-[#1f1a10]",
    text: "text-[#F5F0E8]",
    sub: "text-[#B8955A]",
    border: "border-[#F5F0E8]/8",
    hoverBorder: "group-hover:border-[#B8955A]/50",
    tagColor: "text-[#B8955A]/70",
    btnBorder: "border-[#F5F0E8]/20 text-[#F5F0E8]/60 hover:border-[#B8955A] hover:text-[#B8955A]",
  },
];

/* ── Decorative graphic per card ────────────────────────── */
function CardVisual({ index, theme }: { index: number; theme: (typeof cardThemes)[0] }) {
  const visuals = [
    /* LLM / RAG assistant */
    <div key="0" className="relative flex h-full w-full flex-col justify-end p-5">
      {/* Grid lines */}
      <div className="pointer-events-none absolute inset-0 opacity-[0.07]">
        {[...Array(5)].map((_, i) => (
          <div key={i} className="absolute left-0 right-0 border-t border-current" style={{ top: `${i * 22}%` }} />
        ))}
        {[...Array(4)].map((_, i) => (
          <div key={i} className="absolute bottom-0 top-0 border-l border-current" style={{ left: `${i * 30}%` }} />
        ))}
      </div>
      {/* Top chrome bar */}
      <div className="absolute left-4 right-4 top-4 flex items-center gap-1.5">
        <div className="h-2 w-2 rounded-full bg-[#B8955A]/50" />
        <div className="h-2 w-2 rounded-full bg-[#B8955A]/30" />
        <div className="h-2 w-2 rounded-full bg-[#B8955A]/20" />
        <div className="ml-auto h-1 w-16 rounded-full bg-current opacity-10" />
      </div>
      <p
        className={`magazine-title relative text-5xl font-black leading-[0.88] tracking-tight ${theme.text}`}
        style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
      >
        AI
        <br />ASSIST
      </p>
      <span className="mt-3 inline-block self-start bg-[#B8955A] px-2 py-0.5 font-mono text-[9px] uppercase tracking-widest text-[#1a1612]">
        LLM · RAG
      </span>
    </div>,

    /* ML price predictor */
    <div key="1" className="flex h-full w-full flex-col justify-between p-5">
      <div className="flex w-full items-start justify-between">
        <div className="space-y-1">
          <div className="h-1 w-10 rounded-full bg-current opacity-20" />
          <div className="h-1 w-6 rounded-full bg-current opacity-15" />
        </div>
        <div className={`h-8 w-8 rounded-full border-2 ${theme.sub === "text-[#8B6B3A]" ? "border-[#8B6B3A]" : "border-[#B8955A]"} opacity-30`} />
      </div>
      <div>
        <p className={`font-mono text-[10px] uppercase tracking-[0.25em] ${theme.sub} mb-2`}>
          ML Pipeline
        </p>
        <p
          className={`magazine-title text-3xl font-bold leading-tight ${theme.text}`}
          style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
        >
          Predict
          <br />
          <span className={theme.sub}>&amp; Classify</span>
        </p>
        <div className={`mt-3 h-px w-12 ${theme.sub === "text-[#8B6B3A]" ? "bg-[#8B6B3A]" : "bg-[#B8955A]"}`} />
      </div>
      <div className={`font-mono text-[9px] uppercase tracking-widest ${theme.sub} opacity-60`}>
        Scikit-learn · Python
      </div>
    </div>,

    /* Amharic NLP extractor */
    <div key="2" className="relative flex h-full w-full items-center justify-center overflow-hidden">
      {/* Concentric rings */}
      <div className="absolute h-40 w-40 rounded-full border border-current opacity-[0.07]" />
      <div className="absolute h-28 w-28 rounded-full border border-current opacity-[0.07]" />
      <div className="absolute h-16 w-16 rounded-full border border-current opacity-[0.07]" />
      {/* Top bar */}
      <div className="absolute left-4 right-4 top-4 flex items-center justify-between">
        <div className="h-1 w-8 rounded-full bg-current opacity-15" />
        <div className="font-mono text-[9px] uppercase tracking-widest opacity-30 text-current">NLP</div>
      </div>
      <div className="relative z-10 text-center">
        <p
          className={`magazine-title text-4xl font-black leading-[0.9] ${theme.text}`}
          style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
        >
          AMHARIC
          <br />
          <span className={theme.sub}>DATA</span>
          <br />
          EXTRACT
        </p>
      </div>
      <div className="absolute bottom-4 left-1/2 h-0.5 w-10 -translate-x-1/2 bg-[#B8955A]" />
    </div>,
  ];

  return visuals[index] ?? visuals[0];
}

export function Projects() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="projects"
      ref={ref}
      className="bg-[#141008] py-20 sm:py-28"
      aria-label="Selected projects"
    >
      <div className="mx-auto max-w-7xl px-6 sm:px-10">

        {/* ── Header row ───────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 12 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="flex items-center justify-between"
        >
          <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-[#B8955A]">
            Selected Works
          </p>
          <a
            href="https://github.com/MAHI134456"
            target="_blank"
            rel="noopener noreferrer"
            className="group flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.2em] text-[#F5F0E8]/40 transition-colors hover:text-[#B8955A]"
          >
            View All Works
            <ArrowRight className="h-3 w-3 transition-transform group-hover:translate-x-1" />
          </a>
        </motion.div>

        {/* ── Horizontal rule ──────────────────────────── */}
        <motion.div
          initial={{ scaleX: 0, originX: "0%" }}
          animate={inView ? { scaleX: 1 } : {}}
          transition={{ duration: 0.8, delay: 0.15 }}
          className="mt-4 h-px w-full bg-[#F5F0E8]/12"
        />

        {/* ── 3-column card grid ───────────────────────── */}
        <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-3">
          {projects.map((project, index) => {
            const theme = cardThemes[index % cardThemes.length];
            return (
              <motion.article
                key={project.slug}
                initial={{ opacity: 0, y: 28 }}
                animate={inView ? { opacity: 1, y: 0 } : {}}
                transition={{ duration: 0.55, delay: 0.2 + index * 0.12 }}
                className="group flex flex-col"
              >
                {/* Visual area */}
                <div
                  className={`relative aspect-[3/4] w-full overflow-hidden border transition-all duration-500 ${theme.bg} ${theme.border} ${theme.hoverBorder}`}
                >
                  <CardVisual index={index} theme={theme} />
                  {/* Hover shimmer */}
                  <div className="pointer-events-none absolute inset-0 bg-[#B8955A]/0 transition-all duration-500 group-hover:bg-[#B8955A]/4" />
                </div>

                {/* Label below card */}
                <div className="mt-3 border-t border-[#F5F0E8]/10 pt-3">
                  <h3
                    className="magazine-title text-sm font-bold uppercase leading-tight text-[#F5F0E8]"
                    style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
                  >
                    {project.title}
                  </h3>
                  <p className="mt-1.5 text-xs leading-relaxed text-[#F5F0E8]/40">
                    {project.summary}
                  </p>

                  {/* Tech tags */}
                  <div className="mt-2 flex flex-wrap gap-x-2 gap-y-1">
                    {project.tech.slice(0, 3).map((tag) => (
                      <span
                        key={tag}
                        className={`font-mono text-[9px] uppercase tracking-widest ${theme.tagColor}`}
                      >
                        {tag}
                      </span>
                    ))}
                  </div>

                  {/* Action links */}
                  <div className="mt-3 flex gap-2">
                    {project.github && (
                      <a
                        href={project.github}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`GitHub: ${project.title}`}
                        className={`inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider transition-colors ${theme.btnBorder}`}
                      >
                        <Github className="h-2.5 w-2.5" /> GitHub
                      </a>
                    )}
                    {project.demo && project.demo !== "#" && (
                      <a
                        href={project.demo}
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label={`Demo: ${project.title}`}
                        className={`inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider transition-colors ${theme.btnBorder}`}
                      >
                        <ExternalLink className="h-2.5 w-2.5" /> Demo
                      </a>
                    )}
                    {project.caseStudy && project.caseStudy !== "#" && (
                      <a
                        href={project.caseStudy}
                        aria-label={`Case study: ${project.title}`}
                        className={`inline-flex items-center gap-1.5 border px-2.5 py-1 font-mono text-[9px] uppercase tracking-wider transition-colors ${theme.btnBorder}`}
                      >
                        <FileText className="h-2.5 w-2.5" /> Case Study
                      </a>
                    )}
                  </div>
                </div>
              </motion.article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
