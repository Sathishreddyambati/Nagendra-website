import React from "react";
import { ChapterLabel } from "@/components/ChapterLabel";
import { SERVICES, CHAPTERS, waLink, BRAND } from "@/config/media";

export const Services = () => (
  <section id="services" className="relative py-24 sm:py-32 lg:py-40 bg-[#05070b]" data-testid="services-section">
    <div
      className="absolute inset-0 pointer-events-none"
      style={{ background: "radial-gradient(900px 500px at 75% 12%, rgba(90,130,180,0.09), rgba(0,0,0,0) 55%)" }}
      aria-hidden="true"
    />
    <div className="relative max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-12">
      <div className="lg:col-span-5">
        <div className="lg:sticky lg:top-28">
          <ChapterLabel testId="services-chapter">{CHAPTERS.services}</ChapterLabel>
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-slate-50 mt-5 leading-[1.02]">
            Filmed like cinema.
            <br />
            <span className="italic text-slate-300">Flown like a feather.</span>
          </h2>
          <p className="text-sm text-slate-400 mt-6 max-w-sm leading-relaxed">
            No shaky drone clips. Every service is delivered as a planned, graded, edited film — ready to post,
            present or premiere.
          </p>
          <a
            href={waLink(`Hi THIRD EYE SCENICS ${BRAND.eye} — I'd like to discuss a project. Please share your packages.`)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-8 inline-flex items-center border border-white/20 text-slate-100 font-tech text-[11px] tracking-[0.2em] px-6 py-3 rounded-lg hover:bg-white/10 transition-colors"
            data-testid="services-enquire-button"
          >
            DISCUSS A PROJECT
          </a>
        </div>
      </div>
      <div className="lg:col-span-7">
        <ul>
          {SERVICES.map((s, i) => (
            <li key={s.id} className="hairline-b group" data-testid={`service-${s.id}`}>
              <div className="sheen flex items-baseline gap-5 sm:gap-7 py-6 sm:py-7">
                <span className="font-tech text-[10px] tracking-[0.3em] text-slate-600 group-hover:text-red-500 transition-colors shrink-0">
                  {String(i + 1).padStart(2, "0")}
                </span>
                <div>
                  <h3 className="font-display text-2xl sm:text-3xl text-slate-100 group-hover:text-white transition-colors">
                    {s.label}
                  </h3>
                  <p className="text-xs sm:text-sm text-slate-500 mt-1.5">{s.note}</p>
                </div>
              </div>
            </li>
          ))}
        </ul>
      </div>
    </div>
  </section>
);
