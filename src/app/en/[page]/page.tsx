import Page, { generateMetadata as metadata, generateStaticParams } from "@/routes/page";
import { withLocale } from "@/routes/locale-route";

export const dynamicParams = false;
export { generateStaticParams };

export function generateMetadata(props: PageProps<"/en/[page]">) {
  return metadata(withLocale("en", props));
}

export default function LocalePage(props: PageProps<"/en/[page]">) {
  return <Page {...withLocale("en", props)} />;
}
