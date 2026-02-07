import React from "react";
import { cn } from "@/lib/utils";
import { ThumbnailLineSVG } from "./LineSVG";

type ProjectThumbnailProps = {
  children: React.ReactNode;
  className?: string;
};

export default function ProjectThumbnail({
  children,
  className,
}: ProjectThumbnailProps) {
  return (
    <div
      className={cn(
        "w-full aspect-13/8",
        "flex items-center justify-center",
        "border border-gr-900 rounded-xl",
        "bg-bg-500 overflow-hidden",
        className,
      )}
    >
      <div
        className={cn(
          "max-w-16/25", // 64%
          "relative",
          "text-xl font-medium leading-7 text-center",
          "px-4 py-2",
          "bg-bg-100 text-fg-900",
          "border border-gr-100 rounded-4xl",
        )}
      >
        {children}
        <ThumbnailLineSVG align="left" />
        <ThumbnailLineSVG align="right" />
        <ThumbnailLineSVG align="top" />
        <ThumbnailLineSVG align="bottom" />
      </div>
    </div>
  );
}
