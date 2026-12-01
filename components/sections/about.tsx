"use client";

import Image from "next/image";
import { motion } from "framer-motion";
import { GraduationCap, Cpu, Sparkles, Bot } from "lucide-react";

const highlights = [
  {
    icon: Cpu,
    title: "Electrical & Computer Engineering",
    description:
      "A BSc foundation in electrical and computer engineering shapes a systems-first approach to every AI project.",
  },
  {
    icon: GraduationCap,
    title: "MSc in Artificial Intelligence",
    description:
      "Currently pursuing graduate studies in AI at Addis Ababa University, deepening expertise in modern ML systems.",
  },
  {
    icon: Sparkles,
    title: "LLMs, RAG & Automation",
    description:
      "Focused on retrieval-augmented generation, large language model integration, and intelligent automation.",
  },
  {
    icon: Bot,
    title: "Vision, Robotics & Data",
    description:
      "Broad interests spanning computer vision, robotics, and data science — with an eye for real-world deployment.",
  },
];

export function About() {
  return (
    <section id="about" className="bg-[#141008] py-24 sm:py-32">
      <div className="mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-10">

        {/* ── Section heading ──────────────────────────── */}
        <motion.div
          initial={{ opacity: 0, y: 16 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-80px" }}
          transition={{ duration: 0.6 }}
          className="mb-16 text-center"
        >
          {/* Eyebrow */}
          <p className="mb-4 font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-[#B8955A]">
            About Me
          </p>
          {/* Title */}
          <h2
            className="magazine-title text-3xl font-black leading-tight text-[#F5F0E8] sm:text-4xl lg:text-5xl"
            style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
          >
            Engineering intelligent systems,{" "}
            <span className="italic text-[#B8955A]">end to end</span>
          </h2>
          {/* Thin rule */}
          <div className="mx-auto mt-5 h-px w-16 bg-[#B8955A]/50" />
          {/* Description */}
          <p className="mx-auto mt-5 max-w-xl font-mono text-sm leading-relaxed text-[#F5F0E8]/40">
            From circuits to language models — a path built on curiosity and rigorous problem
            solving.
          </p>
        </motion.div>

        {/* ── Two-column body ──────────────────────────── */}
        <div className="grid gap-12 lg:grid-cols-2 lg:items-start">

          {/* Left — photo + bio paragraphs */}
          <motion.div
            initial={{ opacity: 0, x: -24 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true, margin: "-80px" }}
            transition={{ duration: 0.6 }}
            className="space-y-6"
          >
            {/* Photo */}
            <div className="relative aspect-[4/3] w-full overflow-hidden">
              <Image
                src="/data/portfolio_img.jpg"
                alt="Mahilet Alemayehu"
                fill
                className="object-cover object-top"
              />
              <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#141008]/40 via-transparent to-transparent" />
            </div>

            <div className="space-y-5 text-sm leading-relaxed text-[#F5F0E8]/55 sm:text-base">
            <p>
              I&apos;m an{" "}
              <span className="text-[#B8955A]">Electrical &amp; Computer Engineer</span> turned
              AI/Machine Learning Engineer,{" "}
              <span className="text-[#B8955A]">
                currently pursuing an MSc in Artificial Intelligence
              </span>{" "}
              at Addis Ababa University. My engineering background gave me a systems-level way of{" "}
              <span className="text-[#B8955A]">thinking</span> — one that treats every model,{" "}
              <span className="text-[#B8955A]">pipeline</span>, and{" "}
              <span className="text-[#B8955A]">interface</span> as part of a larger, dependable
              whole.
            </p>
            <p>
              I&apos;m passionate about solving{" "}
              <span className="text-[#B8955A]">real-world problems</span> with AI: building
              systems that{" "}
              <span className="text-[#B8955A]">understand language</span>,{" "}
              <span className="text-[#B8955A]">see the world</span>, and act on it{" "}
              <span className="text-[#B8955A]">reliably</span>. My work spans{" "}
              <span className="text-[#B8955A]">large language models</span>,{" "}
              <span className="text-[#B8955A]">retrieval-augmented generation</span>,{" "}
              <span className="text-[#B8955A]">computer vision</span>, automation, and robotics,
              always with production readiness in mind.
            </p>
            <p>
              Outside of core AI work, I care deeply about{" "}
              <span className="text-[#B8955A]">data science practices</span> that hold up under
              real conditions — clean{" "}
              <span className="text-[#B8955A]">pipelines</span>, thoughtful{" "}
              <span className="text-[#B8955A]">evaluation</span>, and systems that degrade
              gracefully rather than fail{" "}
              <span className="text-[#B8955A]">silently</span>.
            </p>
          </div>
          </motion.div>

          {/* Right — 4 highlight cards */}
          <div className="grid gap-4 sm:grid-cols-2">
            {highlights.map((item, index) => (
              <motion.div
                key={item.title}
                initial={{ opacity: 0, y: 24 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-60px" }}
                transition={{ duration: 0.5, delay: index * 0.1 }}
              >
                <div className="group h-full border border-[#F5F0E8]/8 bg-[#1a1612] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#B8955A]/40 hover:bg-[#1f1a10]">
                  {/* Icon */}
                  <div className="flex h-11 w-11 items-center justify-center border border-[#B8955A]/30 bg-[#B8955A]/10 text-[#B8955A] transition-colors group-hover:bg-[#B8955A]/20">
                    <item.icon className="h-5 w-5" />
                  </div>
                  {/* Title */}
                  <h3
                    className="mt-4 text-sm font-semibold text-[#F5F0E8]"
                    style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
                  >
                    {item.title}
                  </h3>
                  {/* Thin gold rule */}
                  <div className="my-3 h-px w-8 bg-[#B8955A]/40" />
                  {/* Description */}
                  <p className="text-xs leading-relaxed text-[#F5F0E8]/45">
                    {item.description}
                  </p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
