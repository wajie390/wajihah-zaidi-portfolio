import Link from "next/link";
import { PlaceholderMedia } from "@/components/PlaceholderMedia";
import { ArrowRightIcon, GitHubIcon } from "@/components/Icons";
import type { FeaturedProject } from "@/data/projects";

type ProjectCardProps = {
  project: FeaturedProject;
};

export function ProjectCard({ project }: ProjectCardProps) {
  return (
    <article className="flex h-full flex-col overflow-hidden rounded-2xl border border-line bg-surface shadow-[0_8px_24px_rgba(28,33,30,0.03)] transition-transform duration-200 hover:-translate-y-0.5">
      <PlaceholderMedia
        title={project.name}
        label="Project screenshot placeholder"
        className="aspect-[16/10] rounded-none border-0 border-b"
      />
      <div className="flex flex-1 flex-col p-6">
        <p className="text-xs font-semibold uppercase tracking-[0.14em] text-accent">
          {project.category}
        </p>
        <h3 className="mt-2 font-serif text-2xl tracking-tight text-ink">
          {project.name}
        </h3>
        {project.subtitle ? (
          <p className="mt-2 text-sm text-muted">{project.subtitle}</p>
        ) : null}
        <p className="mt-3 text-sm leading-6 text-muted">
          {project.shortDescription}
        </p>
        <ul className="mt-4 flex flex-wrap gap-2">
          {project.technologies.map((tech) => (
            <li
              key={tech}
              className="rounded-md border border-line bg-bg px-2.5 py-1 text-xs text-ink"
            >
              {tech}
            </li>
          ))}
        </ul>
        <div className="mt-6 flex flex-wrap items-center gap-3">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-2 rounded-md bg-accent px-3.5 py-2 text-sm font-medium text-white transition-colors hover:bg-accent-hover"
          >
            View Details
            <ArrowRightIcon className="h-4 w-4" />
          </Link>
          {project.github.href ? (
            <a
              href={project.github.href}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 rounded-md border border-line px-3.5 py-2 text-sm text-ink transition-colors hover:border-accent hover:text-accent"
            >
              <GitHubIcon className="h-4 w-4" />
              GitHub
            </a>
          ) : (
            <span className="inline-flex items-center gap-2 text-sm text-muted">
              <GitHubIcon className="h-4 w-4" />
              {project.github.label}
            </span>
          )}
        </div>
      </div>
    </article>
  );
}
