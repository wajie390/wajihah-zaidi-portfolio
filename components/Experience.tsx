import { SectionHeading } from "@/components/SectionHeading";
import { experience } from "@/data/experience";

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 border-b border-line">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <SectionHeading
          eyebrow="Experience"
          title="Internship experience"
          description="Roles and contributions from internship work. Details are limited to the responsibilities and projects completed in each placement."
        />

        <ol className="relative mt-12 space-y-8 border-l border-line pl-6 sm:pl-8">
          {experience.map((item) => (
            <li key={item.company} className="relative">
              <span className="absolute -left-[31px] top-2 h-3 w-3 rounded-full border-2 border-accent bg-bg sm:-left-[39px]" />
              <article className="rounded-2xl border border-line bg-surface p-6 shadow-[0_8px_24px_rgba(28,33,30,0.03)]">
                <div className="flex flex-col gap-2 sm:flex-row sm:items-start sm:justify-between">
                  <div>
                    <h3 className="text-lg font-medium text-ink">{item.position}</h3>
                    <p className="mt-1 text-sm text-accent">{item.company}</p>
                    {item.department ? (
                      <p className="mt-1 text-sm text-muted">{item.department}</p>
                    ) : null}
                  </div>
                  <div className="text-sm text-muted sm:text-right">
                    <p>{item.duration}</p>
                    {item.location ? <p className="mt-1">{item.location}</p> : null}
                  </div>
                </div>
                <p className="mt-4 text-sm leading-7 text-muted">{item.description}</p>
                <ul className="mt-4 space-y-2">
                  {item.highlights.map((highlight) => (
                    <li
                      key={highlight}
                      className="flex gap-3 text-sm leading-6 text-muted"
                    >
                      <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                      <span>{highlight}</span>
                    </li>
                  ))}
                </ul>
                {item.note ? (
                  <p className="mt-4 rounded-lg bg-accent-soft px-3 py-2 text-sm leading-6 text-accent">
                    {item.note}
                  </p>
                ) : null}
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
