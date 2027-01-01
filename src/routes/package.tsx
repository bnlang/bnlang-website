import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft, BookOpen, CircleAlert, Package as PackageIcon } from "lucide-react";

import { CopyButton } from "@/components/copy-button";
import { GitHubIcon } from "@/components/icons/github-icon";
import { JsonLd } from "@/components/json-ld";
import { buttonVariants } from "@/components/ui/button";
import { getDictionary, localePath } from "@/lib/i18n";
import { pageMetadata } from "@/lib/metadata";
import { getPackage, getPackages, packageReadme } from "@/lib/packages";
import { breadcrumbs, graph, sourceCode } from "@/lib/structured-data";
import type { LocaleProps } from "@/routes/locale-route";

// One package of the index: what it is, how to add it, and its README.
export function generateStaticParams() {
  return getPackages().map((p) => ({ name: p.name }));
}

async function load(params: LocaleProps<{ name: string }>["params"]) {
  const { lang, name } = await params;
  const p = getPackage(name);
  if (!p) notFound();
  return { lang, p };
}

export async function generateMetadata({ params }: LocaleProps<{ name: string }>): Promise<Metadata> {
  const { lang, p } = await load(params);
  return pageMetadata({ locale: lang, path: `packages/${p.name}`, title: p.name, description: p.description });
}

export default async function Page({ params }: LocaleProps<{ name: string }>) {
  const { lang, p } = await load(params);
  const t = getDictionary(lang);
  const readme = await packageReadme(p, lang);

  const install = `bnl add ${p.repo}`;
  const repoName = p.repo.replace(/^https:\/\/(www\.)?github\.com\//, "");

  return (
    <div className="mx-auto max-w-7xl px-4 py-12 sm:py-14">
      <JsonLd
        data={graph(
          sourceCode(lang, p),
          breadcrumbs(lang, [
            [t.packages.title, "packages"],
            [p.name, `packages/${p.name}`],
          ]),
        )}
      />
      <Link
        href={localePath(lang, "packages")}
        className="inline-flex items-center gap-1 text-sm text-muted-foreground hover:text-foreground"
      >
        <ArrowLeft aria-hidden="true" className="size-4" />
        {t.packages.back}
      </Link>
      <div className="mt-5 flex flex-wrap items-center gap-3">
        <span className="grid size-11 place-items-center rounded-lg bg-bd-green/10 text-brand-green dark:bg-bd-green/25">
          <PackageIcon aria-hidden="true" className="size-5" />
        </span>
        <h1 className="font-mono text-3xl font-bold tracking-tight sm:text-4xl">{p.name}</h1>
        <span className="rounded-full border px-2.5 py-0.5 font-mono text-sm text-muted-foreground">
          {p.version ? `v${p.version}` : t.packages.noVersion}
        </span>
      </div>
      {p.description && <p className="mt-4 max-w-3xl text-lg text-muted-foreground">{p.description}</p>}

      <div className="mt-8 grid gap-4 lg:grid-cols-[minmax(0,1fr)_20rem]">
        <article className="min-w-0 rounded-xl border bg-card p-6 sm:p-8">
          <p className="mb-6 flex items-center gap-2 border-b pb-4 text-sm font-medium text-muted-foreground">
            <BookOpen aria-hidden="true" className="size-4" />
            {t.packages.readme}
          </p>
          {readme ? (
            // the HTML is made from the package's README (data/packages/, from its repository)
            <div lang="en" className="docs-content" dangerouslySetInnerHTML={{ __html: readme }} />
          ) : (
            <p className="text-muted-foreground">{t.packages.noReadme}</p>
          )}
        </article>

        <aside className="space-y-4 lg:sticky lg:top-20 lg:self-start">
          <section className="rounded-xl border bg-card p-5">
            <h2 className="text-sm font-semibold">{t.packages.install}</h2>
            <div className="mt-3 flex items-start gap-2 rounded-lg border border-white/10 bg-[#0d1117] py-2 pr-2 pl-3 font-mono text-sm">
              <p className="min-w-0 flex-1 py-1 break-all text-neutral-50">
                <span aria-hidden="true" className="mr-2 text-[#3fb88a] select-none">
                  $
                </span>
                {install}
              </p>
              <CopyButton
                text={install}
                labels={t.code}
                className="shrink-0 border-white/15 bg-transparent text-neutral-300 hover:bg-white/10 hover:text-white"
              />
            </div>
          </section>

          <section className="rounded-xl border bg-card p-5">
            <dl className="space-y-4 text-sm">
              <div>
                <dt className="text-muted-foreground">{t.packages.version}</dt>
                <dd className="mt-1 font-mono">{p.version ?? t.packages.noVersion}</dd>
              </div>
              <div>
                <dt className="text-muted-foreground">{t.packages.repo}</dt>
                <dd className="mt-1">
                  <a
                    href={p.repo}
                    target="_blank"
                    rel="noreferrer"
                    className="inline-flex items-center gap-2 break-all text-brand-green underline-offset-4 hover:underline"
                  >
                    <GitHubIcon className="size-4 shrink-0" />
                    {repoName}
                  </a>
                </dd>
              </div>
              {p.tags.length > 0 && (
                <div>
                  <dt className="text-muted-foreground">{t.packages.tags}</dt>
                  <dd className="mt-2 flex flex-wrap gap-2">
                    {p.tags.map((tag) => (
                      <span key={tag} className="rounded-full bg-muted px-2.5 py-0.5 text-xs">
                        {tag}
                      </span>
                    ))}
                  </dd>
                </div>
              )}
            </dl>
            <div className="mt-5 grid gap-2 border-t pt-5">
              <a href={p.repo} target="_blank" rel="noreferrer" className={buttonVariants({ variant: "brand", className: "w-full" })}>
                <GitHubIcon className="size-4" />
                {t.packages.repo}
              </a>
              <a
                href={`${p.repo}/issues`}
                target="_blank"
                rel="noreferrer"
                className={buttonVariants({ variant: "outline", className: "w-full" })}
              >
                <CircleAlert aria-hidden="true" className="size-4" />
                {t.packages.issues}
              </a>
            </div>
          </section>
        </aside>
      </div>
    </div>
  );
}
