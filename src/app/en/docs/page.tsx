import Page, { generateMetadata as metadata } from "@/routes/docs";
import { withLocale } from "@/routes/locale-route";

export function generateMetadata(props: PageProps<"/en/docs">) {
  return metadata(withLocale("en", props));
}

export default function LocalePage(props: PageProps<"/en/docs">) {
  return <Page {...withLocale("en", props)} />;
}
