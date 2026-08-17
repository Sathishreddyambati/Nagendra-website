import React, { useEffect, useRef } from "react";

/** Thin cinematic scroll progress — vertical rail (desktop) + top line (mobile). */
export const ScrollProgress = () => {
  const tickRef = useRef(null);
  const barRef = useRef(null);

  useEffect(() => {
    let raf = 0;
    const update = () => {
      const max = document.documentElement.scrollHeight - window.innerHeight;
      const p = max > 0 ? window.scrollY / max : 0;
      if (tickRef.current) tickRef.current.style.top = `${p * 100}%`;
      if (barRef.current) barRef.current.style.transform = `scaleX(${p})`;
      raf = 0;
    };
    const onScroll = () => {
      if (!raf) raf = requestAnimationFrame(update);
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    update();
    return () => {
      window.removeEventListener("scroll", onScroll);
      if (raf) cancelAnimationFrame(raf);
    };
  }, []);

  return (
    <>
      {/* desktop vertical rail */}
      <div
        className="hidden md:block fixed right-5 top-1/2 -translate-y-1/2 h-40 w-px bg-white/10 z-40"
        data-testid="scroll-progress-rail"
        aria-hidden="true"
      >
        <div
          ref={tickRef}
          className="absolute -left-[2px] w-[5px] h-6 -translate-y-1/2 bg-red-600/90"
          style={{ top: "0%" }}
        />
      </div>
      {/* mobile top line */}
      <div className="md:hidden fixed top-0 left-0 right-0 h-[2px] bg-transparent z-40" aria-hidden="true">
        <div ref={barRef} className="h-full w-full bg-red-600/80 origin-left" style={{ transform: "scaleX(0)" }} />
      </div>
    </>
  );
};
