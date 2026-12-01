# Mahilet Alemayehu — AI Engineer Portfolio

A production-ready personal portfolio built with Next.js 15 (App Router), React 19, TypeScript,
and Tailwind CSS. It showcases AI/ML engineering work with a glassmorphic, animated, dark/light
themed design.

## Tech Stack

- **Framework:** Next.js 15 (App Router), React 19, TypeScript (strict mode)
- **Styling:** Tailwind CSS, custom design tokens, glassmorphism
- **Animation:** Framer Motion (scroll reveals, hover states, hero motion, page-load sequence)
- **Icons:** Lucide React
- **Forms:** React Hook Form + Zod validation
- **Theming:** next-themes (class-based dark/light mode)
- **Blog:** Markdown files (`gray-matter` + `react-markdown`), with search, category filters, and pagination
- **Fonts:** Inter (headings & body) and JetBrains Mono (code/mono), self-hosted via `@fontsource`
  so the project builds without a live connection to Google Fonts. Swap to `next/font/google` if
  you prefer fetching them at build time — see "Fonts" below.

## Project Structure

```
portfolio/
├─ app/                     # App Router routes
│  ├─ layout.tsx            # Root layout, fonts, metadata, providers
│  ├─ page.tsx               # Homepage (assembles all sections)
│  ├─ globals.css           # Design tokens + global styles
│  ├─ not-found.tsx         # Custom 404 page
│  ├─ sitemap.ts            # Dynamic sitemap.xml
│  ├─ robots.ts             # Dynamic robots.txt
│  └─ blog/
│     ├─ page.tsx           # Full blog listing (search/filter/pagination)
│     └─ [slug]/page.tsx    # Individual blog post (renders Markdown)
├─ components/
│  ├─ layout/               # Navbar, Footer
│  ├─ sections/             # Hero, About, Skills, Projects, Experience,
│  │                        # Education, Certifications, Research, Blog, Contact
│  ├─ ui/                   # Button, Card, Badge, SectionHeading, ThemeToggle,
│  │                        # AnimatedCounter, ScrollProgress, BackToTop,
│  │                        # LoadingScreen, CustomCursor
│  └─ providers/            # ThemeProvider wrapper
├─ hooks/                   # useActiveSection (navbar scroll-spy)
├─ lib/                     # utils (cn helper), blog.ts (markdown loader)
├─ types/                   # Shared TypeScript interfaces
├─ content/
│  ├─ data.ts               # Skills, projects, experience, education, etc.
│  └─ blog/                 # Markdown blog posts (placeholder content)
├─ config/site.ts           # Site-wide metadata config
└─ public/                  # Static assets (favicon, resume.pdf placeholder)
```

## Getting Started

### 1. Install dependencies

```bash
npm install
```

### 2. Configure environment variables

```bash
cp .env.example .env.local
```

Fill in EmailJS or Resend credentials if you want the contact form to actually send email (see
"Wiring up the contact form" below). The site works without these — the form simulates a send.

### 3. Run the dev server

```bash
npm run dev
```

Visit `http://localhost:3000`.

### 4. Build for production

```bash
npm run build
npm run start
```

### 5. Lint & format

```bash
npm run lint
npm run format
```

## Deployment on Vercel

1. Push this project to a GitHub repository.
2. Go to [vercel.com/new](https://vercel.com/new) and import the repository.
3. Framework preset: **Next.js** (auto-detected).
4. Add the environment variables from `.env.example` in the Vercel dashboard
   (Project → Settings → Environment Variables).
5. Deploy. Vercel will build and host the site, including `sitemap.xml` and `robots.txt`
   (generated dynamically from `app/sitemap.ts` and `app/robots.ts`).
6. Update `NEXT_PUBLIC_SITE_URL` and `config/site.ts` → `url` to your production domain so
   Open Graph/Twitter metadata and the sitemap resolve correctly.

## Wiring up the contact form

`components/sections/contact.tsx` validates input with Zod and simulates a network call. To send
real email:

**Option A — EmailJS (client-side):**
```bash
npm install @emailjs/browser
```
```ts
import emailjs from "@emailjs/browser";

await emailjs.send(
  process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
  process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
  values,
  process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY
);
```

**Option B — Resend (server-side, recommended):**
Create `app/api/contact/route.ts` that calls the Resend API with `RESEND_API_KEY`, then call
`fetch("/api/contact", { method: "POST", body: JSON.stringify(values) })` from the form.

## Content editing

Almost all personal content lives in `content/data.ts` — name, roles, skills, projects,
experience, education, certifications, research interests, and social links. Update this file to
personalize the site; no component code needs to change for typical content edits.

Blog posts are Markdown files in `content/blog/*.md` with frontmatter:

```md
---
title: "Post title"
excerpt: "One-sentence summary"
date: "2026-05-12"
category: "LLMs"
readTime: "7 min read"
tags: ["RAG", "LLM"]
---

Post body in Markdown.
```

Add a new file to that folder and it will automatically appear in the blog listing and homepage
preview — no code changes required.

## Fonts

This project self-hosts Inter and JetBrains Mono via `@fontsource` packages rather than
`next/font/google`, so it builds in environments without access to `fonts.googleapis.com`. If your
build environment has internet access and you'd prefer Next's automatic font optimization, replace
the `@fontsource` imports in `app/layout.tsx` with:

```ts
import { Inter, JetBrains_Mono } from "next/font/google";
const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jetbrainsMono = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });
```

and update `tailwind.config.ts` `fontFamily` back to `var(--font-inter)` / `var(--font-jetbrains)`.

## Replacing placeholders

- `public/resume.pdf` — replace with your actual CV.
- `public/favicon.svg` — replace with your own mark if desired.
- The profile "image placeholder" in the Hero section is a gradient monogram card — swap in a real
  photo with `next/image` when ready.
- Project card artwork uses icon placeholders — swap in real screenshots via `next/image`.
- Social links, email, and location in `content/data.ts` / `config/site.ts` are placeholders —
  update with your real handles.
- Open Graph image at `siteConfig.ogImage` (`/og-image.png`) is referenced but not included —
  add a 1200×630 image at `public/og-image.png`.

## Accessibility & performance notes

- Semantic landmarks, skip-to-content link, visible focus rings, and ARIA labels on icon-only
  controls.
- `prefers-reduced-motion` is respected globally (animations are disabled) and the custom cursor
  only activates on fine-pointer devices.
- Images use `next/image`-ready patterns; swap placeholder blocks for real optimized images.
- Fonts are self-hosted and subset via `@fontsource` for fast loading with no external requests.

## Suggested future improvements

- Add a CMS (e.g. Sanity, Contentful, or MDX-based content) if the blog grows beyond a handful of
  posts.
- Add real analytics (Vercel Analytics, Plausible, or GA4) using `NEXT_PUBLIC_ANALYTICS_ID`.
- Add automated tests (Vitest + React Testing Library, Playwright for e2e).
- Add a `/api/contact` route with Resend and server-side rate limiting.
- Add project detail/case-study pages (currently "Case Study" buttons are placeholders).
- Integrate shadcn/ui components (`npx shadcn@latest init`) for additional interactive primitives
  such as dialogs, tooltips, and command palettes if the UI grows more complex.
- Add structured data (JSON-LD `Person`/`BlogPosting`) for richer search results.
