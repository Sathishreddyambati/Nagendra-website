import React, { useState, useEffect, useCallback } from "react";
import { BRAND, waLink, DEFAULT_WA_MESSAGE } from "@/config/media";

const NAV_ITEMS = [
  { id: "home", label: "Home", index: "01" },
  { id: "showreel", label: "Showreel", index: "02" },
  { id: "fly-through", label: "Fly Through", index: "03" },
  { id: "work", label: "Work", index: "04" },
  { id: "services", label: "Services", index: "05" },
  { id: "equipment", label: "Equipment", index: "06" },
  { id: "about", label: "About", index: "07" },
  { id: "contact", label: "Contact", index: "08" },
];

export const CinematicNav = () => {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    document.body.style.overflow = open ? "hidden" : "";
    return () => {
      document.body.style.overflow = "";
    };
  }, [open]);

  useEffect(() => {
    const onKey = (e) => {
      if (e.key === "Escape") setOpen(false);
    };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);

  const goTo = useCallback((id) => {
    setOpen(false);
    // let the overlay start closing before the flight begins
    setTimeout(() => {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: "smooth", block: "start" });
    }, 150);
  }, []);

  return (
    <>
      {/* top chrome */}
      <header className="fixed top-0 left-0 right-0 z-50 pointer-events-none">
        <div className="flex items-center justify-between px-5 sm:px-8 lg:px-12 py-4 sm:py-5">
          <button
            onClick={() => goTo("home")}
            className="pointer-events-auto text-left group"
            data-testid="nav-brand-button"
            aria-label="Third Eye Scenics — back to top"
          >
            <span className="block font-display text-[15px] sm:text-lg tracking-[0.14em] text-slate-100 leading-none">
              THIRD EYE SCENICS <span className="text-[13px]">{BRAND.eye}</span>
            </span>
            <span className="block font-tech text-[9px] tracking-[0.42em] text-slate-400 mt-1 group-hover:text-slate-300 transition-colors">
              {BRAND.tagline}
            </span>
          </button>

          <div className="flex items-center gap-3 pointer-events-auto">
            <a
              href={waLink(DEFAULT_WA_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="hidden sm:inline-flex items-center bg-white text-black font-tech text-[11px] tracking-[0.18em] px-5 py-2.5 rounded-lg hover:bg-white/90 active:scale-[0.98] transition-colors"
              data-testid="nav-book-button"
            >
              BOOK A SHOOT
            </a>
            <button
              onClick={() => setOpen((v) => !v)}
              className="inline-flex items-center gap-2.5 border border-white/15 bg-black/30 backdrop-blur-sm text-slate-200 font-tech text-[11px] tracking-[0.22em] px-4 py-2.5 rounded-lg hover:bg-white/10 transition-colors"
              data-testid="nav-open-button"
              aria-expanded={open}
              aria-label={open ? "Close menu" : "Open menu"}
            >
              <span className="relative w-4 h-2.5" aria-hidden="true">
                <span
                  className={`absolute left-0 top-0 h-px w-full bg-current transition-transform duration-300 ${open ? "translate-y-[5px] rotate-45" : ""}`}
                />
                <span
                  className={`absolute left-0 bottom-0 h-px w-full bg-current transition-transform duration-300 ${open ? "-translate-y-[5px] -rotate-45" : ""}`}
                />
              </span>
              {open ? "CLOSE" : "MENU"}
            </button>
          </div>
        </div>
      </header>

      {/* full-screen overlay */}
      <nav
        className={`nav-overlay fixed inset-0 z-40 bg-[#070a10]/[0.985] ${open ? "open" : ""}`}
        data-testid="nav-overlay"
        aria-hidden={!open}
      >
        <div
          className="absolute inset-0 opacity-40"
          style={{
            background:
              "radial-gradient(1100px 600px at 70% 15%, rgba(90,130,180,0.12), rgba(0,0,0,0) 60%)",
          }}
          aria-hidden="true"
        />
        <div className="relative h-full flex flex-col justify-center px-6 sm:px-14 lg:px-24 max-w-[1200px]">
          <ul className="space-y-1 sm:space-y-2">
            {NAV_ITEMS.map((item, i) => (
              <li
                key={item.id}
                className="nav-item-reveal"
                style={{ transitionDelay: open ? `${120 + i * 55}ms` : "0ms" }}
              >
                <button
                  onClick={() => goTo(item.id)}
                  className="group flex items-baseline gap-4 sm:gap-6 py-1.5 text-left w-full"
                  data-testid={`nav-item-${item.id}`}
                  tabIndex={open ? 0 : -1}
                >
                  <span className="font-tech text-[10px] tracking-[0.3em] text-slate-500 group-hover:text-red-500 transition-colors">
                    {item.index}
                  </span>
                  <span className="font-display text-4xl sm:text-5xl lg:text-6xl text-slate-300 group-hover:text-white group-hover:translate-x-2 transition-[color,transform] duration-300">
                    {item.label}
                  </span>
                </button>
              </li>
            ))}
          </ul>
          <div
            className="nav-item-reveal mt-10 sm:mt-14"
            style={{ transitionDelay: open ? "600ms" : "0ms" }}
          >
            <a
              href={waLink(DEFAULT_WA_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center bg-white text-black font-tech text-xs tracking-[0.2em] px-7 py-3.5 rounded-lg hover:bg-white/90 active:scale-[0.98] transition-colors"
              data-testid="nav-overlay-book-button"
              tabIndex={open ? 0 : -1}
            >
              BOOK A DRONE SHOOT
            </a>
            <p className="font-tech text-[10px] tracking-[0.24em] text-slate-500 mt-6">
              MADURAI · TAMIL NADU · INDIA
            </p>
          </div>
        </div>
      </nav>
    </>
  );
};
