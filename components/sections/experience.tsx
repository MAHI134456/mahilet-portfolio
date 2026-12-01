"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { MapPin } from "lucide-react";
import { experience } from "@/content/data";

export function Experience() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <div ref={ref}>
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="mb-10"
      >
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-[#8B6B3A] dark:text-[#B8955A]">
          Experience
        </p>
        <h3
          className="magazine-title mt-2 text-2xl font-black text-[#1a1208] dark:text-[#F5F0E8] sm:text-3xl"
          style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
        >
          Where I&apos;ve been{" "}
          <span className="italic text-[#B8955A]">building</span>
        </h3>
        <div className="mt-3 h-px w-10 bg-[#B8955A]/50" />
      </motion.div>

      <ol className="relative space-y-0 border-l border-[#B8955A]/25 pl-6">
        {experience.map((item, index) => (
          <motion.li
            key={item.role + item.company}
            initial={{ opacity: 0, x: -16 }}
            animate={inView ? { opacity: 1, x: 0 } : {}}
            transition={{ duration: 0.5, delay: 0.1 + index * 0.1 }}
            className="relative pb-10 last:pb-0"
          >
            <span className="absolute -left-[27px] top-1 flex h-4 w-4 items-center justify-center rounded-full border-2 border-[#B8955A]/50 bg-[#F5F0E8] dark:bg-[#1c1710]">
              <span className="h-1.5 w-1.5 rounded-full bg-[#B8955A]" />
            </span>

            <p className="mb-2 font-mono text-[10px] uppercase tracking-widest text-[#8B6B3A]/70 dark:text-[#B8955A]/60">
              {item.startDate} — {item.endDate} · {item.duration}
            </p>
            <h4
              className="text-base font-bold text-[#1a1208] dark:text-[#F5F0E8]"
              style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
            >
              {item.role}
            </h4>
            <p className="mt-0.5 font-mono text-xs text-[#B8955A]">
              {item.company} · {item.employmentType}
            </p>
            <p className="mt-1 flex items-center gap-1 font-mono text-[10px] text-[#1a1208]/40 dark:text-[#F5F0E8]/30">
              <MapPin className="h-3 w-3" />
              {item.location} · {item.locationType}
            </p>
            <ul className="mt-3 space-y-2">
              {item.description.map((point) => (
                <li key={point} className="flex gap-2 text-sm leading-relaxed text-[#1a1208]/55 dark:text-[#F5F0E8]/50">
                  <span className="mt-2 h-1 w-1 flex-shrink-0 rounded-full bg-[#B8955A]" />
                  {point}
                </li>
              ))}
            </ul>
          </motion.li>
        ))}
      </ol>
    </div>
  );
}
