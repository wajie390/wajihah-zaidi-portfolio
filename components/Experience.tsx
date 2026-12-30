import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { experience } from "@/data/experience";

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-28">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="Experience"
            title="Internship work, told plainly."
            description="Roles and contributions from internship work. Details are limited to the responsibilities and projects completed in each placement."
          />
        </Reveal>

        <ol className="mt-16 space-y-16">
          {experience.map((item, index) => (
            <Reveal key={item.company} delay={index * 0.05}>
              <li className="grid gap-6 border-t border-black/10 pt-8 lg:grid-cols-[220px_1fr]">
                <div>
                  <p className="text-[11px] uppercase tracking-[0.18em] text-mid">
                    {item.duration}
                  </p>
                  {item.location ? (
                    <p className="mt-2 text-sm text-muted">{item.location}</p>
                  ) : null}
                </div>
                <article>
                  <h3 className="display text-3xl leading-none sm:text-4xl">
                    {item.position}
                  </h3>
                  <p className="mt-3 text-sm text-ink">{item.company}</p>
                  {item.department ? (
                    <p className="mt-1 text-sm text-muted">{item.department}</p>
                  ) : null}
                  <p className="mt-5 max-w-3xl text-sm leading-7 text-muted">
                    {item.description}
                  </p>
                  <ul className="mt-6 space-y-3">
                    {item.highlights.map((highlight) => (
                      <li
                        key={highlight}
                        className="border-l border-black/15 pl-4 text-sm leading-6 text-muted"
                      >
                        {highlight}
                      </li>
                    ))}
                  </ul>
                  {item.note ? (
                    <p className="mt-5 text-sm leading-6 text-ink">{item.note}</p>
                  ) : null}
                </article>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
