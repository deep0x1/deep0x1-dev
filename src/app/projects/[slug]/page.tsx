import { getAllPosts, getPostBySlug } from "@/lib/mdx";
import { notFound } from "next/navigation";
import Container from "@/components/layout/Container";
import Navbar from "@/components/layout/Navbar";
import Block from "@/components/layout/Block";
import Gap from "@/components/ui/Gap";
import { Heading } from "@/components/layout/Heading";
import Footer from "@/components/layout/Footer";

import { MDXRemote } from "next-mdx-remote/rsc";
import { MDXComponents } from "@/components/layout/MdxComponents";
import rehypePrettyCode from "rehype-pretty-code";

type ProjectPostProps = {
  params: Promise<{ slug: string }>;
};

export async function generateStaticParams() {
  const posts = getAllPosts("projects");
  return posts.map((post) => ({ slug: post.slug }));
}

export default async function BlogPost({ params }: ProjectPostProps) {
  const { slug } = await params;
  const post = getPostBySlug("projects", slug);

  const options = {
    theme: "github-dark",
    keepBackground: false,
    onVisitLine(node: any) {
      if (node.children.length === 0) {
        node.children = [{ type: "text", value: " " }];
      }
    },
  };

  if (!post) {
    notFound();
  }

  return (
    <Container>
      <Navbar />

      <Block>
        <Gap />
      </Block>

      <Block>
        <p className="text-fg-500 font-mono text-xs leading-6">
          {post.metadata.date} · {post.metadata.read}
        </p>
      </Block>

      <Block>
        <Heading className="text-xl leading-7">{post.metadata.title}</Heading>
      </Block>

      <MDXRemote
        source={post.content}
        components={MDXComponents}
        options={{
          mdxOptions: {
            rehypePlugins: [[rehypePrettyCode, options]],
          },
        }}
      />

      <Block>
        <Gap isLarge={true} />
      </Block>

      <Footer />
    </Container>
  );
}
