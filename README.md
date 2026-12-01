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


