import { Reveal } from "@/components/Reveal";
import { ScrollText } from "@/components/ScrollText";
import { SectionHeading } from "@/components/SectionHeading";
import { Label, NumberedList, Tags } from "@/components/ui";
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
    <section id="about" className="bg-paper">
      <div className="shell py-24 lg:py-36">
        <SectionHeading
          index="02"
          eyebrow="About"
          title="Still in the work"
          description="A Computer Science undergraduate at Universiti Teknologi MARA (UiTM), building software, mobile applications and AI-powered computer vision solutions."
        />

        <ScrollText
          className="mt-16 max-w-5xl text-[clamp(1.6rem,3.2vw,3rem)] font-medium leading-[1.15] tracking-tight lg:ml-[16.66%]"
          text="I am a Computer Science undergraduate at Universiti Teknologi MARA (UiTM). My work so far has focused on turning practical problems into working applications, from mobile nutrition tracking to computer vision prototypes developed during internships."
        />

        <div className="mt-20 grid gap-14 lg:grid-cols-12">
          <Reveal className="space-y-6 text-base leading-8 text-muted lg:col-span-5">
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
            <div className="pt-4 text-black">
              <Label className="mb-3 text-muted">Languages</Label>
              <Tags items={site.languages} />
            </div>
            <div className="pt-4 text-black">
              <Label className="mb-3 text-muted">Career interests</Label>
              <Tags items={interests} />
            </div>
          </Reveal>
          <Reveal delay={0.1} className="lg:col-span-6 lg:col-start-7">
            <h3 className="label mb-4 text-muted">Focus</h3>
            <NumberedList items={highlights} />
          </Reveal>
        </div>
      </div>
    </section>
  );
}
