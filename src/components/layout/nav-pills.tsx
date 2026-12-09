"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { cn } from "@/lib/cn";
import { nav } from "@/lib/site";

/** Pilules de navigation. L'item actif est surligné en blanc. */
export function NavPills() {
  const pathname = usePathname();
  return (
    <nav
      aria-label="Principal"
      className="flex items-center gap-1 rounded-full border border-white/20 bg-white/10 p-1.5 backdrop-blur-md"
    >
      {nav.map((item) => {
        const active = item.href === pathname;
        return (
          <Link
            key={item.label}
            href={item.href}
            aria-current={active ? "page" : undefined}
            className={cn(
              "whitespace-nowrap rounded-full px-3 py-2 text-sm font-medium transition-colors sm:px-5",
              active ? "bg-white text-black" : "text-white/85 hover:text-white",
            )}
          >
            {item.label}
          </Link>
        );
      })}
    </nav>
  );
}
