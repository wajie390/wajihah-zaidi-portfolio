import { SectionHeading } from "@/components/SectionHeading";
import { skillCategories } from "@/data/skills";

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 border-b border-line bg-[#f3f2ed]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <SectionHeading
          eyebrow="Skills"
          title="Technical skills"
          description="Grouped by area of work. These are tools and topics I have used in coursework, projects or internships."
        />

        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {skillCategories.map((category) => (
            <article
              key={category.title}
              className="rounded-2xl border border-line bg-surface p-6 shadow-[0_8px_24px_rgba(28,33,30,0.03)]"
            >
              <h3 className="font-medium text-ink">{category.title}</h3>
              <p className="mt-2 text-sm leading-6 text-muted">
                {category.description}
              </p>
              <ul className="mt-5 flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <li
                    key={skill}
                    className="rounded-md border border-line bg-bg px-2.5 py-1 text-sm text-ink"
                  >
                    {skill}
                  </li>
                ))}
              </ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
