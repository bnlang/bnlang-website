"use client";

import type { ReactNode } from "react";
import { Tabs } from "@base-ui/react/tabs";

import { cn } from "@/lib/utils";

interface CodeTabsProps {
  tabs: { value: string; label: string; lang?: string; icon?: ReactNode; content: ReactNode }[]
  window?: boolean; // the tabs in a window's title bar, after its three dots
  className?: string;
}

// One program in several forms (Bangla and English), or one command per system: one tab each.
export function CodeTabs({ tabs, window, className }: CodeTabsProps) {
  return (
    <Tabs.Root defaultValue={tabs[0].value} className={className}>
      <Tabs.List className={cn("flex gap-1 overflow-x-auto overflow-y-hidden border-b border-white/10 bg-[#0d1117] px-2 [scrollbar-width:none] [&::-webkit-scrollbar]:hidden", window && "items-center sm:pl-4")}>
        {window && (
          <span aria-hidden="true" className="mr-3 hidden shrink-0 gap-1.5 sm:flex">
            <span className="size-3 rounded-full bg-[#ff5f57]" />
            <span className="size-3 rounded-full bg-[#febc2e]" />
            <span className="size-3 rounded-full bg-[#28c840]" />
          </span>
        )}
        {tabs.map((tab) => (
          <Tabs.Tab
            key={tab.value}
            value={tab.value}
            lang={tab.lang}
            className="-mb-px inline-flex shrink-0 items-center gap-2 border-b-2 border-transparent px-2.5 py-2 text-sm font-medium whitespace-nowrap sm:px-4 text-neutral-300 outline-none hover:text-white focus-visible:ring-2 focus-visible:ring-white/50 data-active:border-bd-red data-active:font-bold data-active:text-[#f26b5f]"
          >
            {tab.icon}
            {tab.label}
          </Tabs.Tab>
        ))}
      </Tabs.List>
      {tabs.map((tab) => (
        <Tabs.Panel key={tab.value} value={tab.value} className="outline-none">
          {tab.content}
        </Tabs.Panel>
      ))}
    </Tabs.Root>
  );
}
