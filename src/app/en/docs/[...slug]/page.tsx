import Page, { generateMetadata as metadata, generateStaticParams } from "@/routes/docs-page";
import { withLocale } from "@/routes/locale-route";

export const dynamicParams = false;
export { generateStaticParams };

export function generateMetadata(props: PageProps<"/en/docs/[...slug]">) {
  return metadata(withLocale("en", props));
}

export default function LocalePage(props: PageProps<"/en/docs/[...slug]">) {
  return <Page {...withLocale("en", props)} />;
}
