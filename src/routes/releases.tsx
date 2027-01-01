import type { Metadata } from "next";

import { formatDate, getDictionary, localeDigits, localePath } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { getReleases } from "@/lib/releases";
import type { LocaleProps } from "@/routes/locale-route";

export async function generateMetadata({ params }: LocaleProps): Promise<Metadata> {
  const { lang } = await params;
  const t = getDictionary(lang).releases;
  return pageMetadata({ locale: lang, path: "releases", title: t.title, description: t.lead });
}

export default async function Page({ params }: LocaleProps) {
  const { lang } = await params;
  const t = getDictionary(lang);
  const releases = getReleases();

  return (
    <div className="mx-auto max-w-6xl px-4 py-14">
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">{t.releases.title}</h1>
      <p className="mt-4 text-lg text-muted-foreground">{t.releases.lead}</p>
      <ul className="mt-10 divide-y rounded-lg border">
        {releases.map((release, i) => (
          <li key={release.version}>
            {/* <a>, not Link: Link takes the dots of "0.14.0" for a file name and drops the
                final slash of the address */}
            <a
              href={localePath(lang, `releases/${release.version}`)}
              className="flex items-center gap-3 px-5 py-4 transition-colors hover:bg-muted/50"
            >
              <span className="font-mono font-semibold">Bnlang {localeDigits(lang, release.version)}</span>
              {i === 0 && (
                <span className="rounded-full bg-bd-green px-2 py-0.5 text-xs text-white">{t.releases.newest}</span>
              )}
              <time dateTime={release.date} className="ml-auto text-sm text-muted-foreground">
                {formatDate(lang, release.date)}
              </time>
            </a>
          </li>
        ))}
      </ul>
    </div>
  );
}
