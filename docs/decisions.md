# Decision Log

Maintained by the `planner` agent. The `implementer` agent only builds entries whose status is **Finalized** and that have no open questions.

Statuses: `Proposed` → `Finalized` → (optionally) `Superseded by D-00X`

## D-000: Base stack
- **Status:** Finalized
- **Date:** 2026-12-12
- **Decision:** Next.js 16 (App Router) + TypeScript + Tailwind CSS v4, `src/` directory, `@/*` import alias, ESLint, deployed as a static site.
- **Alternatives considered:** Laravel + MySQL — overkill for a mostly static site; Astro — simpler, but less valuable for learning React.
- **Rationale:** Adds React/Next.js experience on top of existing Angular/TypeScript skills; free hosting on Vercel.
- **Implementation notes:** Already scaffolded and building on Node 26.15.0 LTS.
- **Open questions:** none

## D-001: Page structure, section order and site content
- **Status:** Finalized
- **Date:** 2026-12-12
- **Decision:** One page (`/`) with anchor-linked sections, in this order: floating header, Hero (`#top`), Skills (`#skills`), Case studies (`#projects`), Contact (`#contact`), Footer. Each case study is shown in full on the home page and has a stable anchor (`/#<slug>`) for deep-linking. Per-project detail pages are deferred. Static profile and skills content lives in typed TS modules in `src/data/`. Case studies live in Markdown files (D-008).
- **Alternatives considered:** One page plus static detail pages `/projects/[slug]`: twice the content, deferred until there's enough to justify it. Several pages (`/`, `/projects`, `/about`, `/contact`): more clicks for skimming recruiters, and no benefit for 3 projects.
- **Rationale:** Recruiters skim, so one scrolling page shows everything at once. Anchors give the shareability of detail pages without the extra content. The security profile is the same for all options (static).
- **Security:** Low risk. Everything is prerendered static HTML with no user input. The header needs no client JS (no hamburger menu; see below). No analytics or tracking. If analytics is wanted later, it needs a new decision. The phone number must never appear anywhere on the site, in the repo or in the build output. Employer names are taken from the owner's resume, and the owner has approved naming them publicly.
- **Implementation notes:**
  - **Cleanup:** delete the boilerplate in `src/app/page.tsx` and the default assets `public/file.svg`, `public/globe.svg`, `public/next.svg`, `public/vercel.svg` and `public/window.svg`.
  - **`src/app/page.tsx`** stays thin and composes `<SiteHeader/>`, then `<main id="main">` containing `<Hero/>`, `<Skills/>`, `<Projects/>` and `<Contact/>`, then `<SiteFooter/>` (all from `src/components/`). `Projects` receives `getProjects()` from D-008. `Hero` and `Contact` receive `getResumeHref()` from D-006.
  - **`src/data/profile.ts`** (exported `as const`):
    - `name: "Alexius Yap"` (display name; do not use the middle initial anywhere)
    - `monogram: "AY"`
    - `title: "Senior PHP Full Stack Developer"`
    - `headlineStack: ["React", "PHP & Laravel", "APIs", "AWS"]`, rendered as an eyebrow line joined with " · "
    - `bio: "9+ years building web applications with PHP, Laravel and React.js, including 6+ years of commercial Laravel development."`
    - `focus: "I build and maintain Laravel services and APIs for GoReact, a SaaS platform used by 800+ institutions, and I've led modernization work from CodeIgniter to Laravel and AngularJS to Angular."`
    - `workedWith: ["GoReact", "Kredo", "Property Webmasters"]`
    - `heroTags: ["PHP 8", "Laravel", "React.js", "TypeScript", "MySQL", "AWS", "Docker"]`
    - `location: "Cebu City, Philippines · Open to remote"`
    - `email: "yapalexwork@gmail.com"`
    - `linkedin: "https://www.linkedin.com/in/alexius-yap"`
    - `resumeFile: "alexius-yap-resume.pdf"` (see D-006)
    - Contact copy: `contactHeading: "Get in touch"`, `contactPitch: "I'm a Senior PHP Full Stack Developer open to remote roles. If you're hiring for Laravel, PHP or React work, email is the fastest way to reach me."`
    - There must be no `phone` field and no `tel:` link anywhere.
  - **`src/data/skills.ts`**: `export const skillGroups: readonly { name: string; skills: readonly string[] }[]` with exactly these groups:
    - Backend: PHP 8 (OOP/MVC), Laravel, Eloquent, Horizon (queues & jobs), REST APIs, Webhooks, CodeIgniter, Node.js
    - Frontend: React.js, Vue.js, Angular, TypeScript, JavaScript (ES6+), Tailwind CSS
    - Databases: MySQL, MongoDB, DynamoDB
    - Cloud & DevOps: AWS (EC2, S3, RDS, Lambda, API Gateway), GCP, Docker, Terraform, GitHub Actions CI/CD, Envoyer, NGINX, Linux, Git
    - Security & Payments: Laravel Sanctum, Social sign-in, RBAC, Authenticated webhooks, Stripe (webhook signature verification, idempotency, audit trails), OS & PHP security upgrades
    - Quality & Process: PHPUnit, Code review, Agile/Scrum, Jira, Technical documentation, Team leadership
  - **Header (`SiteHeader.tsx`, Server Component):** a centered, pill-shaped bar fixed near the top (`fixed top-4 inset-x-0 mx-auto w-fit`, surface background with backdrop blur, hairline border). Contents, left to right:
    - the monogram "AY" linking to `#top` with `aria-label="Alexius Yap, back to top"`
    - links "Skills" (`#skills`) and "Work" (`#projects`)
    - an accent pill button "Contact" (`#contact`)

    The same layout is used at every width (it fits at 360px), so no mobile menu is needed. Wrap it in `<header>` with `<nav aria-label="Primary">`.
  - **Hero (`#top`):**
    - `<h1>` with the name, a `<p>` with the title, the eyebrow line with the headline stack, the bio and the focus paragraphs, and "Worked with: GoReact · Kredo · Property Webmasters" (plain text, no logos)
    - the hero tag row
    - buttons: "View resume" (only if `getResumeHref()` is non-null; see D-006) and "Get in touch" (`#contact`)
    - location line
  - **Skills (`#skills`):** `<h2>Skills</h2>`, followed by a responsive grid of group cards (1 column, then `sm:` 2, then `lg:` 3). Each card has an `<h3>` with the group name and a `<ul>` of tags.
  - **Case studies (`#projects`):** `<h2>Case studies</h2>` with the intro line "Selected professional work. Architecture diagrams are simplified and kept at a high level." Cards are specified in D-008 and D-009.
  - **Contact (`#contact`)** and **Footer** are specified in D-005.
  - **Every section** is `<section id="…" aria-labelledby="…-heading">` with one `<h2>`, and has `scroll-margin-top: 6rem` (Tailwind `scroll-mt-24`) so the fixed header never covers headings. Add `scroll-behavior: smooth` on `html`, turned off under `prefers-reduced-motion: reduce`. The first focusable element is a "Skip to content" link to `#main` (visible on focus).
  - **Metadata in `src/app/layout.tsx`:**
    - `title: "Alexius Yap · Senior PHP Full Stack Developer"`
    - `description: "Senior PHP Full Stack Developer in Cebu City, Philippines. 9+ years with PHP, Laravel and React.js. Case studies, skills and contact."`
    - `openGraph: { type: "website", title, description }` (no OG image in v1; do not set `metadataBase` until there's a custom domain)
  - **Security requirements:**
    - [ ] No `"use client"` in header, hero, skills, projects, contact or footer components.
    - [ ] No `dangerouslySetInnerHTML` anywhere in `src/`.
    - [ ] External links use `target="_blank" rel="noopener noreferrer"`. In-page links are plain `<a href="#…">`.
    - [ ] No third-party scripts, embeds, analytics, or remote images/fonts.
    - [ ] `out/` (build output) and `src/` contain no `tel:` links and no phone number.
  - **Acceptance:**
    - Every nav link scrolls to its section with the heading visible.
    - Keyboard-only navigation works and focus is visible.
    - The page looks right at 360px, 768px and 1280px.
    - Lighthouse accessibility score of at least 95.
- **Open questions:** none

## D-002: Visual style (palette, typography, originality)
- **Status:** Finalized
- **Date:** 2026-12-12
- **Decision:** P1 "Ink & Amber", dark-only for v1:
  - neutral graphite background, raised surface cards with hairline borders, and an amber primary accent
  - semantic "layer" colors used consistently in case-study subheadings and diagrams
  - fonts (F1): Space Grotesk for headings, Geist Sans for body, Geist Mono for labels, tags and metrics, all self-hosted through `next/font/google`, which downloads them at build time and serves them from our own origin
- **Alternatives considered:** P2 Ink & Cyan: cyan clashes with the frontend layer color. P3 Navy & Violet: too close to the reference template. F2 Sora + Inter + JetBrains Mono: more bytes and generic. F3 Geist only: no personality. A light/dark toggle: needs a client component and doubles the contrast QA, so it's deferred.
- **Rationale:** Keeps what the owner likes (dark theme, roomy layout, color-coded case studies, pill nav) while changing the identifying elements (accent hue, typeface, card details, metric tiles, diagram styling), so the design is original.
- **Security:** Low risk. Self-hosted fonts mean no third-party requests and no visitor IPs sent to Google, and they allow `font-src 'self'`. No CDN fonts, icon fonts or icon scripts. Icons are inline SVG components.
- **Implementation notes:**
  - **`src/app/globals.css`:** remove the existing `:root` variables, the `prefers-color-scheme` block and the `font-family: Arial` rule. Define in `@theme`:
    - `--color-bg: #0A0E14`
    - `--color-surface: #111723`
    - `--color-surface-2: #161D2B`
    - `--color-border: rgb(255 255 255 / 0.08)`
    - `--color-text: #E6E9EF`
    - `--color-muted: #9AA3B2`
    - `--color-accent: #F5B13D`
    - `--color-accent-ink: #1A1205` (text on accent buttons)
    - Layer colors:
      - `--color-layer-client: #38BDF8`
      - `--color-layer-service: #A78BFA`
      - `--color-layer-data: #60A5FA`
      - `--color-layer-cache: #34D399`
      - `--color-layer-infra: #F472B6`
      - `--color-layer-external: #94A3B8`
      - `--color-layer-legacy: #64748B` (legacy nodes are also drawn with a dashed stroke; see D-009)
    - Fonts: `--font-heading: var(--font-space-grotesk)`, `--font-sans: var(--font-geist-sans)`, `--font-mono: var(--font-geist-mono)`
    - Set `body` to `bg-bg text-text font-sans`. Headings use `font-heading`.
  - **`src/app/layout.tsx`:** load `Space_Grotesk({ variable: "--font-space-grotesk", subsets: ["latin"], display: "swap" })` (variable font, used at weights 500 and 700) along with the existing `Geist` and `Geist_Mono` (add `display: "swap"`). Put the variables on `<html lang="en">`.
  - **Components:**
    - cards: `rounded-3xl` with a 1px `border-border`, `bg-surface`, and a subtle top-edge highlight (a 1px gradient line, transparent → white/10 → transparent)
    - a faint dot-grid background in diagram panels only
    - accent buttons: `bg-accent text-accent-ink rounded-full`, with a visible focus ring (`focus-visible:outline-2 outline-accent outline-offset-2`)
  - **Layer-to-color mapping** lives in `src/components/case-study/layerStyles.ts` as an object of complete literal Tailwind class strings per layer (e.g. `text-layer-client`, `fill-layer-client/15`, `stroke-layer-client/60`, `border-layer-client/60`, `bg-layer-client`). Never build class names dynamically, because Tailwind must see the literal strings.
  - **Icons:** `src/components/icons/MailIcon.tsx` (a simple envelope; either self-drawn, or the path copied from Lucide's `mail` icon with an ISC license comment) and `LinkedInIcon.tsx` (a self-drawn rounded-square "in" monogram; don't copy a brand-icon pack). All icons use `aria-hidden="true"` and the link carries an `aria-label`.
  - **Originality rules:** no code, CSS, copy, images, icons or exact spacing taken from the reference template or its demo. All text comes from the owner's content (D-001, D-008).
  - **Security requirements:**
    - [ ] No `<link>` to fonts.googleapis.com, a CDN or any external stylesheet. The built HTML references no third-party origins.
    - [ ] No icon font or icon script.
  - **Accessibility acceptance:**
    - `--color-muted` on `--color-surface` and accent-ink on accent meet WCAG AA (at least 4.5:1).
    - Colored subheadings meet at least 3:1 at large/bold size.
    - Color is never the only carrier of meaning (layer names also appear as text in the legend and list).
- **Open questions:** none

## D-003: Case-study card component and project data schema
- **Status:** Superseded by D-008
- **Date:** 2026-12-12
- **Decision (not adopted; superseded before finalization by the owner's requirement for Markdown content files):** A typed, static data module `src/data/projects.ts` that exports `readonly CaseStudy[]`, rendered by Server Components. The card has two columns on `lg+`: the left column holds the narrative (title, tagline, summary, role and stack meta, Frontend and Backend bullet lists side by side, achievements as metric tiles), and the right column holds a "System architecture" panel (D-004). Below `lg` the two columns stack.
- **Alternatives considered:**
  - MDX files per project. Nicer for long prose but adds MDX dependencies and an HTML-rendering path, and it isn't needed for structured cards. Reconsider if detail pages (D-001) are added.
  - A headless CMS. Adds a third-party service, API keys and runtime/build fetches, which is unjustified for 2–4 projects.
  - JSON files. Lose type checking at authoring time unless validated, so TS modules are simpler.
- **Rationale:** Same idea as an Angular `interface` plus a constant array injected into presentational components: type-safe, zero runtime cost, zero attack surface.
- **Security:** Low risk. All content is static and rendered through JSX text interpolation, which escapes it automatically. Things to watch for: (a) URLs in data, which are restricted to `https://` so a `javascript:` URL can't get in; (b) confidentiality, since case studies about employer systems must not reveal internal hostnames, client names, security controls or anything under NDA, and should be generalized where needed; (c) metrics must be truthful and defensible in an interview.
- **Implementation notes:**
  - `src/data/types.ts`:
    ```ts
    export type Layer = "client" | "service" | "data" | "cache" | "infra" | "external";
    export type HttpsUrl = `https://${string}`;
    export interface ArchNode { id: string; label: string; detail?: string; layer: Layer; col: 0 | 1 | 2; row: number; }
    export interface ArchEdge { from: string; to: string; label?: string; }
    export interface Achievement { value: string; label: string; }   // e.g. { value: "300ms", label: "avg API response" }
    export interface CaseStudy {
      slug: string;                     // kebab-case, unique; used as anchor id
      title: string; tagline: string; summary: string;
      role: string; period?: string;
      kind: "professional" | "personal" | "freelance";
      stack: readonly string[];
      frontend: { title: string; points: readonly string[] };   // title e.g. "Frontend architecture"
      backend:  { title: string; points: readonly string[] };
      achievements: readonly Achievement[];                    // 2–4 items
      architecture: { caption: string; nodes: readonly ArchNode[]; edges: readonly ArchEdge[] };
      links?: { live?: HttpsUrl; source?: HttpsUrl };
    }
    ```
  - `src/data/projects.ts` exports `projects` declared with `as const satisfies readonly CaseStudy[]`. A build-time `assertProjects()` (run at module load, so `npm run build` fails on bad data) checks: unique slugs that match `/^[a-z0-9-]+$/`; every edge `from`/`to` refers to an existing node id; no two nodes share the same `(col,row)`; links start with `https://`.
  - Components in `src/components/case-study/`: `CaseStudyCard.tsx`, `PointList.tsx` (colored heading plus bullets; the color comes from a `layer` prop), `AchievementTiles.tsx` (large mono value plus muted label, emerald accent), `ArchitecturePanel.tsx` (D-004). `src/components/Projects.tsx` maps over `projects`. All are Server Components.
  - Card markup: `<article id={slug} aria-labelledby={`${slug}-title`}>`, title as `<h3>`, bullet lists as `<ul>`, achievements as a `<dl>` (`<dt>` label, `<dd>` value).
  - Security requirements:
    - [ ] No `dangerouslySetInnerHTML`. Data strings are rendered as text only (no markdown/HTML parsing).
    - [ ] The `HttpsUrl` type plus the runtime assertion reject non-https links. External links use `rel="noopener noreferrer"`.
    - [ ] Owner confirms each case study is cleared for publication (no NDA content, internal hostnames, IPs, credentials, or customer data, including in screenshots).
  - Acceptance: adding a new project only requires a new object in `projects.ts`. Invalid data fails `npm run build`. The card reads correctly at 360px, 768px and 1280px widths.
- **Open questions:** (all answered in D-008)
  1. Which projects (2–4) go in, and for each: are they professional (employer) or personal, and is the content cleared for public use?
  2. Should cards show "Live" / "Source" links when they are available?
  3. Do you want an optional screenshot per project? (That adds image assets and the same confidentiality check.)

## D-004: Rendering the architecture diagrams
- **Status:** Superseded by D-009
- **Date:** 2026-12-12
- **Decision (approach kept, but the spec is replaced by D-009, which reads diagrams from Markdown files):** A hand-built Server Component that generates an inline SVG from the typed `architecture` data (nodes on a fixed 3-column grid, straight or elbow connector lines). This ships no client JS and no new dependencies, follows the CSP, and is styled with the D-002 layer tokens. Below `md` it switches to an accessible layered HTML list (nodes grouped by layer, edges listed as "A to B"), because a scaled-down SVG becomes unreadable at phone widths.
- **Options:**
  | Option | Security | Bundle/runtime | Effort | Notes |
  |---|---|---|---|---|
  | A. Data-driven inline SVG via a Server Component (recommended) | Low | 0 KB client JS | Medium | Consistent style, editable as data, accessible text |
  | B. Hand-drawn static SVG files per project (e.g. Figma/Excalidraw export) | Low–Medium (exported SVGs can carry scripts/foreign content; must be sanitized and served as `<img>`) | 0 KB JS | Small per diagram, larger to keep consistent | Not data-driven; text inside `<img>` SVG is not accessible |
  | C. Mermaid in the browser | Medium–High: large client bundle (hundreds of KB), runtime SVG/HTML injection, history of XSS advisories, typically needs looser `style-src` | Heavy | Small | Generic look, hard to match the design |
  | D. Mermaid at build time (mermaid-cli) | Low at runtime, but adds a heavy dev/supply-chain dependency (headless browser) | 0 KB JS | Medium | Styling control limited |
  | E. Raster images (PNG/WebP) | Low | Image weight | Small | Blurry on zoom, inaccessible, hard to update |
- **Alternatives considered:** B, C, D and E as above. C is rejected outright on attack surface and bundle size.
- **Rationale:** Diagrams are a key part of the case-study format the user wants. Building them from data keeps them consistent, original, cheap to update and safe, and it's a good React learning exercise (similar to an Angular component with an `*ngFor` over nodes inside an `<svg>` template).
- **Security:** Low risk. All SVG elements are created through JSX (labels are escaped text nodes). There is no `dangerouslySetInnerHTML`, no external `<use href>`, no `<foreignObject>`, and no runtime parsing of SVG strings. No client JS is needed.
- **Implementation notes:**
  - `src/components/case-study/ArchitectureDiagram.tsx` (Server Component):
    - The grid has 3 columns and N rows (N = max `row` + 1). `viewBox` width is 600, column width 180, gutter 30, row height 90, node box 160x56, `rx` 10.
    - Node: `<rect>` with fill set to the layer color at about 12% opacity, stroke set to the layer color at about 60% opacity, `strokeWidth` 1. Label in `<text>` at 13px (`font-mono` for `detail`, 11px, muted).
    - Edges: drawn first (beneath the nodes) as `<path>` with a 1px stroke in `--color-border`-ish light (`rgb(255 255 255 / 0.25)`). Same column: vertical line. Different column: elbow (vertical, then horizontal, then vertical). Optional `label` as small muted text at the midpoint.
    - Colors come from Tailwind classes or SVG `fill`/`stroke` attributes referencing CSS variables (`var(--color-layer-*)`), never `style={{...}}`, so that a stricter `style-src` (without `'unsafe-inline'`) stays possible later (see D-007).
    - Wrapped in `<figure>` with `<figcaption>` (from `architecture.caption`). The SVG has `role="img"` and `aria-labelledby` pointing to a `<title>` and the caption. A visually hidden (`sr-only`) list mirrors nodes and edges for screen readers.
    - A legend under the diagram lists the layers that are used (color swatch plus text name).
  - `src/components/case-study/ArchitectureList.tsx`: shown below `md` (`md:hidden`); the SVG is `hidden md:block`. Nodes are grouped by layer with colored left borders, followed by edges as "From → To".
  - `ArchitecturePanel.tsx`: rounded inner panel on `--color-surface-2` with a faint dot-grid background and a "System architecture" heading (`<h4>`), containing the diagram or list.
  - Constraint documented in `types.ts`: at most 3 columns and at most 6 rows per diagram. `assertProjects()` (D-003) enforces this.
  - Security requirements:
    - [ ] No new npm dependency for diagrams.
    - [ ] No `dangerouslySetInnerHTML`, `<foreignObject>`, `<script>`, or external `href` inside the SVG.
    - [ ] The diagram component has no `"use client"`.
  - Acceptance: a diagram with 6–9 nodes renders legibly at 1280px. The list view renders at 360px. Screen readers announce the caption and node list.
- **Open questions:** (answered in D-009: option A approved; arrowheads and edge labels specified there)
  1. Approve option A (data-driven SVG)? Or would you rather hand-draw diagrams (option B)?
  2. Are straight/elbow lines enough, or do you need arrowheads and edge labels (for example "REST", "queue")?

## D-005: Contact section and footer (no form)
- **Status:** Finalized
- **Date:** 2026-12-12
- **Decision:** No contact form and no backend. The contact section has a short pitch, the location, a prominent `mailto:` button to the owner's dedicated work address `yapalexwork@gmail.com`, and a LinkedIn link. GitHub is omitted for now (it isn't on the resume).
- **Alternatives considered:**
  - Third-party form service (Formspree, Web3Forms, Basin). Rejected: visitor PII goes to a third party, the public form key can be spammed, the CSP gets wider, and there's vendor lock-in.
  - Own Next.js Server Action or Route Handler plus an email API. Rejected: it ends the pure-static model (D-007) and brings secrets, rate limiting that needs an external store, bot protection, email-header injection and cost exposure.
  - A decorative form with no submission. Rejected as misleading.
- **Rationale:** Recruiters reach out by email or LinkedIn. A form adds risk but no reach. This option has effectively zero attack surface.
- **Security:** Low risk. No endpoint, no secrets, nothing to abuse. **Accepted risk (owner):** the email address is published in plain text and will be harvested by scrapers and receive spam. The owner accepts this because it is already a dedicated work address that can be filtered or replaced. No obfuscation is required (it would only stop naive scrapers). The location is shown at city level only. The phone number must never appear.
- **Implementation notes:**
  - **`src/components/Contact.tsx`** (Server Component, `#contact`):
    - `<h2>` with `profile.contactHeading`, the pitch paragraph and the location line
    - primary accent button `<a href="mailto:yapalexwork@gmail.com">Email me</a>`, with the address also shown as visible, selectable text next to or under it (for visitors without a mail client)
    - secondary button "LinkedIn" → `profile.linkedin` with `target="_blank" rel="noopener noreferrer"`
    - if `getResumeHref()` (D-006) is non-null, a tertiary "View resume" link

    All values come from `src/data/profile.ts`.
  - **`src/components/SiteFooter.tsx`** (Server Component):
    - `© {year} Alexius Yap`, where `year` comes from `new Date().getFullYear()` at build time (acceptable for a static site; it updates on each deploy)
    - icon links: email (`MailIcon`, `aria-label="Email Alexius Yap"`) and LinkedIn (`LinkedInIcon`, `aria-label="Alexius Yap on LinkedIn"`, new tab, `rel="noopener noreferrer"`)
    - small muted text "Built with Next.js"
  - **Security requirements:**
    - [ ] No `<form>`, no `route.ts`, no `"use server"`, no `.env*` files with secrets, no `NEXT_PUBLIC_*` variables.
    - [ ] The only email on the site is `yapalexwork@gmail.com`.
    - [ ] No `tel:` links and no phone number anywhere in `src/` or `out/`.
    - [ ] The location string is exactly `Cebu City, Philippines · Open to remote` (no street address).
- **Open questions:** none

## D-006: Resume delivery and personal-data exposure
- **Status:** Finalized
- **Date:** 2026-12-12
- **Decision:** Serve a static, privacy-reduced PDF at `/alexius-yap-resume.pdf` (file: `public/alexius-yap-resume.pdf`), supplied and sanitized by the owner. Send it with `X-Robots-Tag: noindex, nofollow` so search engines don't index it. A build-time existence check hides every resume link if the file is missing, so the site never ships a broken link.
- **Alternatives considered:**
  - HTML resume page. More work, and recruiters expect a PDF. Possible later addition.
  - Resume sent on request. Too much friction for recruiters.
  - Google Drive or LinkedIn link. A third-party dependency with sharing-setting risks and tracking.
- **Rationale:** Simple and conventional. The privacy reduction and `noindex` are the main mitigations, since a public PDF can be archived forever.
- **Security:** Low risk if the requirements below are met. Threats considered: exposure of the phone or address (spam, doxxing, SIM-swap targeting), hidden PDF metadata (author account, file paths, edit history), and active PDF content (JavaScript, attachments). `noindex` keeps the PDF out of search results but doesn't make it private; anyone with the link can still download it.
- **Implementation notes:**
  - **`src/lib/resume.ts`** (server-only module; imports `node:fs` and `node:path`): `export function getResumeHref(): string | null`. It returns `"/" + profile.resumeFile` if `fs.existsSync(path.join(process.cwd(), "public", profile.resumeFile))`. Otherwise it returns `null` and calls `console.warn("[resume] public/alexius-yap-resume.pdf not found; resume links hidden")` once. It is evaluated at build time (static export).
  - **Resume links** (hero "View resume" and contact "View resume") are plain `<a href={href} target="_blank" rel="noopener noreferrer">`, not `next/link`, because the PDF is a static asset. Render them only when `href !== null`.
  - **`vercel.json`** (D-007) adds `X-Robots-Tag: noindex, nofollow` for source `/alexius-yap-resume.pdf`. Do not block the PDF in `robots.txt`, because crawlers have to fetch it to see the `noindex` header.
  - **Owner pre-publish checklist** (the reviewer verifies it when the PDF is added):
    - [ ] No phone number, street address, date of birth or ID numbers in the PDF.
    - [ ] Metadata cleaned: Author, Creator/Producer, custom XMP. Title set to "Alexius Yap – Resume".
    - [ ] Exported fresh as a plain PDF: no embedded JavaScript, attachments, form fields, comments or tracked changes.
    - [ ] The email in the PDF is `yapalexwork@gmail.com`.
    - [ ] File size is 500 KB or less.
  - **Acceptance:**
    - Build without the PDF: no resume link is rendered anywhere and the build passes.
    - Build with the PDF: both links work and the deployed response includes `X-Robots-Tag: noindex, nofollow`.
- **Open questions:** none. Supplying the sanitized PDF is an owner action, and the site works without it.

## D-007: Static export, security headers and Content-Security-Policy
- **Status:** Finalized
- **Date:** 2026-12-12
- **Decision:**
  - Build as a pure static export (`output: "export"`). Remove `cacheComponents` and `partialPrefetching` from `next.config.ts`; the site has no dynamic data, so neither is needed.
  - Set security headers at the Vercel layer via `vercel.json`, which applies to static output; Next's `headers()` does not.
  - Use a CSP with `script-src 'self' 'unsafe-inline'` for v1, as an accepted, logged risk. Hash-based CSP hardening is a later follow-up.
  - Deploy on the default Vercel domain for now.
- **Alternatives considered:**
  - Nonce-based CSP. Needs per-request rendering, which is incompatible with static export.
  - Hash-based `script-src` generated by a post-build script. Strongest option, deferred as follow-up hardening.
  - No CSP. Rejected.
  - Keeping a server runtime. Rejected: no need, and more attack surface.
- **Rationale:** No backend, no user-generated content and no third-party scripts make the remaining XSS risk very low. Pure static output removes the server attack surface entirely.
- **Security:**
  - **Accepted risk (owner, v1):** `script-src 'unsafe-inline'` weakens XSS defense-in-depth. It is accepted because Next.js static export emits inline bootstrap scripts, and nonces need a server. Mitigated by having no user input, no third-party scripts, and no `dangerouslySetInnerHTML`.
  - **Follow-up (not yet scheduled):** a hash-based CSP for inline scripts, generated post-build. Needs its own decision.
  - HSTS is set without `preload` until there's a custom domain.
- **Implementation notes:**
  - **`next.config.ts`** becomes:
    ```ts
    const nextConfig: NextConfig = {
      output: "export",
      images: { unoptimized: true }, // next/image's optimizer needs a server; static export requires this
      turbopack: { rules: { "*.css": { loaders: ["@tailwindcss/turbopack"], as: "*.css" } } },
    };
    ```
  - **`vercel.json`** at the project root:
    ```json
    {
      "headers": [
        {
          "source": "/(.*)",
          "headers": [
            { "key": "Content-Security-Policy", "value": "default-src 'self'; script-src 'self' 'unsafe-inline'; style-src 'self' 'unsafe-inline'; img-src 'self' data:; font-src 'self'; connect-src 'self'; object-src 'none'; frame-src 'none'; base-uri 'self'; form-action 'self'; frame-ancestors 'none'; upgrade-insecure-requests" },
            { "key": "Strict-Transport-Security", "value": "max-age=63072000; includeSubDomains" },
            { "key": "X-Content-Type-Options", "value": "nosniff" },
            { "key": "Referrer-Policy", "value": "strict-origin-when-cross-origin" },
            { "key": "Permissions-Policy", "value": "camera=(), microphone=(), geolocation=(), browsing-topics=()" },
            { "key": "X-Frame-Options", "value": "DENY" },
            { "key": "Cross-Origin-Opener-Policy", "value": "same-origin" }
          ]
        },
        {
          "source": "/alexius-yap-resume.pdf",
          "headers": [ { "key": "X-Robots-Tag", "value": "noindex, nofollow" } ]
        }
      ]
    }
    ```
  - These headers apply only on Vercel, not under `next dev`. That is expected; dev mode needs `eval` for HMR anyway.
  - **Acceptance:**
    - [ ] `npm run build` succeeds and produces `out/index.html`. There are no route handlers, server actions or middleware/proxy files.
    - [ ] On the deployed site, the response headers match the list above (check with browser devtools or `curl -I`), and securityheaders.com grades it A or better.
    - [ ] No CSP violations in the browser console on the deployed page.
    - [ ] The site is reachable only over HTTPS.
- **Open questions:** none

## D-008: Case studies as Markdown content files (supersedes D-003)
- **Status:** Finalized
- **Date:** 2026-12-12
- **Decision:**
  - **Files:** each case study, including its architecture diagram, is one Markdown file in `src/data/projects/<slug>.md`. Adding a project means adding a file, with no code change. (The location follows the CLAUDE.md convention that content lives in `src/data/`.)
  - **Format:** structured fields and the diagram (layers, nodes, edges) go in YAML frontmatter. The Markdown body is the narrative summary.
  - **Parsing:** files are parsed and validated only at build time:
    - frontmatter is split by a small in-house function and parsed with `yaml`
    - the whole shape is validated with a strict `zod` schema plus cross-field checks
    - the body is parsed to an AST with `mdast-util-from-markdown`, checked against an allowlist of node types and link protocols, and rendered by our own allowlist React renderer

    Any invalid file fails `npm run build` with an error naming the file and field.
  - **Template:** `src/data/projects/_template.md` and `src/data/projects/README.md` document the format. The template is validated in every build but never published.
- **Alternatives considered:**
  - Diagram in a custom fenced-block syntax (e.g. `A -> B : label`). Rejected: needs a hand-written parser (more code, more edge cases, worse error messages) while gaining little over YAML.
  - Diagram as a fenced ```yaml block in the body. Rejected: two parse paths for one file, with no benefit.
  - MDX. Rejected: MDX compiles content to executable JS, so content becomes code. That is the opposite of "no raw HTML / build-time data only".
  - `react-markdown`. Rejected: larger dependency tree, and it silently drops raw HTML instead of failing the build.
  - `gray-matter` for frontmatter. Rejected: no release since 2019, bundles an old `js-yaml`, and includes an eval-based `---js` frontmatter engine.
  - Contentlayer or a headless CMS. Rejected: unmaintained, or a third-party service.
  - TS data module (D-003). Rejected: the owner wants to add projects without touching code.
- **Rationale:** YAML frontmatter is one parse step and one schema. Its errors map cleanly to field paths, and it's familiar (like a Laravel config array). An AST allowlist renderer makes "no raw HTML" a hard guarantee instead of a configuration option.
- **New dependencies** (install with `npm install --save-exact`, latest stable of the stated major, and commit `package-lock.json`):
  | Package | Type | Why | Supply-chain notes |
  |---|---|---|---|
  | `zod` (4.x) | dependency | Schema validation, and the source of the TS types (`z.infer`, like a typed Laravel FormRequest) | Zero dependencies, very widely used, actively maintained |
  | `yaml` (2.x, by eemeli) | dependency | YAML 1.2 parser with alias limits and duplicate-key detection | Zero dependencies, actively maintained. Core schema has no custom tags or code execution |
  | `mdast-util-from-markdown` (2.x) | dependency | CommonMark → mdast AST, so we can validate and render with an allowlist | From the unified/syntax-tree collective (also used by `react-markdown`); small, maintained |
  | `@types/mdast` | devDependency | Types for the AST | Types only |

  All of these run only at build time inside Server Components, so they ship 0 KB to the browser.
- **Security:**
  - Threats considered:
    - raw HTML or script injection through Markdown
    - `javascript:` or `data:` links
    - YAML alias bombs (billion laughs), duplicate keys and custom tags
    - prototype-pollution keys
    - oversized files
    - typos silently publishing wrong content
    - supply-chain risk from new packages
    - client-bundle leakage of the parser
    - confidentiality of employer details
  - Mitigations: every item in the security requirements below.
  - Residual risk: Low.
  - Confidentiality: content stays at the level already stated on the owner's resume. Diagrams are high-level and use only the generic component names listed in the content files below.
- **Implementation notes:**

  **A. Files**
  - `src/lib/content/schema.ts`: zod schemas and exported types `CaseStudyFrontmatter`, `Layer`, `ArchNode`, `ArchEdge`.
  - `src/lib/content/frontmatter.ts`: `splitFrontmatter(source: string): { data: string; body: string }`.
  - `src/lib/content/markdown.ts`: `parseBody(md: string, file: string): Root` (mdast), which validates against the allowlist.
  - `src/lib/content/projects.ts`: `getProjects(): CaseStudy[]`, where `type CaseStudy = CaseStudyFrontmatter & { body: Root }`. It imports `node:fs`, so accidentally importing it into a client component breaks the build.
  - `src/components/case-study/MarkdownBody.tsx`: allowlist renderer (Server Component).
  - Content: `src/data/projects/README.md`, `src/data/projects/_template.md` and the three content files in section G.

  **B. Loader behavior (`getProjects`)**
  1. Read the directory `path.join(process.cwd(), "src", "data", "projects")` with `fs.readdirSync`, sorted alphabetically.
  2. Ignore `README.md` and any file not ending in `.md`. Every other `.md` file must match `/^_?[a-z0-9]+(?:-[a-z0-9]+)*\.md$/`; otherwise throw.
  3. Throw if a file is larger than 64 KB (`fs.statSync().size`).
  4. Read as UTF-8, strip a leading BOM, and normalize `\r\n` to `\n` (the owner is on Windows).
  5. `splitFrontmatter`: the file must start with `---\n`. The frontmatter ends at the next line that is exactly `---`. Throw if either delimiter is missing.
  6. Parse the YAML with `parseDocument(data, { schema: "core", uniqueKeys: true, maxAliasCount: 0, prettyErrors: true })`. Throw if `doc.errors.length > 0` or `doc.warnings.length > 0`. Then call `doc.toJS()`.
  7. Validate with `caseStudySchema.safeParse`. On failure, throw an `Error` that lists `file: path.to.field — message` for every issue.
  8. Run the cross-field checks (section D) and `parseBody` (section E).
  9. Files starting with `_` (the template) are fully validated but excluded from the result, as are files with `draft: true`.
  10. For non-underscore files, the filename without `.md` must equal `slug`, and slugs must be unique.
  11. Return the projects sorted by `order` ascending, then by `slug`.
  12. Collect errors from all files and throw one combined `Error`, so a single build shows every problem.

  **C. Frontmatter schema (zod 4, all objects strict: use `z.strictObject`, so unknown keys are rejected)**
  ```ts
  const text = (max: number) => z.string().trim().min(1).max(max)
    // eslint-disable-next-line no-control-regex -- intentionally matching control characters
    .refine(s => !/[\u0000-\u0008\u000B\u000C\u000E-\u001F\u007F]/.test(s), "control characters not allowed");
  export const layer = z.enum(["client", "service", "data", "cache", "infra", "external", "legacy"]);
  const httpsUrl = z.string().max(200).regex(/^https:\/\/\S+$/).refine(u => { try { return new URL(u).protocol === "https:"; } catch { return false; } });
  export const caseStudySchema = z.strictObject({
    slug: z.string().max(60).regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/),
    title: text(80),
    company: text(80),
    role: text(60).optional(),
    period: text(40).optional(),
    kind: z.enum(["professional", "personal", "freelance"]),
    order: z.number().int().min(1).max(99),
    draft: z.boolean().default(false),
    tagline: text(160),
    stack: z.array(text(30)).min(1).max(12),
    highlights: z.array(z.strictObject({ title: text(40), layer, points: z.array(text(220)).min(1).max(6) })).min(1).max(3),
    achievements: z.array(z.strictObject({ value: text(12).optional(), label: text(120) })).min(2).max(5),
    architecture: z.strictObject({
      caption: text(200),
      nodes: z.array(z.strictObject({
        id: z.string().regex(/^[a-z0-9-]{1,32}$/),
        label: text(20), detail: text(24).optional(), layer,
        col: z.number().int().min(0).max(2), row: z.number().int().min(0).max(5),
      })).min(2).max(9),
      edges: z.array(z.strictObject({
        from: z.string(), to: z.string(), label: text(32).optional(), bidirectional: z.boolean().default(false),
      })).max(12),
    }),
    links: z.strictObject({ live: httpsUrl.optional(), source: httpsUrl.optional() }).optional(),
  });
  ```

  **D. Cross-field checks** (each failure is a build error that names the file)
  - Node `id`s are unique.
  - No two nodes share the same `(col,row)`.
  - Every edge `from` and `to` is an existing node id, and `from !== to`.
  - No duplicate edges for the same unordered node pair (use `bidirectional: true` instead).
  - Routing rules (D-009):
    - A same-row edge must have no node in the cells strictly between the two columns.
    - For an edge between different rows, with U = the upper node and L = the lower node, there must be no node in column `L.col` at rows strictly between `U.row` and `L.row`. A same-column edge is the special case where both nodes are in one column.

  **E. Markdown body rules (`parseBody`)**
  - The body is required: 1–2000 characters after trimming.
  - Allowed mdast node types: `root`, `paragraph`, `text`, `strong`, `emphasis`, `inlineCode`, `link`, `list`, `listItem`, `break`. Anything else (`html`, `heading`, `image`, `imageReference`, `linkReference`, `definition`, `code`, `blockquote`, `thematicBreak`, …) is a build error that reports `file:line` (from `node.position.start.line`) and the node type, e.g. "raw HTML is not allowed".
  - `link.url` must match `/^https:\/\//` or `/^mailto:[^\s@]+@[^\s@]+$/`. Anything else (`http:`, `javascript:`, `data:`, relative) is a build error.
  - **`MarkdownBody.tsx`** renders the AST recursively with a `switch` on `node.type`:
    - `paragraph`, `strong`, `emphasis`, `list`, `listItem` and `break` map to `p`, `strong`, `em`, `ul`/`ol` (by `ordered`), `li` and `br`
    - `inlineCode` → `code`
    - `text` → a plain string (React escapes it)
    - `link` → `<a href={url}>`, adding `target="_blank" rel="noopener noreferrer"` for `https:` links
    - the `default` branch renders `null` (defense in depth)

    Keys are array indexes.

  **F. Card rendering (replaces the D-003 component list)**
  - `src/components/Projects.tsx` maps `getProjects()` to `CaseStudyCard`.
  - `CaseStudyCard.tsx`: `<article id={slug} aria-labelledby={`${slug}-title`}>`, a `rounded-3xl` surface card (D-002) with a grid of `lg:grid-cols-[minmax(0,1.1fr)_minmax(0,1fr)]`, stacked below `lg`.
    - **Left column:**
      - eyebrow: `company` · `role` (if any), plus a small `kind` badge ("Professional")
      - `<h3 id={`${slug}-title`}>`, then `tagline`, then `<MarkdownBody>`, then the `stack` tag row
      - highlights in a `sm:grid-cols-2` grid, each a `PointList`: an `<h4>` colored by layer (D-002 `layerStyles`) plus a `<ul>`
      - achievements via `AchievementTiles` as a `<dl>`. Each tile shows its `value` (if present) in large `font-mono` emerald text with the `label` in muted text. Tiles with no value show an emerald check icon (`aria-hidden`) and the label in the normal text color.
    - **Right column:** `ArchitecturePanel` (D-009).
  - `links`, when present, render as small outline buttons "Live site" / "Source" (new tab, `rel="noopener noreferrer"`). None are present in v1.
  - No screenshots in v1.

  **G. Initial content files (create exactly these)**

  `src/data/projects/goreact-ai-transcription.md`:
  ````markdown
  ---
  slug: goreact-ai-transcription
  title: AI transcription pipeline
  company: GoReact (via CoDev Philippines)
  kind: professional
  order: 1
  tagline: Asynchronous AI transcription for a video-based learning and assessment SaaS used by 800+ institutions.
  stack: [Laravel, PHP 8, Laravel Horizon, AssemblyAI, PubNub, MySQL, Angular]
  highlights:
    - title: Backend & queues
      layer: service
      points:
        - Laravel background jobs, managed by Horizon, send transcription requests to AssemblyAI
        - Authenticated webhooks receive transcription results
        - Transcript-processing workflows behind the platform's AI features
    - title: Integrations & real-time
      layer: external
      points:
        - Third-party API integration with AssemblyAI
        - Real-time notifications delivered through PubNub
  achievements:
    - value: "800+"
      label: institutions use the platform
    - label: Transcription work runs in background jobs managed by Laravel Horizon
    - label: Transcription results delivered through authenticated webhooks
  architecture:
    caption: High-level transcription flow (simplified)
    nodes:
      - { id: client, label: Web client, detail: Angular, layer: client, col: 1, row: 0 }
      - { id: pubnub, label: PubNub, detail: real-time, layer: external, col: 2, row: 0 }
      - { id: api, label: Laravel API, layer: service, col: 1, row: 1 }
      - { id: mysql, label: MySQL, layer: data, col: 0, row: 2 }
      - { id: workers, label: Queue workers, detail: Laravel Horizon, layer: service, col: 1, row: 2 }
      - { id: assemblyai, label: AssemblyAI, detail: transcription, layer: external, col: 2, row: 2 }
    edges:
      - { from: client, to: api, label: HTTPS }
      - { from: api, to: workers, label: dispatch jobs }
      - { from: workers, to: assemblyai, label: transcription request }
      - { from: assemblyai, to: api, label: authenticated webhook }
      - { from: workers, to: mysql, label: transcripts }
      - { from: api, to: pubnub, label: publish }
      - { from: pubnub, to: client, label: real-time notifications }
  ---
  GoReact is a video-based learning and assessment SaaS platform used by 800+ institutions. Through CoDev Philippines, I build and maintain Laravel services and APIs for its backend.

  For the platform's AI features I integrated **AssemblyAI** transcription. Background jobs managed by **Laravel Horizon** send the API requests, results come back through authenticated webhooks, and transcript-processing workflows feed the AI features. Users are notified in real time through **PubNub**.
  ````

  `src/data/projects/kredo-learning-platform.md`:
  ````markdown
  ---
  slug: kredo-learning-platform
  title: Online learning platform & payments
  company: Kredo IT Abroad
  role: Development Leader
  kind: professional
  order: 2
  tagline: Laravel and Vue.js learning platform on AWS serving 3,553 students and 336 teachers, with Stripe payments.
  stack: [Laravel, Vue.js, MySQL, AWS, Stripe, Pusher, Laravel Sanctum]
  highlights:
    - title: Payments
      layer: external
      points:
        - Stripe subscriptions and one-time lesson payments
        - Stripe webhook signature verification
        - Idempotent processing to prevent duplicate charges
        - Refunds and audit trails
    - title: Platform & security
      layer: service
      points:
        - Laravel Sanctum authentication with role-based access control
        - Admin dashboards
        - Real-time notifications with Pusher
        - Error reporting to Slack
    - title: Infrastructure
      layer: infra
      points:
        - Upgraded production from Ubuntu 20.04 to 24.04 LTS and PHP to 8.3 for security remediation, without disrupting the live platform
        - CI/CD pipelines and AWS infrastructure
  achievements:
    - value: "3,553"
      label: students on the platform
    - value: "336"
      label: teachers on the platform
    - value: "Up to 4"
      label: engineers led as Development Leader
    - label: Idempotent Stripe webhook processing prevents duplicate charges
    - label: OS and PHP security upgrades shipped without disrupting the live platform
  architecture:
    caption: High-level platform architecture (simplified)
    nodes:
      - { id: web, label: Web app, detail: Vue.js · dashboards, layer: client, col: 1, row: 0 }
      - { id: pusher, label: Pusher, detail: real-time, layer: external, col: 2, row: 0 }
      - { id: slack, label: Slack, detail: error reports, layer: external, col: 0, row: 1 }
      - { id: api, label: Laravel API, detail: Sanctum · RBAC, layer: service, col: 1, row: 1 }
      - { id: stripe, label: Stripe, detail: payments, layer: external, col: 2, row: 1 }
      - { id: mysql, label: MySQL, layer: data, col: 1, row: 2 }
      - { id: aws, label: AWS hosting, detail: Ubuntu 24.04 · PHP 8.3, layer: infra, col: 2, row: 2 }
    edges:
      - { from: web, to: api, label: HTTPS }
      - { from: api, to: stripe, label: payments · signed webhooks, bidirectional: true }
      - { from: api, to: pusher, label: events }
      - { from: pusher, to: web, label: real-time notifications }
      - { from: api, to: slack, label: error reports }
      - { from: api, to: mysql, label: Eloquent ORM }
  ---
  As Development Leader at Kredo IT Abroad, I led a team of up to 4 engineers on an online learning platform built with Laravel, Vue.js and MySQL on AWS. It serves 3,553 students and 336 teachers.

  Payments run on **Stripe**: subscriptions and one-time lesson payments, with webhook signature verification, idempotent processing to prevent duplicate charges, refunds and audit trails. Access is secured with **Laravel Sanctum** and role-based access control, and admins work from dedicated dashboards.

  For security remediation, I upgraded production from Ubuntu 20.04 to 24.04 LTS and PHP to 8.3 without disrupting the live platform.
  ````

  `src/data/projects/goreact-legacy-modernization.md`:
  ````markdown
  ---
  slug: goreact-legacy-modernization
  title: Legacy modernization
  company: GoReact (via CoDev Philippines)
  kind: professional
  order: 3
  tagline: Migrating a live production codebase from CodeIgniter and AngularJS to Laravel and Angular.
  stack: [PHP, CodeIgniter, Laravel, AngularJS, Angular, PHPUnit]
  highlights:
    - title: Backend migration
      layer: service
      points:
        - CodeIgniter to Laravel migration of a live production codebase
        - Production debugging
    - title: Frontend migration
      layer: client
      points:
        - AngularJS to Angular migration
    - title: Quality
      layer: infra
      points:
        - Automated tests with PHPUnit
        - Code review
  achievements:
    - label: CodeIgniter → Laravel migration of a live production codebase
    - label: AngularJS → Angular frontend migration
    - label: Automated tests with PHPUnit
  architecture:
    caption: Legacy stack (left) and target stack (right), simplified
    nodes:
      - { id: angularjs, label: AngularJS UI, detail: legacy frontend, layer: legacy, col: 0, row: 0 }
      - { id: angular, label: Angular UI, detail: target frontend, layer: client, col: 2, row: 0 }
      - { id: codeigniter, label: CodeIgniter app, detail: legacy backend, layer: legacy, col: 0, row: 1 }
      - { id: laravel, label: Laravel, detail: target backend, layer: service, col: 2, row: 1 }
      - { id: tests, label: Automated tests, detail: PHPUnit, layer: infra, col: 2, row: 2 }
    edges:
      - { from: angularjs, to: angular, label: migrated to }
      - { from: codeigniter, to: laravel, label: migrated to }
      - { from: angularjs, to: codeigniter, label: HTTP }
      - { from: angular, to: laravel, label: HTTP }
      - { from: tests, to: laravel, label: covers }
  ---
  GoReact's production codebase was originally built on CodeIgniter and AngularJS. I worked on migrating it to **Laravel** and **Angular** while it stayed live in production, supported by PHPUnit automated tests, production debugging and code review.
  ````

  **H. `_template.md` and `README.md`**
  - `_template.md` is a valid file (it must pass validation) with `slug: example-project`, `draft: true`, `order: 99`, a 3-node diagram with 2 edges, and a 2-sentence body. Every field has a YAML `#` comment explaining it, including allowed values, max lengths and the grid rules. The filename-equals-slug rule is skipped for `_`-prefixed files.
  - `README.md` sections:
    1. **How to add a project:** copy `_template.md` to `<slug>.md`, set `slug` to match the filename, remove `draft: true`, then run `npm run dev` to preview and `npm run build` to validate.
    2. **Field reference:** a table of every field with type, limits and whether it's required.
    3. **Diagram guide:** the 3-column × up-to-6-row grid, the layers and their colors, routing rules with a small ASCII example, `bidirectional`, and the fact that edge labels appear in the "Connections" list.
    4. **Markdown allowed in the body:** paragraphs, bold, italic, inline code, lists, and `https:`/`mailto:` links only. No HTML, headings or images.
    5. **Confidentiality checklist:** no internal hostnames, IPs, credentials, customer data or NDA content; only metrics you can defend in an interview.
    6. **Deploying:** changes go live on the next Vercel deploy (push to git).

  **Security requirements**
  - [ ] No `dangerouslySetInnerHTML`, `rehype-raw`, `react-markdown`, MDX or `gray-matter` in the project.
  - [ ] Only the four packages listed above are added. Versions are pinned exactly, the lockfile is committed, and `npm audit` reports no high or critical issues.
  - [ ] `src/lib/content/*` and `MarkdownBody.tsx` are never imported by a `"use client"` module. The production client JS contains none of `yaml`, `zod` or `mdast` (check that `out/_next/static` doesn't contain the string `mdast-util-from-markdown`).
  - [ ] YAML is parsed with `uniqueKeys: true` and `maxAliasCount: 0`, and warnings or errors fail the build.
  - [ ] All objects in the schema are strict (unknown keys fail).
  - [ ] Only `https:` and `mailto:` links are accepted in content.

  **Acceptance: each of these temporary changes must make `npm run build` fail with a clear `file:field` or `file:line` message**
  - an unknown frontmatter key (e.g. `titel:`)
  - an edge pointing to a missing node
  - two nodes in the same cell
  - a straight edge passing through an occupied cell
  - `<b>hi</b>` or a `# Heading` in the body
  - a `[x](javascript:alert(1))` or `http://` link
  - a YAML alias (`&a` / `*a`)
  - a duplicate YAML key
  - a filename that doesn't match its slug
  - a duplicate slug
  - a file larger than 64 KB

  **Also:**
  - Copying `_template.md` to a new valid file (without `draft`) and rebuilding shows a new card with no code change.
  - The three initial case studies render in the order 1, 2, 3.
- **Open questions:** none

## D-009: Architecture diagram rendering from Markdown data (supersedes D-004)
- **Status:** Finalized
- **Date:** 2026-12-12
- **Decision:**
  - **Approach:** keeps D-004 option A. A Server Component renders an inline SVG from the validated `architecture` frontmatter (D-008), with no client JS and no extra dependency.
  - **Layout:** a fixed 3-column grid with deterministic straight/elbow routing, arrowheads, and optional bidirectional edges.
  - **Edge labels:** listed in a visible "Connections" list under the diagram rather than drawn on the lines. This keeps the diagram uncluttered and makes it accessible.
  - **Small screens:** below `md`, the SVG is replaced by a layer-grouped list.
  - **Legacy layer:** rendered with a dashed stroke.
- **Alternatives considered:** as in D-004 (hand-drawn SVG, Mermaid in the browser or at build time, raster images). All rejected for the same reasons: harder to keep consistent, more attack surface, or less accessible. Labels drawn on the lines were rejected because they collide with nodes in the 60px gaps between columns.
- **Rationale:** The owner edits only YAML in a `.md` file and the diagram updates on the next build. Deterministic routing plus build-time collision checks (D-008 section D) guarantee readable output.
- **Security:** Low risk. Everything is generated via JSX from schema-validated data, and labels are escaped text nodes. No `dangerouslySetInnerHTML`, `<foreignObject>`, `<script>`, `<image>` or external `href`. No `style={{…}}`; colors come from literal Tailwind classes (D-002 `layerStyles`). No client JS.
- **Implementation notes:**
  - **Geometry (`src/components/case-study/diagramLayout.ts`, a pure function so it's easy to test)**
    - Node box: 160×56, `rx` 10.
    - Node position: `x = 20 + col*220`, `y = 20 + row*110`.
    - `viewBox = "0 0 640 " + (maxRow*110 + 96)`, where `maxRow` is the largest `row` in the diagram.
    - Centers: `cx = x + 80`, `cy = y + 28`.
    - Same-row edge: a horizontal line at `cy` from the facing side of one node (`x+160` or `x`) to the facing side of the other.
    - Different-row edge, with U = upper node and L = lower node: the points are `(U.cx, U.y+56)`, then `(U.cx, gy)`, then `(L.cx, gy)`, then `(L.cx, L.y)`, where `gy = U.y + 56 + 27` (the middle of the gutter under U's row). Collapse duplicate points when `U.col === L.col`. If `from` is the lower node, reverse the point order so the arrow ends at `to`.
    - The path is `M … L …`, with `fill="none"`, a 1px stroke at `stroke-white/25`, and `markerEnd` set to an arrow marker. Bidirectional edges also get `markerStart`.
  - **`ArchitectureDiagram.tsx` (Server Component)**
    - `<svg viewBox=… role="img" aria-labelledby={`${slug}-diagram-title`} className="w-full h-auto">` containing `<title id=…>` (from the caption), then `<defs>` with one `<marker id={`${slug}-arrow`} viewBox="0 0 8 8" refX="7" refY="4" markerWidth="8" markerHeight="8" orient="auto-start-reverse">` holding a small triangle path with a `fill-white/50` class.
    - Edges are drawn first, then nodes.
    - Node: a `<rect>` with the layer classes `fill-layer-*/15` and `stroke-layer-*/60`, `strokeWidth={1}`. The `legacy` layer adds `strokeDasharray="4 3"`.
    - `label`: a `<text>` at `cx`, `y+24`, `textAnchor="middle"`, class `font-sans text-[13px] fill-text`.
    - `detail` (if present): a `<text>` at `y+42`, class `font-mono text-[11px] fill-muted`.
    - Marker ids are prefixed with the slug so they stay unique on the page.
  - **`ArchitecturePanel.tsx`:** a `rounded-2xl` panel on `bg-surface-2` with a faint dot-grid background (a CSS `radial-gradient` in a Tailwind arbitrary value or a class in `globals.css`; not an inline style). It contains:
    - an `<h4>` reading "System architecture"
    - `<figure>`:
      - the SVG wrapper `hidden md:block`
      - `ArchitectureList` (`md:sr-only`; see Accessibility below)
      - `<figcaption>` with the caption
    - a legend showing only the layers used (swatch plus a human name: Client, Service, Data, Cache, Infrastructure, External, Legacy)
    - a "Connections" `<ul>` showing on all sizes, with one item per edge: "From label → To label" (or "↔" when bidirectional) followed by " · label" if there is one
  - **`ArchitectureList.tsx`:** nodes grouped by layer, in layer-enum order. Each group has a small heading with the layer name and items with a colored left border (`border-l-2 border-layer-*`), showing `label` plus `detail` in mono.
  - **Accessibility:** the SVG is labelled by its `<title>`, and the visible Connections list plus the layer list (or the legend) give a full text equivalent. There's no need for a separate `sr-only` duplicate on desktop, but the node list must exist in the DOM at all sizes: render `ArchitectureList` with `md:sr-only` instead of `md:hidden` so screen readers on desktop still get it.
  - **Security requirements:**
    - [ ] No `"use client"`, `dangerouslySetInnerHTML`, `<foreignObject>`, `<script>`, `<image>`, `<use>` or `href` inside the SVG.
    - [ ] No `style` prop. All colors come from literal classes in `layerStyles.ts`.
    - [ ] No new dependency beyond D-008's.
  - **Acceptance:**
    - [ ] All three initial diagrams render without lines crossing through node boxes, at 1280px and 768px.
    - [ ] At 360px, the list view and Connections list render and the SVG is hidden. At `md+`, the list is visually hidden (`sr-only`) but still in the DOM.
    - [ ] Arrowheads point at `to` nodes. The Kredo `api` ↔ `stripe` edge has arrowheads at both ends.
    - [ ] Legacy nodes have dashed borders.
    - [ ] A screen reader announces the diagram title, and the node and connection lists are reachable.
- **Open questions:** none
