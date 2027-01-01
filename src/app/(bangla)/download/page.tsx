import Page, { generateMetadata as metadata } from "@/routes/download";
import { withLocale } from "@/routes/locale-route";

export function generateMetadata(props: PageProps<"/download">) {
  return metadata(withLocale("bn", props));
}

export default function LocalePage(props: PageProps<"/download">) {
  return <Page {...withLocale("bn", props)} />;
}
