import Page, { generateMetadata as metadata, generateStaticParams } from "@/routes/download-version";
import { withLocale } from "@/routes/locale-route";

export const dynamicParams = false;
export { generateStaticParams };

export function generateMetadata(props: PageProps<"/download/[version]">) {
  return metadata(withLocale("bn", props));
}

export default function LocalePage(props: PageProps<"/download/[version]">) {
  return <Page {...withLocale("bn", props)} />;
}
