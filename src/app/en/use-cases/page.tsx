import Page, { generateMetadata as metadata } from "@/routes/use-cases";
import { withLocale } from "@/routes/locale-route";

export function generateMetadata(props: PageProps<"/en/use-cases">) {
  return metadata(withLocale("en", props));
}

export default function LocalePage(props: PageProps<"/en/use-cases">) {
  return <Page {...withLocale("en", props)} />;
}
