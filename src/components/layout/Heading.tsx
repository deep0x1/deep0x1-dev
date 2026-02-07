import React from "react";
import { cn } from "@/lib/utils";
import Link from "next/link";
import Sort from "../ui/Sort";
import Block from "./Block";

type HeadingProps = {
  children: React.ReactNode;
  meta?: {
    text: string;
    href: string;
  };
  className?: string;
};

type HeadingSortProps = {
  children: React.ReactNode;
  className?: string;
};

export function Heading({ children, meta, className }: HeadingProps) {
  return (
    <div className={cn("flex items-center justify-between")}>
      <h1
        className={cn(
          "text-fg-900",
          "font-semibold text-base leading-6",
          className,
        )}
      >
        {children}
      </h1>
      {meta && (
        <Link
          className={cn(
            "text-fg-500 hover:text-fg-900 transition-colors",
            "text-base leading-6",
          )}
          href={meta.href}
        >
          {meta.text}
        </Link>
      )}
    </div>
  );
}

export function HeadingSort({ children, className }: HeadingSortProps) {
  return (
    <div className={cn("flex items-center justify-between", className)}>
      <h1
        className={cn(
          "text-fg-900 uppercase",
          "font-semibold text-base leading-6",
        )}
      >
        {children}
      </h1>
      <Sort />
    </div>
  );
}

export function MDXHeading({ children, meta, className }: HeadingProps) {
  return (
    <Block wide={true}>
      <Heading meta={meta} className={className}>
        {children}
      </Heading>
    </Block>
  );
}
