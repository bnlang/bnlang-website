"use client";

import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";

interface VersionPickerProps {
  label: string;
  value: string;
  versions: { value: string; label: string; href: string }[];
  className?: string;
}

// The version whose files the download page shows; picking one opens its page. (A full page
// load: a client-side link takes the dots of "0.14.0" for a file name.)
export function VersionPicker({ label, value, versions, className }: VersionPickerProps) {
  return (
    <Select
      value={value}
      onValueChange={(picked) => {
        const target = versions.find((v) => v.value === picked);
        if (target && picked !== value) window.location.assign(target.href);
      }}
      items={versions.map((v) => ({ value: v.value, label: v.label }))}
    >
      <SelectTrigger aria-label={label} className={className ?? "min-w-44"}>
        <SelectValue />
      </SelectTrigger>
      <SelectContent>
        {versions.map((v) => (
          <SelectItem key={v.value} value={v.value}>
            {v.label}
          </SelectItem>
        ))}
      </SelectContent>
    </Select>
  );
}
