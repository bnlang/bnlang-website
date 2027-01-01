"use client";

import { createContext, useContext, useEffect, useState, type ReactNode } from "react";

import { cn } from "@/lib/utils";

interface HeroSliderProps {
  slides: { label: string; content: ReactNode; duration?: number }[]; // duration: ms, else interval
  showLabel: string; // "Show {name}", for the dots
  interval?: number; // milliseconds per slide
}

// The hero's panels (the code, installing bnl, building for systems and boards), one at a time, with a dot for
// each. It moves on by itself, except while the pointer or the focus is on it, and not at all
// when the visitor asks for less motion.
// Whether the slide around a component is the one shown (an animation starts when it is).
const SlideShown = createContext(true);
export function useSlideShown() {
  return useContext(SlideShown);
}

export function HeroSlider({ slides, showLabel, interval = 7000 }: HeroSliderProps) {
  const [active, setActive] = useState(0);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    if (paused || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setTimeout(
      () => setActive((i) => (i + 1) % slides.length),
      slides[active].duration ?? interval,
    );
    return () => window.clearTimeout(timer);
  }, [paused, interval, slides, active]);

  return (
    <div
      role="region"
      aria-roledescription="carousel"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(e) => {
        if (!e.currentTarget.contains(e.relatedTarget as Node | null)) setPaused(false);
      }}
    >
      {/* all panels in one cell: the box keeps the tallest one's height */}
      <div className="grid">
        {slides.map((slide, i) => (
          <div
            key={slide.label}
            role="group"
            aria-roledescription="slide"
            aria-label={slide.label}
            aria-hidden={i !== active}
            inert={i !== active}
            className={cn(
              "col-start-1 row-start-1 min-w-0 transition-all duration-500 motion-reduce:transition-none",
              i === active ? "translate-y-0 opacity-100" : "pointer-events-none translate-y-2 opacity-0",
            )}
          >
            <SlideShown.Provider value={i === active}>{slide.content}</SlideShown.Provider>
          </div>
        ))}
      </div>

      <div className="mt-5 flex items-center justify-center gap-2">
        {slides.map((slide, i) => (
          <button
            key={slide.label}
            type="button"
            onClick={() => setActive(i)}
            aria-label={showLabel.replace("{name}", slide.label)}
            aria-current={i === active}
            className={cn(
              "h-2.5 rounded-full transition-all duration-300 outline-none focus-visible:ring-2 focus-visible:ring-bd-red/60 motion-reduce:transition-none",
              i === active ? "w-8 bg-bd-red" : "w-2.5 bg-muted-foreground/40 hover:bg-muted-foreground/70",
            )}
          />
        ))}
      </div>
    </div>
  );
}
