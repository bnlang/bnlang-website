// Facts about the site and the project, in one place.
export const site = {
  name: "Bnlang",
  author: { name: "Mamun", url: "https://github.com/zobayerhossainmamun" },
  url: "https://bnlang.dev",
  links: {
    github: "https://github.com/bnlang",
    source: "https://github.com/bnlang/bnl",
    website: "https://github.com/bnlang/bnlang-website",
    releases: "https://github.com/bnlang/bnl/releases",
    vscode: "https://github.com/bnlang/bnl-vscode",
    facebook: "https://www.facebook.com/bnlang.dev/",
    youtube: "https://youtube.com/@bnlang",
    linkedin: "https://www.linkedin.com/company/bnlang",
    email: "mailto:info@bnlang.dev",
  },
} as const;

// Where a release's file is downloaded from.
export function downloadUrl(version: string, file: string): string {
  return `${site.links.releases}/download/v${version}/${file}`;
}
