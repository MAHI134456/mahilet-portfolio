"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { skillCategories } from "@/content/data";

export function Skills() {
  const ref = useRef<HTMLElement>(null);
  const inView = useInView(ref, { once: true, margin: "-80px" });

  return (
    <section
      id="skills"
      ref={ref}
      className="bg-[#F5F0E8] py-24 dark:bg-[#1c1710] sm:py-32"
      aria-label="Skills"
    >
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-10">

        {/* ── Header ───────────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          animate={inView ? { opacity: 1, y: 0 } : {}}
          transition={{ duration: 0.6 }}
          className="mb-20 text-center"
        >
          <p className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-[#8B6B3A] dark:text-[#B8955A]">
            Skills
          </p>
          <h2
            className="magazine-title text-3xl font-black leading-tight text-[#1a1208] dark:text-[#F5F0E8] sm:text-4xl lg:text-5xl"
            style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
          >
            A full-stack{" "}
            <span className="italic text-[#B8955A]">AI toolbox</span>
          </h2>
          <div className="mx-auto mt-5 h-px w-16 bg-[#B8955A]/40" />
          <p className="mx-auto mt-5 max-w-xl font-mono text-sm leading-relaxed text-[#1a1208]/45 dark:text-[#F5F0E8]/40">
            From Computer Engineering foundations to modern ML and LLM tooling — the stack I use to
            ship real AI products.
          </p>
        </motion.div>

        {/* ── Category rows ────────────────────────────── */}
        <div className="space-y-14">
          {skillCategories.map((category, catIdx) => (
            <motion.div
              key={category.title}
              initial={{ opacity: 0, y: 16 }}
              animate={inView ? { opacity: 1, y: 0 } : {}}
              transition={{ duration: 0.5, delay: 0.1 + catIdx * 0.07 }}
              className="grid grid-cols-[140px_1fr] gap-6 sm:grid-cols-[180px_1fr] lg:grid-cols-[220px_1fr]"
            >
              {/* Category label */}
              <div className="pt-0.5">
                <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.25em] text-[#B8955A]">
                  {category.title}
                </p>
                <div className="mt-2 h-px w-8 bg-[#B8955A]/40" />
              </div>

              {/* Skill chips */}
              <div className="flex flex-wrap gap-2">
                {category.skills.map((skill, si) => (
                  <motion.span
                    key={skill.name}
                    initial={{ opacity: 0, scale: 0.95 }}
                    animate={inView ? { opacity: 1, scale: 1 } : {}}
                    transition={{ duration: 0.3, delay: 0.15 + catIdx * 0.06 + si * 0.03 }}
                    className="inline-block border border-[#1a1208]/12 bg-white/60 px-3.5 py-1.5 font-mono text-xs text-[#1a1208]/70 transition-all duration-200 hover:border-[#B8955A]/50 hover:bg-[#B8955A]/8 hover:text-[#8B6B3A] dark:border-[#F5F0E8]/10 dark:bg-[#1a1612] dark:text-[#F5F0E8]/60 dark:hover:border-[#B8955A]/50 dark:hover:bg-[#B8955A]/10 dark:hover:text-[#B8955A]"
                  >
                    {skill.name}
                  </motion.span>
                ))}
              </div>
            </motion.div>
          ))}
        </div>

        {/* ── Bottom rule ──────────────────────────────── */}
        <motion.div
          initial={{ opacity: 0 }}
          animate={inView ? { opacity: 1 } : {}}
          transition={{ duration: 0.6, delay: 0.7 }}
          className="mt-20 h-px bg-[#1a1208]/8 dark:bg-[#F5F0E8]/8"
        />
      </div>
    </section>
  );
}
