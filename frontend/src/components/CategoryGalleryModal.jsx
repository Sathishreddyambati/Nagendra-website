import React from "react";
import { Dialog, DialogContent, DialogTitle, DialogDescription } from "@/components/ui/dialog";
import { img, waLink, BRAND } from "@/config/media";

/** Cinematic lightbox for a capability category. Honest framing: placeholders. */
export const CategoryGalleryModal = ({ category, open, onClose }) => {
  if (!category) return null;
  return (
    <Dialog open={open} onOpenChange={(v) => !v && onClose()}>
      <DialogContent
        className="max-w-4xl w-[94vw] bg-[#0a0d13] border-white/10 text-slate-100 p-0 overflow-hidden rounded-2xl"
        data-testid="gallery-modal"
      >
        <div className="max-h-[82vh] overflow-y-auto">
          <div className="p-6 sm:p-8 pb-4">
            <div className="flex items-center gap-3">
              <span className="inline-block w-6 h-px bg-red-600" aria-hidden="true" />
              <span className="font-tech text-[10px] tracking-[0.3em] text-slate-400 uppercase">
                Capability
              </span>
            </div>
            <DialogTitle asChild>
              <h3 className="font-display text-3xl sm:text-4xl mt-3" data-testid="gallery-modal-title">
                {category.label}
              </h3>
            </DialogTitle>
            <DialogDescription asChild>
              <p className="text-sm text-slate-400 mt-2 max-w-xl">{category.tagline}</p>
            </DialogDescription>
          </div>
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 px-6 sm:px-8">
            {category.images.map((src, i) => (
              <div
                key={i}
                className={`overflow-hidden rounded-xl border border-white/10 ${i === 0 ? "sm:col-span-2" : ""}`}
              >
                <img
                  src={img(src, i === 0 ? 1400 : 800)}
                  alt={`${category.label} — placeholder aerial visual ${i + 1}`}
                  className="w-full h-full object-cover aspect-video hover:scale-[1.03] transition-transform duration-700"
                  loading="lazy"
                />
              </div>
            ))}
          </div>
          <div className="p-6 sm:p-8 flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
            <p className="font-tech text-[10px] tracking-[0.18em] text-slate-500 uppercase max-w-sm">
              Temporary placeholder visuals — original Third Eye Scenics footage coming soon
            </p>
            <a
              href={waLink(
                `Hi THIRD EYE SCENICS ${BRAND.eye} — I'm interested in a ${category.label} drone shoot. Please share details.`
              )}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex shrink-0 items-center bg-white text-black font-tech text-[11px] tracking-[0.18em] px-5 py-2.5 rounded-lg hover:bg-white/90 transition-colors"
              data-testid="gallery-modal-book-button"
            >
              ENQUIRE ON WHATSAPP
            </a>
          </div>
        </div>
      </DialogContent>
    </Dialog>
  );
};
