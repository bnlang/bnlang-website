import Page, { generateMetadata as metadata, generateStaticParams } from "@/routes/package";
import { withLocale } from "@/routes/locale-route";

export const dynamicParams = false;
export { generateStaticParams };

export function generateMetadata(props: PageProps<"/en/packages/[name]">) {
  return metadata(withLocale("en", props));
}

export default function LocalePage(props: PageProps<"/en/packages/[name]">) {
  return <Page {...withLocale("en", props)} />;
}
