import Link from "next/link";
import { ArrowRightIcon } from "@/components/Icons";
import { ProjectVisual } from "@/components/ProjectVisual";
import { MaskReveal, Parallax, Reveal, TextReveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { Label, NumberedList, Tags, pad } from "@/components/ui";
import { featuredProjects, type FeaturedProject } from "@/data/projects";

type LayoutProps = { project: FeaturedProject; index: number };

function cover(project: FeaturedProject) {
  return project.screenshots.find((shot) => shot.src);
}

function Visual({ project, className, sizes }: { project: FeaturedProject; className: string; sizes?: string }) {
  const shot = cover(project);
  return (
    <Link href={`/projects/${project.slug}`} className="group block" aria-label={`Open ${project.name}`}>
      <ProjectVisual
        slug={project.slug}
        title={project.name}
        src={shot?.src}
        caption={shot?.label}
        sizes={sizes}
        className={className}
      />
    </Link>
  );
}

function Meta({ project, index }: LayoutProps) {
  return (
    <p className="label flex flex-wrap items-center gap-x-3 gap-y-1 opacity-80">
      <span className="bg-lime px-1.5 py-0.5 text-paper">{pad(index + 1)}</span>
      <span>{project.category}</span>
      {project.category.includes(project.year) ? null : <span>/ {project.year}</span>}
    </p>
  );
}

function OpenLink({ project, light = false }: { project: FeaturedProject; light?: boolean }) {
  return (
    <Link href={`/projects/${project.slug}`} className={`btn ${light ? "btn-light" : "btn-solid"}`}>
      View case study
      <ArrowRightIcon className="h-4 w-4" />
    </Link>
  );
}

function Contributions({ project }: { project: FeaturedProject }) {
  return (
    <div>
      <Label className="mb-3 opacity-70">My contribution</Label>
      <NumberedList items={project.contributions} />
    </div>
  );
}

/** Layout A: dark product stage with a sticky visual. */
function StageLayout({ project, index }: LayoutProps) {
  return (
    <article className="bg-black text-paper">
      <div className="shell py-20 lg:py-28">
        <Meta project={project} index={index} />
        <TextReveal as="h3" text={project.name} className="display mt-6 text-[clamp(3.2rem,14vw,12rem)]" />
        {project.subtitle ? <p className="mt-5 max-w-3xl text-lg leading-8 text-paper/70">{project.subtitle}</p> : null}
        <div className="mt-10 grid gap-12 lg:grid-cols-12">
          <div className="lg:col-span-7">
            <div className="lg:sticky lg:top-24">
              <MaskReveal>
                <Visual project={project} className="aspect-square lg:aspect-auto lg:h-[calc(100svh-8rem)] lg:max-h-[820px]" />
              </MaskReveal>
            </div>
          </div>
          <div className="flex flex-col gap-10 lg:col-span-5 lg:pt-16">
            <Reveal>
              <p className="text-2xl leading-snug tracking-tight sm:text-3xl">{project.shortDescription}</p>
              <p className="mt-6 leading-7 text-paper/70">{project.overview}</p>
              <Tags items={project.technologies} className="mt-8" />
            </Reveal>
            <Reveal>
              <Label className="mb-4 text-paper/60">Key features</Label>
              <ul className="grid grid-cols-1 gap-px bg-paper/15 sm:grid-cols-2">
                {project.features.map((feature, i) => (
                  <li
                    key={feature}
                    className={`bg-black p-4 text-sm leading-6 ${i === project.features.length - 1 && project.features.length % 2 ? "sm:col-span-2" : ""}`}
                  >
                    <span className="label mb-6 block text-paper/70">{pad(i + 1)}</span>
                    {feature}
                  </li>
                ))}
              </ul>
            </Reveal>
            <Reveal>
              <Contributions project={project} />
            </Reveal>
            <Reveal>
              <OpenLink project={project} light />
            </Reveal>
          </div>
        </div>
      </div>
    </article>
  );
}

/** Layout B: wide cinematic frame with an overlapping title and a process strip. */
function CinemaLayout({ project, index }: LayoutProps) {
  return (
    <article className="shell py-24 lg:py-36">
      <div className="grid gap-8 lg:grid-cols-12">
        <div className="lg:col-span-8">
          <Meta project={project} index={index} />
          <TextReveal as="h3" text={project.name} className="display mt-6 text-[clamp(3rem,7.4vw,7.5rem)]" />
          {project.subtitle ? <p className="mt-4 max-w-xl text-base leading-7 text-muted">{project.subtitle}</p> : null}
        </div>
        <Reveal className="self-end lg:col-span-4">
          <p className="text-lg leading-8">{project.shortDescription}</p>
          <Tags items={project.technologies} className="mt-6" />
        </Reveal>
      </div>

      <MaskReveal className="mt-12">
        <div className="border border-black">
          <Visual project={project} className="aspect-[16/11] sm:aspect-[16/8]" sizes="100vw" />
        </div>
      </MaskReveal>

      <ol className="grid border-x border-b border-black sm:grid-cols-2 lg:grid-cols-4">
        {project.process.map((step, i) => (
          <li
            key={step}
            className="row-fill flex gap-5 border-b border-black p-5 transition-colors duration-300 last:border-b-0 sm:block sm:p-6 sm:[&:nth-child(odd)]:border-r sm:[&:nth-last-child(2)]:border-b-0 lg:border-b-0 lg:border-r lg:last:border-r-0"
          >
            <span className="display block text-3xl sm:text-5xl">{pad(i + 1)}</span>
            <p className="text-sm leading-6 sm:mt-8">{step}</p>
          </li>
        ))}
      </ol>

      <div className="mt-14 grid gap-10 lg:grid-cols-12">
        <Reveal className="lg:col-span-6 lg:col-start-2">
          <Contributions project={project} />
        </Reveal>
        <Reveal delay={0.1} className="flex items-end lg:col-span-4 lg:col-start-9 lg:justify-end">
          <OpenLink project={project} />
        </Reveal>
      </div>
    </article>
  );
}

/** Layout C: offset editorial split with parallax. */
function SplitLayout({ project, index }: LayoutProps) {
  return (
    <article className="bg-paper">
      <div className="shell grid gap-12 py-24 lg:grid-cols-12 lg:py-36">
        <div className="min-w-0 lg:col-span-5 lg:order-2 lg:col-start-8">
          <Parallax distance={50}>
            <MaskReveal>
              <Visual project={project} className="aspect-square lg:aspect-[4/5]" sizes="(min-width: 1024px) 42vw, 100vw" />
            </MaskReveal>
          </Parallax>
        </div>
        <div className="min-w-0 lg:order-1 lg:col-span-6">
          <Meta project={project} index={index} />
          <TextReveal as="h3" text={project.name} className="display mt-6 text-[clamp(2.6rem,12vw,4.5rem)] lg:text-[clamp(3.5rem,6.5vw,7rem)]" />
          {project.subtitle ? <p className="mt-4 max-w-xl text-base leading-7 text-muted">{project.subtitle}</p> : null}
          <Reveal>
            <p className="mt-8 max-w-xl text-lg leading-8">{project.shortDescription}</p>
            <Tags items={project.technologies} className="mt-6" />
          </Reveal>
          <Reveal className="mt-12">
            <Label className="mb-3 text-muted">Pipeline</Label>
            <ol className="flex flex-col">
              {project.features.map((feature, i) => (
                <li key={feature} className="group flex items-center gap-4 py-2">
                  <span className="label flex h-9 w-9 shrink-0 items-center justify-center border border-black transition-colors group-hover:bg-lime group-hover:text-paper">
                    {i + 1}
                  </span>
                  <span className="text-lg">{feature}</span>
                </li>
              ))}
            </ol>
          </Reveal>
          <Reveal className="mt-12">
            <Contributions project={project} />
            <div className="mt-10">
              <OpenLink project={project} />
            </div>
          </Reveal>
        </div>
      </div>
    </article>
  );
}

const layoutBySlug: Record<string, typeof StageLayout> = {
  horizsafe: StageLayout,
  nutriscan: StageLayout,
  "waste-sorting-dobot": CinemaLayout,
  "waste-classification-cnn": SplitLayout,
};

export function Projects() {
  return (
    <section id="projects">
      <div className="shell pb-16 pt-24 lg:pb-24 lg:pt-36">
        <SectionHeading
          index="01"
          eyebrow="Selected work"
          title="Things I have built"
          description="Internship and academic work across computer vision, HSSE monitoring, mobile applications and machine learning. Screenshots, repositories and live demos will be added when those assets are available."
        />
      </div>
      {featuredProjects.map((project, index) => {
        const Layout = layoutBySlug[project.slug] ?? StageLayout;
        return <Layout key={project.slug} project={project} index={index} />;
      })}
    </section>
  );
}
