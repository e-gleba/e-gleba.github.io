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

**Theme**: **Apple Liquid Glass (Ruby / Redstone Edition)** — NOT Material Design, NOT Raycast flat cards, NOT purple/violet gradients.

### Primary References & Inspiration
- **Apple Liquid Glass (macOS 26 Tahoe / iOS 26 / visionOS)** — floating capsule navigation bars, translucent refractive surfaces (`backdrop-filter: blur() saturate()`), optical top-edge specular Fresnel rim highlights, curved inner sheen gradients, generous continuous corners (`24px–28px` cards, full `9999px` capsule pills).
- **Apple System Red & Ruby Optics** — clean white pearl (`#fbfbfc`) in light mode and smoked obsidian (`#070709`) in dark mode, illuminated by volumetric ruby-red (`#ff2d55`, `#ff3b30`, `#dc2626`) ambient light fields so frosted glass panels genuinely refract ruby warmth.
- **Intelligence Dossier / Research Briefing Editorial Restraint** — high-signal typography, monospace coordinates & section indexing (`DOSSIER // E-GLEBA`, `53.90°N 27.56°E`, `01 // ...`–`07 // ...`), zero marketing fluff, verifiable primary-source links.

### Visual Rules
- **Color discipline**: Red / Ruby / Crimson accents only on neutral pearl-white or obsidian-black canvases. Never introduce purple, violet, neon pink, or rainbow gradients.
- **Glass materiality**: Every surface uses semantic tokens from `src/styles/global.css` (`.glass-dock`, `.glass-card`, `.glass-ruby`, `.glass-pill`, `.glass-chip`) with crisp specular top rims and subtle caustic shadows.
- **Zero third-party visual bloat**: No icon CDNs (`simpleicons`), no third-party share widgets (`shareon`), no heavy client frameworks.
- **Print purity**: `@media print` renders only `src/components/PrintResume.astro` on clean high-contrast white A4 with zero background ink or glass effects.

## 3. Architecture & File Map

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
