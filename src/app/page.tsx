import Container from "@/components/layout/Container";
import Block from "@/components/layout/Block";
import Navbar from "@/components/layout/Navbar";
import Gap from "@/components/ui/Gap";
import { Heading } from "@/components/layout/Heading";
import ProjectGrid from "@/components/layout/ProjectGrid";
import BlogList from "@/components/layout/BlogList";
import Footer from "@/components/layout/Footer";

export default function Home() {
  return (
    <Container>
      <Navbar />

      <Block>
        <Gap />
      </Block>

      <Block>
        <p className="text-fg-900 leading-6">
          Hi, I'm Dipankar. I'm a full-stack developer passionate about building
          thoughtful and performant digital experiences from the ground up. I
          thrive on the journey of transforming a complex problem into a product
          that is simple, intuitive, and a pleasure to use.
        </p>
        <p className="text-fg-500 leading-6">
          My work spans from the frontend to the backend, building intuitive
          user interfaces with modern frameworks and designing resilient APIs.
          I'm currently deepening my expertise in Data Structures and Algorithms
          to write code that is not just functional, but fundamentally
          performant.
        </p>
      </Block>

      <Block>
        <Gap isLarge={true} />
      </Block>

      <Block wide={true}>
        <Heading meta={{ href: "/projects", text: "view all" }}>
          PROJECTS
        </Heading>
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
        <ProjectGrid limit={4} />
      </Block>

      <Block>
        <Gap isLarge={true} />
      </Block>

      <Block wide={true}>
        <Heading meta={{ href: "/projects", text: "view all" }}>BLOG</Heading>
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
        <BlogList limit={5} />
      </Block>

      <Block>
        <Gap isLarge={true} />
      </Block>

      <Footer />
    </Container>
  );
}
