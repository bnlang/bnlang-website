import type { Metadata } from "next";

import { PackageList } from "@/components/package-list";
import { getDictionary, localePath } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { getPackages } from "@/lib/packages";
import type { LocaleProps } from "@/routes/locale-route";

export async function generateMetadata({ params }: LocaleProps): Promise<Metadata> {
  const { lang } = await params;
  const t = getDictionary(lang).packages;
  return pageMetadata({ locale: lang, path: "packages", title: t.title, description: t.lead });
}

export default async function Page({ params }: LocaleProps) {
  const { lang } = await params;
  const t = getDictionary(lang).packages;
  const packages = getPackages();
  const entries = packages.map((p) => ({
    name: p.name,
    href: localePath(lang, `packages/${p.name}`),
    description: p.description,
    version: p.version,
    tags: p.tags,
  }));

  return (
    <PackageList
      entries={entries}
      labels={t}
    />
  );
}
