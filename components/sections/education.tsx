"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { education } from "@/content/data";

export function Education() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <div ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.05 }}
        className="mb-10"
      >
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-[#8B6B3A] dark:text-[#B8955A]">
          Education
        </p>
        <h3
          className="magazine-title mt-2 text-2xl font-black text-[#1a1208] dark:text-[#F5F0E8] sm:text-3xl"
          style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
        >
          Academic{" "}
          <span className="italic text-[#B8955A]">foundation</span>
        </h3>
        <div className="mt-3 h-px w-10 bg-[#B8955A]/50" />
      </motion.div>

      <div className="space-y-6">
        {education.map((item, index) => (
          <motion.div
            key={item.degree}
            initial={{ opacity: 0, x: 16 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
            className="group border border-[#1a1208]/10 bg-white/50 p-6 transition-all duration-300 hover:border-[#B8955A]/40 hover:bg-white/70 dark:border-[#F5F0E8]/8 dark:bg-[#1a1612] dark:hover:border-[#B8955A]/40 dark:hover:bg-[#1f1a10]"
          >
            <div className="mb-3 flex items-center justify-between gap-2">
              <span className="font-mono text-[10px] uppercase tracking-widest text-[#8B6B3A]/70 dark:text-[#B8955A]/60">
                {item.period}
              </span>
              <span
                className={`font-mono text-[9px] uppercase tracking-widest px-2 py-0.5 ${
                  item.status === "In Progress"
                    ? "bg-[#B8955A]/12 text-[#B8955A]"
                    : "bg-[#1a1208]/6 text-[#1a1208]/50 dark:bg-[#F5F0E8]/6 dark:text-[#F5F0E8]/40"
                }`}
              >
                {item.status}
              </span>
            </div>
            <h4
              className="text-base font-bold leading-snug text-[#1a1208] dark:text-[#F5F0E8]"
              style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
            >
              {item.degree}
            </h4>
            <p className="mt-1 font-mono text-xs text-[#B8955A]">{item.institution}</p>
            <div className="my-3 h-px bg-[#1a1208]/8 transition-colors group-hover:bg-[#B8955A]/20 dark:bg-[#F5F0E8]/8" />
            <p className="text-sm leading-relaxed text-[#1a1208]/50 dark:text-[#F5F0E8]/45">{item.details}</p>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
