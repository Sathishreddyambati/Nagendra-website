// Device capability detection — used to tier the cinematic experience.

export function detectWebGL() {
  try {
    const canvas = document.createElement("canvas");
    return !!(canvas.getContext("webgl2") || canvas.getContext("webgl"));
  } catch {
    return false;
  }
}

export function isMobileDevice() {
  if (typeof navigator === "undefined") return false;
  return (
    /Android|iPhone|iPad|iPod|Mobile/i.test(navigator.userAgent) ||
    (typeof window !== "undefined" && window.innerWidth < 768)
  );
}

export function prefersReducedMotion() {
  return (
    typeof window !== "undefined" &&
    window.matchMedia &&
    window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Returns the experience tier:
 *  - "high"   : desktop with WebGL — full postprocessing
 *  - "low"    : mobile with WebGL — reduced particles/effects
 *  - "static" : no WebGL or reduced motion — cinematic image fallback
 */
export function getExperienceTier() {
  if (!detectWebGL() || prefersReducedMotion()) return "static";
  return isMobileDevice() ? "low" : "high";
}
