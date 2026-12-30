import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { pad } from "@/components/ui";
import { experience } from "@/data/experience";

const tones = ["bg-white text-black", "bg-black text-paper", "bg-paper text-black"];

export function Experience() {
  return (
    <section id="experience">
      <div className="shell py-24 lg:py-36">
        <SectionHeading
          index="04"
          eyebrow="Experience"
          title="Where I have worked"
          description="Roles and contributions from internship work. Details are limited to the responsibilities and projects completed in each placement."
        />

        <ol className="mt-16 flex flex-col gap-6">
          {experience.map((item, index) => (
            <li key={item.company} className={index % 2 ? "lg:ml-[8%]" : "lg:mr-[8%]"}>
              <article className={`border border-black p-6 sm:p-10 ${tones[index % tones.length]}`}>
                <div className="grid gap-8 lg:grid-cols-12">
                  <div className="lg:col-span-5">
                    <p className="label flex items-center gap-3">
                      <span className="bg-lime px-1.5 py-0.5 text-paper">{pad(index + 1)}</span>
                      {item.duration}
                    </p>
                    <h3 className="display mt-6 text-[clamp(2.4rem,4.4vw,4.2rem)]">{item.position}</h3>
                    <p className="mt-5 text-lg font-medium">{item.company}</p>
                    <p className="label mt-2 opacity-70">
                      {[item.department, item.location].filter(Boolean).join(" / ")}
                    </p>
                  </div>
                  <Reveal className="lg:col-span-7" y={16}>
                    <p className="text-lg leading-8">{item.description}</p>
                    <ul className="mt-6 grid gap-x-8 sm:grid-cols-2">
                      {item.highlights.map((highlight) => (
                        <li key={highlight} className="border-t border-current/20 py-4 text-sm leading-6 opacity-85">
                          {highlight}
                        </li>
                      ))}
                    </ul>
                    {item.note ? (
                      <p className="mt-4 border-l-2 border-lime pl-4 text-sm leading-6 opacity-80">{item.note}</p>
                    ) : null}
                  </Reveal>
                </div>
              </article>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
