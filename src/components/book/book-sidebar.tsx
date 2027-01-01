"use client";

import { useLayoutEffect, useRef, useState, type ReactNode } from "react";
import Link from "next/link";
import { ChevronRight, PanelLeft, X } from "lucide-react";

import { Logo } from "@/components/logo";
import { Button } from "@/components/ui/button";
import {
  Sidebar,
  SidebarContent,
  SidebarGroup,
  SidebarGroupContent,
  SidebarGroupLabel,
  SidebarHeader,
  SidebarMenu,
  SidebarMenuAction,
  SidebarMenuButton,
  SidebarMenuItem,
  SidebarMenuSub,
  SidebarMenuSubButton,
  SidebarMenuSubItem,
  SidebarProvider,
  useSidebar,
} from "@/components/ui/sidebar";
import { cn } from "@/lib/utils";

// One entry of a book's outline, ready to show: `href` is missing for a page not written
// yet, which is shown greyed.
export interface SidebarEntry {
  key: string;
  title: string;
  href?: string;
  code?: boolean;
  active: boolean;
  children?: SidebarEntry[];
}

export interface SidebarSection {
  id: string;
  title: string;
  entries: SidebarEntry[];
}

interface BookShellProps {
  sections: SidebarSection[];
  labels: { menu: string; soon: string; open: string; close: string };
  home: string; // the home page, for the logo
  children: ReactNode;
}

// A book's pages with its outline: beside the page from `md` up (sticky under the header),
// and on small screens in a panel that a bar above the page opens, with the logo and a
// button to close it at its top.
export function BookShell({ sections, labels, home, children }: BookShellProps) {
  return (
    <SidebarProvider className="min-h-0 items-start">
      <Outline sections={sections} labels={labels} home={home} />
      <div className="min-w-0 flex-1">
        <MenuBar labels={labels} />
        {children}
      </div>
    </SidebarProvider>
  );
}

function MenuBar({ labels }: Pick<BookShellProps, "labels">) {
  const { toggleSidebar } = useSidebar();
  return (
    <div className="sticky top-16 z-20 flex items-center gap-2 border-b bg-background/95 px-2 py-1.5 backdrop-blur md:hidden">
      <Button variant="ghost" size="sm" onClick={toggleSidebar} aria-label={labels.open}>
        <PanelLeft />
        {labels.menu}
      </Button>
    </div>
  );
}

function Outline({ sections, labels, home }: Omit<BookShellProps, "children">) {
  const { isMobile, openMobile, setOpenMobile } = useSidebar();
  const close = () => setOpenMobile(false);
  const content = useKeptScroll(`outline:${home}${sections[0]?.id ?? ""}`, openMobile);
  return (
    <Sidebar
      collapsible={isMobile ? "offcanvas" : "none"}
      aria-label={labels.menu}
      className="sticky top-16 hidden h-[calc(100svh-4rem)] shrink-0 border-r bg-background md:flex"
    >
      {isMobile && (
        <SidebarHeader className="flex-row items-center justify-between border-b px-4 py-3">
          <Link href={home} onClick={close} aria-label="Bnlang">
            <Logo width={72} />
          </Link>
          <Button variant="ghost" size="icon" onClick={close} aria-label={labels.close}>
            <X />
          </Button>
        </SidebarHeader>
      )}
      <SidebarContent ref={content} className="px-1 py-4">
        {sections.map((section) => (
          <SidebarGroup key={section.id}>
            <SidebarGroupLabel className="text-[0.8125rem] font-semibold text-foreground/70">{section.title}</SidebarGroupLabel>
            <SidebarGroupContent>
              <SidebarMenu className="gap-0.5">
                {section.entries.map((entry) => (
                  <Entry key={entry.key} entry={entry} soon={labels.soon} />
                ))}
              </SidebarMenu>
            </SidebarGroupContent>
          </SidebarGroup>
        ))}
      </SidebarContent>
    </Sidebar>
  );
}

// Each page draws its outline anew, which would scroll it back to the top: this keeps where
// it was (saved for the browser tab as it scrolls) and, if the current page is then out of
// sight, brings it to the middle. `shown` changes when the panel opens on small screens.
function useKeptScroll(key: string, shown: boolean) {
  const ref = useRef<HTMLDivElement>(null);
  useLayoutEffect(() => {
    const box = ref.current;
    if (!box) return;
    const saved = Number(readStored(key));
    if (saved > 0) box.scrollTop = saved;
    const current = box.querySelector<HTMLElement>('[aria-current="page"]');
    if (current) {
      const outer = box.getBoundingClientRect();
      const inner = current.getBoundingClientRect();
      if (inner.top < outer.top || inner.bottom > outer.bottom) {
        box.scrollTop += inner.top - outer.top - (outer.height - inner.height) / 2;
      }
    }
    const save = () => writeStored(key, String(Math.round(box.scrollTop)));
    box.addEventListener("scroll", save, { passive: true });
    return () => box.removeEventListener("scroll", save);
  }, [key, shown]);
  return ref;
}

// sessionStorage, which a browser may refuse (private modes, blocked storage)
function readStored(key: string): string | null {
  try {
    return sessionStorage.getItem(key);
  } catch {
    return null;
  }
}

function writeStored(key: string, value: string) {
  try {
    sessionStorage.setItem(key, value);
  } catch {
    // nothing kept: the outline starts at the top, as without this
  }
}

// Each page: a dot, then its title; the current page is shaded and its dot filled.
const ITEM = cn(
  "group/item h-auto gap-2 rounded-md px-2 py-1.5 text-[0.9375rem] font-medium text-foreground",
  "hover:bg-accent hover:text-accent-foreground",
  "data-active:bg-accent data-active:font-semibold data-active:text-accent-foreground",
  "aria-disabled:opacity-50",
);

function Dot({ active }: { active?: boolean }) {
  return (
    <span
      aria-hidden="true"
      className={cn(
        "mt-px size-1.5 shrink-0 rounded-full",
        active ? "bg-primary" : "bg-muted-foreground/50 group-hover/item:bg-muted-foreground",
      )}
    />
  );
}

function hasActive(entry: SidebarEntry): boolean {
  return entry.active || (entry.children ?? []).some(hasActive);
}

function Entry({ entry, soon }: { entry: SidebarEntry; soon: string }) {
  const [open, setOpen] = useState(() => hasActive(entry));
  const { setOpenMobile } = useSidebar();
  const close = () => setOpenMobile(false);

  return (
    <SidebarMenuItem>
      <SidebarMenuButton
        isActive={entry.active}
        aria-current={entry.active ? "page" : undefined}
        aria-disabled={entry.href ? undefined : true}
        title={entry.href ? undefined : soon}
        className={cn(ITEM, entry.code && "font-mono text-[0.85rem]!")}
        render={entry.href ? <Link href={entry.href} onClick={close} /> : <span />}
      >
        <Dot active={entry.active} />
        <span className="truncate">{entry.title}</span>
      </SidebarMenuButton>
      {entry.children && (
        <>
          <SidebarMenuAction aria-expanded={open} aria-label={entry.title} onClick={() => setOpen(!open)}>
            <ChevronRight className={cn("transition-transform", open && "rotate-90")} />
          </SidebarMenuAction>
          {open && (
            // the pages under it hang on a line below its dot
            <SidebarMenuSub className="mx-0 ml-[11px] gap-0.5 border-l border-muted-foreground/20 py-0.5 pr-0 pl-2">
              {entry.children.map((child) => (
                <SidebarMenuSubItem key={child.key}>
                  <SidebarMenuSubButton
                    isActive={child.active}
                    aria-current={child.active ? "page" : undefined}
                    aria-disabled={child.href ? undefined : true}
                    title={child.href ? undefined : soon}
                    className={cn(ITEM, "translate-x-0", child.code && "font-mono text-[0.85rem]!")}
                    render={child.href ? <Link href={child.href} onClick={close} /> : <span />}
                  >
                    <Dot active={child.active} />
                    <span className="truncate">{child.title}</span>
                  </SidebarMenuSubButton>
                </SidebarMenuSubItem>
              ))}
            </SidebarMenuSub>
          )}
        </>
      )}
    </SidebarMenuItem>
  );
}
