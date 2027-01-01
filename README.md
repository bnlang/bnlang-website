# bnlang.dev

The website of [Bnlang](https://github.com/bnlang/bnl) (Bangla Programming Language):
download, the Learn course, the docs, packages, releases and the blog, in Bangla and English.
It is a static site: `npm run build` writes the whole site to `out/`, plain files with no
server.

## Running it

```
npm install
npm run dev          # http://localhost:3000
npm run build        # the site, in out/
npm run lint
```

Bangla pages are at `/...` and English ones at `/en/...`.

## What is where

| Folder | What |
|---|---|
| `content/` | every page, in Markdown: `en/` and `bn/` ([content/README.md](content/README.md) says how to add one) |
| `data/` | releases, release notes, packages and the showcase (made by the scripts below, except `showcase.json`) |
| `locales/` | the texts of the menus, buttons and other parts of the pages (`en.json`, `bn.json`) |
| `src/app/` | the pages and their routes |
| `src/components/` | the parts of the pages (header, code blocks, download, ...) |
| `src/lib/` | reading the content, the docs and Learn outlines, highlighting, search, links (`site.ts`) |
| `grammars/` | Bnlang highlighting, a copy of `syntaxes/bnl-language.json` from [bnl-vscode](https://github.com/bnlang/bnl-vscode) |
| `public/` | files served as they are: images, `install.sh`, `install.ps1`, `CNAME` |
| `scripts/` | the scripts below |

## Scripts

| Command | What it does |
|---|---|
| `npm run sync-releases` | reads the bnl releases on GitHub (with `gh`) into `data/releases.json` and `data/release-notes/` |
| `npm run sync-packages` | reads the [package index](https://github.com/bnlang/bnl-packages) and each package into `data/packages.json` and `data/packages/` |
| `npm run sync-docs` | copies bnl's `docs/language/` into `content/docs/en/guides/` (`-- ../bnl --ref v0.15.0` for a release's) |
| `npm run translate-docs` | puts the code of the Bangla pages into Bangla with `bnl translate` |
| `npm run check-docs` | checks every Bangla page against its English page (headings and code) |

`translate-docs` and `check-docs` need `bnl` on the PATH, or its path in the `BNL`
environment variable.

## A new release

```
npm run sync-releases -- --latest
npm run sync-docs -- ../bnl --ref v<version>
npm run check-docs
npm run build
```

Then publish `out/` to GitHub Pages (the domain is in `public/CNAME`).

## Contributing

Corrections, translations, tutorials and blog posts are welcome: see
[CONTRIBUTING.md](CONTRIBUTING.md) and the [Code of Conduct](CODE_OF_CONDUCT.md).

## License

The code is under the [MIT license](LICENSE). The text of the site (the Learn course, the
docs, the blog and the other pages) is under
[CC BY 4.0](LICENSE-CONTENT).
