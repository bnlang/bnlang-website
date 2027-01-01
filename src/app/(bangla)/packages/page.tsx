import Page, { generateMetadata as metadata } from "@/routes/packages";
import { withLocale } from "@/routes/locale-route";

export function generateMetadata(props: PageProps<"/packages">) {
  return metadata(withLocale("bn", props));
}

export default function LocalePage(props: PageProps<"/packages">) {
  return <Page {...withLocale("bn", props)} />;
}
