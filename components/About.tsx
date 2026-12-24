import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { site } from "@/data/site";

const highlights = [
  "Practical software development experience from academic work and internships.",
  "Mobile application development using Swift and SwiftUI.",
  "Python programming and AI/ML projects.",
  "Computer vision work covering object detection and image segmentation.",
  "Backend development, database integration and API integration.",
  "Experience contributing to real-world internship projects.",
];

const interests = [
  "Software Developer",
  "Python Developer",
  "Mobile Application Developer",
  "AI/ML Engineer",
  "Computer Vision Engineer",
];

export function About() {
  return (
    <section id="about" className="scroll-mt-28 border-t border-black/8">
      <div className="mx-auto max-w-6xl px-4 py-20 sm:px-6 lg:py-28">
        <Reveal>
          <SectionHeading
            eyebrow="About"
            title="An early-career developer, still in the work."
            description="A Computer Science undergraduate at Universiti Teknologi MARA (UiTM), building software, mobile applications and AI-powered computer vision solutions."
          />
        </Reveal>

        <div className="mt-14 grid gap-12 lg:grid-cols-[1.15fr_0.85fr]">
          <Reveal className="space-y-6 text-base leading-8 text-muted">
            <p>
              I am a Computer Science undergraduate at Universiti Teknologi MARA
              (UiTM). My work so far has focused on turning practical problems
              into working applications, from mobile nutrition tracking to
              computer vision prototypes developed during internships.
            </p>
            <p>
              I have hands-on experience with software development, Swift and
              SwiftUI mobile applications, Python, and AI/ML projects. That
              includes object detection, image segmentation, backend work,
              database integration and API integration. Internship projects have
              given me experience contributing to real systems as part of a
              team.
            </p>
            <p>
              I am an early-career developer. The experience below comes from
              university projects and internships, and I am looking to continue
              growing in software, mobile and AI-related roles.
            </p>
            <p className="text-sm uppercase tracking-[0.16em] text-mid">
              {site.languages.join(" · ")}
            </p>
          </Reveal>

          <Reveal delay={0.1} className="space-y-10">
            <div>
              <h3 className="text-[11px] uppercase tracking-[0.2em] text-mid">
                Focus
              </h3>
              <ul className="mt-5 space-y-4">
                {highlights.map((item) => (
                  <li key={item} className="border-t border-black/8 pt-4 text-sm leading-6 text-ink">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
            <div>
              <h3 className="text-[11px] uppercase tracking-[0.2em] text-mid">
                Career interests
              </h3>
              <div className="mt-5 flex flex-wrap gap-2">
                {interests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-full border border-black/10 px-3 py-1.5 text-sm text-ink"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
