import Page, { generateMetadata as metadata, generateStaticParams } from "@/routes/page";
import { withLocale } from "@/routes/locale-route";

export const dynamicParams = false;
export { generateStaticParams };

export function generateMetadata(props: PageProps<"/[page]">) {
  return metadata(withLocale("bn", props));
}

export default function LocalePage(props: PageProps<"/[page]">) {
  return <Page {...withLocale("bn", props)} />;
}
