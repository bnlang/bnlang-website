import { RootDocument } from "@/components/root-document";

// The English pages, under /en/: the same pages as the Bangla ones at the root.
export default function EnglishLayout({ children }: LayoutProps<"/en">) {
  return <RootDocument locale="en">{children}</RootDocument>;
}
