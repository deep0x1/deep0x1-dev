import Container from "@/components/layout/Container";
import Navbar from "@/components/layout/Navbar";
import Block from "@/components/layout/Block";
import Gap from "@/components/ui/Gap";
import { HeadingSort } from "@/components/layout/Heading";
import SearchBar from "@/components/layout/SearchBar";
import Footer from "@/components/layout/Footer";
import ProjectGrid from "@/components/layout/ProjectGrid";

type PageProps = {
  searchParams: Promise<{ [key: string]: string | string[] | undefined }>;
};

export default async function Projects({ searchParams }: PageProps) {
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
        <HeadingSort>Projects</HeadingSort>
      </Block>

      <Block>
        <p className="text-fg-500 leading-6">
          Below is a selection of my work, showcasing my journey in building
          complete, end-to-end applications. Each project represents a unique
          problem-solving challenge. I encourage you to explore the live demos
          and dive into the source code on GitHub to see how they were built.
        </p>
      </Block>

      <Block>
        <SearchBar placeholder="Search projects" />
      </Block>

      <Block>
        <ProjectGrid sortBy={sortOrder} query={searchQuery} />
      </Block>

      <Block>
        <Gap isLarge={true} />
      </Block>

      <Footer />
    </Container>
  );
}
