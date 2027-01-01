import Page, { generateMetadata as metadata } from "@/routes/use-cases";
import { withLocale } from "@/routes/locale-route";

export function generateMetadata(props: PageProps<"/use-cases">) {
  return metadata(withLocale("bn", props));
}

export default function LocalePage(props: PageProps<"/use-cases">) {
  return <Page {...withLocale("bn", props)} />;
}
