import Image from "next/image";
import { Github, Linkedin, Mail, Twitter, BookOpen, Trophy } from "lucide-react";
import { navLinks, socialLinks } from "@/content/data";
import { siteConfig } from "@/config/site";

const iconMap = { Github, Linkedin, Mail, Twitter, BookOpen, Trophy };

export function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="bg-[#F5F0E8] dark:bg-[#1c1710]">
      {/* Top border accent */}
      <div className="h-px w-full bg-[#B8955A]/30" />

      <div className="mx-auto w-full max-w-6xl px-6 sm:px-8 lg:px-10">
        {/* Main grid */}
        <div className="grid gap-10 py-16 sm:grid-cols-2 lg:grid-cols-4">

          {/* Brand */}
          <div className="lg:col-span-1">
            <a href="#home" aria-label="Mahilet Alemayehu — home">
              <Image
                src="/mahilet_alemayehu_favicon.svg"
                alt="MA logo"
                width={48}
                height={48}
              />
            </a>
            <p className="mt-4 max-w-xs font-mono text-xs leading-relaxed text-[#1a1208]/50 dark:text-[#F5F0E8]/40">
              AI / Machine Learning Engineer building intelligent, production-ready systems.
            </p>
            {/* Social icons */}
            <div className="mt-6 flex flex-wrap gap-2">
              {socialLinks.map((social) => {
                const Icon = iconMap[social.icon as keyof typeof iconMap];
                return (
                  <a
                    key={social.label}
                    href={social.href}
                    target={social.href.startsWith("http") ? "_blank" : undefined}
                    rel="noopener noreferrer"
                    aria-label={social.label}
                    className="flex h-8 w-8 items-center justify-center border border-[#1a1208]/15 text-[#1a1208]/40 transition-all hover:border-[#B8955A]/60 hover:text-[#B8955A] dark:border-[#F5F0E8]/12 dark:text-[#F5F0E8]/30 dark:hover:border-[#B8955A]/60 dark:hover:text-[#B8955A]"
                  >
                    <Icon className="h-3.5 w-3.5" />
                  </a>
                );
              })}
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-[#B8955A]">
              Quick Links
            </h3>
            <div className="mt-1 mb-4 h-px w-8 bg-[#B8955A]/30" />
            <ul className="space-y-3">
              {navLinks.slice(0, 4).map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-mono text-xs text-[#1a1208]/55 transition-colors hover:text-[#B8955A] dark:text-[#F5F0E8]/40 dark:hover:text-[#B8955A]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* More links */}
          <div>
            <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-[#B8955A]">
              More
            </h3>
            <div className="mt-1 mb-4 h-px w-8 bg-[#B8955A]/30" />
            <ul className="space-y-3">
              {navLinks.slice(4).map((link) => (
                <li key={link.href}>
                  <a
                    href={link.href}
                    className="font-mono text-xs text-[#1a1208]/55 transition-colors hover:text-[#B8955A] dark:text-[#F5F0E8]/40 dark:hover:text-[#B8955A]"
                  >
                    {link.label}
                  </a>
                </li>
              ))}
            </ul>
          </div>

          {/* CTA */}
          <div>
            <h3 className="font-mono text-[10px] font-semibold uppercase tracking-[0.25em] text-[#B8955A]">
              Available For
            </h3>
            <div className="mt-1 mb-4 h-px w-8 bg-[#B8955A]/30" />
            <ul className="space-y-3">
              {["AI/ML Engineering", "LLM Integration", "Research Collaboration", "Consulting"].map((item) => (
                <li key={item} className="flex items-center gap-2">
                  <span className="h-1 w-1 rounded-full bg-[#B8955A]/50" />
                  <span className="font-mono text-xs text-[#1a1208]/55 dark:text-[#F5F0E8]/40">
                    {item}
                  </span>
                </li>
              ))}
            </ul>
            <a
              href="#certifications"
              className="mt-6 inline-flex items-center gap-2 border border-[#B8955A] bg-[#B8955A] px-5 py-2.5 font-mono text-[10px] font-semibold uppercase tracking-widest text-[#1a1208] transition-all hover:bg-transparent hover:text-[#B8955A]"
            >
              Get in Touch
            </a>
          </div>
        </div>

        {/* Bottom bar */}
        <div className="flex flex-col items-center justify-between gap-3 border-t border-[#1a1208]/10 py-6 dark:border-[#F5F0E8]/8 sm:flex-row">
          <p className="font-mono text-[10px] text-[#1a1208]/35 dark:text-[#F5F0E8]/25">
            © {year} {siteConfig.author}. All rights reserved.
          </p>
          <p className="font-mono text-[10px] text-[#1a1208]/30 dark:text-[#F5F0E8]/20">
            Built with Next.js · TypeScript · Tailwind CSS
          </p>
        </div>
      </div>
    </footer>
  );
}
