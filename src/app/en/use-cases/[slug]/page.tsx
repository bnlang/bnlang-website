import Page, { generateMetadata as metadata, generateStaticParams } from "@/routes/use-case";
import { withLocale } from "@/routes/locale-route";

export const dynamicParams = false;
export { generateStaticParams };

export function generateMetadata(props: PageProps<"/en/use-cases/[slug]">) {
  return metadata(withLocale("en", props));
}

export default function LocalePage(props: PageProps<"/en/use-cases/[slug]">) {
  return <Page {...withLocale("en", props)} />;
}
