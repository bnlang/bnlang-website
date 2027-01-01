import Page, { generateMetadata as metadata, generateStaticParams } from "@/routes/use-case";
import { withLocale } from "@/routes/locale-route";

export const dynamicParams = false;
export { generateStaticParams };

export function generateMetadata(props: PageProps<"/use-cases/[slug]">) {
  return metadata(withLocale("bn", props));
}

export default function LocalePage(props: PageProps<"/use-cases/[slug]">) {
  return <Page {...withLocale("bn", props)} />;
}
