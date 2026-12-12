# Portfolio Website

Personal portfolio site to share with recruiters.

## Owner background

Experienced with Laravel, MySQL, Angular and TypeScript, and using this project to learn React and Next.js. When explaining React/Next.js concepts, relate them to Angular equivalents. In code, a one-line comment noting the Angular equivalent is welcome where a pattern differs notably.

## Stack

- Next.js 16 (App Router), React, TypeScript, Tailwind CSS v4, ESLint
- Node 26 LTS
- Deployed as a static site (Vercel)

## Commands

- `npm run dev`: dev server at http://localhost:3000
- `npm run lint`: ESLint
- `npm run build`: production build (also type-checks)

## Conventions

- Server Components by default; use `"use client"` only when interactivity requires it.
- Reusable UI goes in `src/components/`, and content/data (projects, skills, links) in `src/data/`. Keep page files thin.
- Style with Tailwind utility classes. Theme tokens go in `src/app/globals.css`; Tailwind v4 has no config file.
- Use `next/image` for images and `next/link` for internal links.
- No `any`. Mobile-first responsive design and accessible markup.

## Workflow

Decisions are logged in `docs/decisions.md` by the `planner` agent, implemented by `implementer` (Finalized entries only), and checked by `reviewer`.
