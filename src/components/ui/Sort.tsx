"use client";

import { useRouter, useSearchParams, usePathname } from "next/navigation";
import { cn } from "@/lib/utils";
import { IconSlugType } from "./Icon";
import Icon from "./Icon";

type SortProps = {
  className?: React.ReactNode;
};

function getPageType(pathname: string): "blog" | "projects" {
  if (pathname.startsWith("/blog")) return "blog";
  return "projects";
}

export default function Sort({ className }: SortProps) {
  const router = useRouter();
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const pageType = getPageType(pathname);

  const currentSort =
    searchParams.get("sort") === "oldest" ? "oldest" : "newest";
  const isAsc = currentSort === "newest";

  const text = isAsc ? "newest" : "oldest";
  const iconSlug: IconSlugType = isAsc ? "asc" : "des";

  function handleClick() {
    const newSort = currentSort === "newest" ? "oldest" : "newest";
    router.push(`/${pageType}?sort=${newSort}`, { scroll: false });
  }

  return (
    <button
      className={cn(
        "flex items-center justify-center gap-2.5",
        "text-base leading-6 text-fg-500",
        "hover:text-fg-900 transition-colors",
        className,
      )}
      onClick={handleClick}
    >
      {text} <Icon iconSlug={iconSlug} />
    </button>
  );
}
