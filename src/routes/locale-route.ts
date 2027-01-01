import type { Locale } from "@/lib/i18n";

// The pages of the site, each written once for both languages. The files under app/ put
// each at its address: app/(bangla)/ at the root, app/en/ under /en/.

// The props of a page or route: the parts of its address, and its language.
export interface LocaleProps<P = object> {
  params: Promise<P & { lang: Locale }>;
}

// A page's props from Next, with the language of the folder it is in. (A route with no
// parts in its address gets no params.)
export function withLocale<P>(lang: Locale, props: { params?: Promise<P> }): LocaleProps<P> {
  return { params: Promise.resolve(props.params).then((p) => ({ ...(p as P), lang })) };
}
