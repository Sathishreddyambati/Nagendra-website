import React from "react";
import { BRAND, CONTACT, CHAPTERS, waLink, DEFAULT_WA_MESSAGE } from "@/config/media";

export const Footer = () => (
  <footer className="relative bg-[#04060a] pt-20 pb-10" data-testid="footer">
    <div className="max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12">
      <div className="flex items-center gap-3 mb-14">
        <span className="inline-block w-6 h-px bg-red-600" aria-hidden="true" />
        <span className="font-tech text-[11px] tracking-[0.28em] uppercase text-slate-500">{CHAPTERS.landing}</span>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-12 gap-10">
        <div className="md:col-span-6">
          <p className="font-display text-3xl sm:text-4xl text-slate-100 leading-tight">
            {BRAND.name} <span className="text-2xl">{BRAND.eye}</span>
          </p>
          <p className="font-tech text-[10px] tracking-[0.42em] text-slate-500 mt-2">{BRAND.tagline}</p>
          <p className="text-xs text-slate-500 mt-6 max-w-sm leading-relaxed">{BRAND.positioning}</p>
        </div>
        <div className="md:col-span-3">
          <p className="font-tech text-[9px] tracking-[0.3em] text-slate-600 uppercase mb-4">Base</p>
          <p className="text-sm text-slate-300">{CONTACT.location}</p>
          <a
            href={waLink(DEFAULT_WA_MESSAGE)}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-block text-sm text-slate-300 mt-3 underline underline-offset-4 decoration-red-600/60 hover:text-white transition-colors"
            data-testid="footer-whatsapp-link"
          >
            WhatsApp {CONTACT.displayNumber}
          </a>
        </div>
        <div className="md:col-span-3">
          <p className="font-tech text-[9px] tracking-[0.3em] text-slate-600 uppercase mb-4">Elsewhere</p>
          <ul className="space-y-2.5 text-sm">
            <li>
              {CONTACT.instagram ? (
                <a href={CONTACT.instagram} target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-white transition-colors">
                  Instagram
                </a>
              ) : (
                <span className="text-slate-600" data-testid="footer-instagram-placeholder">Instagram — soon</span>
              )}
            </li>
            <li>
              {CONTACT.youtube ? (
                <a href={CONTACT.youtube} target="_blank" rel="noopener noreferrer" className="text-slate-300 hover:text-white transition-colors">
                  YouTube
                </a>
              ) : (
                <span className="text-slate-600" data-testid="footer-youtube-placeholder">YouTube — soon</span>
              )}
            </li>
            <li>
              {CONTACT.email ? (
                <a href={`mailto:${CONTACT.email}`} className="text-slate-300 hover:text-white transition-colors">
                  Email
                </a>
              ) : (
                <span className="text-slate-600" data-testid="footer-email-placeholder">Email — soon</span>
              )}
            </li>
          </ul>
        </div>
      </div>

      <div className="hairline-b mt-16" />
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-3 pt-6">
        <p className="font-tech text-[9px] tracking-[0.18em] text-slate-600 uppercase">
          © {new Date().getFullYear()} Third Eye Scenics · Madurai
        </p>
        <p className="font-tech text-[9px] tracking-[0.14em] text-slate-700 uppercase max-w-md sm:text-right">
          Placeholder visuals in use — original aerial films arriving soon
        </p>
      </div>
    </div>
  </footer>
);
