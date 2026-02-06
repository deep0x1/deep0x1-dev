import { cn } from "@/lib/utils";
import { VerticalLineSVG } from "./LineSVG";

export default function ContainerSVG() {
  return (
    <div className={cn("absolute top-0 left-0", "w-full h-full")}>
      <VerticalLineSVG align="left" />
      <VerticalLineSVG align="right" />
    </div>
  );
}
