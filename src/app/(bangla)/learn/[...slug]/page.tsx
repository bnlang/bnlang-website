import Page, { generateMetadata as metadata, generateStaticParams } from "@/routes/learn-page";
import { withLocale } from "@/routes/locale-route";

export const dynamicParams = false;
export { generateStaticParams };

export function generateMetadata(props: PageProps<"/learn/[...slug]">) {
  return metadata(withLocale("bn", props));
}

export default function LocalePage(props: PageProps<"/learn/[...slug]">) {
  return <Page {...withLocale("bn", props)} />;
}
