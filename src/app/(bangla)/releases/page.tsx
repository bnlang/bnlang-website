import Page, { generateMetadata as metadata } from "@/routes/releases";
import { withLocale } from "@/routes/locale-route";

export function generateMetadata(props: PageProps<"/releases">) {
  return metadata(withLocale("bn", props));
}

export default function LocalePage(props: PageProps<"/releases">) {
  return <Page {...withLocale("bn", props)} />;
}
