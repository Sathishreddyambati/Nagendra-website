import React, { useState } from "react";
import { ChapterLabel } from "@/components/ChapterLabel";
import { CategoryGalleryModal } from "@/components/CategoryGalleryModal";
import { CATEGORIES, CHAPTERS, img } from "@/config/media";

export const Work = () => {
  const [hovered, setHovered] = useState(null);
  const [modalCategory, setModalCategory] = useState(null);
  const preview = hovered !== null ? CATEGORIES[hovered] : null;

  return (
    <section id="work" className="relative py-24 sm:py-32 lg:py-40 bg-[#06080c]" data-testid="work-section">
      <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12">
        <ChapterLabel testId="work-chapter">{CHAPTERS.work}</ChapterLabel>
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mt-5 mb-4">
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-slate-50 leading-[1.02]">
            From above,
            <br />
            <span className="italic text-slate-300">everything changes.</span>
          </h2>
          <p className="text-sm text-slate-400 max-w-sm lg:text-right">
            Every kind of story Third Eye Scenics is built to film. Previews are placeholders — replaced by real
            work as it is shot.
          </p>
        </div>

        <div className="relative mt-10">
          {/* hover preview (desktop only, never essential) */}
          <div
            className={`hidden lg:block absolute right-0 top-0 w-[340px] aspect-video rounded-xl overflow-hidden border border-white/10 pointer-events-none z-10 transition-[opacity,transform] duration-500 ${
              preview ? "opacity-100 translate-y-0" : "opacity-0 translate-y-4"
            }`}
            style={{ transitionTimingFunction: "cubic-bezier(0.22,1,0.36,1)" }}
            aria-hidden="true"
          >
            {preview && (
              <img src={img(preview.images[0], 700)} alt="" className="w-full h-full object-cover" loading="lazy" />
            )}
          </div>

          <ul>
            {CATEGORIES.map((cat, i) => (
              <li key={cat.id} className="hairline-b">
                <button
                  onClick={() => setModalCategory(cat)}
                  onMouseEnter={() => setHovered(i)}
                  onMouseLeave={() => setHovered(null)}
                  className="group w-full flex items-center gap-5 sm:gap-8 py-5 sm:py-6 text-left"
                  data-testid={`work-category-${cat.id}`}
                >
                  <span className="font-tech text-[10px] tracking-[0.3em] text-slate-500 group-hover:text-red-500 transition-colors w-8 shrink-0">
                    {String(i + 1).padStart(2, "0")}
                  </span>
                  <span className="flex-1 min-w-0">
                    <span className="block font-display text-2xl sm:text-3xl lg:text-4xl text-slate-200 group-hover:text-white group-hover:translate-x-2 transition-[color,transform] duration-300">
                      {cat.label}
                    </span>
                    <span className="block text-xs sm:text-sm text-slate-500 mt-1 truncate">{cat.tagline}</span>
                  </span>
                  {/* mobile thumbnail */}
                  <span className="lg:hidden shrink-0 w-20 h-14 rounded-lg overflow-hidden border border-white/10">
                    <img src={img(cat.images[0], 300)} alt="" className="w-full h-full object-cover" loading="lazy" />
                  </span>
                  <span className="hidden lg:inline font-tech text-[10px] tracking-[0.2em] text-slate-600 group-hover:text-slate-300 transition-colors shrink-0">
                    VIEW →
                  </span>
                </button>
              </li>
            ))}
          </ul>
        </div>
      </div>

      <CategoryGalleryModal category={modalCategory} open={!!modalCategory} onClose={() => setModalCategory(null)} />
    </section>
  );
};
