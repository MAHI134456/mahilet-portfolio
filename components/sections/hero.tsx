"use client";

import { useEffect, useRef, useState } from "react";
import { motion } from "framer-motion";
import { ArrowRight, Download, Mail } from "lucide-react";
import { Button } from "@/components/ui/button";
import Image from "next/image";

/* ─── Typing effect for the role tagline ─────────────────── */
const roles = [
  "AI / ML ENGINEER",
  "FULL-STACK AI DEV",
  "COMPUTER ENGINEER",
];

function useTypingEffect(words: string[], speed = 60, pause = 1600) {
  const [text, setText] = useState("");
  const [wordIndex, setWordIndex] = useState(0);
  const [deleting, setDeleting] = useState(false);

  useEffect(() => {
    const current = words[wordIndex % words.length];
    const timeout = setTimeout(
      () => {
        if (!deleting) {
          const next = current.slice(0, text.length + 1);
          setText(next);
          if (next === current) setTimeout(() => setDeleting(true), pause);
        } else {
          const next = current.slice(0, text.length - 1);
          setText(next);
          if (next === "") {
            setDeleting(false);
            setWordIndex((i) => i + 1);
          }
        }
      },
      deleting ? speed / 1.8 : speed,
    );
    return () => clearTimeout(timeout);
  }, [text, deleting, wordIndex, words, speed, pause]);

  return text;
}

/* ─── Circular badge text path ───────────────────────────── */
const BADGE_TEXT = "BUILDING INTELLIGENT SYSTEMS · AI ENGINEER · ";

export function Hero() {
  const typedRole = useTypingEffect(roles);
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  return (
    <section
      id="home"
      className="hero-magazine relative min-h-screen overflow-hidden"
      aria-label="Introduction"
    >
      {/* ── Thin horizontal rule top accent ─────────────── */}
      <div className="absolute left-0 right-0 top-20 h-px bg-gold/30" aria-hidden="true" />

      {/* ════════════════════════════════════════════════════
          BACKDROP: oversized "PORTFOLIO" word
      ════════════════════════════════════════════════════ */}
      <motion.div
        initial={{ opacity: 0, y: 30 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 1, ease: "easeOut" }}
        className="pointer-events-none absolute inset-x-0 top-[8%] select-none overflow-hidden"
        aria-hidden="true"
      >
        <p
          className="magazine-title text-center text-[18vw] leading-none tracking-tighter text-[#1a1208]/[0.07] dark:text-[#F5F0E8]/[0.06]"
          style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
        >
          PORTFOLIO
        </p>
      </motion.div>

      {/* ════════════════════════════════════════════════════
          CONTENT GRID
      ════════════════════════════════════════════════════ */}
      <div className="relative mx-auto flex min-h-screen max-w-6xl flex-col px-6 pb-16 pt-28 sm:px-10 lg:flex-row lg:items-center lg:gap-0 lg:pt-24">

        {/* ── LEFT COLUMN ─────────────────────────────── */}
        <div className="z-10 flex flex-1 flex-col justify-center lg:max-w-[44%]">

          {/* Category tag */}
          <motion.p
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.6, delay: 0.1 }}
            className="mb-3 font-mono text-xs font-semibold uppercase tracking-[0.25em] text-gold"
          >
            AI · Machine Learning
          </motion.p>

          {/* Editorial headline */}
          <motion.div
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.2 }}
          >
            <h1
              className="magazine-title text-5xl leading-[0.92] text-[#1a1208] dark:text-[#F5F0E8] sm:text-6xl"
              style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
            >
              <span className="block text-gold">
                {mounted ? typedRole : roles[0]}
                <span
                  className="ml-1 inline-block h-[0.85em] w-[3px] translate-y-[0.08em] animate-[blink_1s_step-end_infinite] bg-gold align-middle"
                  aria-hidden="true"
                />
              </span>
              <span className="mt-1 block font-semibold italic text-[#1a1208]/70 dark:text-[#F5F0E8]/60">
                &amp; Researcher
              </span>
            </h1>

            {/* Thin rule below headline */}
            <div className="mt-5 h-px w-16 bg-gold" />
          </motion.div>

          {/* Bio */}
          <motion.p
            initial={{ opacity: 0, x: -16 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.7, delay: 0.35 }}
            className="mt-5 max-w-sm text-sm leading-relaxed text-[#1a1208]/65 dark:text-[#F5F0E8]/55"
          >
            I design intelligent systems that combine LLMs, computer vision, and
            retrieval-augmented generation — turning research-grade ideas into
            reliable, production-ready products.
          </motion.p>

          {/* CTA row */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.5 }}
            className="mt-8 flex flex-wrap items-center gap-3"
          >
            <a
              href="/resume.pdf"
              className="inline-flex items-center gap-2 rounded-none border border-gold bg-gold px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-widest text-cream-light transition-all duration-200 hover:bg-gold-dark hover:border-gold-dark focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
            >
              <Download className="h-3.5 w-3.5" />
              Download CV
            </a>
            <a
              href="#projects"
              className="inline-flex items-center gap-2 rounded-none border border-[#1a1208]/30 dark:border-[#F5F0E8]/30 px-5 py-2.5 font-mono text-xs font-semibold uppercase tracking-widest text-[#1a1208] dark:text-[#F5F0E8] transition-all duration-200 hover:border-gold hover:text-gold focus-visible:outline focus-visible:outline-2 focus-visible:outline-gold"
            >
              View Work <ArrowRight className="h-3.5 w-3.5" />
            </a>
          </motion.div>

          {/* Name footer — large editorial */}
          <motion.div
            initial={{ opacity: 0, y: 12 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.7, delay: 0.65 }}
            className="mt-14 lg:mt-auto lg:pt-16"
          >
            <p
              className="magazine-title text-3xl font-black leading-[1] tracking-tight text-gold sm:text-4xl"
              style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
            >
              MAHILET
              <br />
              ALEMAYEHU
            </p>
          </motion.div>
        </div>

        {/* ── CENTRE / PHOTO column ───────────────────── */}
        <motion.div
          initial={{ opacity: 0, scale: 0.96 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.9, delay: 0.3 }}
          className="relative z-10 mx-auto mt-10 flex w-72 flex-shrink-0 items-end justify-center sm:w-80 lg:mx-0 lg:mt-0 lg:w-[36%]"
          aria-hidden="true"
        >
          <div className="relative aspect-[3/4] w-full overflow-hidden">
            {/* Photo */}
            <Image
              src="/data/portfolio_img.jpg"
              alt="Mahilet Alemayehu"
              fill
              className="object-cover object-top"
              priority
            />

            {/* Subtle vignette overlay */}
            <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-[#1a1208]/20 via-transparent to-transparent" />
          </div>

          {/* Circular rotating badge */}
          <div className="absolute -right-4 bottom-10 h-20 w-20 sm:-right-6 sm:bottom-12 sm:h-24 sm:w-24">
            <svg viewBox="0 0 100 100" className="h-full w-full spin-slow" aria-hidden="true">
              <defs>
                <path
                  id="circlePath"
                  d="M 50,50 m -35,0 a 35,35 0 1,1 70,0 a 35,35 0 1,1 -70,0"
                />
              </defs>
              <text
                className="fill-gold"
                style={{ fill: "#B8955A", fontSize: "10.5px", fontFamily: "JetBrains Mono, monospace", letterSpacing: "2.4px" }}
              >
                <textPath href="#circlePath">{BADGE_TEXT}</textPath>
              </text>
            </svg>
            {/* Centre letter */}
            <span
              className="magazine-title absolute inset-0 flex items-center justify-center text-2xl font-black text-gold"
              style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
              aria-label="Mahilet Alemayehu monogram"
            >
              A
            </span>
          </div>
        </motion.div>

        {/* ── RIGHT COLUMN – stats strip ──────────────── */}
        <motion.div
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.7, delay: 0.55 }}
          className="z-10 mt-10 flex flex-row justify-around gap-4 lg:mt-0 lg:flex-col lg:justify-center lg:pl-10"
        >
          {[
            { value: "2+", label: "Years in\nAI Engineering" },
            { value: "10+", label: "Projects\nShipped" },
            { value: "25+", label: "ML Models\nTrained" },
          ].map((stat) => (
            <div key={stat.label} className="text-center lg:text-left">
              <p
                className="magazine-title text-3xl font-black text-gold sm:text-4xl"
                style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
              >
                {stat.value}
              </p>
              <p className="mt-0.5 whitespace-pre-line font-mono text-[10px] uppercase tracking-widest text-[#1a1208]/50 dark:text-[#F5F0E8]/40">
                {stat.label}
              </p>
            </div>
          ))}

          {/* Scroll cue */}
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            transition={{ delay: 1.2, duration: 0.6 }}
            className="mt-6 hidden lg:flex lg:flex-col lg:items-center lg:gap-2"
            aria-hidden="true"
          >
            <div className="h-10 w-px bg-gradient-to-b from-gold/60 to-transparent" />
            <p className="font-mono text-[9px] uppercase tracking-[0.3em] text-[#1a1208]/40 dark:text-[#F5F0E8]/30"
              style={{ writingMode: "vertical-rl" }}>
              Scroll
            </p>
          </motion.div>
        </motion.div>
      </div>

      {/* ── Bottom thin rule ─────────────────────────── */}
      <div className="absolute bottom-0 left-0 right-0 h-px bg-gold/20" aria-hidden="true" />
    </section>
  );
}
