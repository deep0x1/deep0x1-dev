import { getAllPosts } from "@/lib/mdx";
import { cn } from "@/lib/utils";
import ProjectCard from "../ui/ProjectCard";

type ProjectGridProps = {
  limit?: number;
  sortBy?: "newest" | "oldest";
  className?: string;
};

export default function ProjectGrid({
  limit,
  sortBy,
  className,
}: ProjectGridProps) {
  const allProjects = getAllPosts("projects");
  const projects = limit ? allProjects.slice(0, limit) : allProjects;

  if (!projects || projects.length === 0) {
    return <div className="text-fg-500">No posts found.</div>;
  }

  if (sortBy === "oldest") {
    projects.reverse();
  }

  return (
    <div
      className={cn(
        "w-full",
        "grid grid-cols-1 md:grid-cols-2",
        "gap-x-4 gap-y-8",
        className,
      )}
    >
      {projects.map((project) => (
        <ProjectCard
          key={project.slug}
          title={project.metadata.title}
          description={project.metadata.description}
          href={`/projects/${project.slug}`}
        />
      ))}
    </div>
  );
}
