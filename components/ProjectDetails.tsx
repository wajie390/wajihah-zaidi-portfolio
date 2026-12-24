import Link from "next/link";
import { PlaceholderMedia } from "@/components/PlaceholderMedia";
import { GitHubIcon } from "@/components/Icons";
import type { FeaturedProject, OtherProject } from "@/data/projects";

function DetailList({ title, items }: { title: string; items: string[] }) {
  return (
    <section className="rounded-2xl border border-line bg-surface p-6">
      <h2 className="font-medium text-ink">{title}</h2>
      <ul className="mt-4 space-y-2">
        {items.map((item) => (
          <li key={item} className="flex gap-3 text-sm leading-6 text-muted">
            <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
            <span>{item}</span>
          </li>
        ))}
      </ul>
    </section>
  );
}

export function FeaturedProjectDetails({
  project,
}: {
  project: FeaturedProject;
}) {
  return (
    <article className="mx-auto max-w-6xl px-4 py-12 sm:px-6 lg:py-16">
      <Link
        href="/#projects"
        className="text-sm font-medium text-accent transition-colors hover:text-accent-hover"
      >
        ← Back to projects
      </Link>

      <p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-accent">
        {project.category}
      </p>
      <h1 className="mt-3 font-serif text-4xl tracking-tight text-ink">
        {project.name}
      </h1>
      {project.subtitle ? (
        <p className="mt-3 max-w-3xl text-lg text-muted">{project.subtitle}</p>
      ) : null}
      <p className="mt-4 max-w-3xl text-base leading-7 text-muted">
        {project.shortDescription}
      </p>

      <div className="mt-6 flex flex-wrap gap-2">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="rounded-md border border-line bg-surface px-2.5 py-1 text-sm text-ink"
          >
            {tech}
          </span>
        ))}
      </div>

      <div className="mt-6 flex flex-wrap gap-3">
        {project.github.href ? (
          <a
            href={project.github.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex items-center gap-2 rounded-md border border-line bg-surface px-3.5 py-2 text-sm text-ink"
          >
            <GitHubIcon className="h-4 w-4" />
            GitHub
          </a>
        ) : (
          <span className="inline-flex items-center gap-2 rounded-md border border-dashed border-line bg-surface px-3.5 py-2 text-sm text-muted">
            <GitHubIcon className="h-4 w-4" />
            {project.github.label}
          </span>
        )}
        {project.demo.href ? (
          <a
            href={project.demo.href}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex rounded-md border border-line bg-surface px-3.5 py-2 text-sm text-ink"
          >
            Live demo
          </a>
        ) : (
          <span className="inline-flex rounded-md border border-dashed border-line bg-surface px-3.5 py-2 text-sm text-muted">
            {project.demo.label}
          </span>
        )}
      </div>

      {project.collaborationNote ? (
        <p className="mt-6 rounded-xl bg-accent-soft px-4 py-3 text-sm leading-6 text-accent">
          {project.collaborationNote}
        </p>
      ) : null}

      <div className="mt-10 grid gap-4 md:grid-cols-3">
        {project.screenshots.map((shot) => (
          <PlaceholderMedia
            key={shot.label}
            label={shot.label}
            className="aspect-[16/10]"
          />
        ))}
      </div>

      <div className="mt-10 grid gap-5 lg:grid-cols-2">
        <section className="rounded-2xl border border-line bg-surface p-6 lg:col-span-2">
          <h2 className="font-medium text-ink">Project overview</h2>
          <p className="mt-3 text-sm leading-7 text-muted">{project.overview}</p>
        </section>
        <section className="rounded-2xl border border-line bg-surface p-6 lg:col-span-2">
          <h2 className="font-medium text-ink">Problem statement</h2>
          <p className="mt-3 text-sm leading-7 text-muted">{project.problem}</p>
        </section>
        <DetailList title="Objectives" items={project.objectives} />
        <DetailList title="Main features" items={project.features} />
        <DetailList title="Development process" items={project.process} />
        <DetailList
          title="Individual contributions"
          items={project.contributions}
        />
      </div>

      {project.evaluationNote ? (
        <p className="mt-6 rounded-xl border border-line bg-surface px-4 py-3 text-sm leading-6 text-muted">
          {project.evaluationNote}
        </p>
      ) : null}
    </article>
  );
}

export function OtherProjectDetails({ project }: { project: OtherProject }) {
  return (
    <article className="mx-auto max-w-3xl px-4 py-12 sm:px-6 lg:py-16">
      <Link
        href="/#other-projects"
        className="text-sm font-medium text-accent transition-colors hover:text-accent-hover"
      >
        ← Back to other projects
      </Link>
      <p className="mt-6 text-xs font-semibold uppercase tracking-[0.14em] text-accent">
        Other project
      </p>
      <h1 className="mt-3 font-serif text-4xl tracking-tight text-ink">
        {project.name}
      </h1>
      <p className="mt-4 text-base leading-7 text-muted">
        {project.shortDescription}
      </p>
      <div className="mt-6 flex flex-wrap gap-2">
        {project.technologies.map((tech) => (
          <span
            key={tech}
            className="rounded-md border border-line bg-surface px-2.5 py-1 text-sm text-ink"
          >
            {tech}
          </span>
        ))}
      </div>
      <PlaceholderMedia
        label="Project screenshot placeholder"
        title={project.name}
        className="mt-8 aspect-[16/10]"
      />
      <section className="mt-8 rounded-2xl border border-line bg-surface p-6">
        <h2 className="font-medium text-ink">Available details</h2>
        <ul className="mt-4 space-y-2">
          {project.details.map((detail) => (
            <li key={detail} className="flex gap-3 text-sm leading-6 text-muted">
              <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
              <span>{detail}</span>
            </li>
          ))}
        </ul>
      </section>
      <p className="mt-6 text-sm text-muted">
        GitHub repository not yet added. Live demo not yet added.
      </p>
    </article>
  );
}
