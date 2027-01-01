import Page, { generateMetadata as metadata, generateStaticParams } from "@/routes/docs-page";
import { withLocale } from "@/routes/locale-route";

export const dynamicParams = false;
export { generateStaticParams };

export function generateMetadata(props: PageProps<"/docs/[...slug]">) {
  return metadata(withLocale("bn", props));
}

export default function LocalePage(props: PageProps<"/docs/[...slug]">) {
  return <Page {...withLocale("bn", props)} />;
}
