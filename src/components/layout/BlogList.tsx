import { cn } from "@/lib/utils";
import { getAllPosts } from "@/lib/mdx";
import BlogCard from "./BlogCard";

type BlogListProps = {
  limit?: number;
  sortBy?: "newest" | "oldest";
  className?: string;
};

export default function BlogList({
  limit,
  sortBy = "newest",
  className,
}: BlogListProps) {
  const allPosts = getAllPosts("blog");
  const posts = limit ? allPosts.slice(0, limit) : allPosts;

  if (!posts || posts.length === 0) {
    return <div className="text-fg-500">No posts found.</div>;
  }

  if (sortBy === "oldest") {
    posts.reverse();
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
