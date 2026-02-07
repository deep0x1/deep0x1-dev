import { cn } from "@/lib/utils";
import React from "react";

type GridProps = {
  children: React.ReactNode;
  className?: string;
};

export default function Grid({ children, className }: GridProps) {
  return (
    <div
      className={cn(
        "w-full",
        "grid grid-cols-1 md:grid-cols-2",
        "gap-x-4 gap-y-8",
        className,
      )}
    >
      {children}
    </div>
  );
}
