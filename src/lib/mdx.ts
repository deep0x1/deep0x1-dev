import fs from "fs";
import path from "path";
import matter from "gray-matter";

export type Post = {
  slug: string;
  metadata: {
    title: string;
    date: string;
    read: string;
    description: string;
  };
  content: string;
};

const root = process.cwd();
const baseContentDir = path.join(root, "src/content/");

export function getPostBySlug(
  type: "blog" | "projects",
  slug: string,
): Post | null {
  const contentDir = path.join(baseContentDir, type);
  const realSlug = slug.replace(/\.mdx$/, "");
  const fileName = `${realSlug}.mdx`;
  const filePath = path.join(contentDir, fileName);
  const fileContent = fs.readFileSync(filePath, "utf-8");

  const { data, content } = matter(fileContent);

  const post: Post = {
    slug,
    metadata: {
      title: data.title,
      date: data.date,
      description: data?.description || "",
      read: data.read,
    },
    content,
  };

  return post;
}

export function getAllPosts(type: "blog" | "projects"): Post[] {
  const contentDir = path.join(baseContentDir, type);
  if (!fs.existsSync(contentDir)) return [];

  const files = fs.readdirSync(contentDir);
  const posts = files
    .filter((file) => file.endsWith(".mdx"))
    .map((files) => {
      const slug = files.replace(/\.mdx$/, "");
      return getPostBySlug(type, slug);
    })
    .filter((post): post is Post => post !== null);

  return posts.sort((a, b) => {
    const timeA = new Date(a.metadata.date).getTime();
    const timeB = new Date(b.metadata.date).getTime();
    return timeB - timeA;
  });
}
