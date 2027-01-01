import { LocaleRedirect } from "@/components/locale-redirect";
import Page, { generateMetadata as metadata } from "@/routes/home";
import { withLocale } from "@/routes/locale-route";

export function generateMetadata(props: PageProps<"/">) {
  return metadata(withLocale("bn", props));
}

export default function BanglaHome(props: PageProps<"/">) {
  return (
    <>
      <LocaleRedirect />
      <Page {...withLocale("bn", props)} />
    </>
  );
}
