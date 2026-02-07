import { cn } from "@/lib/utils";
import Link from "next/link";
import Icon from "../ui/Icon";

type BlogCardProps = {
  date: string;
  title: string;
  href: string;
  className?: string;
};

export default function BlogCard({
  date,
  title,
  href,
  className,
}: BlogCardProps) {
  return (
    <Link
      href={href}
      className={cn(
        "w-full text-fg-900",
        "flex items-center justify-between",
        "gap-8",
        className,
      )}
    >
      <div className={cn("w-full", "flex flex-col item-start justify-start")}>
        <div className={cn("font-mono text-fg-500 text-xs leading-6")}>
          {date}
        </div>
        <div className={cn("font-medium text-fg-900 text-base leading-6")}>
          {title}
        </div>
      </div>
      <Icon iconSlug="right" />
    </Link>
  );
}
