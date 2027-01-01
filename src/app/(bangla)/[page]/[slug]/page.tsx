import Page, { generateMetadata as metadata, generateStaticParams } from "@/routes/entry";
import { withLocale } from "@/routes/locale-route";

export const dynamicParams = false;
export { generateStaticParams };

export function generateMetadata(props: PageProps<"/[page]/[slug]">) {
  return metadata(withLocale("bn", props));
}

export default function LocalePage(props: PageProps<"/[page]/[slug]">) {
  return <Page {...withLocale("bn", props)} />;
}
