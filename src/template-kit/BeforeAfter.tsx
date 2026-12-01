"use client";

import { useState } from "react";
import { ChevronUpDownIcon } from "@heroicons/react/20/solid";
import Photo from "./Photo";

type BeforeAfterProps = {
  before: { image?: string; imageLabel: string };
  after: { image?: string; imageLabel: string };
  beforeLabel: string;
  afterLabel: string;
  sliderLabel: string;
  className?: string;
};

// Drag (or use arrow keys) to compare a project before and after
export default function BeforeAfter({ before, after, beforeLabel, afterLabel, sliderLabel, className = "" }: BeforeAfterProps) {
  const [position, setPosition] = useState(50);

  return (
    <div className={`relative select-none overflow-hidden ${className}`}>
      <Photo src={after.image} label={after.imageLabel} tone="dark" className="absolute inset-0" sizes="(min-width: 1024px) 60vw, 100vw" />
      <div className="absolute inset-0" style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}>
        <Photo src={before.image} label={before.imageLabel} className="absolute inset-0 grayscale" sizes="(min-width: 1024px) 60vw, 100vw" />
      </div>

      <span className="absolute left-4 top-4 bg-neutral-950/80 px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-white">
        {beforeLabel}
      </span>
      <span className="absolute right-4 top-4 bg-brand px-3 py-1.5 text-xs font-bold uppercase tracking-widest text-on-brand">
        {afterLabel}
      </span>

      <div aria-hidden="true" className="pointer-events-none absolute inset-y-0 w-1 -translate-x-1/2 bg-white" style={{ left: `${position}%` }}>
        <span className="absolute left-1/2 top-1/2 grid h-12 w-12 -translate-x-1/2 -translate-y-1/2 rotate-90 place-items-center rounded-full bg-white text-neutral-900 shadow-xl">
          <ChevronUpDownIcon className="h-6 w-6" />
        </span>
      </div>

      <input
        type="range"
        min={0}
        max={100}
        value={position}
        onChange={(event) => setPosition(Number(event.target.value))}
        aria-label={sliderLabel}
        className="absolute inset-0 h-full w-full cursor-ew-resize opacity-0"
      />
    </div>
  );
}
