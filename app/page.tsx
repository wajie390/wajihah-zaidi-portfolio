import type { Metadata } from "next";
import { About } from "@/components/About";
import { Contact } from "@/components/Contact";
import { Education } from "@/components/Education";
import { Experience } from "@/components/Experience";
import { Hero } from "@/components/Hero";
import { Marquee } from "@/components/Marquee";
import { OtherProjects } from "@/components/OtherProjects";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";

export const metadata: Metadata = {
  alternates: { canonical: "/" },
};

const stack = ["Python", "FastAPI", "OpenCV", "YOLO", "Computer Vision", "SwiftUI", "YOLO11-Seg", "CNN", "PostgreSQL", "IoT"];

export default function Home() {
  return (
    <>
      <Hero />
      <Marquee items={stack} />
      <Projects />
      <OtherProjects />
      <About />
      <Skills />
      <Experience />
      <Education />
      <Contact />
    </>
  );
}
