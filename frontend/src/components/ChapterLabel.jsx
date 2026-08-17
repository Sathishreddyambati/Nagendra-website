import React from "react";

/** Small caps chapter marker with a red cine tick. */
export const ChapterLabel = ({ children, testId }) => (
  <div className="flex items-center gap-3" data-testid={testId}>
    <span className="inline-block w-6 h-px bg-red-600" aria-hidden="true" />
    <span className="font-tech text-[11px] tracking-[0.28em] uppercase text-slate-400">{children}</span>
  </div>
);
