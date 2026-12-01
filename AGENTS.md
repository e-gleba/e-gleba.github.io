# AGENTS.md — Repository & Design Guide

Guide for human contributors and AI agents maintaining `e-gleba.github.io`.

## 1. Purpose & Persona

Personal engineering dossier and independent advisory site for **Evgeniy Gleba** (`e-gleba`).

- **Positioning**: Middle C++ Engine Core Engineer, R&D Technical Organizer, and Independent Intelligence / Security Analyst.
- **Availability Invariant**:
  - **Full-time employment**: **Closed** — must remain unambiguous across Hero, Services, Contact, and Print Resume.
  - **Independent consulting**: **Open**, direct person-to-person (no agency layer), **starting from $150/hr**.
- **Core Practice Areas**:
  1. Private Information Research, OSINT & Policy / Public-Record Intelligence
  2. Reverse Engineering & Anti-Cheat / Runtime Integrity Diagnostics
  3. C++20/23, CMake Build Tuning, CI/CD & Cross-Platform Testing (`doctest` / `CTest`, `constexpr` math)
  4. R&D Technical Organization & Multithreaded Engine Systems (`SDL3`, concurrent `Wwise` project switching / live hot-reload)

## 2. Visual Direction, References & Inspiration

**Theme**: **Raycast-Inspired Obsidian & Porcelain Liquid Glass** (Dark Obsidian `#070709` + Light Porcelain `#fafafa` with Crimson `#c8122e` / `#ff4d5e` primary hero identity, Electric Blue `#0284c7` / `#38bdf8` engagement showcase, and restrained internal glass auras in Ruby, Indigo-Violet, Sapphire-Blue, and Emerald-Green for Services & interactive How I Work cards).

### Primary References & Inspiration
- **`raycast.com` Hero & Motion Showcases** — wider scaled fixed floating translucent glass top bar (`.nav-container`, hero flutes bleed smoothly behind it) with crisp high-contrast primary button, unified symmetric fluted-glass SVG prisms (`src/components/GlassFlutes.astro` in Crimson, Electric Blue, Emerald, and Violet) with clipped optical sheen and pointer parallax, smooth internally shaded feature cards with matched cursor spotlight, a split electric cyan-blue engagement banner (`.cyan-showcase` / `.cyan-panel`), and an interactive click-to-preview "How I Work" showcase.
- **Apple Liquid Glass Tactility & Restraint** — crisp `12px` button squircles, `16px` floating toolbar, `20px` cards, high-contrast machined primary CTAs (luminous silver-white on dark, deep obsidian on light) paired with clear refractive `.glass-btn` secondary controls.
- **Fluid Vertical-Tab-Safe Insets** — unified `.page-container` / `.nav-container` gutter math (`clamp()` + `env(safe-area-inset-*)`) and `800px` desktop nav breakpoint so navigation and page sections remain flush even with 200–280px vertical browser tab sidebars.

### Visual Rules
- **Color discipline**: Crimson / Ruby primary hero identity + restrained internal glass accents (Electric Blue, Emerald Green, Indigo-Violet) contained cleanly inside cards/flutes with zero external colored neon drop-shadows on the obsidian/porcelain canvas.
- **Natural tone**: Keep Russian, English, and Chinese copy natural, direct, and engineering-focused — avoid military/bureaucratic clichés ("послужной список", "операционный статус", "прямой канал").
- **Glass & Motion primitives**: Use semantic tokens from `src/styles/global.css` (`.page-container`, `.glass-dock`, `.glass-card`, `.rc-cta-primary`, `.glass-btn`, `.glass-chip`, `.flute-backdrop`, `.cyan-showcase`, `.cyan-panel`, `.crimson-peek`, `[data-reveal]`) and always preserve `prefers-reduced-motion: reduce` fallbacks.
- **Zero third-party visual bloat**: No icon CDNs (`simpleicons`), no third-party share widgets (`shareon`), no heavy client frameworks.
- **Print purity**: `@media print` renders only `src/components/PrintResume.astro` on clean high-contrast white A4 with zero background ink or glass effects.

## 3. Architecture & File Map

- `mise.toml` — Pins Node.js 24 for local development parity with GitHub Actions CI.
- `astro.config.mjs` — Astro 7 static config, Tailwind CSS v4 (`@tailwindcss/vite`), self-hosted `Inter` + `JetBrains Mono` via Astro stable Fonts API (Latin + Cyrillic).
- `src/styles/global.css` — Single source of truth for Apple Liquid Glass CSS custom properties (light & dark) and `@theme inline` tokens.
- `src/layouts/Layout.astro` — HTML shell, JSON-LD `Person` schema, localized `<title>`/`<meta>`, theme persistence, native share/copy, print trigger, and `<details>` menu handlers.
- `src/data/site.ts` — Locale-independent structured data (dossier metadata, upstream contribution receipts, tool/capability groups, contact links).
- `src/data/i18n.ts` — Complete typed translations for `en` (`/`), `ru` (`/ru/`), and `zh` (`/zh/`). Always keep all three locales in sync.
- `src/data/repos.json` — Public GitHub repositories fallback; refreshed weekly by `.github/workflows/deploy.yml`. Do not break its schema (`id`, `name`, `description`, `language`, `stargazers_count`, `forks_count`, `html_url`, `updated_at`, `archived`, `fork`).
- `src/components/Nav.astro` — Floating Apple Liquid Glass capsule navigation bar.
- `src/components/Portfolio.astro` — Main localized dossier page.
- `src/components/PrintResume.astro` — Clean ATS-friendly A4 print/PDF resume.

## 4. Content Invariants (Do Not Regress)

1. **Verified Upstream Contributions** (exact URLs must be preserved):
   - Google / Firebase iOS SDK: `https://github.com/firebase/firebase-ios-sdk/issues/15896`
   - Kitware / CMake MR: `https://gitlab.kitware.com/cmake/cmake/-/merge_requests/12871#note_1915628`
   - Kitware / CMake Work Item: `https://gitlab.kitware.com/cmake/cmake/-/work_items/23505#note_1868381`
   - SDL3 PR: `https://github.com/libsdl-org/SDL/pull/16554`
   - Linux glibc TLS triage: `https://github.com/solsticegamestudios/GModPatchTool/issues/232`
2. **Engine Core Progression**: Keep `Lesta Games — Engine Core, Tanks Blitz` split clearly into:
   - `2025–now` — Middle C++ Engine Core Engineer (CMake build tuning, CI/CD, `doctest` / `CTest`, `constexpr` math, multithreaded Wwise project switching & live hot-reload)
   - `2023–2025` — Junior C++ Engine Core Engineer
3. **Professional Signal Only**: Never re-introduce informal Reddit posts, piracy communities, or trainer/cheat-patcher promos.

## 5. Build & Verification

- CI deploys via GitHub Actions on Node 24 (`npm install && npm run build`).
- Local development:
  - `npm install`
  - `npm run dev`
  - `npm run build` (outputs static `/`, `/ru/`, `/zh/` to `dist/`)
- Note: Do not commit `package-lock.json` unless `.github/workflows/deploy.yml` is intentionally switched to `npm ci`.
- Before finishing any change, verify:
  1. Static build succeeds for all three routes (`/`, `/ru/`, `/zh/`).
  2. All upstream URLs and localized strings render without missing keys.
  3. Both light and dark token sets remain high-contrast and free of non-red accent drift.
