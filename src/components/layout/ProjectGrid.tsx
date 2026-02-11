import { getAllPosts } from "@/lib/mdx";
import { cn } from "@/lib/utils";
import ProjectCard from "../ui/ProjectCard";
import Fuse from "fuse.js";

type ProjectGridProps = {
  limit?: number;
  sortBy?: "newest" | "oldest";
  query?: string;
  className?: string;
};

export default function ProjectGrid({
  limit,
  sortBy = "newest",
  query = "",
  className,
}: ProjectGridProps) {
  const allProjects = getAllPosts("projects");
  let projects = limit ? allProjects.slice(0, limit) : allProjects;

  if (query) {
    const fuse = new Fuse(projects, {
      includeScore: true,
      threshold: 0.3,
      keys: [
        { name: "metadata.title", weight: 2 },
        { name: "metadata.description", weight: 1 },
      ],
    });
    const results = fuse.search(query);
    projects = results.map((result) => result.item);
  }

  if (sortBy === "oldest") {
    projects.reverse();
  }

  if (!projects || projects.length === 0) {
    return <div className="text-fg-500">No posts found.</div>;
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
