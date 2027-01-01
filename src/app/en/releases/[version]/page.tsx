import Page, { generateMetadata as metadata, generateStaticParams } from "@/routes/release";
import { withLocale } from "@/routes/locale-route";

export const dynamicParams = false;
export { generateStaticParams };

export function generateMetadata(props: PageProps<"/en/releases/[version]">) {
  return metadata(withLocale("en", props));
}

export default function LocalePage(props: PageProps<"/en/releases/[version]">) {
  return <Page {...withLocale("en", props)} />;
}
