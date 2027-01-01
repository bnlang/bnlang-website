import Page, { generateMetadata as metadata } from "@/routes/showcase";
import { withLocale } from "@/routes/locale-route";

export function generateMetadata(props: PageProps<"/en/showcase">) {
  return metadata(withLocale("en", props));
}

export default function LocalePage(props: PageProps<"/en/showcase">) {
  return <Page {...withLocale("en", props)} />;
}
