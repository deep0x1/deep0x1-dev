import { cn } from "@/lib/utils";

type GapProps = {
  isLarge?: boolean;
  className?: string;
};

export default function Gap({ isLarge = false, className }: GapProps) {
  return <div className={cn(isLarge ? "h-8" : "h-0", className)}></div>;
}
