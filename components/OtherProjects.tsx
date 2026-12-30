"use client";

import Link from "next/link";
import { useRef, useState } from "react";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/Icons";
import { ProjectVisual } from "@/components/ProjectVisual";
import { TextReveal } from "@/components/Reveal";
import { ArrowUpRight, Tags, pad } from "@/components/ui";
import { otherProjects } from "@/data/projects";

export function OtherProjects() {
  const trackRef = useRef<HTMLUListElement>(null);
  const [progress, setProgress] = useState(0);

  const onScroll = () => {
    const track = trackRef.current;
    if (!track) return;
    const max = track.scrollWidth - track.clientWidth;
    setProgress(max > 0 ? track.scrollLeft / max : 0);
  };

  const move = (direction: 1 | -1) => {
    const track = trackRef.current;
    if (!track) return;
    const card = track.querySelector("li");
    const step = card ? card.getBoundingClientRect().width + 20 : track.clientWidth * 0.8;
    const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    track.scrollBy({ left: step * direction, behavior: reduce ? "auto" : "smooth" });
  };

  return (
    <section id="other-projects" className="py-24 lg:py-32" aria-labelledby="other-projects-title">
      <div className="shell flex flex-wrap items-end justify-between gap-8">
        <div>
          <p className="label text-muted">More work / {pad(otherProjects.length)} projects</p>
          <div id="other-projects-title">
            <TextReveal text="Other projects" className="display mt-5 text-[clamp(3rem,7vw,6.5rem)]" />
          </div>
          <p className="mt-5 max-w-lg leading-7 text-muted">
            Additional academic and internship projects, described only with the details currently available.
          </p>
        </div>
        <div className="flex">
          <button
            type="button"
            onClick={() => move(-1)}
            disabled={progress <= 0.01}
            aria-label="Previous projects"
            className="flex h-14 w-14 items-center justify-center border border-black transition-colors hover:bg-lime hover:text-paper disabled:opacity-30 disabled:hover:bg-transparent"
          >
            <ArrowLeftIcon className="h-5 w-5" />
          </button>
          <button
            type="button"
            onClick={() => move(1)}
            disabled={progress >= 0.99}
            aria-label="Next projects"
            className="-ml-px flex h-14 w-14 items-center justify-center border border-black bg-black text-paper transition-colors hover:bg-lime hover:text-paper disabled:opacity-30"
          >
            <ArrowRightIcon className="h-5 w-5" />
          </button>
        </div>
      </div>

      <ul
        ref={trackRef}
        onScroll={onScroll}
        className="no-scrollbar mt-12 flex snap-x snap-mandatory gap-5 overflow-x-auto scroll-px-[clamp(1.1rem,3.2vw,3rem)] px-[clamp(1.1rem,3.2vw,3rem)] pb-2 2xl:px-[max(3rem,calc((100vw-96rem)/2+3rem))] 2xl:scroll-px-[max(3rem,calc((100vw-96rem)/2+3rem))]"
      >
        {otherProjects.map((project, index) => (
          <li
            key={project.slug}
            className={`w-[82vw] shrink-0 snap-start sm:w-[46vw] lg:w-[30vw] xl:w-[26rem] ${index % 2 ? "lg:mt-16" : ""}`}
          >
            <Link href={`/projects/${project.slug}`} className="group block">
              <div className="relative">
                <ProjectVisual
                  slug={project.slug}
                  title={project.name}
                  src={project.screenshot}
                  sizes="(min-width: 1024px) 30vw, 80vw"
                  className="aspect-[4/3] border border-black/80"
                />
                <span className="absolute right-0 top-0 flex h-11 w-11 items-center justify-center bg-lime text-paper transition-transform duration-500 group-hover:rotate-45">
                  <ArrowUpRight />
                </span>
              </div>
              <div className="mt-5 flex items-baseline gap-3">
                <span className="label text-muted">{pad(index + 1)}</span>
                <h3 className="display text-3xl leading-[0.95] sm:text-4xl">{project.name}</h3>
              </div>
              <p className="mt-3 text-sm leading-6 text-muted">{project.shortDescription}</p>
              <Tags items={project.technologies} className="mt-4" />
            </Link>
          </li>
        ))}
      </ul>

      <div className="shell mt-10" aria-hidden="true">
        <div className="h-px bg-black/20">
          <div className="h-[3px] -translate-y-px bg-black transition-[width] duration-150" style={{ width: `${Math.max(8, progress * 100)}%` }} />
        </div>
      </div>
    </section>
  );
}
