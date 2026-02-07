"use client";

import NavLink from "../ui/NavLink";
import IconButton from "../ui/IconButton";
import { cn } from "@/lib/utils";

type NavLinksProps = {
  className?: string;
};

export default function NavLinks({ className }: NavLinksProps) {
  return (
    <div className={cn("flex justify-center items-center gap-4", className)}>
      <NavLink href="/">Home</NavLink>
      <NavLink href="/projects">Projects</NavLink>
      <NavLink href="/blog">Blog</NavLink>
      <NavLink href="/resume">Resume</NavLink>
      <IconButton iconSlug="sun" />
    </div>
  );
}
