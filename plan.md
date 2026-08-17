# plan.md — THIRD EYE SCENICS 👁️ (Cinematic 3D Website)

## 1) Objectives
- Deliver a premium, immersive, cinematic 3D website for **THIRD EYE SCENICS 👁️** (Devarapu Nagendra, Madurai) with immediate “WOW” in first seconds.
- Core experience: **scroll-driven 3D flight** (darkness → awakening → takeoff → discovery) with a realistic-looking **procedural drone**, atmosphere, fog, particles, cinematic lighting, DOF.
- Build in existing **React (CRA + CRACO)** frontend only; **no backend/DB/admin**.
- Centralize all content/media/links in **one config file** for easy swapping later.
- Mobile-first + WebGL fallback + reduced-motion support + performance discipline.

## 2) Implementation Steps

### Phase 1 — Core 3D Hero POC (isolation) 
**Goal:** prove WebGL scene + scroll choreography works end-to-end before building the full site.

**Steps**
1. Add dependencies: `three`, `@react-three/fiber`, `@react-three/drei`, `@react-three/postprocessing`, `gsap`, `ScrollTrigger`.
2. Create a dedicated route/page: `/poc` (or feature-flagged `HeroPOC`).
3. Build **procedural drone model** (temporary): body + arms + prop discs + emissive status LED; grouped for animation.
4. Create cinematic environment: layered fog/haze, subtle particles, distant cloud/terrain planes, restrained red accent light.
5. Camera + motion core:
   - GSAP ScrollTrigger scrubs camera position/target and drone movement (“TAKE OFF” rise + forward drift).
   - Tie section scroll length to flight distance; ensure deterministic playback.
6. Postprocessing MVP: DOF + mild bloom/vignette/film grain (device-aware).
7. Performance + compatibility gates:
   - DPR cap, low-power fallback preset, resource disposal.
   - `prefers-reduced-motion` reduces camera travel + disables heavy effects.
8. **POC verification** (must pass before Phase 2):
   - Capture screenshots at top/mid/bottom scroll.
   - Confirm no console errors, stable FPS on desktop, acceptable mobile preset.

**Phase 1 user stories**
1. As a visitor, I open the site and see near-darkness that quickly reveals a cinematic drone scene.
2. As a visitor, scrolling makes me feel the camera physically taking off and moving forward through space.
3. As a visitor, the drone remains visible and readable under cinematic lighting (not a flat silhouette).
4. As a mobile visitor, I still get depth and atmosphere without stutter.
5. As a reduced-motion user, the experience remains elegant and calm with minimized camera travel.

---

### Phase 2 — V1 Site Build (around proven core)
**Goal:** implement the full narrative single-page experience using the working hero engine.

**Steps**
1. Create `src/config/media.ts` as **single source of truth**:
   - brand lockup text, owner info, WhatsApp, nav labels
   - showreel video URL + poster
   - stock aerial images grouped by capability categories
   - social placeholders (IG/YouTube/email)
2. App structure:
   - Layout shell + full-screen cinematic nav (HOME/SHOWREEL/WORK/SERVICES/ABOUT/EQUIPMENT/CONTACT) + **BOOK A SHOOT** CTA.
   - Sections follow the narrative: HERO (3D) → SHOWREEL → FLY THROUGH THE SCENICS (3D gallery) → WORK (capabilities) → SERVICES → EQUIPMENT → ABOUT → CONTACT → footer “landing”.
3. HERO integration:
   - Replace POC route with production `Hero3D` component.
   - Ensure above-the-fold copy: “SEE THE WORLD FROM ANOTHER PERSPECTIVE” + “CINEMATIC AERIALS. ELEVATED.”
4. SHOWREEL section:
   - Full-bleed cinematic player (muted autoplay optional with user gesture fallback).
   - Clearly label as **placeholder** / replaceable.
   - Pause when offscreen; lazy-load video.
5. Signature **FLY THROUGH THE SCENICS**:
   - Scroll-driven 3D corridor with a limited number of floating “media frames”.
   - Frames map to capability categories (not client claims); click/tap opens a lightweight modal/gallery (images pulled from config).
6. WORK (capabilities) presentation:
   - Category grid/rail using stock aerial imagery; copy emphasizes “capabilities/services”, avoids client implication.
7. SERVICES section:
   - Cinematic typographic treatments + subtle motion; no generic icon cards.
8. EQUIPMENT section:
   - DJI Mini 5 Pro highlighted with safe, non-speculative wording.
9. ABOUT section:
   - Devarapu Nagendra — Aerial Cinematographer — Madurai, Tamil Nadu; no fabricated claims.
10. CONTACT section:
   - WhatsApp CTA: `https://wa.me/916303241360?text=...` (prefilled pro enquiry).
   - Optional email/IG/YouTube links from config.
11. Responsive + fallbacks:
   - WebGL detect → cinematic static fallback hero.
   - Mobile presets (lower particles/effects/geometry).
12. Performance pass:
   - Dynamic import heavy 3D sections, image lazy loading, dispose R3F resources, cap DPR.
13. Design consistency:
   - Palette: obsidian/graphite/midnight blue + silver highlights + minimal red accents.

**Phase 2 user stories**
1. As a visitor, I can navigate via a full-screen cinematic menu without losing the immersive feel.
2. As a visitor, I can watch a full-screen showreel section that feels premium and filmic.
3. As a visitor, I can scroll through “Fly Through The Scenics” and open a category to view curated imagery.
4. As a visitor, I understand the offered categories (weddings/real estate/business/etc.) as capabilities, not client claims.
5. As a lead, I can tap “BOOK A SHOOT” and WhatsApp opens with a ready-to-send professional message.

**End of Phase 2:** run `testing_agent_v3` for one full E2E pass (frontend only), fix issues before moving on.

---

### Phase 3 — Hardening, polish, and accessibility
**Goal:** stabilize, refine motion language, and ensure robustness across devices.

**Steps**
1. Motion refinement: reduce repetitive fades; add select mask/clip reveals, better timing, calmer section transitions.
2. Accessibility: focus management for nav + modals; keyboard support; contrast checks; captions/controls for video.
3. Reliability: handle video load failures, WebGL context loss, slow network placeholder states.
4. Performance tuning: bundle review, texture sizing, postprocessing toggles by device tier, memory leak checks.
5. Content swap readiness: confirm *all* media and contact links are editable in `media.ts`.

**Phase 3 user stories**
1. As a visitor on a slow connection, I see graceful placeholders instead of broken media.
2. As a keyboard user, I can open/close the menu and galleries without getting trapped.
3. As a mobile user, the 3D sections remain smooth and don’t overheat my device.
4. As the owner, I can swap showreel and imagery by editing one config file.
5. As a visitor, reduced-motion mode still feels premium and intentional.

**End of Phase 3:** run `testing_agent_v3` again; fix regressions.

---

### Phase 4 — Optional enhancements (only after approval)
- Alternate hero “modes” (calm vs intense), optional sound design toggle, more frame variants, additional galleries.
- SEO/OG image pass, analytics hook placeholders, Vercel deploy checklist.

## 3) Next Actions
1. Implement Phase 1 dependencies + `/poc` route.
2. Build the procedural drone + atmospheric scene + GSAP ScrollTrigger camera scrub.
3. Verify POC via screenshots at multiple scroll positions + console check; iterate until stable.
4. After POC passes, create `src/config/media.ts` and begin Phase 2 site assembly.

## 4) Success Criteria
- POC: Drone is clearly visible; fog/atmosphere + depth are present; scroll produces a real “takeoff” flight; no console errors.
- V1: Narrative flow implemented; showreel + 3D gallery + sections complete; WhatsApp booking works with prefilled message.
- Mobile + reduced-motion: graceful tiering, no jank; WebGL fallback looks premium.
- Integrity: no fake stats/testimonials/clients/awards; categories framed as capabilities.
- Maintainability: all media/links centralized in one config file; heavy scenes lazy-loaded; postprocessing device-aware.