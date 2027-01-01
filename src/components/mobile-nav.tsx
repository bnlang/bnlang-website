"use client";

import { useState } from "react";
import Link from "next/link";
import { Menu, X } from "lucide-react";

import { Button } from "@/components/ui/button";

export interface NavItem {
  href: string;
  label: string;
  external?: boolean;
}

interface MobileNavProps {
  items: NavItem[];
  labels: { open: string; close: string };
}

// The menu on small screens: a button that shows the links below the header.
export function MobileNav({ items, labels }: MobileNavProps) {
  const [open, setOpen] = useState(false);

  return (
    <div className="md:hidden">
      <Button
        variant="ghost"
        size="icon"
        aria-expanded={open}
        aria-controls="mobile-nav"
        aria-label={open ? labels.close : labels.open}
        onClick={() => setOpen(!open)}
      >
        {open ? <X /> : <Menu />}
      </Button>
      {open && (
        <nav id="mobile-nav" className="absolute inset-x-0 top-16 border-b bg-background px-4 py-3 shadow-sm">
          <ul className="flex flex-col">
            {items.map((item) => (
              <li key={item.href}>
                <Link
                  href={item.href}
                  className="block rounded-md px-2 py-2.5 hover:bg-muted"
                  onClick={() => setOpen(false)}
                  {...(item.external ? { target: "_blank", rel: "noreferrer" } : {})}
                >
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </nav>
      )}
    </div>
  );
}
