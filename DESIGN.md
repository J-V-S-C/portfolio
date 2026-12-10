# DESIGN.md — João Cortabitart Portfolio ("Quiet Sovereign")

> **Status:** Locked after User Grill-Me Alignment  
> **Direction:** Calm Light Architectural Editorial (Warm Alabaster · Deep Charcoal · Sovereign Forest)  
> **Languages:** Automatic Brazilian Portuguese (`pt-BR`) & English (`en`) via Geo/Browser detection + quiet `EN | PT` header toggle  
> **Core Principle:** Human presence upfront, broad market hiring clarity, functional interactive 3D architecture explorer, visual-first ranked product screenshots, and optional deep technical detail on demand.

---

## 1. Aesthetic Anchor & Tone

- **External Anchors:** Swiss private banking annual monographs (Lombard Odier / Pictet), Phaidon architectural editions, and gallery sculpture plinths under natural daylight.
- **Voice:** Calm, direct, clear, and bilingual (`en` / `pt-BR`). No dark-mode hostility, no cockpit toolbars, no synthetic AI placeholders, no fabricated claims.
- **3-Second Comprehension:** Recruiters and clients immediately see João's editorial portrait, full-stack & backend positioning, broad core stack (`Node.js · TypeScript · React · Next.js · PostgreSQL · Python · Docker · AWS · Applied AI`), measured outcomes (`20 min → 3 sec`, `30 min → 10 sec`, `100+ doors`), and real product screenshots.

---

## 2. Information Architecture & Layout

- **Max Width & Grid:** `max-w-[1140px]` centered container, 12-column Swiss grid, generous vertical rhythm (`py-16 lg:py-24`) and 40%+ breathing room.
- **Single-Row Minimal Header (`72px`, sticky):**
  - Left: `João Cortabitart` clean serif wordmark.
  - Right: 4 quiet links (`Work / Projetos`, `About / Sobre`, `Résumé / Currículo` pointing directly to the locale-matching PDF, `Contact / Contato`) + a hairline-separated quiet `EN | PT` language toggle.
- **Homepage Flow:**
  1. **Editorial Portrait Hero (7/5 Split):**
     - Left (7 cols): Role & location line, `Cormorant Garamond` H1, clear 2-sentence lead naming core technologies naturally, quiet Core Stack strip, and 2 calm buttons (`Selected Work / Ver Projetos`, `Download Résumé / Baixar Currículo`).
     - Right (5 cols): João's real editorial portrait (`/media/Joao-Cortabitart.jpg`) inside a `1px solid #DDD8CE` warm-stone mat (`bg-plinth p-3`, `aspect-[4/5]`, subtle warm-monochrome resting finish warming smoothly to natural color on hover).
  2. **Quiet Impact Strip (`border-y`):** 3 open columns (`20 min → 3 sec`, `30 min → 10 sec`, `100+ doors / portas`)—zero card boxes.
  3. **Selected Work (`#work`):**
     - Visual-first 2×2 editorial grid for `MasterMe`, `YouCourse`, `Clinical Simulator`, and `MindBox` leading with broad market hiring keywords and #1 ranked product screenshots.
     - Compact 2-column **"Backend & Mobile Systems"** strip beneath for `NERSEC Access Controller (UFSM)` and `CtGrana`.
  4. **Functional 3D Interactive Stack & Systems Explorer (`#stack`):**
     - Dedicated 2-column section below Selected Work (`5 cols` Porcelain & Forest Architectural System Maquette / `7 cols` Interactive Layer & Proof Panel).
     - Four domain-specific 3D architectural tiers carved in matte warm porcelain (`#F4F1EA` / `#E6E1D6`) with hairline charcoal linework (`#8E897F`) illuminating in Sovereign Deep Forest (`#163A2E`) with porcelain sub-elements (`#F7F5F0`) when active:
       - `01 Frontend`: Suspended multi-panel UI viewport deck (header bar, sidebar, content canvas, cards).
       - `02 Backend & APIs`: Central octagonal API routing hub flanked by parallel worker/queue channels.
       - `03 Data & Applied AI`: Stacked relational storage cylinders + cache drum bridged to a faceted rotating AI reasoning octahedron.
       - `04 Cloud & DevOps`: Grounded 3×2 modular container & edge delivery grid over a fine blueprint coordinate plane.
     - Connected by 4 slender vertical signal conduits carrying calm deep-forest data pulses, with full Three.js Raycaster picking, drag-to-orbit, zero toolbar clutter, and an immediate matching clickable SVG fallback when WebGL is unavailable or `prefers-reduced-motion: reduce` is active.
     - Right panel syncs bidirectionally with the 3D tiers, showing layer explanation, scannable core technologies, and clickable proof links to every verified project using that layer.
  5. **Experience & Education (`bg-[#EFECE4]/60 border-y`):** 2-column editorial ledger (`UFSM — NERSEC`, `Spray Solutions`, `FIAP`, `CTISM / UFSM`).
  6. **Calm Closing Contact & Footer:** Refined serif invitation, one-click Copy Email (`joaovictorcortabitart@gmail.com`), LinkedIn / GitHub / Locale-matching Résumé PDF, and `© 2026 João Cortabitart`.
- **Direct Résumé PDFs (No `/resume` Redirect Page):**
  - English: `/resume/Joao-Cortabitart-Resume.pdf`
  - Portuguese: `/resume/Joao-Cortabitart-Curriculo.pdf`
- **Dedicated Case Studies (`/projects/[slug]`):**
  - Interactive ranked **`ScreenshotGallery`** (18 curated screenshots across 5 visual projects, EN & PT-BR captions, zero `<video>` tags) or light-theme architectural SVG blueprints (`NERSEC`, `CtGrana`).
  - Clean 2-column Problem & Solution, 3 Key Capabilities, and collapsible `<details>` technical architecture & engineering decisions.

---

## 3. Strict Design Tokens (3 Chromatic Roles Only)

| Token | Hex | Role & Contrast |
| :--- | :--- | :--- |
| `--surface-canvas` | `#F7F5F0` | Warm alabaster primary page surface |
| `--surface-card` | `#FFFFFF` | Crisp white product cards & screenshot frames |
| `--surface-plinth` | `#EFECE4` | Soft warm stone portrait mat, 3D plinth & section tint |
| `--border-hairline` | `#DDD8CE` | `1px solid` architectural dividers & borders |
| `--border-active` | `#B8B1A3` | Subtle hover border delineation |
| `--ink-primary` | `#161614` | Deep charcoal primary text (`16.4:1` on `#F7F5F0`) |
| `--ink-secondary` | `#59564E` | Muted stone secondary copy (`6.7:1` on `#F7F5F0`) |
| `--accent-forest` | `#163A2E` | Sovereign deep forest CTA fill & active links (`12.6:1` with `#F7F5F0` text) |
| `--accent-forest-hover` | `#0F2A21` | Hover fill for primary buttons |

### Typography
- **Display Serif:** `Cormorant Garamond` (self-hosted WOFF2 via `next/font/local`).
- **Primary Body & UI Sans:** `Plus Jakarta Sans` (`next/font/google`).
- **Accent Mono (Sparing Use Only):** `JetBrains Mono` (`next/font/google`, `tabular-nums`) for short indices, metrics, and dates.

---

## 4. Negative Rules (Permanent Anti-Patterns)

- **NEVER** use dark-mode obsidian backgrounds, neon glows, gradients, `backdrop-blur`, soft drop shadows, or `rounded-full` badges.
- **NEVER** add `⌘K` search bars, `Executive/Architecture` switches, or 3D toolbar clutter.
- **NEVER** use `<video>` tags—always use curated, importance-ranked screenshots or clean light blueprints.
- **NEVER** include a `/resume` redirect page—link directly to the EN/PT PDF files.
- **NEVER** use generic stacked brown/black rectangular boxes for 3D—every 3D structure must use domain-specific architectural geometry strictly harmonized with the alabaster, white, charcoal, and deep forest palette.
- **NEVER** fabricate metrics, job titles, or technical claims in either language.
