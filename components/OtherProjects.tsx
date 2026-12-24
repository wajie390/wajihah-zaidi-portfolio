import Link from "next/link";
import { SectionHeading } from "@/components/SectionHeading";
import { otherProjects } from "@/data/projects";

export function OtherProjects() {
  return (
    <section id="other-projects" className="scroll-mt-24 border-b border-line">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <SectionHeading
          eyebrow="More work"
          title="Other Projects"
          description="Additional academic and internship projects, described only with the details currently available."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {otherProjects.map((project) => (
            <article
              key={project.slug}
              className="flex h-full flex-col rounded-2xl border border-line bg-surface p-5 transition-colors hover:border-accent/40"
            >
              <h3 className="font-medium text-ink">{project.name}</h3>
              <p className="mt-2 flex-1 text-sm leading-6 text-muted">
                {project.shortDescription}
              </p>
              <ul className="mt-4 flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <li
                    key={tech}
                    className="rounded-md border border-line bg-bg px-2 py-1 text-xs text-ink"
                  >
                    {tech}
                  </li>
                ))}
              </ul>
              <Link
                href={`/projects/${project.slug}`}
                className="mt-4 text-sm font-medium text-accent transition-colors hover:text-accent-hover"
              >
                View details
              </Link>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
