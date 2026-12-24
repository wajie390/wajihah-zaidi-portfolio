"use client";

import { useEffect, useState } from "react";

const layers = [
  {
    label: "01",
    title: "Software",
    detail: "Applications and systems",
    tone: "light",
  },
  {
    label: "02",
    title: "Mobile",
    detail: "Swift and interface work",
    tone: "mid",
  },
  {
    label: "03",
    title: "Vision",
    detail: "Detection and recognition",
    tone: "dark",
  },
] as const;

const slotTransforms = [
  "translate3d(16px, 104px, 128px)",
  "translate3d(0px, 0px, 64px)",
  "translate3d(-16px, -104px, 0px)",
] as const;

const ROTATE_MS = 5000;

function stackDepth(cardIndex: number, frontIndex: number) {
  return (frontIndex - cardIndex + layers.length) % layers.length;
}

export function HeroVisual() {
  const [activeIndex, setActiveIndex] = useState(2);
  const [paused, setPaused] = useState(false);

  useEffect(() => {
    const motionQuery = window.matchMedia("(prefers-reduced-motion: reduce)");
    if (motionQuery.matches || paused) {
      return;
    }

    const intervalId = window.setInterval(() => {
      if (document.hidden) {
        return;
      }

      setActiveIndex((current) => (current + 1) % layers.length);
    }, ROTATE_MS);

    return () => window.clearInterval(intervalId);
  }, [activeIndex, paused]);

  return (
    <div className="hero-stage relative mx-auto w-full max-w-[440px]">
      <div className="hero-shadow" />
      <div
        className="hero-deck"
        role="group"
        aria-label="Practice areas"
        onFocus={(event) => {
          if (event.target instanceof HTMLElement && event.target.matches(":focus-visible")) {
            setPaused(true);
          }
        }}
        onBlur={(event) => {
          if (!event.currentTarget.contains(event.relatedTarget as Node | null)) {
            setPaused(false);
          }
        }}
      >
        {layers.map((layer, index) => {
          const depth = stackDepth(index, activeIndex);
          const isFront = depth === 0;
          const isSelected = index === activeIndex;

          return (
            <button
              key={layer.title}
              type="button"
              className={`hero-card hero-card-${layer.tone}${isFront ? " is-front" : ""}`}
              style={{
                transform: slotTransforms[depth],
                zIndex: layers.length - depth,
              }}
              aria-pressed={isSelected}
              aria-label={`${layer.title}. ${layer.detail}`}
              onClick={() => setActiveIndex(index)}
            >
              <span>
                <span className="hero-card-index">{layer.label}</span>
                <span className="hero-card-title display">{layer.title}</span>
              </span>
              <span className="hero-card-detail">{layer.detail}</span>
            </button>
          );
        })}
      </div>
    </div>
  );
}
