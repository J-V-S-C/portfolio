# DESIGN.md — João Cortabitart Portfolio ("Ochre & Ink Editorial")

> **Status:** Locked & Refined for Recruiter / Client Clarity and Mobile-First UX  
> **Locked Direction:** `Warm Parchment & Ink` · `Dramatic Serif` · `Subtle Motion` · `Sharp 2px` · `Icon-Rich Visual Scannability`  
> **Languages:** Automatic Brazilian Portuguese (`pt-BR`) & English (`en`) via Geo/Browser detection + quiet `EN | PT` header toggle  
> **Core Principle:** Zero gimmick HUD clutter, natural frameless-mat portrait, mobile-first above-the-fold clarity, real tech brand icons, visual-first ranked product screenshots, and recruiter/client value copy aligned with `/home/joao/Career/`.

---

## 1. Aesthetic Anchor & Positioning

- **Voice & Audience:** Matches João's resume style (`/home/joao/Career/HTML/Joao-Cortabitart*.html` & `recruiter_manual.md`): answer *"What does he build?"*, *"What was the impact?"*, and *"How was it achieved?"* in plain, sharp language for both HR recruiters and business clients.
- **No Niche Jargon on Top-Level Surfaces:** Lead with broad market hiring & client keywords (`Node.js`, `TypeScript`, `React`, `Next.js`, `PostgreSQL`, `Python`, `Docker`, `AWS`, `Applied AI`, queues & workers, automation). Keep low-level internals (`C++17`, `RFID`, `mTLS`, `WAL`) inside collapsible `<details>` sections on dedicated case studies.
- **Spelling Standard:** Always use `Resume` (never `Résumé`) in English and `Currículo` in Portuguese.

---

## 2. Information Architecture & Mobile-First Layout

- **Max Width & Grid:** `max-w-[1140px]` centered container, 12-column responsive grid, `0px` horizontal overflow across mobile (`390×844`) and desktop (`1440×900`).
- **Single-Row Sticky Header (`68px` mobile / `72px` desktop):**
  - Left: `João Cortabitart` dramatic serif wordmark.
  - Right: 4 clean links (`Work / Projetos`, `About / Sobre`, `Resume / Currículo` linking directly to the locale-matching PDF, `Contact / Contato`) + `EN | PT` toggle.
- **Homepage Flow:**
  1. **Mobile-First Editorial Hero:**
     - Mobile (`< lg`): Compact 64×64 natural portrait paired inline with role & location right at the top—putting face, punchy headline, 1-sentence value prop, both CTAs, and tech-icon stack **above the fold** on phones.
     - Desktop (`lg+`): 7/5 asymmetric split with clean natural `aspect-[4/5]` portrait (`border border-hairline bg-paper`, zero yellowish/custom colored mat behind the photo).
     - **3 Icon-Led Measured Outcomes Cards:** `Zap` (`20 min → 3 sec`), `Clock` (`30 min → 10 sec`), and `Server` (`100+ devices`).
  2. **Visual-First Selected Work (`#work`):**
     - All 4 screenshot-backed products (`MasterMe`, `YouCourse`, `Clinical Simulator`, `MindBox`) visible immediately in a 2×2 responsive gallery with real `react-icons` brand icons on stack tags and screen counts.
     - Compact 2-column **Backend & Mobile Systems** strip beneath (`Access Control Backend (UFSM)` + `CtGrana`) with `Server` / `Smartphone` icons and outcome-focused summaries.
  3. **Interactive 3D Stack Explorer (`#stack`):**
     - 2-column section (`5 cols` Porcelain, Ink & Ochre 3D Maquette / `7 cols` Icon-Led Layer & Project Proof Panel with real tech brand icons).
  4. **Experience & Education:** Clean `Briefcase` and `GraduationCap` icon-led ledger matching João's verified resume entries.
  5. **Closing Contact & Footer:** Dramatic serif CTA, one-click Copy Email, LinkedIn / GitHub / Resume PDF with brand icons.

---

## 3. Design Tokens (`Ochre & Ink` · `Dramatic Serif` · `Sharp 2px`)

| Token | Hex | Role & Contrast |
| :--- | :--- | :--- |
| `--surface-canvas` (`alabaster`) | `#F6F1E6` | Warm drafting parchment primary page surface |
| `--surface-card` (`paper`) | `#FDFAF3` | Crisp ivory paper cards, portrait frame & panels |
| `--border-hairline` (`hairline`) | `#CDC2AC` | `1px solid` architectural dividers & borders |
| `--border-active` (`hairline-active`) | `#84775E` | Hover border delineation |
| `--ink-primary` (`charcoal`) | `#141311` | Graphic ink primary text & CTA fill (`16.7:1` on `#F6F1E6`) |
| `--ink-secondary` (`muted`) | `#524C42` | Warm umber secondary copy (`7.4:1` on `#F6F1E6`) |
| `--accent-ochre` (`ochre`) | `#9C7422` | Refined warm brass-ochre icons, labels & accents (sparingly) |
| `--surface-plinth` (`plinth`) | `#E8CC80` | Subtle warm ochre accent for 3D active sub-components only (never behind portraits) |
| `--radius-sharp` | `2px` | Sharp architectural corner radius across all UI surfaces |

### Typography & Icons
- **Display Serif:** `Cormorant Garamond` (self-hosted WOFF2, weight `600`, tracking `-0.035em`).
- **Body & UI Sans:** `Plus Jakarta Sans`.
- **Metrics & Dates Mono:** `JetBrains Mono` (`tabular-nums`).
- **Icons:** `lucide-react` (UI actions, metrics, categories) + `react-icons/si` (recognizable tech & social brand icons).

---

## 4. Negative Rules (Permanent Anti-Patterns)

- **NEVER** add decorative HUD gimmicks (live clocks, blinking green dots, `OPEN FOR ENGINEERING ROLES`, `CH 01`, `VERIFIED`, `1/4 SYSTEMS`, `+` crosshairs).
- **NEVER** place a custom yellow/colored mat behind João's portrait—keep the portrait clean and natural.
- **NEVER** write `Résumé` with accents in English—always write `Resume`.
- **NEVER** lead top-level recruiter/client surfaces with unhelpful niche jargon (`C++17`, `RFID`, `ESP`).
- **NEVER** use `<video>` tags or a `/resume` redirect page.
- **NEVER** fabricate metrics, job titles, or claims.
