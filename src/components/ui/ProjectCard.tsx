import { cn } from "@/lib/utils";
import Link from "next/link";
import ProjectThumbnail from "./ProjectThumbnail";
import ProjectMeta from "./ProjectMeta";

type ProjectCardProps = {
  title: string;
  description: string;
  href: string;
  className?: string;
};

export default function ProjectCard({
  title,
  description,
  href,
  className,
}: ProjectCardProps) {
  return (
    <Link
      href={href}
      className={cn(
        "w-full",
        "flex flex-col align-start justify-start gap-4",
        "no-underline",
      )}
    >
      <ProjectThumbnail>{title}</ProjectThumbnail>
      <ProjectMeta title={title} description={description} />
    </Link>
  );
}
