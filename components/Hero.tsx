import Link from "next/link";
import { site } from "@/data/site";
import {
  DownloadIcon,
  GitHubIcon,
  LinkedInIcon,
  MapPinIcon,
} from "@/components/Icons";

export function Hero() {
  return (
    <section id="home" className="scroll-mt-24 border-b border-line">
      <div className="mx-auto grid max-w-6xl items-center gap-12 px-4 py-16 sm:px-6 lg:grid-cols-[1.15fr_0.85fr] lg:py-24">
        <div>
          <p className="inline-flex items-center rounded-full border border-line bg-surface px-3 py-1 text-xs font-medium text-muted">
            {site.careerInterest}
          </p>
          <p className="mt-6 text-sm font-medium text-accent">{site.name}</p>
          <h1 className="mt-3 max-w-xl font-serif text-4xl leading-tight tracking-tight text-ink sm:text-5xl">
            {site.headline}
          </h1>
          <p className="mt-5 max-w-xl text-base leading-7 text-muted sm:text-lg">
            {site.intro}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Link
              href="/#projects"
              className="inline-flex items-center justify-center rounded-md bg-accent px-5 py-3 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
            >
              View My Projects
            </Link>
            <a
              href={site.resumePath}
              download={site.resumeFileName}
              className="inline-flex items-center justify-center gap-2 rounded-md border border-line bg-surface px-5 py-3 text-sm font-medium text-ink transition-colors hover:border-accent hover:text-accent"
            >
              <DownloadIcon className="h-4 w-4" />
              Download CV
            </a>
          </div>

          <div className="mt-8 flex flex-wrap items-center gap-3">
            <a
              href={site.linkedin.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-line bg-surface px-3 py-2 text-sm text-ink transition-colors hover:border-accent hover:text-accent"
            >
              <LinkedInIcon className="h-4 w-4" />
              LinkedIn
            </a>
            {site.github.href ? (
              <a
                href={site.github.href}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 rounded-md border border-line bg-surface px-3 py-2 text-sm text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <GitHubIcon className="h-4 w-4" />
                GitHub
              </a>
            ) : (
              <span className="inline-flex items-center gap-2 rounded-md border border-dashed border-line bg-surface px-3 py-2 text-sm text-muted">
                <GitHubIcon className="h-4 w-4" />
                {site.github.label}
              </span>
            )}
          </div>
        </div>

        <aside className="rounded-2xl border border-line bg-surface p-6 shadow-[0_10px_30px_rgba(28,33,30,0.04)]">
          <div
            className="flex aspect-[4/5] items-center justify-center rounded-xl border border-line bg-[#eceae3]"
            role="img"
            aria-label="Profile image placeholder"
          >
            <div className="text-center">
              <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-accent-soft font-serif text-3xl text-accent">
                {site.initials}
              </div>
              <p className="mt-4 text-xs font-medium uppercase tracking-[0.14em] text-muted">
                Profile image placeholder
              </p>
            </div>
          </div>
          <div className="mt-5 space-y-3">
            <p className="font-medium text-ink">{site.name}</p>
            <p className="text-sm text-muted">{site.role}</p>
            <p className="flex items-center gap-2 text-sm text-muted">
              <MapPinIcon className="h-4 w-4 text-accent" />
              {site.location}
            </p>
          </div>
        </aside>
      </div>
    </section>
  );
}
