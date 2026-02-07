import { cn } from "@/lib/utils";
import Link from "next/link";
import Icon from "./Icon";

type FooterLinkProps = {
  href: string;
  title: string;
  className?: string;
};

export default function FooterLink({
  href,
  title,
  className,
}: FooterLinkProps) {
  return (
    <Link
      className={cn(
        "w-fit",
        "flex items-center gap-1",
        "text-base leading-6 text-fg-500",
        "hover:text-fg-900 transition-colors",
      )}
      href={href}
    >
      {title} <Icon iconSlug="link" />
    </Link>
  );
}
