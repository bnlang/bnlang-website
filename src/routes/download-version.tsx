import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { DownloadPage } from "@/components/download/download-page";
import { getDictionary } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { getLatestRelease, getRelease, getReleases } from "@/lib/releases";
import type { LocaleProps } from "@/routes/locale-route";

// The download page of an older version (the newest is /download/). The newest gets one too
// only while it is the only release: a static export needs at least one page here.
export function generateStaticParams() {
  const newest = getLatestRelease().version;
  const older = getReleases().filter((r) => r.version !== newest);
  return (older.length > 0 ? older : getReleases()).map((r) => ({ version: r.version }));
}

async function load(params: LocaleProps<{ version: string }>["params"]) {
  const { lang, version } = await params;
  const release = getRelease(version);
  if (!release) notFound();
  return { lang, release };
}

export async function generateMetadata({ params }: LocaleProps<{ version: string }>): Promise<Metadata> {
  const { lang, release } = await load(params);
  const title = `${getDictionary(lang).download.title} ${release.version}`;
  return pageMetadata({ locale: lang, path: `download/${release.version}`, title });
}

export default async function Page({ params }: LocaleProps<{ version: string }>) {
  const { lang, release } = await load(params);
  return <DownloadPage locale={lang} release={release} />;
}
