import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";

import { JsonLd } from "@/components/json-ld";
import { buttonVariants } from "@/components/ui/button";
import { formatDate, getDictionary, localeDigits, localePath } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { formatSize, getRelease, getReleases, releaseNotes } from "@/lib/releases";
import { downloadUrl } from "@/lib/site";
import { breadcrumbs, graph, release as releaseData } from "@/lib/structured-data";
import type { LocaleProps } from "@/routes/locale-route";

// One release: what is new in it (its notes from GitHub) and its files.
export function generateStaticParams() {
  return getReleases().map((r) => ({ version: r.version }));
}

async function load(params: LocaleProps<{ version: string }>["params"]) {
  const { lang, version } = await params;
  const release = getRelease(version);
  if (!release) notFound();
  return { lang, release };
}

export async function generateMetadata({ params }: LocaleProps<{ version: string }>): Promise<Metadata> {
  const { lang, release } = await load(params);
  const t = getDictionary(lang).releases;
  return pageMetadata({
    locale: lang,
    path: `releases/${release.version}`,
    title: `Bnlang ${release.version}`,
    description: `${t.notes}: Bnlang ${release.version}`,
  });
}

export default async function Page({ params }: LocaleProps<{ version: string }>) {
  const { lang, release } = await load(params);
  const t = getDictionary(lang);
  const notes = await releaseNotes(release, lang);

  return (
    <div className="mx-auto max-w-6xl px-4 py-14">
      <JsonLd
        data={graph(
          releaseData(lang, release),
          breadcrumbs(lang, [
            [t.releases.title, "releases"],
            [`Bnlang ${release.version}`, `releases/${release.version}`],
          ]),
        )}
      />
      <p className="mb-3 text-sm text-muted-foreground">
        <Link href={localePath(lang, "releases")} className="hover:text-foreground">
          {t.releases.title}
        </Link>
        {" · "}
        <time dateTime={release.date}>{formatDate(lang, release.date)}</time>
      </p>
      <h1 className="text-3xl font-bold tracking-tight sm:text-4xl">Bnlang {localeDigits(lang, release.version)}</h1>

      {notes && (
        <section className="mt-10">
          <h2 className="text-xl font-semibold">{t.releases.notes}</h2>
          {lang !== "en" && <p className="mt-2 text-sm text-muted-foreground">{t.releases.notTranslated}</p>}
          {/* the HTML is made from the release's notes (data/release-notes/, from GitHub) */}
          <div lang="en" className="docs-content mt-6" dangerouslySetInnerHTML={{ __html: notes }} />
        </section>
      )}

      <section className="mt-12">
        <h2 className="text-xl font-semibold">{t.releases.files}</h2>
        <ul className="mt-4 divide-y rounded-lg border">
          {release.files.map((file) => (
            <li key={file.name} className="flex flex-wrap items-center gap-x-4 gap-y-1 px-5 py-3">
              <div className="min-w-0 flex-1">
                <div className="font-medium">
                  {t.download.systems[file.system]} · {t.download.archs[file.arch as keyof typeof t.download.archs]}
                </div>
                <code className="block truncate font-mono text-xs text-muted-foreground" title={file.sha256}>
                  {file.name} · SHA-256 {file.sha256}
                </code>
              </div>
              <span className="text-sm whitespace-nowrap text-muted-foreground">
                {localeDigits(lang, formatSize(file.size))}
              </span>
              <a href={downloadUrl(release.version, file.name)} className={buttonVariants({ variant: "brand", size: "sm" })}>
                {t.releases.download}
              </a>
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}
