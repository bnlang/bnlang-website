import Page, { generateMetadata as metadata, generateStaticParams } from "@/routes/download-version";
import { withLocale } from "@/routes/locale-route";

export const dynamicParams = false;
export { generateStaticParams };

export function generateMetadata(props: PageProps<"/en/download/[version]">) {
  return metadata(withLocale("en", props));
}

export default function LocalePage(props: PageProps<"/en/download/[version]">) {
  return <Page {...withLocale("en", props)} />;
}
