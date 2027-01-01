import { RootDocument } from "@/components/root-document";

// The Bangla pages, at the root of the site: /, /docs/, /download/, ...
export default function BanglaLayout({ children }: LayoutProps<"/">) {
  return <RootDocument locale="bn">{children}</RootDocument>;
}
