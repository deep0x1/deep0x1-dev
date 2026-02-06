import { cn } from "@/lib/utils";
import { HorizontalLineSVG } from "../ui/LineSVG";

export type BlockProps = {
  align?: "top" | "bottom";
  wide?: boolean;
  className?: string;
  children: React.ReactNode;
};

export default function Block({
  align = "top",
  wide = false,
  className,
  children,
}: BlockProps) {
  return (
    <div
      data-wide={wide}
      className={cn(
        "peer relative",
        "w-full p-4",
        "flex flex-col gap-4",
        "[.peer[data-wide='true']+&_.hor-line-svg]:w-screen",
        className,
      )}
    >
      {children}
      <HorizontalLineSVG align={align} wide={wide} />
    </div>
  );
}
