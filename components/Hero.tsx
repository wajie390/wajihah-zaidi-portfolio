import Link from "next/link";
import type { CSSProperties } from "react";
import { HeroVisual } from "@/components/HeroVisual";
import { ArrowRightIcon } from "@/components/Icons";
import { LocalTime } from "@/components/LocalTime";
import { ArrowDown, Monogram } from "@/components/ui";
import { site } from "@/data/site";

const delay = (ms: number) => ({ "--d": `${ms}ms` }) as CSSProperties;

export function Hero() {
  return (
    <section id="home" className="relative overflow-hidden">
      <div className="shell flex min-h-[100svh] flex-col pb-10 pt-20 sm:pt-24">
        <div
          className="hero-fade flex flex-wrap items-center justify-between gap-3 border-b border-black/80 pb-3"
          style={delay(0)}
        >
          <p className="label">
            {site.name}
            <span className="block text-muted sm:ml-3 sm:inline">{site.role}</span>
          </p>
          <p className="label flex items-center gap-2">
            <span className="pulse-dot h-2 w-2 bg-lime ring-1 ring-black/50" aria-hidden="true" />
            {site.locationShort}
            <span className="text-muted">
              <LocalTime />
            </span>
          </p>
        </div>

        <div className="mt-6 grid flex-1 gap-8 lg:grid-cols-12 lg:gap-10">
          <div className="@container flex min-w-0 flex-col justify-between gap-8 lg:col-span-8">
            <h1
              className="display whitespace-nowrap text-[min(16.6cqw,9rem)] leading-[0.84] lg:text-[min(16.6cqw,17vh)]"
              aria-label={site.headline}
            >
              <span className="hero-line" aria-hidden="true" style={delay(80)}>
                <span>I build things</span>
              </span>
              <span className="hero-line md:pl-[10%]" aria-hidden="true" style={delay(180)}>
                <span>
                  that <span className="hero-word">think,</span>
                </span>
              </span>
              <span className="hero-line" aria-hidden="true" style={delay(280)}>
                <span>
                  <span className="hero-word">move</span>{" "}
                  <span className="outline-text">&amp;</span>{" "}
                    <span className="hero-word relative isolate inline-block text-paper">
                      <span className="absolute inset-x-[-0.04em] bottom-[0.02em] top-[0.12em] -z-10 bg-lime" />
                      work.
                    </span>
                </span>
              </span>
            </h1>

            <div className="hero-fade grid gap-6 md:grid-cols-[1fr_auto] md:items-end" style={delay(520)}>
              <div className="flex items-start gap-5">
                <Monogram className="h-12 w-12 shrink-0 sm:h-16 sm:w-16" />
                <div>
                  <p className="max-w-lg text-lg leading-7 sm:text-xl sm:leading-8">{site.intro}</p>
                  <p className="label mt-4 text-muted">{site.careerInterest}</p>
                </div>
              </div>
              <div className="flex flex-col gap-2 sm:flex-row md:flex-col">
                <Link href="/#projects" className="btn btn-solid">
                  Selected work
                  <ArrowDown />
                </Link>
                <Link href="/#contact" className="btn">
                  Contact
                  <ArrowRightIcon className="h-4 w-4" />
                </Link>
              </div>
            </div>
          </div>

          <div
            className="hero-fade h-[380px] sm:h-[440px] lg:col-span-4 lg:h-auto lg:min-h-[520px]"
            style={delay(400)}
          >
            <HeroVisual />
          </div>
        </div>
      </div>
    </section>
  );
}
