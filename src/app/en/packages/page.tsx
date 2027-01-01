import Page, { generateMetadata as metadata } from "@/routes/packages";
import { withLocale } from "@/routes/locale-route";

export function generateMetadata(props: PageProps<"/en/packages">) {
  return metadata(withLocale("en", props));
}

export default function LocalePage(props: PageProps<"/en/packages">) {
  return <Page {...withLocale("en", props)} />;
}
