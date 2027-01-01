import Page, { generateMetadata as metadata } from "@/routes/docs";
import { withLocale } from "@/routes/locale-route";

export function generateMetadata(props: PageProps<"/docs">) {
  return metadata(withLocale("bn", props));
}

export default function LocalePage(props: PageProps<"/docs">) {
  return <Page {...withLocale("bn", props)} />;
}
