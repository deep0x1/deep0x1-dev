"use client";

import { cn } from "@/lib/utils";
import { useSearchParams, usePathname, useRouter } from "next/navigation";
import { useDebouncedCallback } from "use-debounce";
import Icon from "../ui/Icon";

type SearchBarProps = {
  placeholder: string;
  className?: string;
};

export default function SearchBar({ placeholder, className }: SearchBarProps) {
  const searchParams = useSearchParams();
  const pathname = usePathname();
  const { replace } = useRouter();

  const handleSearch = useDebouncedCallback((term: string) => {
    const params = new URLSearchParams(searchParams);

    if (term) {
      params.set("q", term);
    } else {
      params.delete("q");
    }

    replace(`${pathname}?${params.toString()}`, { scroll: false });
  }, 500);

  return (
    <div
      className={cn(
        "w-full px-4 py-2",
        "flex items-center justify-start gap-2",
        "text-fg-500 has-focus:text-fg-900",
        "border border-gr-900 bg-bg-500 rounded-md",
        className,
      )}
    >
      <Icon iconSlug="search" />
      <input
        type="text"
        placeholder={placeholder}
        defaultValue={searchParams.get("q")?.toString()}
        onChange={(e) => handleSearch(e.target.value)}
        className="w-full placeholder:text-fg-500 outline-none"
      ></input>
    </div>
  );
}
