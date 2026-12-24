import Link from "next/link";
import type { ReactNode } from "react";
import { ProjectVisual } from "@/components/ProjectVisual";
import {
  ArrowLeftIcon,
  ArrowRightIcon,
  ChevronLeftIcon,
} from "@/components/Icons";
import type { FeaturedProject, OtherProject } from "@/data/projects";

type Neighbor = { slug: string; name: string } | null;

function ProjectPager({
  previous,
  next,
}: {
  previous: Neighbor;
  next: Neighbor;
}) {
  return (
    <nav
      className="mt-16 grid gap-4 border-t border-black/10 pt-8 sm:grid-cols-2"
      aria-label="Project navigation"
    >
      {previous ? (
        <Link href={`/projects/${previous.slug}`} className="group">
          <span className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-mid">
            <ArrowLeftIcon className="h-4 w-4" />
            Previous
          </span>
          <span className="display mt-2 block text-3xl">{previous.name}</span>
        </Link>
      ) : (
        <span />
      )}
      {next ? (
        <Link href={`/projects/${next.slug}`} className="group sm:text-right">
          <span className="flex items-center gap-2 text-[11px] uppercase tracking-[0.18em] text-mid sm:justify-end">
            Next
            <ArrowRightIcon className="h-4 w-4" />
          </span>
          <span className="display mt-2 block text-3xl">{next.name}</span>
        </Link>
      ) : null}
    </nav>
  );
}

function StoryBlock({
  eyebrow,
  title,
  children,
}: {
  eyebrow: string;
  title: string;
  children: ReactNode;
}) {
  return (
    <section className="border-t border-black/10 py-12">
      <p className="text-[11px] uppercase tracking-[0.2em] text-mid">{eyebrow}</p>
      <h2 className="display mt-3 text-4xl leading-none sm:text-5xl">{title}</h2>
      <div className="mt-6 max-w-3xl text-base leading-8 text-muted">{children}</div>
    </section>
  );
}

export function FeaturedProjectDetails({
  project,
  previous,
  next,
}: {
  project: FeaturedProject;
  previous: Neighbor;
  next: Neighbor;
}) {
  return (
    <article className="pb-20 pt-28">
      <div className="mx-auto max-w-6xl px-4 sm:px-6">
        <Link
          href="/#projects"
          className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-ink"
        >
          <ChevronLeftIcon className="h-4 w-4" />
          Back to work
        </Link>
        <p className="mt-8 text-[11px] uppercase tracking-[0.2em] text-mid">
          {project.category} · {project.year}
        </p>
        <h1 className="display mt-4 max-w-5xl text-[clamp(2.8rem,8vw,6.5rem)] leading-[0.92]">
          {project.name}
        </h1>
        <p className="mt-6 max-w-2xl text-lg leading-8 text-muted">
          {project.subtitle ?? project.shortDescription}
        </p>
        {project.collaborationNote ? (
          <p className="mt-6 max-w-3xl border-l border-black pl-4 text-sm leading-7 text-ink">
            {project.collaborationNote}
          </p>
        ) : null}
      </div>

      <div className="mx-auto mt-12 max-w-6xl px-4 sm:px-6">
        <ProjectVisual
          slug={project.slug}
          title={project.name}
          className="aspect-[16/9] min-h-[280px]"
        />
      </div>

      <div className="mx-auto mt-8 max-w-6xl px-4 sm:px-6">
        <div className="flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <span
              key={tech}
              className="rounded-full border border-black/10 px-3 py-1 text-sm"
            >
              {tech}
            </span>
          ))}
        </div>
        <div className="mt-5 flex flex-wrap gap-3 text-sm text-muted">
          {project.github.href ? (
            <a
              href={project.github.href}
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-4 hover:underline"
            >
              GitHub
            </a>
          ) : (
            <span>{project.github.label}</span>
          )}
          {project.demo.href ? (
            <a
              href={project.demo.href}
              target="_blank"
              rel="noopener noreferrer"
              className="underline-offset-4 hover:underline"
            >
              Live demo
            </a>
          ) : (
            <span>{project.demo.label}</span>
          )}
        </div>

        <StoryBlock eyebrow="Overview" title="What this project is.">
          <p>{project.overview}</p>
        </StoryBlock>
        <StoryBlock eyebrow="Problem" title="The problem it explores.">
          <p>{project.problem}</p>
        </StoryBlock>
        <StoryBlock eyebrow="Objectives" title="What the work set out to do.">
          <ul className="space-y-3">
            {project.objectives.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </StoryBlock>
        <StoryBlock eyebrow="Solution" title="How the project was approached.">
          <ul className="space-y-3">
            {project.process.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </StoryBlock>

        <section className="border-t border-black/10 py-12">
          <p className="text-[11px] uppercase tracking-[0.2em] text-mid">Features</p>
          <h2 className="display mt-3 text-4xl leading-none sm:text-5xl">
            Key parts of the system.
          </h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {project.features.map((feature, index) => (
              <div key={feature} className="border-t border-black/10 pt-4">
                <p className="text-[11px] uppercase tracking-[0.18em] text-mid">
                  {String(index + 1).padStart(2, "0")}
                </p>
                <p className="mt-2 text-lg text-ink">{feature}</p>
              </div>
            ))}
          </div>
        </section>

        <StoryBlock eyebrow="Contribution" title="Individual work on this project.">
          <ul className="space-y-3">
            {project.contributions.map((item) => (
              <li key={item}>{item}</li>
            ))}
          </ul>
        </StoryBlock>

        {project.evaluationNote ? (
          <p className="border-t border-black/10 py-8 text-sm leading-7 text-muted">
            {project.evaluationNote}
          </p>
        ) : null}

        <section className="border-t border-black/10 py-12">
          <p className="text-[11px] uppercase tracking-[0.2em] text-mid">
            Visual evidence
          </p>
          <h2 className="display mt-3 text-4xl">Screenshots to be added.</h2>
          <div className="mt-8 grid gap-4 md:grid-cols-2">
            {project.screenshots.map((shot) => (
              <ProjectVisual
                key={shot.label}
                slug={project.slug}
                title={project.name}
                caption={shot.label}
                className="aspect-[16/10]"
              />
            ))}
          </div>
        </section>

        <ProjectPager previous={previous} next={next} />
      </div>
    </article>
  );
}

export function OtherProjectDetails({
  project,
  previous,
  next,
}: {
  project: OtherProject;
  previous: Neighbor;
  next: Neighbor;
}) {
  return (
    <article className="mx-auto max-w-4xl px-4 pb-20 pt-28 sm:px-6">
      <Link
        href="/#other-projects"
        className="inline-flex items-center gap-1.5 text-sm text-muted transition-colors hover:text-ink"
      >
        <ChevronLeftIcon className="h-4 w-4" />
        Back to other projects
      </Link>
      <p className="mt-8 text-[11px] uppercase tracking-[0.2em] text-mid">
        Other project
      </p>
      <h1 className="display mt-4 text-[clamp(2.6rem,7vw,5.5rem)] leading-[0.92]">
        {project.name}
      </h1>
      <p className="mt-5 text-lg leading-8 text-muted">{project.shortDescription}</p>
      <div className="mt-6 flex flex-wrap gap-2">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="rounded-full border border-black/10 px-3 py-1 text-sm"
          >
            {tech}
          </span>
        ))}
      </div>
      <ProjectVisual
        slug={project.slug}
        title={project.name}
        caption="Project screenshot placeholder"
        className="mt-10 aspect-[16/10]"
      />
      <section className="mt-12 border-t border-black/10 pt-8">
        <h2 className="display text-4xl">Available details</h2>
        <ul className="mt-6 space-y-3 text-base leading-7 text-muted">
          {project.details.map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
        </ul>
      </section>
      <p className="mt-8 text-sm text-muted">
        GitHub repository not yet added. Live demo not yet added.
      </p>
      <ProjectPager previous={previous} next={next} />
    </article>
  );
}
