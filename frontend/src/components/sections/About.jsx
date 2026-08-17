import React from "react";
import { ChapterLabel } from "@/components/ChapterLabel";
import { ABOUT, CONTACT, CHAPTERS, img } from "@/config/media";

export const About = () => (
  <section id="about" className="relative py-24 sm:py-32 lg:py-40 bg-[#05070b]" data-testid="about-section">
    <div
      className="absolute inset-0 pointer-events-none"
      style={{ background: "radial-gradient(800px 450px at 20% 20%, rgba(90,130,180,0.08), rgba(0,0,0,0) 55%)" }}
      aria-hidden="true"
    />
    <div className="relative max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12 grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-16">
      <div className="lg:col-span-5">
        <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.6)]">
          <img
            src={img(ABOUT.image, 900)}
            alt="Drone in the field — the tools of the craft"
            className="w-full aspect-[4/5] object-cover"
            loading="lazy"
          />
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ background: "linear-gradient(180deg, rgba(5,7,11,0) 55%, rgba(5,7,11,0.85) 100%)" }}
            aria-hidden="true"
          />
          <div className="absolute bottom-5 left-6 right-6">
            <p className="font-display text-2xl text-white">{ABOUT.name}</p>
            <p className="font-tech text-[10px] tracking-[0.26em] text-slate-300 mt-1.5 uppercase">
              {ABOUT.role} — {ABOUT.location}
            </p>
          </div>
        </div>
      </div>
      <div className="lg:col-span-7 flex flex-col justify-center">
        <ChapterLabel testId="about-chapter">{CHAPTERS.about}</ChapterLabel>
        <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-slate-50 mt-5 leading-[1.02]">
          The eye
          <br />
          <span className="italic text-slate-300">behind the lens.</span>
        </h2>
        <div className="mt-8 space-y-5 max-w-xl">
          {ABOUT.paragraphs.map((p, i) => (
            <p key={i} className="text-sm sm:text-base text-slate-300 leading-relaxed">
              {p}
            </p>
          ))}
        </div>
        <div className="mt-10 flex flex-wrap gap-x-10 gap-y-4">
          <div>
            <p className="font-tech text-[9px] tracking-[0.3em] text-slate-500 uppercase">Based in</p>
            <p className="text-sm text-slate-200 mt-1">{CONTACT.location}</p>
          </div>
          <div>
            <p className="font-tech text-[9px] tracking-[0.3em] text-slate-500 uppercase">Instagram</p>
            {CONTACT.instagram ? (
              <a
                href={CONTACT.instagram}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-slate-200 mt-1 underline underline-offset-4 decoration-red-600/60 hover:text-white"
                data-testid="about-instagram-link"
              >
                @thirdeyescenics
              </a>
            ) : (
              <p className="text-sm text-slate-400 mt-1" data-testid="about-instagram-placeholder">
                Handle arriving soon
              </p>
            )}
          </div>
          <div>
            <p className="font-tech text-[9px] tracking-[0.3em] text-slate-500 uppercase">Bookings</p>
            <p className="text-sm text-slate-200 mt-1">WhatsApp · {CONTACT.displayNumber}</p>
          </div>
        </div>
      </div>
    </div>
  </section>
);
