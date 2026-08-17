import React from "react";
import { Tabs, TabsList, TabsTrigger, TabsContent } from "@/components/ui/tabs";
import { ChapterLabel } from "@/components/ChapterLabel";
import { EQUIPMENT, CHAPTERS, waLink, QUOTE_WA_MESSAGE } from "@/config/media";

export const Equipment = () => (
  <section id="equipment" className="relative py-24 sm:py-32 lg:py-40 bg-[#06080c]" data-testid="equipment-section">
    <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12">
      <ChapterLabel testId="equipment-chapter">{CHAPTERS.equipment}</ChapterLabel>
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-14 mt-8">
        {/* image */}
        <div className="lg:col-span-6">
          <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.6)]">
            <img
              src={EQUIPMENT.image}
              alt={`${EQUIPMENT.aircraft} — drone platform`}
              className="w-full aspect-[4/3] object-cover"
              loading="lazy"
            />
            <div
              className="absolute inset-0 pointer-events-none"
              style={{ background: "linear-gradient(180deg, rgba(6,8,12,0) 55%, rgba(6,8,12,0.75) 100%)" }}
              aria-hidden="true"
            />
            <div className="absolute bottom-4 left-5">
              <span className="font-tech text-[10px] tracking-[0.26em] text-slate-300 uppercase">The aircraft</span>
              <p className="font-display text-2xl text-white mt-1">{EQUIPMENT.aircraft}</p>
            </div>
          </div>
          {/* spec lines — safe, non-speculative */}
          <dl className="mt-6 grid grid-cols-2 gap-x-8">
            {EQUIPMENT.lines.map((line) => (
              <div key={line.k} className="hairline-b py-3.5">
                <dt className="font-tech text-[9px] tracking-[0.3em] text-slate-500">{line.k}</dt>
                <dd className="text-sm text-slate-200 mt-1">{line.v}</dd>
              </div>
            ))}
          </dl>
        </div>

        {/* content */}
        <div className="lg:col-span-6">
          <h2 className="font-display text-4xl sm:text-5xl text-slate-50 leading-[1.05]">
            Small in the sky.
            <br />
            <span className="italic text-slate-300">Big on the screen.</span>
          </h2>
          <Tabs defaultValue="overview" className="mt-8">
            <TabsList className="bg-white/5 border border-white/10 rounded-lg p-1 h-auto">
              <TabsTrigger value="overview" className="font-tech text-[10px] tracking-[0.2em] px-4 py-2 data-[state=active]:bg-white data-[state=active]:text-black rounded-md" data-testid="equipment-tab-overview">
                OVERVIEW
              </TabsTrigger>
              <TabsTrigger value="approach" className="font-tech text-[10px] tracking-[0.2em] px-4 py-2 data-[state=active]:bg-white data-[state=active]:text-black rounded-md" data-testid="equipment-tab-approach">
                IN FLIGHT
              </TabsTrigger>
              <TabsTrigger value="deliverables" className="font-tech text-[10px] tracking-[0.2em] px-4 py-2 data-[state=active]:bg-white data-[state=active]:text-black rounded-md" data-testid="equipment-tab-deliverables">
                DELIVERABLES
              </TabsTrigger>
            </TabsList>
            <TabsContent value="overview" className="mt-6">
              <p className="text-sm sm:text-base text-slate-300 leading-relaxed max-w-lg">{EQUIPMENT.overview}</p>
            </TabsContent>
            <TabsContent value="approach" className="mt-6">
              <ul className="space-y-4 max-w-lg">
                {EQUIPMENT.approach.map((a, i) => (
                  <li key={i} className="flex gap-4 text-sm sm:text-base text-slate-300 leading-relaxed">
                    <span className="font-tech text-[10px] tracking-widest text-red-500 mt-1.5 shrink-0">/{String(i + 1).padStart(2, "0")}</span>
                    {a}
                  </li>
                ))}
              </ul>
            </TabsContent>
            <TabsContent value="deliverables" className="mt-6">
              <ul className="max-w-lg">
                {EQUIPMENT.deliverables.map((d, i) => (
                  <li key={i} className="hairline-b py-3.5 flex items-center gap-4 text-sm sm:text-base text-slate-300">
                    <span className="w-1.5 h-1.5 rounded-full bg-red-600/80 shrink-0" aria-hidden="true" />
                    {d}
                  </li>
                ))}
              </ul>
            </TabsContent>
          </Tabs>
          <a
            href={waLink(QUOTE_WA_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-10 inline-flex items-center bg-white text-black font-tech text-[11px] tracking-[0.2em] px-6 py-3.5 rounded-lg hover:bg-white/90 active:scale-[0.98] transition-colors"
            data-testid="equipment-quote-button"
          >
            REQUEST A QUOTE
          </a>
        </div>
      </div>
    </div>
  </section>
);
