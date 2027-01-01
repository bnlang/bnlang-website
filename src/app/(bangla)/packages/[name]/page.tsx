import Page, { generateMetadata as metadata, generateStaticParams } from "@/routes/package";
import { withLocale } from "@/routes/locale-route";

export const dynamicParams = false;
export { generateStaticParams };

export function generateMetadata(props: PageProps<"/packages/[name]">) {
  return metadata(withLocale("bn", props));
}

export default function LocalePage(props: PageProps<"/packages/[name]">) {
  return <Page {...withLocale("bn", props)} />;
}
