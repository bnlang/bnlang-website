import Page, { generateMetadata as metadata } from "@/routes/releases";
import { withLocale } from "@/routes/locale-route";

export function generateMetadata(props: PageProps<"/en/releases">) {
  return metadata(withLocale("en", props));
}

export default function LocalePage(props: PageProps<"/en/releases">) {
  return <Page {...withLocale("en", props)} />;
}
