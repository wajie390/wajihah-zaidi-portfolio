import type { Metadata } from "next";
import { notFound } from "next/navigation";
import {
  FeaturedProjectDetails,
  OtherProjectDetails,
} from "@/components/ProjectDetails";
import {
  getAdjacentProjects,
  getAllProjectSlugs,
  getFeaturedProject,
  getOtherProject,
} from "@/data/projects";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export function generateStaticParams() {
  return getAllProjectSlugs().map((slug) => ({ slug }));
}

export async function generateMetadata({
  params,
}: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const featured = getFeaturedProject(slug);
  const other = getOtherProject(slug);
  const project = featured ?? other;

  if (!project) {
    return { title: "Project not found" };
  }

  return {
    title: project.name,
    description: project.shortDescription,
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const featured = getFeaturedProject(slug);
  const adjacent = getAdjacentProjects(slug);

  if (featured) {
    return (
      <FeaturedProjectDetails
        project={featured}
        previous={adjacent.previous}
        next={adjacent.next}
      />
    );
  }

  const other = getOtherProject(slug);

  if (other) {
    return (
      <OtherProjectDetails
        project={other}
        previous={adjacent.previous}
        next={adjacent.next}
      />
    );
  }

  notFound();
}
