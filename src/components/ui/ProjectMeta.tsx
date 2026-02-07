import { cn } from "@/lib/utils";

type ProjectMetaProps = {
  title: string;
  description: string;
  className?: string;
};

export default function ProjectMeta({
  title,
  description,
  className,
}: ProjectMetaProps) {
  return (
    <div
      className={cn(
        "w-full",
        "flex flex-col align-start justify-start",
        className,
      )}
    >
      <div className={cn("text-base font-medium leading-6 text-fg-900")}>
        {title}
      </div>
      <div className={cn("text-base leading-6 text-fg-500")}>{description}</div>
    </div>
  );
}
