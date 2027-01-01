"use client";

import Link from "next/link";
import { ChevronDown } from "lucide-react";

import type { NavItem } from "@/components/mobile-nav";
import { DropdownMenu, DropdownMenuContent, DropdownMenuItem, DropdownMenuTrigger } from "@/components/ui/dropdown-menu";

// "Resources" in the header: a menu of more pages (tutorials, blog, releases and so on).
export function ResourcesMenu({ label, items }: { label: string; items: NavItem[] }) {
  return (
    <DropdownMenu>
      <DropdownMenuTrigger className="group flex items-center gap-1 outline-none transition-colors hover:text-brand-green focus-visible:text-brand-green data-popup-open:text-brand-green">
        {label}
        <ChevronDown className="size-4 transition-transform group-data-popup-open:rotate-180" />
      </DropdownMenuTrigger>
      <DropdownMenuContent align="start" className="min-w-44">
        {items.map((item) => (
          <DropdownMenuItem key={item.href} render={<Link href={item.href} />}>
            {item.label}
          </DropdownMenuItem>
        ))}
      </DropdownMenuContent>
    </DropdownMenu>
  );
}
