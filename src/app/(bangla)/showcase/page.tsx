import Page, { generateMetadata as metadata } from "@/routes/showcase";
import { withLocale } from "@/routes/locale-route";

export function generateMetadata(props: PageProps<"/showcase">) {
  return metadata(withLocale("bn", props));
}

export default function LocalePage(props: PageProps<"/showcase">) {
  return <Page {...withLocale("bn", props)} />;
}
