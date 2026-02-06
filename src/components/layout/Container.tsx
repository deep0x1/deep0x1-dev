import React from "react";
import { cn } from "@/lib/utils";
import ContainerSVG from "../ui/ContainerSVG";

type ContainerProps = {
  children: React.ReactNode;
};

export default function Container({ children }: ContainerProps) {
  return (
    <div
      className={cn(
        "relative",
        "w-full max-w-194",
        "h-full min-h-screen",
        "px-0 py-8",
        "flex flex-col items-stretch justify-start",
      )}
    >
      <ContainerSVG />
      {children}
    </div>
  );
}
