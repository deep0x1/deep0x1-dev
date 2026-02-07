"use client";

import { cn } from "@/lib/utils";
import { usePathname } from "next/navigation";
import Link from "next/link";

type NavLinkProps = {
  href: string;
  children: React.ReactNode;
};

export default function NavLink({ href, children }: NavLinkProps) {
  const pathname = usePathname();
  const isActive = pathname === href || pathname.startsWith(href + "/");
  console.log(pathname, href);
  return (
    <Link
      className={cn(
        "text-base leading-6",
        isActive ? "font-medium text-fg-900" : "text-fg-500",
        "hover:text-fg-900 transition-colors",
      )}
      href={href}
    >
      {children}
    </Link>
  );
}
