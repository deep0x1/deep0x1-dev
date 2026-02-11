import Container from "@/components/layout/Container";
import Navbar from "@/components/layout/Navbar";
import Block from "@/components/layout/Block";
import Gap from "@/components/ui/Gap";
import { HeadingSort } from "@/components/layout/Heading";
import SearchBar from "@/components/layout/SearchBar";
import BlogList from "@/components/layout/BlogList";
import Footer from "@/components/layout/Footer";

type PageProps = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default async function Blog({ searchParams }: PageProps) {
  const params = await searchParams;
  const sortOrder = params.sort === "oldest" ? "oldest" : "newest";
  const searchQuery = typeof params.q === "string" ? params.q : "";

  return (
    <Container>
      <Navbar />

      <Block>
        <Gap />
      </Block>

      <Block>
        <HeadingSort>Blog</HeadingSort>
      </Block>

      <Block>
        <p className="text-fg-500 leading-6">
          Below is a selection of my articles on software engineering, design,
          and technology. Each post is an attempt to share knowledge and clarify
          complex topics. I invite you to read through my thoughts and see what
          I've been working on.
        </p>
      </Block>

      <Block>
        <SearchBar placeholder="Search post" />
      </Block>

      <Block>
        <BlogList sortBy={sortOrder} query={searchQuery} />
      </Block>

      <Block>
        <Gap isLarge={true} />
      </Block>

      <Footer />
    </Container>
  );
}
