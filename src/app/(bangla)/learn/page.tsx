import Page, { generateMetadata as metadata } from "@/routes/learn";
import { withLocale } from "@/routes/locale-route";

export function generateMetadata(props: PageProps<"/learn">) {
  return metadata(withLocale("bn", props));
}

export default function LocalePage(props: PageProps<"/learn">) {
  return <Page {...withLocale("bn", props)} />;
}
