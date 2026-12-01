"use client";

import { useRef, useState } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { z } from "zod";
import { motion, useInView } from "framer-motion";
import {
  Loader2, Mail, MapPin, Send, CheckCircle2,
  Github, Linkedin, Twitter, BookOpen, Trophy,
} from "lucide-react";
import { socialLinks } from "@/content/data";
import { siteConfig } from "@/config/site";

const contactSchema = z.object({
  name: z.string().min(2, "Please enter your full name"),
  email: z.string().email("Please enter a valid email address"),
  subject: z.string().min(3, "Subject must be at least 3 characters"),
  message: z.string().min(10, "Message should be at least 10 characters"),
});

type ContactFormValues = z.infer<typeof contactSchema>;

const iconMap = { Github, Linkedin, Mail, Twitter, BookOpen, Trophy };

const inputCls =
  "mt-2 w-full border border-[#F5F0E8]/20 bg-[#1f1a10] px-4 py-3 font-mono text-sm text-[#F5F0E8] placeholder-[#F5F0E8]/40 outline-none transition-all duration-200 focus:border-[#B8955A] focus:bg-[#241e12]";

export function Contact() {
  const ref = useRef<HTMLDivElement>(null);
  const inView = useInView(ref, { once: true, margin: "-60px" });

  const [status, setStatus] = useState<"idle" | "sending" | "success" | "error">("idle");
  const { register, handleSubmit, reset, formState: { errors } } =
    useForm<ContactFormValues>({ resolver: zodResolver(contactSchema) });

  async function onSubmit(values: ContactFormValues) {
    setStatus("sending");
    try {
      await new Promise((r) => setTimeout(r, 1200));
      setStatus("success");
      reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <div ref={ref} className="flex flex-col">
      {/* Heading */}
      <motion.div
        initial={{ opacity: 0, y: 12 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.05 }}
        className="mb-10"
      >
        <p className="font-mono text-[11px] font-semibold uppercase tracking-[0.3em] text-[#B8955A]">
          Contact
        </p>
        <h3
          className="magazine-title mt-2 text-3xl font-black leading-tight text-[#F5F0E8] sm:text-4xl"
          style={{ fontFamily: '"Playfair Display", Georgia, serif' }}
        >
          Let&apos;s build something{" "}
          <span className="italic text-[#B8955A]">together</span>
        </h3>
        <div className="mt-4 h-px w-12 bg-[#B8955A]/50" />
        <p className="mt-4 font-mono text-xs leading-relaxed text-[#F5F0E8]/35">
          Open to AI/ML engineering roles, collaborations, and interesting problems.
        </p>
      </motion.div>

      {/* Info + social row */}
      <motion.div
        initial={{ opacity: 0, y: 10 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.15 }}
        className="mb-8 flex flex-wrap items-center justify-between gap-4 border border-[#F5F0E8]/8 bg-[#1a1612] p-5"
      >
        <div className="space-y-2">
          <a
            href={`mailto:${siteConfig.email}`}
            className="flex items-center gap-2.5 text-[#F5F0E8]/55 transition-colors hover:text-[#B8955A]"
          >
            <Mail className="h-3.5 w-3.5 text-[#B8955A]" />
            <span className="font-mono text-xs">{siteConfig.email}</span>
          </a>
          <div className="flex items-center gap-2.5 text-[#F5F0E8]/55">
            <MapPin className="h-3.5 w-3.5 text-[#B8955A]" />
            <span className="font-mono text-xs">Addis Ababa, Ethiopia</span>
          </div>
        </div>
        <div className="flex gap-2">
          {socialLinks.map((social) => {
            const Icon = iconMap[social.icon as keyof typeof iconMap];
            return (
              <a
                key={social.label}
                href={social.href}
                target={social.href.startsWith("http") ? "_blank" : undefined}
                rel="noopener noreferrer"
                aria-label={social.label}
                className="flex h-8 w-8 items-center justify-center border border-[#F5F0E8]/10 text-[#F5F0E8]/35 transition-all hover:border-[#B8955A]/60 hover:text-[#B8955A]"
              >
                <Icon className="h-3.5 w-3.5" />
              </a>
            );
          })}
        </div>
      </motion.div>

      {/* Form */}
      <motion.div
        initial={{ opacity: 0, y: 14 }}
        animate={inView ? { opacity: 1, y: 0 } : {}}
        transition={{ duration: 0.5, delay: 0.25 }}
        className="flex-1 border border-[#F5F0E8]/8 bg-[#1a1612] p-6"
      >
        {status === "success" ? (
          <div className="flex h-full flex-col items-start justify-center gap-4 py-8">
            <CheckCircle2 className="h-10 w-10 text-[#B8955A]" />
            <div>
              <p className="text-base font-semibold text-[#F5F0E8]">Message sent successfully</p>
              <p className="mt-1 font-mono text-xs text-[#F5F0E8]/40">
                Thanks for reaching out — I&apos;ll get back to you soon.
              </p>
            </div>
            <button
              onClick={() => setStatus("idle")}
              className="font-mono text-[10px] uppercase tracking-widest text-[#B8955A] hover:opacity-70"
            >
              Send another →
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit(onSubmit)} noValidate className="grid gap-5 sm:grid-cols-2">
            <div>
              <label htmlFor="name" className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F5F0E8]/35">
                Name
              </label>
              <input id="name" {...register("name")} className={inputCls} placeholder="Your full name" />
              {errors.name && <p className="mt-1 font-mono text-[10px] text-red-400">{errors.name.message}</p>}
            </div>

            <div>
              <label htmlFor="email" className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F5F0E8]/35">
                Email
              </label>
              <input id="email" type="email" {...register("email")} className={inputCls} placeholder="you@example.com" />
              {errors.email && <p className="mt-1 font-mono text-[10px] text-red-400">{errors.email.message}</p>}
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="subject" className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F5F0E8]/35">
                Subject
              </label>
              <input id="subject" {...register("subject")} className={inputCls} placeholder="What's this about?" />
              {errors.subject && <p className="mt-1 font-mono text-[10px] text-red-400">{errors.subject.message}</p>}
            </div>

            <div className="sm:col-span-2">
              <label htmlFor="message" className="font-mono text-[10px] uppercase tracking-[0.2em] text-[#F5F0E8]/35">
                Message
              </label>
              <textarea
                id="message"
                rows={5}
                {...register("message")}
                className={inputCls}
                placeholder="Tell me about your project or opportunity..."
              />
              {errors.message && <p className="mt-1 font-mono text-[10px] text-red-400">{errors.message.message}</p>}
            </div>

            <div className="sm:col-span-2">
              <button
                type="submit"
                disabled={status === "sending"}
                className="group inline-flex items-center gap-2.5 border border-[#B8955A] bg-[#B8955A] px-7 py-3 font-mono text-xs font-semibold uppercase tracking-widest text-[#141008] transition-all duration-200 hover:bg-transparent hover:text-[#B8955A] disabled:opacity-50"
              >
                {status === "sending" ? (
                  <><Loader2 className="h-3.5 w-3.5 animate-spin" /> Sending...</>
                ) : (
                  <><Send className="h-3.5 w-3.5" /> Send Message</>
                )}
              </button>
              {status === "error" && (
                <p className="mt-3 font-mono text-[10px] text-red-400">
                  Something went wrong. Please try again or email me directly.
                </p>
              )}
            </div>
          </form>
        )}
      </motion.div>
    </div>
  );
}
