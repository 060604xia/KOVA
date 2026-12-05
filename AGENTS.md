# AGENTS.md — KOVA Multi-Agent Collaboration Guide

## Project Overview
**KOVA** is a minimalist editorial virtual fitting atelier & complete outfit builder built with **Next.js 15 (App Router)**, **React 19**, **TypeScript**, **Tailwind CSS v4**, and **Lenis** smooth scroll.

- **UI Language**: 100% English UI copy (international portfolio & competition ready).
- **Visual Direction**: Pure gallery monochrome (`#FFFFFF` canvas, `#0A0A0A` primary ink, `#E5E5E5` `1px` hairlines, zero drop shadows, zero heavy pills).
- **Dynamic Contrast Rule (Carry Forward Across All Pages)**: Floating navigation (`TopNav`) and any future cross-surface editorial overlays on new pages/routes MUST preserve `text-white mix-blend-difference` so text dynamically inverts over both light (`#FFFFFF`) and dark media/sections. Never introduce accidental `isolation: isolate` or opaque wrappers that break blend-mode contrast on new pages.
- **Typography**: `Newsreader` (editorial serif + italic) and `Inter` (`300–700`, architectural bold uppercase titles & clean UI sans), loaded via `next/font/google` in `src/app/layout.tsx`.
- **Brand Mark**: Exact vector trace of `references/typography/kova-wordmark.jpg` in `src/components/KovaWordmark.tsx`.

---

## Key Repository Documents
- `docs/README.md` — Master index for all repository docs, priority order, and logs.
- `docs/architecture/Project Blueprint v1_ KOVA.md` — Original 4-tier architecture, 100-call API quota strategy, and asset pipeline.
- `docs/product/KOVA 产品调研与提案.md` — Product research & 27 prioritized implementation proposals (mobile order, 2-step VTON gate, local upload pre-check, persistence).
- `docs/product/KOVA UI 视觉提案图册.html` — Visual reference atlas (serve separately if previewing; keep port `3000` for main UI).
- `docs/assets/KOVA-Muse模特生图提示词手册.md` — Ready-to-use Muse / GPT prompt playbook & 27-preset QA checklist for `public/images/models/`.
- `references/` — Curated typography & editorial website references (`lemaire-homepage.jpg`, `spring-summer-2026-editorial-layout.jpg`, `unreality-check-index-layout.jpg`, `kova-wordmark.jpg`).

---

## Current Homepage Architecture (`src/app/page.tsx`)
1. **Floating Top Navigation (`src/components/TopNav.tsx` + `src/components/TopNavColumn.tsx` + `src/data/navConfig.ts`)**
   - `fixed inset-x-0 top-0 z-40` Lemaire-inspired 6-column minimal menu with 1:1 scroll-linked two-phase collapse (`y = 56..340px`) and a compact `148px` damped white hover curtain when collapsed.
   - `KOVA` wordmark routes explicitly to `/` via Next.js `<Link href="/">` (smooth-scrolling to top when already on `/`).
   - Uses `text-white mix-blend-difference` (no background fill when unhovered) so it renders crisp black over `#FFFFFF` and dynamically inverts to pure white over dark media.
   - `STUDIO` / `MODELS` / `UPLOAD` / `TUTORIAL` / `ABOUT` / `VAULT` route or smooth-scroll to their respective sections and toggle model input modes or drawers via window events (`kova:model-mode`, `kova:open-vault`).
2. **Global Smooth Scroll (`src/components/SmoothScrollProvider.tsx`)**
   - Lenis inertial scrolling (`lerp: 0.055`, `wheelMultiplier: 0.78`), respecting `prefers-reduced-motion`.
   - Keep `overflow-x: clip` (never `overflow-x: hidden`) on `html, body` in `src/app/globals.css` so `position: sticky` works reliably.
3. **Layer 1 — Sticky Tutorial Hero (`src/components/HeroVideoStage.tsx`)**
   - `sticky top-0 z-0 h-screen` containing silent looping `/videos/tutorial.mp4` (`object-cover object-top`).
   - Drifts upward at `0.32×` scroll speed right behind the transparent `TopNav` as Layer 2 rises at `1.0×` to cover it (flat clean overlap, no dim overlay or drop shadow).
4. **Layer 2 — Reference Model Setup (`src/components/ModelSetupSection.tsx` + `src/data/modelPresets.ts`)**
   - Asymmetric editorial split: Left column = bold uppercase title + single `1px` hairline + pure-text editorial copy + restrained 2-row pure-text monochrome card selector (`HAIR COLOR` / `HAIRSTYLE` / `BODY`) + stacked full-width CTAs; Right column = single `3:4` studio model portrait (`max-w-[500px]`) + minimal `< • • • >` pager.
   - Supports local browser-only full-body photo upload pre-check (`JPEG`/`PNG`, `<= 4 MB`, `URL.createObjectURL` preview, explicit adult consent checkbox, zero network upload).
5. **Closing Parallax Manifesto (`src/components/StatementParallax.tsx`)**
   - Fixed-height parallax window (`overflow-hidden`) with centered sans-serif AI Styling & Privacy Notice over `/images/statement-bg.jpg`.

### Existing Wireframe Components (Ready for Next Phase)
- `src/components/ModelStage.tsx`, `src/components/CatalogPanel.tsx`, `src/components/VaultDrawer.tsx`, `src/components/EditorialFilmStrip.tsx`, `src/data/wireframeData.ts` — Initial v0.1 fitting-room wireframe components reserved for the upcoming `/studio` or fitting-stage integration.

---

## Asset Conventions (`public/`)
- `public/videos/tutorial.mp4` — Silent looping hero tutorial video.
- `public/images/statement-bg.jpg` — Dark editorial parallax background for the AI Styling Notice.
- `public/images/models/<body-hair-color>.jpg` — Expected path for Muse/ComfyUI studio model portraits (e.g. `slim-slick-black.jpg`). Register available keys in `AVAILABLE_MODEL_ASSETS` inside `src/data/modelPresets.ts` to avoid 404 requests.

---

## Development Rules for Agents
- **Multi-Agent Workflow Skill (Mandatory)**: Whenever starting, planning, executing, verifying, or logging work in multi-agent collaboration or on an isolated feature/polish branch, ALL agents MUST read and strictly follow `.agents/skills/kova-branch-workflow/SKILL.md` (Step 0 baseline check, module boundaries & visual/code red lines, default Antigravity-advisor / Codex-executor role division unless explicitly overridden by the user, Step 1–5 sequential verification gates, and append-only per-module logs under `日志/<模块>日志.md`).
- **Dev server**: `npm run dev` runs on `http://localhost:3000`. Do **not** run `npm run build` concurrently while `npm run dev` is active (it overwrites `.next/` and breaks the live dev server); use `npx tsc --noEmit` for live type checks or stop `next dev` before building.
- **No secrets in repo**: Keep Clothsy API keys strictly in `.env.local` (ignored by `.gitignore`) and route API calls through server-side Next.js routes (`/api/try-on`).
