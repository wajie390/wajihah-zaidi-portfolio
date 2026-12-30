import Link from "next/link";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { otherProjects } from "@/data/projects";

export function OtherProjects() {
  return (
    <section id="other-projects" className="scroll-mt-28 border-t border-black/8">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="More work"
            title="Other projects"
            description="Additional academic and internship projects, described only with the details currently available."
          />
        </Reveal>
        <div className="mt-12 divide-y divide-black/8 border-y border-black/8">
          {otherProjects.map((project, index) => (
            <Reveal key={project.slug} delay={index * 0.03}>
              <Link
                href={`/projects/${project.slug}`}
                className="group grid gap-3 py-6 transition-colors hover:bg-white/60 sm:grid-cols-[80px_1fr_auto] sm:items-center"
              >
                <span className="text-[11px] uppercase tracking-[0.18em] text-mid">
                  {String(index + 1).padStart(2, "0")}
                </span>
                <span>
                  <span className="display block text-3xl text-ink">
                    {project.name}
                  </span>
                  <span className="mt-1 block text-sm text-muted">
                    {project.shortDescription}
                  </span>
                </span>
                <span className="text-sm text-muted transition-transform group-hover:translate-x-1">
                  View
                </span>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
