import Link from "next/link";
import { ProjectVisual } from "@/components/ProjectVisual";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { featuredProjects } from "@/data/projects";

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-28">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="Selected work"
            title="Projects with a point of view."
            description="Internship and academic work across computer vision, mobile applications and machine learning. Screenshots, repositories and live demos will be added when those assets are available."
          />
        </Reveal>
      </div>

      <div className="space-y-6 pb-10">
        {featuredProjects.map((project, index) => {
          const dark = index === 0 || index === 3;
          const reverse = index === 2;

          if (index === 0) {
            return (
              <Reveal key={project.slug}>
                <article className="bg-black text-white">
                  <div className="mx-auto grid max-w-6xl gap-8 px-4 py-12 sm:px-6 lg:grid-cols-[0.9fr_1.1fr] lg:items-end lg:py-16">
                    <div>
                      <p className="text-[11px] uppercase tracking-[0.2em] text-white/50">
                        0{index + 1} · {project.year}
                      </p>
                      <h3 className="display mt-4 text-4xl leading-none sm:text-6xl">
                        {project.name}
                      </h3>
                      <p className="mt-4 max-w-md text-sm leading-7 text-white/70">
                        {project.shortDescription}
                      </p>
                      <p className="mt-4 text-xs uppercase tracking-[0.16em] text-white/45">
                        {project.category}
                      </p>
                      {project.slug === "horizsafe" ? (
                        <p className="mt-3 text-xs uppercase tracking-[0.16em] text-white/70">
                          Proof of concept · PetroHorizon · Not finished
                        </p>
                      ) : null}
                      <p className="mt-4 text-sm text-white/60">
                        {project.technologies.join(" · ")}
                      </p>
                      <Link
                        href={`/projects/${project.slug}`}
                        className="mt-8 inline-flex rounded-full bg-white px-5 py-2.5 text-sm text-black transition-opacity hover:opacity-80"
                      >
                        View project
                      </Link>
                    </div>
                    <Link href={`/projects/${project.slug}`} className="group block">
                      <ProjectVisual
                        slug={project.slug}
                        title={project.name}
                        className="aspect-[16/10] transition-transform duration-500 group-hover:scale-[1.015]"
                      />
                    </Link>
                  </div>
                </article>
              </Reveal>
            );
          }

          return (
            <Reveal key={project.slug}>
              <article
                className={`mx-auto grid max-w-6xl items-center gap-8 px-4 sm:px-6 lg:grid-cols-2 ${
                  dark ? "rounded-[2rem] bg-black py-10 text-white lg:px-10" : ""
                }`}
              >
                <Link
                  href={`/projects/${project.slug}`}
                  className={`group block ${reverse ? "lg:order-2" : ""}`}
                >
                  <ProjectVisual
                    slug={project.slug}
                    title={project.name}
                    className={`aspect-[5/4] transition-transform duration-500 group-hover:scale-[1.015] ${
                      index === 1 ? "lg:aspect-[4/5]" : ""
                    }`}
                  />
                </Link>
                <div className={reverse ? "lg:order-1" : ""}>
                  <p
                    className={`text-[11px] uppercase tracking-[0.2em] ${
                      dark ? "text-white/50" : "text-mid"
                    }`}
                  >
                    0{index + 1} · {project.year}
                  </p>
                  <h3 className="display mt-4 text-4xl leading-none sm:text-5xl">
                    {project.name}
                  </h3>
                  <p
                    className={`mt-4 max-w-md text-sm leading-7 ${
                      dark ? "text-white/70" : "text-muted"
                    }`}
                  >
                    {project.shortDescription}
                  </p>
                  <p
                    className={`mt-4 text-xs uppercase tracking-[0.16em] ${
                      dark ? "text-white/45" : "text-mid"
                    }`}
                  >
                    {project.category}
                  </p>
                  <p className={`mt-4 text-sm ${dark ? "text-white/60" : "text-muted"}`}>
                    {project.technologies.join(" · ")}
                  </p>
                  <Link
                    href={`/projects/${project.slug}`}
                    className={`mt-8 inline-flex rounded-full px-5 py-2.5 text-sm transition-opacity hover:opacity-80 ${
                      dark ? "bg-white text-black" : "bg-black text-white"
                    }`}
                  >
                    View project
                  </Link>
                </div>
              </article>
            </Reveal>
          );
        })}
      </div>
    </section>
  );
}
