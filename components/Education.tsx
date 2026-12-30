import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { education } from "@/data/education";

export function Education() {
  return (
    <section id="education" className="scroll-mt-28 border-t border-black/8">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="Education"
            title="Computer Science at UiTM."
            description="Academic background from diploma through the current bachelor's degree."
          />
        </Reveal>
        <div className="mt-14 grid gap-8 md:grid-cols-2">
          {education.map((item, index) => (
            <Reveal key={item.credential} delay={index * 0.06}>
              <article className="border-t border-black/10 pt-6">
                <p className="text-[11px] uppercase tracking-[0.18em] text-mid">
                  {item.duration}
                </p>
                <h3 className="display mt-4 text-3xl leading-none sm:text-4xl">
                  {item.credential}
                </h3>
                <p className="mt-4 text-sm text-muted">{item.institution}</p>
                {item.campus ? (
                  <p className="mt-1 text-sm text-muted">{item.campus}</p>
                ) : null}
                <p className="mt-6 text-sm text-ink">CGPA {item.cgpa}</p>
              </article>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
