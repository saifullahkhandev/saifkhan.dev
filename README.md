# Saifullah Khan — Freelance Developer Portfolio

A modern, blazing-fast portfolio and personal blog for **Saifullah Khan**, a freelance Full-Stack & Mobile App Developer. Built with the latest Next.js App Router, React 19, Tailwind CSS v4, and MDX — designed to showcase real work, write long-form articles, and convert visitors into clients.

> Live: [Visit the site](https://drawbyhands.vercel.app/) · Built for performance, accessibility, and great DX.

---

## ✨ Highlights

- **Next.js 16 (App Router)** with Turbopack-powered dev server
- **React 19** + **TypeScript 5** end-to-end
- **Tailwind CSS v4** with the new PostCSS plugin and `tw-animate-css`
- **MDX-powered blog** using `@next/mdx` and `next-mdx-remote`
- **Dark / light mode** via `next-themes` with full SSR support
- **View Transitions** between pages via `next-view-transitions`
- **Smooth motion** powered by `motion` (Framer Motion)
- **Polished UI primitives** in `components/ui` with `class-variance-authority`, `clsx`, `tailwind-merge`
- **Toasts** via `sonner`
- **Icon-rich design** using `lucide-react`, `@tabler/icons-react`, `react-icons`
- **SEO-ready metadata** baked into the root layout
- **Production-ready** — `next build` ships an optimized, statically-rendered site

---

## 🧭 What's inside

```
freelancer-portfolio-main/
├── app/                  # App Router routes
│   ├── about/            # About page
│   ├── videos/           # Tech videos list (from data/*.mdx)
│   ├── contact/          # Contact page with email and profile links
│   ├── projects/         # Full projects listing
│   ├── layout.tsx        # Root layout (theme, navbar, footer, toaster)
│   └── page.tsx          # Landing page (hero, case studies, works, projects, blogs)
├── components/           # All React components
│   ├── navbar/           # Header + footer
│   ├── ui/               # Reusable UI primitives
│   ├── projects.tsx      # Featured projects grid
│   ├── landing-videos.tsx # Tech videos on the home page
│   ├── timeline.tsx      # Career / works timeline
│   └── ...
├── constants/            # Static data (projects, languages, tech icons)
├── data/                 # MDX blog posts
├── lib/ • utils/         # Helpers (cn, MDX loaders)
├── public/               # Static assets, project screenshots, icons
├── mdx-components.tsx    # Custom MDX component overrides
└── next.config.ts        # MDX + Next.js config
```

---

## 🚀 Getting started

### Prerequisites

- **Node.js 20+** (recommended)
- **npm**, **yarn**, **pnpm**, or **bun**

### Install

```bash
npm install
```

### Run the dev server

```bash
npm run dev
```

Open [http://localhost:3000](http://localhost:3000) — the page hot-reloads as you edit `app/page.tsx` and any component.

### Build & start in production

```bash
npm run build
npm start
```

### Lint

```bash
npm run lint
```

---

## 🎬 Adding a video

Videos live in [`data/`](./data) as `.mdx` files with frontmatter only. Each one is listed on `/videos` and on the home page, newest first, and links out to the video.

```mdx
---
title: "Why Companies Spend up to $30K on a Simple Search Bar"
date: "2025-11-14"
description: "One or two sentences about the video."
link: "https://www.youtube.com/shorts/..."
---
```

The frontmatter is read in `utils/mdx.ts`.

---

## 🧩 Adding a project

Projects displayed on the home page and `/projects` route are sourced from a single, type-safe list in [`constants/projects.ts`](./constants/projects.ts):

```ts
{
  title: "Your Project",
  description: "What it does and why it's interesting.",
  image: "/your-project.jpg",  // place in /public
  href: "https://your-project.com",
  stack: ["Next.js", "TypeScript", "Tailwind CSS"],
}
```

Drop the screenshot into `public/`, append the entry, and it shows up everywhere it should — no other wiring required.

---

## 🛠️ Tech stack

| Layer | Tooling |
|------|---------|
| Framework | Next.js 16 (App Router, Turbopack) |
| UI | React 19, Tailwind CSS v4, `tw-animate-css` |
| Content | MDX (`@next/mdx`, `next-mdx-remote`) |
| Motion | `motion` (Framer Motion), `react-fast-marquee` |
| Theming | `next-themes` |
| Transitions | `next-view-transitions` |
| Icons | `lucide-react`, `@tabler/icons-react`, `react-icons` |
| Notifications | `sonner` |
| Utilities | `clsx`, `tailwind-merge`, `class-variance-authority` |
| Language | TypeScript 5 |
| Linting | ESLint 9 + `eslint-config-next` |

---

## 🌗 Theming

The root layout wraps the app in a `ThemeProvider` (see [`components/theme-provider.tsx`](./components/theme-provider.tsx)). Dark mode classes are emitted by `next-themes` with `suppressHydrationWarning` enabled in `app/layout.tsx`, so flashing-on-load is avoided.

To customize the palette, edit `app/globals.css` — Tailwind v4 uses CSS-first theming with `@theme` directives.

---

## 🚢 Deployment

The site is optimized for **Vercel**, but any platform that supports Next.js will work.

```bash
# Vercel — zero config
vercel
```

Or build a portable production bundle:

```bash
npm run build
npm start  # serves on PORT (default 3000)
```

---

## 👤 About the developer

I'm **Saifullah Khan** — a freelance Full-Stack & Mobile App Developer. I turn ideas into production-ready web and mobile apps, fast. Whether you're a founder with a concept, a business launching a new product, or an agency looking for a reliable dev — I've got you covered.

- **Stack I love:** React, Next.js, Node.js, TypeScript, Flutter, Postgres, Prisma
- **What I build:** SaaS, MVPs, Web Apps, Mobile Apps
- **How I work:** Clean code · Great UX · On time

📫 **Get in touch:** open the `/contact` page on the live site, or reach me through the social links in the footer.

---

## 📄 License

This portfolio is a personal project. Feel free to read the source for inspiration. If you'd like to reuse a substantial portion, please reach out first.

---

<p align="center">Built with ❤️ using Next.js, React 19, and a lot of coffee.</p>
