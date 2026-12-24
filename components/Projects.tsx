import { ProjectCard } from "@/components/ProjectCard";
import { SectionHeading } from "@/components/SectionHeading";
import { featuredProjects } from "@/data/projects";

export function Projects() {
  return (
    <section id="projects" className="scroll-mt-24 border-b border-line bg-[#f3f2ed]">
      <div className="mx-auto max-w-6xl px-4 py-16 sm:px-6 lg:py-20">
        <SectionHeading
          eyebrow="Projects"
          title="Featured projects"
          description="Selected academic and internship work. Screenshots, repositories and live demos will be added when those assets are available."
        />
        <div className="mt-10 grid gap-6 lg:grid-cols-2">
          {featuredProjects.map((project) => (
            <ProjectCard key={project.slug} project={project} />
          ))}
        </div>
      </div>
    </section>
  );
}
