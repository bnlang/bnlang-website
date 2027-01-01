import Page, { generateMetadata as metadata } from "@/routes/download";
import { withLocale } from "@/routes/locale-route";

export function generateMetadata(props: PageProps<"/en/download">) {
  return metadata(withLocale("en", props));
}

export default function LocalePage(props: PageProps<"/en/download">) {
  return <Page {...withLocale("en", props)} />;
}
