import React, { useRef, useState, useEffect } from "react";
import { Dialog, DialogContent, DialogTitle } from "@/components/ui/dialog";
import { ChapterLabel } from "@/components/ChapterLabel";
import { SHOWREEL, CHAPTERS } from "@/config/media";
import { Play } from "lucide-react";

const fmt = (s) => {
  const m = Math.floor(s / 60);
  const sec = Math.floor(s % 60);
  return `${String(m).padStart(2, "0")}:${String(sec).padStart(2, "0")}`;
};

export const Showreel = () => {
  const videoRef = useRef(null);
  const sectionRef = useRef(null);
  const [modalOpen, setModalOpen] = useState(false);
  const [time, setTime] = useState(0);

  // autoplay muted preview only while visible
  useEffect(() => {
    const video = videoRef.current;
    const section = sectionRef.current;
    if (!video || !section) return;
    const io = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          video.play().catch(() => {});
        } else {
          video.pause();
        }
      },
      { threshold: 0.25 }
    );
    io.observe(section);
    return () => io.disconnect();
  }, []);

  return (
    <section id="showreel" ref={sectionRef} className="relative py-24 sm:py-32 lg:py-40 bg-[#06080c]" data-testid="showreel-section">
      <div
        className="absolute inset-0 pointer-events-none"
        style={{ background: "radial-gradient(900px 500px at 25% 8%, rgba(90,130,180,0.08), rgba(0,0,0,0) 55%)" }}
        aria-hidden="true"
      />
      <div className="relative max-w-[1200px] mx-auto px-5 sm:px-8 lg:px-12">
        <ChapterLabel testId="showreel-chapter">{CHAPTERS.showreel}</ChapterLabel>
        <div className="flex flex-col lg:flex-row lg:items-end lg:justify-between gap-4 mt-5 mb-10">
          <h2 className="font-display text-4xl sm:text-5xl lg:text-6xl leading-[1.02] text-slate-50">
            One reel.
            <br />
            <span className="italic text-slate-300">Every altitude.</span>
          </h2>
          <p className="font-tech text-[10px] tracking-[0.22em] text-slate-500 uppercase max-w-xs lg:text-right">
            {SHOWREEL.placeholder ? "Temporary demo reel — official showreel premieres here" : SHOWREEL.title}
          </p>
        </div>

        <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-[0_30px_80px_rgba(0,0,0,0.65)] group">
          <video
            ref={videoRef}
            src={SHOWREEL.videoUrl}
            poster={SHOWREEL.poster}
            muted
            loop
            playsInline
            preload="metadata"
            className="w-full aspect-video object-cover"
            onTimeUpdate={(e) => setTime(e.currentTarget.currentTime)}
            data-testid="showreel-video"
          />
          {/* vignette */}
          <div
            className="absolute inset-0 pointer-events-none"
            style={{ boxShadow: "inset 0 0 140px rgba(0,0,0,0.75)" }}
            aria-hidden="true"
          />
          {/* timecode */}
          <div className="absolute top-4 left-5 flex items-center gap-3">
            <span className="w-2 h-2 rounded-full bg-red-600 animate-pulse" aria-hidden="true" />
            <span className="font-tech text-[11px] tracking-[0.22em] text-slate-200/90">TC {fmt(time)}</span>
          </div>
          <div className="absolute top-4 right-5">
            <span className="font-tech text-[10px] tracking-[0.26em] text-slate-300/70 uppercase">{SHOWREEL.title}</span>
          </div>
          {/* play CTA */}
          <div className="absolute inset-0 flex items-center justify-center">
            <button
              onClick={() => setModalOpen(true)}
              className="sheen inline-flex items-center gap-3 bg-black/45 backdrop-blur-sm border border-white/20 text-slate-100 font-tech text-[11px] tracking-[0.24em] pl-5 pr-7 py-3.5 rounded-full hover:bg-black/60 hover:border-white/35 active:scale-[0.98] transition-[background-color,border-color]"
              data-testid="showreel-play-button"
            >
              <span className="flex items-center justify-center w-9 h-9 rounded-full bg-red-600/90">
                <Play size={14} className="ml-0.5" fill="currentColor" />
              </span>
              PLAY SHOWREEL
            </button>
          </div>
          {SHOWREEL.placeholder && (
            <div className="absolute bottom-4 left-5">
              <span className="font-tech text-[9px] tracking-[0.2em] text-slate-400/80 uppercase bg-black/40 px-3 py-1.5 rounded">
                Placeholder footage — replaceable in one line of config
              </span>
            </div>
          )}
        </div>
      </div>

      <Dialog open={modalOpen} onOpenChange={setModalOpen}>
        <DialogContent
          className="max-w-5xl w-[96vw] bg-black border-white/10 p-0 overflow-hidden rounded-2xl"
          data-testid="showreel-modal"
        >
          <DialogTitle className="sr-only">Showreel</DialogTitle>
          {modalOpen && (
            <video
              src={SHOWREEL.videoUrl}
              poster={SHOWREEL.poster}
              controls
              autoPlay
              playsInline
              className="w-full aspect-video"
              data-testid="showreel-modal-video"
            />
          )}
        </DialogContent>
      </Dialog>
    </section>
  );
};
