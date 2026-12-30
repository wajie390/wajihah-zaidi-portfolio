import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { pad } from "@/components/ui";
import { skillCategories } from "@/data/skills";

export function Skills() {
  return (
    <section id="skills" className="bg-charcoal text-paper">
      <div className="shell py-24 lg:py-36">
        <SectionHeading
          invert
          index="03"
          eyebrow="Skills"
          title="The toolkit"
          description="Grouped by area of work. These are tools and topics used in coursework, projects or internships."
        />

        <div className="mt-16 border-t border-paper/20">
          {skillCategories.map((category, index) => (
            <Reveal key={category.title}>
              <article className="group grid gap-6 border-b border-paper/20 py-10 lg:grid-cols-12">
                <div className="lg:col-span-4">
                  <p className="label text-paper/60 transition-colors group-hover:text-paper">
                    {pad(index + 1)} / {pad(category.skills.length)}
                  </p>
                  <h3 className="mt-3 text-2xl font-semibold tracking-tight">{category.title}</h3>
                  <p className="mt-2 max-w-xs text-sm leading-6 text-paper/65">{category.description}</p>
                </div>
                <ul className="flex flex-wrap content-start gap-x-5 gap-y-2 lg:col-span-8">
                  {category.skills.map((skill, i) => (
                    <li
                      key={skill}
                      className="display cursor-default text-[clamp(1.7rem,3vw,2.9rem)] leading-none text-paper/85 transition-colors duration-300 hover:text-paper"
                    >
                      {skill}
                      {i < category.skills.length - 1 ? (
                        <span className="ml-5 text-grey/60" aria-hidden="true">/</span>
                      ) : null}
                    </li>
                  ))}
                </ul>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
