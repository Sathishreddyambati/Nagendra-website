import React, { useState, useMemo } from "react";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { ChapterLabel } from "@/components/ChapterLabel";
import { CHAPTERS, waLink, QUOTE_WA_MESSAGE, BRAND, CONTACT } from "@/config/media";
import { MessageCircle } from "lucide-react";

const PROJECT_TYPES = ["Wedding", "Real Estate", "Business", "Event", "Film / Reel", "Other"];
const BUDGETS = ["Under \u20B910k", "\u20B910k\u2013\u20B925k", "\u20B925k\u2013\u20B950k", "\u20B950k+", "Not sure yet"];

export const Booking = () => {
  const [projectType, setProjectType] = useState("");
  const [location, setLocation] = useState("");
  const [date, setDate] = useState("");
  const [budget, setBudget] = useState("");
  const [notes, setNotes] = useState("");

  const message = useMemo(() => {
    const lines = [`Hi THIRD EYE SCENICS ${BRAND.eye} — I'd like to book a drone shoot.`];
    if (projectType) lines.push(`Project type: ${projectType}`);
    if (location) lines.push(`Location: ${location}`);
    if (date) lines.push(`Date: ${date}`);
    if (budget) lines.push(`Budget range: ${budget}`);
    if (notes) lines.push(`Notes: ${notes}`);
    lines.push("Please share availability and a quote.");
    return lines.join("\n");
  }, [projectType, location, date, budget, notes]);

  return (
    <section id="contact" className="relative py-24 sm:py-32 lg:py-40 bg-[#06080c]" data-testid="booking-section">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(1000px 550px at 50% 0%, rgba(90,130,180,0.1), rgba(0,0,0,0) 60%)" }}
        aria-hidden="true"
      />
      <div className="relative max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12">
        <ChapterLabel testId="booking-chapter">{CHAPTERS.booking}</ChapterLabel>
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mt-8">
          <div className="lg:col-span-5">
            <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl text-slate-50 leading-[1.02]">
              Ready for
              <br />
              <span className="italic text-slate-300">lift-off?</span>
            </h2>
            <p className="text-sm sm:text-base text-slate-400 mt-6 max-w-sm leading-relaxed">
              Tell us about the shoot — the enquiry opens straight in WhatsApp, pre-filled and ready to send. Replies
              come from {CONTACT.displayNumber}.
            </p>
            <a
              href={waLink(QUOTE_WA_MESSAGE)}
              target="_blank"
              rel="noopener noreferrer"
              className="mt-8 inline-flex items-center gap-2 border border-white/20 text-slate-100 font-tech text-[11px] tracking-[0.2em] px-6 py-3 rounded-lg hover:bg-white/10 transition-colors"
              data-testid="get-quote-button"
            >
              JUST GET A QUOTE
            </a>
          </div>

          <div className="lg:col-span-7">
            <div className="rounded-2xl border border-white/10 bg-white/[0.03] p-6 sm:p-8">
              {/* project type */}
              <p className="font-tech text-[9px] tracking-[0.3em] text-slate-500 uppercase mb-3">Project type</p>
              <div className="flex flex-wrap gap-2">
                {PROJECT_TYPES.map((t) => (
                  <button
                    key={t}
                    onClick={() => setProjectType((v) => (v === t ? "" : t))}
                    className={`font-tech text-[10px] tracking-[0.14em] px-4 py-2 rounded-lg border transition-colors ${
                      projectType === t
                        ? "bg-white text-black border-white"
                        : "border-white/15 text-slate-300 hover:bg-white/10"
                    }`}
                    data-testid={`booking-type-${t.toLowerCase().replace(/[^a-z]+/g, "-")}`}
                  >
                    {t.toUpperCase()}
                  </button>
                ))}
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-7">
                <div>
                  <p className="font-tech text-[9px] tracking-[0.3em] text-slate-500 uppercase mb-2">Location</p>
                  <Input
                    value={location}
                    onChange={(e) => setLocation(e.target.value)}
                    placeholder="Madurai, Chennai, anywhere…"
                    className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus-visible:ring-white/20 h-11"
                    data-testid="booking-location-input"
                  />
                </div>
                <div>
                  <p className="font-tech text-[9px] tracking-[0.3em] text-slate-500 uppercase mb-2">Preferred date</p>
                  <Input
                    type="date"
                    value={date}
                    onChange={(e) => setDate(e.target.value)}
                    className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus-visible:ring-white/20 h-11 [color-scheme:dark]"
                    data-testid="booking-date-input"
                  />
                </div>
              </div>

              <p className="font-tech text-[9px] tracking-[0.3em] text-slate-500 uppercase mt-7 mb-3">Budget range</p>
              <div className="flex flex-wrap gap-2">
                {BUDGETS.map((b, i) => (
                  <button
                    key={b}
                    onClick={() => setBudget((v) => (v === b ? "" : b))}
                    className={`font-tech text-[10px] tracking-[0.1em] px-4 py-2 rounded-lg border transition-colors ${
                      budget === b
                        ? "bg-white text-black border-white"
                        : "border-white/15 text-slate-300 hover:bg-white/10"
                    }`}
                    data-testid={`booking-budget-${i}`}
                  >
                    {b}
                  </button>
                ))}
              </div>

              <p className="font-tech text-[9px] tracking-[0.3em] text-slate-500 uppercase mt-7 mb-2">Notes</p>
              <Textarea
                value={notes}
                onChange={(e) => setNotes(e.target.value)}
                placeholder="Venue, timing, the shots you're dreaming of…"
                rows={3}
                className="bg-white/5 border-white/10 text-white placeholder:text-white/30 focus-visible:ring-white/20 resize-none"
                data-testid="booking-notes-input"
              />

              <a
                href={waLink(message)}
                target="_blank"
                rel="noopener noreferrer"
                className="sheen mt-8 w-full inline-flex items-center justify-center gap-3 bg-white text-black font-tech text-xs tracking-[0.22em] px-7 py-4 rounded-lg hover:bg-white/90 active:scale-[0.99] transition-colors"
                data-testid="whatsapp-booking-button"
              >
                <MessageCircle size={16} />
                BOOK A DRONE SHOOT ON WHATSAPP
              </a>
              <p className="font-tech text-[9px] tracking-[0.2em] text-slate-500 text-center mt-4 uppercase">
                Opens WhatsApp · {CONTACT.displayNumber}
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
