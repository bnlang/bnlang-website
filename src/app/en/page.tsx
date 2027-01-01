import Page, { generateMetadata as metadata } from "@/routes/home";
import { withLocale } from "@/routes/locale-route";

export function generateMetadata(props: PageProps<"/en">) {
  return metadata(withLocale("en", props));
}

export default function LocalePage(props: PageProps<"/en">) {
  return <Page {...withLocale("en", props)} />;
}
