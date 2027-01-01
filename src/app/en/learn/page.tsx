import Page, { generateMetadata as metadata } from "@/routes/learn";
import { withLocale } from "@/routes/locale-route";

export function generateMetadata(props: PageProps<"/en/learn">) {
  return metadata(withLocale("en", props));
}

export default function LocalePage(props: PageProps<"/en/learn">) {
  return <Page {...withLocale("en", props)} />;
}
