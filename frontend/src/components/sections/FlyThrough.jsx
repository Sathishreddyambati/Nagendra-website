import React, { useRef, useState, useEffect, useMemo, lazy, Suspense } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";
import { ChapterLabel } from "@/components/ChapterLabel";
import { CategoryGalleryModal } from "@/components/CategoryGalleryModal";
import { FLY_FRAMES, CHAPTERS, getCategory, img } from "@/config/media";
import { getExperienceTier } from "@/lib/capabilities";

gsap.registerPlugin(ScrollTrigger);

const FlyThroughCanvas = lazy(() => import("@/components/three/FlyThroughCanvas"));

export const FlyThrough = () => {
  const containerRef = useRef(null);
  const progressRef = useRef(0);
  const [activeIdx, setActiveIdx] = useState(0);
  const [canvasActive, setCanvasActive] = useState(false);
  const [modalCategory, setModalCategory] = useState(null);
  const tier = useMemo(() => getExperienceTier(), []);
  const use3D = tier !== "static";

  useEffect(() => {
    if (!use3D || !containerRef.current) return;
    const st = ScrollTrigger.create({
      trigger: containerRef.current,
      start: "top top",
      end: "bottom bottom",
      scrub: 0.6,
      onUpdate: (self) => {
        progressRef.current = self.progress;
        const idx = Math.round(self.progress * (FLY_FRAMES.length - 1));
        setActiveIdx((prev) => (prev === idx ? prev : idx));
      },
    });
    return () => st.kill();
  }, [use3D]);

  useEffect(() => {
    if (!use3D || !containerRef.current) return;
    const io = new IntersectionObserver(([entry]) => setCanvasActive(entry.isIntersecting), {
      rootMargin: "300px 0px",
    });
    io.observe(containerRef.current);
    return () => io.disconnect();
  }, [use3D]);

  const openCategory = (categoryId) => setModalCategory(getCategory(categoryId));
  const activeFrame = FLY_FRAMES[activeIdx];

  // ------------------------------------------------ static fallback: media strip
  if (!use3D) {
    return (
      <section id="fly-through" className="relative py-24 sm:py-32 bg-[#05070c]" data-testid="flythrough-fallback">
        <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12">
          <ChapterLabel testId="flythrough-chapter">{CHAPTERS.flythrough}</ChapterLabel>
          <h2 className="font-display text-4xl sm:text-5xl text-slate-50 mt-5 mb-10">Fly through the scenics.</h2>
          <div className="flex gap-4 overflow-x-auto pb-4 snap-x">
            {FLY_FRAMES.map((f) => (
              <button
                key={f.id}
                onClick={() => openCategory(f.categoryId)}
                className="relative shrink-0 w-[78vw] sm:w-[380px] snap-center rounded-xl overflow-hidden border border-white/10 text-left"
                data-testid={`flythrough-strip-${f.id}`}
              >
                <img src={img(f.image, 800)} alt={f.label} className="w-full aspect-video object-cover" loading="lazy" />
                <span className="absolute bottom-3 left-4 font-tech text-[10px] tracking-[0.26em] text-slate-100 uppercase bg-black/50 px-3 py-1.5 rounded">
                  {f.label}
                </span>
              </button>
            ))}
          </div>
        </div>
        <CategoryGalleryModal category={modalCategory} open={!!modalCategory} onClose={() => setModalCategory(null)} />
      </section>
    );
  }

  // ------------------------------------------------ full 3D corridor
  return (
    <section id="fly-through" ref={containerRef} className="relative" style={{ height: "340vh" }} data-testid="flythrough-section">
      <div className="sticky top-0 h-screen overflow-hidden bg-[#05070c]">
        <Suspense fallback={<div className="absolute inset-0 bg-[#05070c]" />}>
          {canvasActive !== null && (
            <FlyThroughCanvas
              frames={FLY_FRAMES}
              progressRef={progressRef}
              onOpen={openCategory}
              quality={tier}
              active={canvasActive}
            />
          )}
        </Suspense>

        {/* top chrome */}
        <div className="absolute top-[13vh] left-5 sm:left-8 lg:left-12 right-5 pointer-events-none">
          <ChapterLabel testId="flythrough-chapter">{CHAPTERS.flythrough}</ChapterLabel>
          <h2 className="font-display text-3xl sm:text-4xl lg:text-5xl text-slate-100 mt-4 max-w-md leading-[1.05]">
            Drift between the frames.
          </h2>
        </div>

        {/* active frame HUD */}
        <div className="absolute bottom-[8vh] left-5 sm:left-8 lg:left-12 right-5 flex items-end justify-between gap-6">
          <div>
            <p className="font-tech text-[10px] tracking-[0.3em] text-slate-500 uppercase">Now passing</p>
            <p className="font-display text-2xl sm:text-3xl text-slate-100 mt-1" data-testid="flythrough-active-label">
              {activeFrame.label}
            </p>
            <button
              onClick={() => openCategory(activeFrame.categoryId)}
              className="mt-4 inline-flex items-center gap-2 border border-white/20 bg-black/40 backdrop-blur-sm text-slate-100 font-tech text-[10px] tracking-[0.24em] px-5 py-3 rounded-lg hover:bg-white/10 active:scale-[0.98] transition-colors"
              data-testid="flythrough-open-button"
            >
              OPEN FRAME
              <span className="text-red-500">→</span>
            </button>
          </div>
          <div className="font-tech text-[11px] tracking-[0.3em] text-slate-500 text-right shrink-0">
            <span className="text-slate-200">{String(activeIdx + 1).padStart(2, "0")}</span>
            <span className="mx-1">/</span>
            {String(FLY_FRAMES.length).padStart(2, "0")}
          </div>
        </div>
      </div>

      <CategoryGalleryModal category={modalCategory} open={!!modalCategory} onClose={() => setModalCategory(null)} />
    </section>
  );
};
