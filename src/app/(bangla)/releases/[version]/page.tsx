import Page, { generateMetadata as metadata, generateStaticParams } from "@/routes/release";
import { withLocale } from "@/routes/locale-route";

export const dynamicParams = false;
export { generateStaticParams };

export function generateMetadata(props: PageProps<"/releases/[version]">) {
  return metadata(withLocale("bn", props));
}

export default function LocalePage(props: PageProps<"/releases/[version]">) {
  return <Page {...withLocale("bn", props)} />;
}
