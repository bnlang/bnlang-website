import { getDictionary, localePath, type Locale } from "@/lib/i18n";
import { OG_IMAGE } from "@/lib/metadata";
import { getLatestRelease } from "@/lib/releases";
import { site } from "@/lib/site";

// Structured data (JSON-LD, schema.org) that search engines read from a page.

type Thing = Record<string, unknown>;

const ORG_ID = `${site.url}/#organization`;
const SITE_ID = `${site.url}/#website`;

function url(locale: Locale, path = ""): string {
  return site.url + localePath(locale, path);
}

function language(locale: Locale): string {
  return locale === "bn" ? "bn-BD" : "en";
}

// The project behind the site.
export function organization(): Thing {
  return {
    "@type": "Organization",
    "@id": ORG_ID,
    name: site.name,
    url: site.url,
    logo: { "@type": "ImageObject", url: `${site.url}/logo.png`, width: 600, height: 214 },
    email: site.links.email.replace("mailto:", ""),
    sameAs: [site.links.github, site.links.facebook, site.links.youtube, site.links.linkedin],
  };
}

export function website(locale: Locale): Thing {
  const t = getDictionary(locale);
  return {
    "@type": "WebSite",
    "@id": SITE_ID,
    name: site.name,
    alternateName: t.meta.title,
    url: site.url,
    inLanguage: ["bn-BD", "en"],
    publisher: { "@id": ORG_ID },
  };
}

// The language itself, and the compiler that installs it.
export function languageAndCompiler(locale: Locale): Thing[] {
  const t = getDictionary(locale);
  const latest = getLatestRelease();
  return [
    {
      "@type": "ComputerLanguage",
      "@id": `${site.url}/#language`,
      name: site.name,
      alternateName: "Bangla Programming Language",
      description: t.meta.description,
      url: url(locale),
      creator: { "@id": ORG_ID },
    },
    {
      "@type": "SoftwareApplication",
      "@id": `${site.url}/#bnl`,
      name: "bnl",
      alternateName: "Bnlang compiler",
      description: t.meta.description,
      applicationCategory: "DeveloperApplication",
      operatingSystem: "Windows, Linux, macOS",
      softwareVersion: latest.version,
      datePublished: latest.date,
      downloadUrl: url(locale, "download"),
      releaseNotes: url(locale, `releases/${latest.version}`),
      image: site.url + OG_IMAGE.url,
      offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
      publisher: { "@id": ORG_ID },
    },
  ];
}

// The trail from the home page to a page: [name, path without the language] for each step.
export function breadcrumbs(locale: Locale, steps: [string, string][]): Thing {
  return {
    "@type": "BreadcrumbList",
    itemListElement: [[site.name, ""] as [string, string], ...steps].map(([name, path], i) => ({
      "@type": "ListItem",
      position: i + 1,
      name,
      item: url(locale, path),
    })),
  };
}

interface ArticleData {
  locale: Locale;
  path: string;
  title: string;
  description: string;
  type?: "TechArticle" | "BlogPosting" | "Article";
  published?: string; // YYYY-MM-DD
}

// A page of writing: a docs or Learn page, a post, a tutorial.
export function article({ locale, path, title, description, type = "TechArticle", published }: ArticleData): Thing {
  return {
    "@type": type,
    headline: title,
    description,
    url: url(locale, path),
    mainEntityOfPage: url(locale, path),
    inLanguage: language(locale),
    image: site.url + OG_IMAGE.url,
    ...(published ? { datePublished: published, dateModified: published } : {}),
    author: { "@id": ORG_ID },
    publisher: { "@id": ORG_ID },
    isPartOf: { "@id": SITE_ID },
  };
}

// Several things in one script, with the organization they point to.
// The about page: the project and the person who makes it.
export function aboutPage(locale: Locale, p: { title: string; description: string }): Thing {
  return {
    "@type": "AboutPage",
    "@id": `${url(locale, "about")}#page`,
    url: url(locale, "about"),
    name: p.title,
    description: p.description,
    inLanguage: language(locale),
    isPartOf: { "@id": SITE_ID },
    about: { "@id": ORG_ID },
    mainEntity: {
      "@id": ORG_ID,
      founder: { "@type": "Person", name: site.author.name, url: site.author.url },
    },
  };
}

export function graph(...things: (Thing | Thing[])[]): Thing {
  return { "@context": "https://schema.org", "@graph": [organization(), ...things.flat()] };
}

// A package: its source and the language it is written in.
export function sourceCode(locale: Locale, p: { name: string; repo: string; version: string | null; description: string }): Thing {
  return {
    "@type": "SoftwareSourceCode",
    name: p.name,
    description: p.description,
    url: url(locale, `packages/${p.name}`),
    codeRepository: p.repo,
    programmingLanguage: { "@id": `${site.url}/#language` },
    ...(p.version ? { version: p.version } : {}),
    publisher: { "@id": ORG_ID },
  };
}

// One release of the compiler.
export function release(locale: Locale, r: { version: string; date: string }): Thing {
  return {
    "@type": "SoftwareApplication",
    name: "bnl",
    alternateName: "Bnlang compiler",
    applicationCategory: "DeveloperApplication",
    operatingSystem: "Windows, Linux, macOS",
    softwareVersion: r.version,
    datePublished: r.date,
    url: url(locale, `releases/${r.version}`),
    downloadUrl: url(locale, r.version === getLatestRelease().version ? "download" : `download/${r.version}`),
    offers: { "@type": "Offer", price: "0", priceCurrency: "USD" },
    publisher: { "@id": ORG_ID },
  };
}
