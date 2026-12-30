import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { education } from "@/data/education";

export function Education() {
  return (
    <section id="education" className="bg-paper">
      <div className="shell py-24 lg:py-36">
        <SectionHeading
          index="05"
          eyebrow="Education"
          title="Computer Science at UiTM"
          description="Academic background from diploma through the current bachelor's degree."
        />
        <div className="mt-16 grid items-start gap-6 md:grid-cols-2">
          {education.map((item, index) => (
            <Reveal key={item.credential} delay={index * 0.1} className={index % 2 ? "md:mt-24" : ""}>
              <article className="group flex h-full flex-col justify-between gap-12 border border-black bg-white p-6 transition-colors duration-500 hover:bg-black hover:text-paper sm:p-10">
                <div>
                  <p className="label opacity-70">{item.duration}</p>
                  <h3 className="display mt-5 text-[clamp(2.4rem,4vw,3.8rem)]">{item.credential}</h3>
                  <p className="mt-5">{item.institution}</p>
                  {item.campus ? <p className="mt-1 text-sm opacity-70">{item.campus}</p> : null}
                </div>
                <p className="flex items-end justify-between border-t border-current/20 pt-6">
                  <span className="label">CGPA</span>
                  <span className="wide text-[clamp(3rem,6vw,5.5rem)] leading-none transition-colors group-hover:text-paper">
                    {item.cgpa}
                  </span>
                </p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
