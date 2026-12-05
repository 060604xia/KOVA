# Project Blueprint v1: KOVA (Working Title)

* **Event:** HackTheFashion Global'26
* **Timeline:** December 8 – December 31, 2026
* **Primary Track:** Try-On Commerce (with secondary alignment to *Fashion for Everyone* via inclusive body/pose references)
* **Language:** 100% English UI, documentation, and presentation materials
* **Core Goal:** Build a zero-cost, editorial minimalist virtual fitting room and complete outfit builder that serves both as a competitive hackathon submission and a flagship international portfolio piece.

---

## 1. Product Architecture (Avoiding the "Thin Wrapper" Trap)

Instead of a single-image "upload & swap" utility, **KOVA** operates as a two-tier interactive editorial styling studio with zero cold-start friction:

### Tier 1: Editorial Entry & Top Navigation
* **Top Editorial Film Strip:** Full-width, low-height, borderless silent looping header video seamlessly blended onto a pure `#FFFFFF` background with restrained English typography to communicate the try-on concept within 3 seconds.
* **Top Horizontal Category Bar:** Clean top-bar navigation (`Outerwear`, `Tops`, `Bottoms`, `Accessories`) replacing traditional heavy sidebars.

### Tier 2: Dual-Track Model Reference System
* **Privacy-First Parametric Preset Models (Primary Flow):** Users do not need to upload personal photos to start. They can configure a virtual reference model by combining **Body Type $\times$ Hairstyle $\times$ Pose Reference**.
* **Custom Image Upload (Secondary Flow):** Retains a standard upload option for users who wish to test compliant personal photos or external garments.

### Tier 3: Two-Layer Complete Outfit Builder
* **Layer 1 — Core Garment Chaining (AI Virtual Try-On via Clothsy API):**
  * Dedicated strictly to primary apparel (coats, jackets, tops, trousers, skirts) where VTON segmentation is cleanest and free of distortion.
  * Supports both single-piece try-on and **2-step garment chaining** (`Base Model + Top` $\rightarrow$ `Intermediate Result + Bottom` $\rightarrow$ `Complete Outfit Render`).
* **Layer 2 — Curated Styling Accents (Zero API Cost):**
  * Four dedicated accessory slots: **Headwear, Timepiece, Jewelry, and Footwear**, populated with unified studio still-life renders.
  * Selected accessories attach directly to the active outfit recipe without forcing the AI model to redraw tiny details, preventing visual artifacts while delivering a complete head-to-toe styling experience.

### Tier 4: Personal Wardrobe Vault
* **Before / After Comparison:** Interactive comparison between the base reference model and the rendered outfit.
* **Local Lookbook Archive:** Users can save any rendered outfit alongside its full garment and accessory metadata as a **Look Recipe Card** stored locally via browser `localStorage` (zero database cost).

---

## 2. Technical Stack & 100-Call API Quota Strategy

* **Frontend & Motion:** Next.js (App Router), TypeScript, Tailwind CSS, GSAP / Motion (focused on restrained physical damping, typography reveals, and comparison transitions).
* **Hosting & Edge Delivery:** **Vercel Free Tier** (primary, leveraging global edge CDN for instant media delivery) or **2GB Personal VPS + Cloudflare Free CDN** (backup).
* **API Security:** All requests route through a server-side Next.js endpoint (`/api/try-on`). The Clothsy API key is stored strictly in environment variables and never exposed to the client or repository.

### 100-Call Free Quota Allocation Plan
| Allocation Phase | Estimated Calls | Safeguard Mechanism |
| :--- | :--- | :--- |
| **Day-1 API Validation** | `2–3 calls` | Verify single-garment swap, 2-step top/bottom chaining, and test category boundaries. |
| **Preset Matrix Pre-Warming** | `30–35 calls` | Pre-render high-frequency `Preset Model × Core Garment` combinations and store them in persistent cache. Subsequent clicks serve cached results at **0 API cost**. |
| **Demo Video & QA** | `5–10 calls` | End-to-end screen capture for the 1–3 minute submission video and pre-launch testing. |
| **Judge & Visitor Live Pool** | `50+ calls` | Triggered only by custom uploads or uncached combinations. Enforced with per-IP/session rate limiting (`3–5 calls` max) and graceful fallback to cached demo mode if exhausted. |

---

## 3. Offline Asset & Post-Production Pipeline

* **ComfyUI Batch Production:**
  * Locked camera angle, focal length, and pure white studio lighting to generate a consistent parametric model matrix (e.g., `3 Body Types × 2 Hairstyles × 2 Poses = 12 Base Models`).
  * Unified studio product renders for garments and the four accessory categories (`Headwear`, `Timepiece`, `Jewelry`, `Footwear`).
* **After Effects + DaVinci Resolve Finishing:**
  * **Header Film Strip:** Align framing and eye-line across transitions in AE, build a `1px` linear scan wipe for seamless looping, and grade in DaVinci Resolve to lock background edges to pure `#FFFFFF`.
  * **Submission Video (1–3 Minutes):** High-resolution UI walkthrough with restrained kinetic English typography in AE and unified color grading in DaVinci Resolve (no voiceover required; strictly free of copyrighted audio or unauthorized trademarks).

---

## 4. Compliance Rules & Execution Timeline

* **Pre-Launch Rule (Before Dec 8):** Zero code, zero design files, and zero production assets created prior to kickoff to ensure a 100% compliant fresh repository timeline.
* **Repository Privacy:** Keep `kova-vto` private on GitHub during development and submission; grant collaborator access strictly to `support@fabricvton.com` upon submission.

| Phase | Dates | Key Deliverables |
| :--- | :--- | :--- |
| **Phase 1: Setup & API Key** | Dec 8 – Dec 9 | Register on Devpost, submit official Google Form for 100 Clothsy API calls, initialize private repo, and validate `/api/try-on`. |
| **Phase 2: Asset Pipeline** | Dec 10 – Dec 13 | Batch-generate white-studio model matrix and garment/accessory assets in ComfyUI; produce looping header film strip in AE + DaVinci. |
| **Phase 3: Core Build** | Dec 14 – Dec 21 | Build English minimalist UI, top category bar, parametric model selector, 2-layer outfit builder, GSAP/Motion interactions, and `localStorage` vault. |
| **Phase 4: Cache & Deploy** | Dec 22 – Dec 26 | Pre-warm preset combination cache, enforce rate limits, deploy to Vercel, and run full end-to-end QA. |
| **Phase 5: Final Package** | Dec 27 – Dec 31 | Cut and grade 1–3 min YouTube demo video, capture UI screenshots, finalize Devpost write-up, and submit. |