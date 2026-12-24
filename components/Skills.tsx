import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { skillCategories } from "@/data/skills";

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-28 bg-black text-white">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <Reveal>
          <SectionHeading
            invert
            eyebrow="Skills"
            title="Tools used in real project work."
            description="Grouped by area of work. These are tools and topics used in coursework, projects or internships."
          />
        </Reveal>

        <div className="mt-14 grid gap-10 md:grid-cols-2">
          {skillCategories.map((category, index) => (
            <Reveal key={category.title} delay={index * 0.04}>
              <article className="border-t border-white/15 pt-6">
                <h3 className="text-lg text-white">{category.title}</h3>
                <p className="mt-2 text-sm leading-6 text-white/55">
                  {category.description}
                </p>
                <ul className="mt-5 flex flex-wrap gap-2">
                  {category.skills.map((skill) => (
                    <li
                      key={skill}
                      className="rounded-full border border-white/15 px-3 py-1 text-sm text-white/85"
                    >
                      {skill}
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
