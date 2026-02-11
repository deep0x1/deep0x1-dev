import { cn } from "@/lib/utils";
import { getAllPosts } from "@/lib/mdx";
import BlogCard from "./BlogCard";
import Fuse from "fuse.js";

type BlogListProps = {
  limit?: number;
  sortBy?: "newest" | "oldest";
  query?: string;
  className?: string;
};

export default function BlogList({
  limit,
  sortBy = "newest",
  query = "",
  className,
}: BlogListProps) {
  const allPosts = getAllPosts("blog");
  let posts = limit ? allPosts.slice(0, limit) : allPosts;

  if (query) {
    const fuse = new Fuse(posts, {
      includeScore: true,
      threshold: 0.3,
      keys: [
        { name: "metadata.title", weight: 2 },
        { name: "metadata.description", weight: 1 },
      ],
    });
    const results = fuse.search(query);
    posts = results.map((result) => result.item);
  }

  if (sortBy === "oldest") {
    posts.reverse();
  }

  if (!posts || posts.length === 0) {
    return <div className="text-fg-500">No posts found.</div>;
  }

  return (
    <div
      className={cn("flex flex-col items-start justify-start gap-4", className)}
    >
      {posts.map((post) => (
        <BlogCard
          key={post.slug}
          date={post.metadata.date}
          title={post.metadata.title}
          href={`/blog/${post.slug}`}
        />
      ))}
    </div>
  );
}
