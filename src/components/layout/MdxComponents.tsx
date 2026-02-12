import React from "react";
import Block from "./Block";
import { MDXHeading } from "./Heading";
import Gap from "../ui/Gap";
import Img from "../ui/Img";
import Code from "../ui/Code.tsx";

type SectionProp = {
  wide?: boolean;
  children: React.ReactNode;
};

export function Section({ wide = false, children }: SectionProp) {
  return <Block wide={wide}>{children}</Block>;
}

export function Paragraph({ children }: { children: React.ReactNode }) {
  return <div className="text-fg-500 leading-6">{children}</div>;
}

export const MDXComponents = {
  Section: Section,
  h1: MDXHeading,
  h2: MDXHeading,
  h3: MDXHeading,
  h4: MDXHeading,
  h5: MDXHeading,
  h6: MDXHeading,
  p: Paragraph,
  Gap: Gap,
  Img: Img,
  Code,
  figure: (props: any) => <div {...props} />,
  figcaption: () => null,
};
