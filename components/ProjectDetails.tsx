import Link from "next/link";
import type { ReactNode } from "react";
import { ArrowLeftIcon, ArrowRightIcon } from "@/components/Icons";
import { ProjectVisual } from "@/components/ProjectVisual";
import { MaskReveal, Reveal, TextReveal } from "@/components/Reveal";
import { ArrowUpRight, Label, NumberedList, Tags, pad } from "@/components/ui";
import type { FeaturedProject, OtherProject, ProjectLink } from "@/data/projects";

type Neighbor = { slug: string; name: string } | null;

function ProjectPager({ previous, next }: { previous: Neighbor; next: Neighbor }) {
  if (!previous && !next) return null;
  return (
    <nav className="mt-20 grid border-t border-black md:grid-cols-2" aria-label="Project navigation">
      {previous ? (
        <Link href={`/projects/${previous.slug}`} className="row-fill block border-b border-black p-6 transition-colors duration-300 md:border-r md:border-b-0">
          <span className="label flex items-center gap-2 opacity-70">
            <ArrowLeftIcon className="h-4 w-4" /> Previous
          </span>
          <span className="display mt-4 block text-4xl">{previous.name}</span>
        </Link>
      ) : (
        <span className="hidden md:block md:border-r md:border-black" />
      )}
      {next ? (
        <Link href={`/projects/${next.slug}`} className="row-fill block p-6 transition-colors duration-300 md:text-right">
          <span className="label flex items-center gap-2 opacity-70 md:justify-end">
            Next <ArrowRightIcon className="h-4 w-4" />
          </span>
          <span className="display mt-4 block text-4xl">{next.name}</span>
        </Link>
      ) : null}
    </nav>
  );
}

function Chapter({ index, title, children }: { index: number; title: string; children: ReactNode }) {
  return (
    <section className="grid gap-6 border-t border-black/80 py-12 lg:grid-cols-12 lg:py-16">
      <div className="lg:col-span-4">
        <div className="lg:sticky lg:top-24">
          <Label className="text-muted">{pad(index)}</Label>
          <h2 className="display mt-3 text-4xl sm:text-5xl">{title}</h2>
        </div>
      </div>
      <Reveal className="text-lg leading-8 lg:col-span-7 lg:col-start-6">{children}</Reveal>
    </section>
  );
}

function BackLink({ href, label }: { href: string; label: string }) {
  return (
    <Link href={href} className="label inline-flex items-center gap-2 py-2 hover:underline">
      <ArrowLeftIcon className="h-4 w-4" />
      {label}
    </Link>
  );
}

function ExternalLink({ link, name }: { link: ProjectLink; name: string }) {
  if (!link.href) return <span className="label text-muted">{link.label}</span>;
  return (
    <a href={link.href} target="_blank" rel="noopener noreferrer" className="btn">
      {name}
      <ArrowUpRight />
    </a>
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
  const shots = project.screenshots.filter((shot) => shot.src);
  const cover = shots[0];

  return (
    <article className="page-enter pb-20 pt-24">
      <div className="shell">
        <BackLink href="/#projects" label="Back to work" />
        <Label className="mt-10 text-muted">
          {project.category}
          {project.category.includes(project.year) ? "" : ` / ${project.year}`}
        </Label>
        <TextReveal as="h1" text={project.name} className="display mt-5 text-[clamp(2.8rem,10vw,10rem)]" />

        <div className="mt-10 grid gap-8 lg:grid-cols-12">
          <p className="text-xl leading-8 sm:text-2xl sm:leading-9 lg:col-span-7">
            {project.subtitle ?? project.shortDescription}
          </p>
          <div className="lg:col-span-4 lg:col-start-9">
            <Tags items={project.technologies} />
            <div className="mt-6 flex flex-col items-start gap-3">
              <ExternalLink link={project.github} name="GitHub" />
              <ExternalLink link={project.demo} name="Live demo" />
            </div>
          </div>
        </div>

        {project.collaborationNote ? (
          <p className="mt-8 max-w-3xl border-l-2 border-lime pl-4 text-sm leading-7">{project.collaborationNote}</p>
        ) : null}

        <MaskReveal className="mt-14">
          <ProjectVisual
            slug={project.slug}
            title={project.name}
            src={cover?.src}
            caption={cover?.label}
            sizes="100vw"
            className="aspect-[4/3] border border-black sm:aspect-[16/8]"
          />
        </MaskReveal>

        <div className="mt-16">
          <Chapter index={1} title="Overview"><p>{project.overview}</p></Chapter>
          <Chapter index={2} title="Problem"><p>{project.problem}</p></Chapter>
          <Chapter index={3} title="Objectives"><NumberedList items={project.objectives} /></Chapter>
          <Chapter index={4} title="Process"><NumberedList items={project.process} /></Chapter>
        </div>
      </div>

      <section className="bg-black text-paper">
        <div className="shell py-20 lg:py-28">
          <Label className="text-paper/60">05</Label>
          <TextReveal text="Features" className="display mt-3 text-[clamp(3rem,7vw,6rem)]" />
          <ul className="mt-12 grid border-l border-t border-paper/15 sm:grid-cols-2 lg:grid-cols-3">
            {project.features.map((feature, i) => (
              <li key={feature} className="flex min-h-44 flex-col justify-between border-b border-r border-paper/15 p-6 transition-colors duration-300 hover:bg-charcoal">
                <span className="label text-paper/70">{pad(i + 1)}</span>
                <span className="mt-8 text-xl leading-snug">{feature}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      <div className="shell pt-10">
        <Chapter index={6} title="My contribution"><NumberedList items={project.contributions} /></Chapter>
        {project.evaluationNote ? (
          <Chapter index={7} title="Evaluation"><p>{project.evaluationNote}</p></Chapter>
        ) : null}

        <section className="border-t border-black/80 py-12">
          <h2 className="display text-4xl sm:text-5xl">Screenshots</h2>
          {shots.length ? (
            <div className="mt-10 grid gap-6 md:grid-cols-2">
              {shots.map((shot) => (
                <figure key={shot.src}>
                  <ProjectVisual slug={project.slug} title={project.name} src={shot.src} caption={shot.label} sizes="(min-width: 768px) 50vw, 100vw" className="aspect-[16/10] border border-black" />
                  <figcaption className="label mt-3 text-muted">{shot.label}</figcaption>
                </figure>
              ))}
            </div>
          ) : (
            <div className="mt-6">
              <p className="max-w-xl leading-7 text-muted">
                Screenshots for this project have not been added yet. The visual above is a concept illustration.
              </p>
              <ul className="mt-6 flex flex-wrap gap-2">
                {project.screenshots.map((shot) => (
                  <li key={shot.label} className="label border border-dashed border-black/40 px-3 py-2 text-muted">
                    {shot.label.replace(/ placeholder$/i, "")} · pending
                  </li>
                ))}
              </ul>
            </div>
          )}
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
    <article className="page-enter shell pb-20 pt-24">
      <BackLink href="/#other-projects" label="Back to other projects" />
      <Label className="mt-10 text-muted">Other project</Label>
      <TextReveal as="h1" text={project.name} className="display mt-5 text-[clamp(2.6rem,9vw,9rem)]" />
      <div className="mt-12 grid gap-12 lg:grid-cols-12">
        <MaskReveal className="lg:col-span-6">
          <ProjectVisual
            slug={project.slug}
            title={project.name}
            src={project.screenshot}
            className="aspect-[4/3] border border-black"
          />
        </MaskReveal>
        <Reveal className="lg:col-span-5 lg:col-start-8">
          <p className="text-xl leading-8 sm:text-2xl sm:leading-9">{project.shortDescription}</p>
          <Tags items={project.technologies} className="mt-6" />
          <h2 className="label mb-4 mt-12 text-muted">Available details</h2>
          <NumberedList items={project.details} />
          <p className="label mt-8 text-muted">GitHub repository not yet added. Live demo not yet added.</p>
        </Reveal>
      </div>
      <ProjectPager previous={previous} next={next} />
    </article>
  );
}
