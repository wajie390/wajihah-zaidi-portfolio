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
    <section id="about" className="scroll-mt-24 border-b border-line">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <SectionHeading
          eyebrow="About"
          title="Early-career developer with practical project experience"
          description="A Computer Science undergraduate building software, mobile applications and AI-powered computer vision solutions."
        />

        <div className="mt-10 grid gap-8 lg:grid-cols-[1.2fr_0.8fr]">
          <div className="space-y-5 text-base leading-7 text-muted">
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
            <p>
              Languages: {site.languages.join(" · ")}
            </p>
          </div>

          <div className="space-y-6">
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-medium text-ink">Focus areas</h3>
              <ul className="mt-4 space-y-3">
                {highlights.map((item) => (
                  <li key={item} className="flex gap-3 text-sm leading-6 text-muted">
                    <span className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-accent" />
                    <span>{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="rounded-2xl border border-line bg-surface p-6">
              <h3 className="font-medium text-ink">Career interests</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {interests.map((interest) => (
                  <span
                    key={interest}
                    className="rounded-md border border-line bg-bg px-3 py-1.5 text-sm text-ink"
                  >
                    {interest}
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
