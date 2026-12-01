"use client";

import { useRef } from "react";
import { motion, useInView } from "framer-motion";
import { certifications } from "@/content/data";

/* Group certs by category */
const grouped = certifications.reduce<Record<string, typeof certifications>>(
  (acc, cert) => {
    if (!acc[cert.category]) acc[cert.category] = [];
    acc[cert.category].push(cert);
    return acc;
  },
  {}
);

export function Certifications() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  return (
    <div ref={ref} className="flex flex-col">
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5 }}
        className="mb-10"
      >
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-[#B8955A]">
          Certifications
        </p>
        <h3
          className="magazine-title mt-2 text-3xl font-black leading-tight text-[#F5F0E8] sm:text-4xl"
          style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
        >
          Continuous learning,{" "}
          <span className="italic text-[#B8955A]">certified</span>
        </h3>
        <div className="mt-4 h-px w-12 bg-[#B8955A]/50" />
        <p className="mt-4 font-mono text-xs leading-relaxed text-[#F5F0E8]/35">
          Credentials that back up hands-on experience across ML, cloud, and platform tooling.
        </p>
      </motion.div>

      {/* Cert cards */}
      <div className="grid gap-3 sm:grid-cols-2">
        {certifications.map((cert, index) => (
          <motion.div
            key={cert.title}
            initial={{ opacity: 0, y: 16 }}
            animate={inView ? { opacity: 1, y: 0 } : {}}
            transition={{ duration: 0.4, delay: 0.1 + index * 0.06 }}
            className="group flex flex-col justify-between border border-[#F5F0E8]/8 bg-[#1a1612] p-5 transition-all duration-300 hover:border-[#B8955A]/50 hover:bg-[#1f1a10]"
          >
            {/* Category badge */}
            <span className="mb-3 inline-block font-mono text-[9px] uppercase tracking-[0.25em] text-[#B8955A]/60">
              {cert.category}
            </span>
            {/* Title */}
            <p className="text-sm font-semibold leading-snug text-[#F5F0E8] transition-colors group-hover:text-[#B8955A]">
              {cert.title}
            </p>
            {/* Issuer */}
            <div className="mt-3 flex items-center justify-between border-t border-[#F5F0E8]/6 pt-3">
              <p className="font-mono text-[10px] uppercase tracking-widest text-[#F5F0E8]/30">
                {cert.issuer}
              </p>
              <span className="h-1.5 w-1.5 rounded-full bg-[#B8955A]/40 transition-colors group-hover:bg-[#B8955A]" />
            </div>
          </motion.div>
        ))}
      </div>
    </div>
  );
}
