import { SectionHeading } from "@/components/SectionHeading";
import { education } from "@/data/education";

export function Education() {
  return (
    <section id="education" className="scroll-mt-24 border-b border-line bg-[#f3f2ed]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <SectionHeading
          eyebrow="Education"
          title="Academic background"
          description="Computer Science studies at Universiti Teknologi MARA (UiTM)."
        />
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {education.map((item) => (
            <article
              key={item.credential}
              className="rounded-2xl border border-line bg-surface p-6 shadow-[0_8px_24px_rgba(28,33,30,0.03)]"
            >
              <p className="text-sm text-accent">{item.duration}</p>
              <h3 className="mt-3 font-serif text-2xl tracking-tight text-ink">
                {item.credential}
              </h3>
              <p className="mt-2 text-sm text-muted">{item.institution}</p>
              {item.campus ? (
                <p className="mt-1 text-sm text-muted">{item.campus}</p>
              ) : null}
              <p className="mt-4 inline-flex rounded-md border border-line bg-bg px-3 py-1.5 text-sm text-ink">
                CGPA: {item.cgpa}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
