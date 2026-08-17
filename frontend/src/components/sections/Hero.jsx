import React, { useRef, useState, useEffect, useMemo, lazy, Suspense } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { BRAND, HERO_FALLBACK_IMAGE, waLink, DEFAULT_WA_MESSAGE } from "@/config/media";
import { getExperienceTier } from "@/lib/capabilities";

gsap.registerPlugin(ScrollTrigger);

const HeroCanvas = lazy(() => import("@/components/three/HeroCanvas"));

export const Hero = () => {
  const containerRef = useRef(null);
  const stageRef = useRef(null);
  const copy1Ref = useRef(null);
  const copy2Ref = useRef(null);
  const copy3Ref = useRef(null);
  const progressRef = useRef(0);
  const [active, setActive] = useState(true);
  const tier = useMemo(() => getExperienceTier(), []);
  const use3D = tier !== "static";

  // pause the WebGL loop when the hero leaves the viewport
  useEffect(() => {
    if (!use3D || !containerRef.current) return;
    const io = new IntersectionObserver(([entry]) => setActive(entry.isIntersecting), {
      rootMargin: "200px 0px",
    });
    io.observe(containerRef.current);
    return () => io.disconnect();
  }, [use3D]);

  // scroll choreography: flight progress + copy stages
  useEffect(() => {
    if (!use3D || !containerRef.current) return;
    const st = ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.6,
      onUpdate: (self) => {
        progressRef.current = self.progress;
      },
    });

    gsap.set(copy2Ref.current, { autoAlpha: 0 });
    gsap.set(copy3Ref.current, { autoAlpha: 0 });

    const tl = gsap.timeline({
      scrollTrigger: {
        trigger: containerRef.current,
        start: "top top",
        end: "bottom bottom",
        scrub: 0.5,
      },
    });
    tl.to(copy1Ref.current, { autoAlpha: 0, y: -70, filter: "blur(8px)", duration: 0.16, ease: "power2.in" }, 0.04)
      .fromTo(
        copy2Ref.current,
        { autoAlpha: 0, y: 60, clipPath: "inset(0 0 100% 0)" },
        { autoAlpha: 1, y: 0, clipPath: "inset(0 0 0% 0)", duration: 0.14, ease: "power3.out" },
        0.3
      )
      .to(copy2Ref.current, { autoAlpha: 0, y: -50, duration: 0.12, ease: "power2.in" }, 0.54)
      .fromTo(copy3Ref.current, { autoAlpha: 0, y: 40 }, { autoAlpha: 1, y: 0, duration: 0.12, ease: "power2.out" }, 0.8);

    return () => {
      st.kill();
      tl.scrollTrigger && tl.scrollTrigger.kill();
      tl.kill();
    };
  }, [use3D]);

  // ------------------------------------------------ static cinematic fallback
  if (!use3D) {
    return (
      <section id="home" className="relative min-h-screen overflow-hidden" data-testid="hero-fallback">
        <img
          src={HERO_FALLBACK_IMAGE}
          alt="Moody aerial valley with clouds at dusk"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0"
          style={{
            background:
              "linear-gradient(180deg, rgba(6,8,12,0.9) 0%, rgba(6,8,12,0.45) 40%, rgba(6,8,12,0.95) 100%)",
          }}
        />
        <div className="relative min-h-screen flex flex-col items-center justify-end pb-[14vh] px-6 text-center">
          <p className="font-tech text-[11px] tracking-[0.5em] text-slate-300">
            {BRAND.name} <span aria-hidden="true">{BRAND.eye}</span>
          </p>
          <h1
            className="font-display text-4xl sm:text-5xl lg:text-6xl text-slate-50 mt-5 max-w-4xl leading-[1.08]"
            data-testid="hero-headline"
          >
            {BRAND.heroHeadline}
          </h1>
          <p className="font-tech text-[11px] tracking-[0.34em] text-slate-400 mt-6">{BRAND.heroSecondary}</p>
          <a
            href={waLink(DEFAULT_WA_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex items-center bg-white text-black font-tech text-xs tracking-[0.2em] px-7 py-3.5 rounded-lg hover:bg-white/90 transition-colors"
            data-testid="hero-fallback-book-button"
          >
            BOOK A DRONE SHOOT
          </a>
        </div>
      </section>
    );
  }

  // ------------------------------------------------ full 3D experience
  return (
    <section id="home" ref={containerRef} className="relative" style={{ height: "380vh" }} data-testid="hero-section">
      <div ref={stageRef} className="sticky top-0 h-screen overflow-hidden" data-testid="hero-canvas-container">
        <Suspense fallback={<div className="absolute inset-0 bg-[#05080d]" />}>
          <HeroCanvas progressRef={progressRef} quality={tier} active={active} />
        </Suspense>

        {/* atmosphere gradient for copy legibility */}
        <div
          className="absolute inset-x-0 bottom-0 h-[42vh] pointer-events-none"
          style={{ background: "linear-gradient(180deg, rgba(5,8,13,0) 0%, rgba(5,8,13,0.82) 90%)" }}
          aria-hidden="true"
        />

        {/* STAGE 1 — AWAKENING */}
        <div
          ref={copy1Ref}
          className="absolute inset-x-0 bottom-0 pb-[9vh] px-6 flex flex-col items-center text-center pointer-events-none"
        >
          <p className="font-tech text-[10px] sm:text-[11px] tracking-[0.5em] text-slate-300/90">
            {BRAND.name} <span aria-hidden="true">{BRAND.eye}</span>
          </p>
          <h1
            className="font-display text-[clamp(30px,5.4vw,68px)] text-slate-50 mt-4 max-w-5xl leading-[1.05]"
            data-testid="hero-headline"
          >
            {BRAND.heroHeadline}
          </h1>
          <div className="mt-8 flex flex-col items-center gap-3">
            <span className="font-tech text-[10px] tracking-[0.34em] text-slate-400">SCROLL TO TAKE OFF</span>
            <span className="relative block w-px h-12 bg-white/15 overflow-hidden" aria-hidden="true">
              <span className="absolute left-0 top-0 w-full h-3 bg-red-600 animate-[cue_2s_cubic-bezier(0.22,1,0.36,1)_infinite]" />
            </span>
          </div>
        </div>

        {/* STAGE 2 — ASCENT */}
        <div
          ref={copy2Ref}
          className="absolute inset-x-0 bottom-0 pb-[12vh] px-6 flex flex-col items-center text-center pointer-events-none"
        >
          <h2 className="font-display text-[clamp(26px,4.6vw,56px)] text-slate-50 leading-tight" data-testid="hero-secondary">
            {BRAND.heroSecondary}
          </h2>
          <p className="font-tech text-[10px] sm:text-[11px] tracking-[0.26em] text-slate-400 mt-4 max-w-2xl">
            REAL ESTATE · WEDDINGS · BUSINESSES · CINEMATIC REELS & FILMS
          </p>
        </div>

        {/* STAGE 3 — DISCOVERY */}
        <div
          ref={copy3Ref}
          className="absolute inset-x-0 bottom-0 pb-[10vh] px-6 flex flex-col items-center text-center pointer-events-none"
        >
          <span className="font-tech text-[10px] tracking-[0.4em] text-red-500/90">DISCOVERY</span>
          <p className="font-display text-2xl sm:text-3xl text-slate-200 mt-3">The showreel awaits below.</p>
        </div>

        {/* keyframes for the scroll cue */}
        <style>{`@keyframes cue { 0% { transform: translateY(-100%); } 100% { transform: translateY(500%); } }`}</style>
      </div>
    </section>
  );
};
