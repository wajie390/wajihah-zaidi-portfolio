import Link from "next/link";
import { HeroVisual } from "@/components/HeroVisual";
import { Reveal } from "@/components/Reveal";
import { site } from "@/data/site";

export function Hero() {
  return (
    <section id="home" className="scroll-mt-28">
      <div className="mx-auto grid min-h-[100svh] max-w-6xl items-end gap-10 px-4 pb-16 pt-28 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:pb-20 lg:pt-32">
        <div>
          <Reveal>
            <p className="text-[11px] font-medium uppercase tracking-[0.24em] text-mid">
              {site.name} · {site.role}
            </p>
          </Reveal>
          <Reveal delay={0.08}>
            <h1 className="display mt-6 max-w-4xl text-[clamp(3rem,9vw,7.2rem)] leading-[0.9] text-ink">
              {site.headline}
            </h1>
          </Reveal>
          <Reveal delay={0.16}>
            <p className="mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg">
              {site.intro}
            </p>
          </Reveal>
          <Reveal delay={0.22}>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/#projects"
                className="inline-flex items-center justify-center rounded-full bg-black px-6 py-3 text-sm text-white transition-opacity hover:opacity-80"
              >
                Selected work
              </Link>
              <Link
                href="/#contact"
                className="inline-flex items-center justify-center rounded-full border border-black/15 px-6 py-3 text-sm text-ink transition-colors hover:border-black"
              >
                Contact
              </Link>
            </div>
          </Reveal>
          <Reveal delay={0.28}>
            <div className="mt-10 flex flex-wrap gap-x-8 gap-y-2 text-[11px] uppercase tracking-[0.18em] text-mid">
              <span>{site.locationShort}</span>
              <span>{site.careerInterest}</span>
            </div>
          </Reveal>
        </div>

        <div className="w-full lg:justify-self-end">
          <HeroVisual />
        </div>
      </div>
    </section>
  );
}
