import { ProjectVisual } from "@/components/ProjectVisual";

type PlaceholderMediaProps = {
  label: string;
  title?: string;
  slug?: string;
  className?: string;
};

export function PlaceholderMedia({
  label,
  title,
  slug = "other",
  className = "",
}: PlaceholderMediaProps) {
  return (
    <ProjectVisual
      slug={slug}
      title={title ?? label}
      caption={label}
      className={className}
    />
  );
}
