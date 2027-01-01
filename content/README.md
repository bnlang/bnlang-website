# Adding content

Every page is Markdown, in English (`en/`) and Bangla (`bn/`). A page with no Bangla file
yet is shown in English with a note.

A Bangla page has the English page's code with the keywords and the library's names in Bangla
(comments may be translated). Write it with the English code, then run
`npm run translate-docs`: it puts the code of every Bangla page into Bangla with
`bnl translate` (commands and programs' output stay as they are). It needs a bnl that has
`bnl translate`, on the PATH or in the BNL environment variable.

Then run `npm run check-docs`: it checks that each Bangla page has the same headings (with
the English page's anchors, `## ত্রুটি {#errors}`) and the same code as the English one (it
translates the Bangla code back to compare).

## Blog posts, tutorials, case studies

A file in `blog/`, `tutorial/` or `case-studies/`:

```
tutorial/en/2027-01-10-a-todo-app.md      → /en/tutorial/2027-01-10-a-todo-app/
tutorial/bn/2027-01-10-a-todo-app.md      → /tutorial/2027-01-10-a-todo-app/
```

- The file name starts with the date (`YYYY-MM-DD-`), which is the entry's date; the list
  shows the newest first.
- The `#` heading is the title; the first paragraph is the summary in the list and the feed.
- Links: another page of the site from its root (`/docs/usage/`; the language is added),
  or another entry of the same collection by its file (`2027-01-10-a-todo-app.md`).

## The showcase

`../data/showcase.json` is the list on `/showcase/`, newest first:

```json
[
  {
    "title": "wordcount",
    "link": "https://github.com/someone/wordcount",
    "summary": "Counts the lines, words and characters of text files.",
    "tags": ["cli", "text"]
  }
]
```

`summary` may be in both languages: `{ "en": "...", "bn": "..." }`. Every tag used gets a
button to show only its entries.

## Docs and Learn

`docs/` and `learn/` follow their outlines in `src/lib/docs-book.ts` and
`src/lib/learn-book.ts`: a page listed there but not written yet shows greyed in the
sidebar, and becomes a link when its file is added (`docs/en/keywords/match.md`). The
guides (`docs/*/guides/`) come from the bnl repo: `npm run sync-docs`.

## Other pages

`pages/`: about, use cases, terms, privacy, copyright. A new file there is a new page at
`/<language>/<name>/`.
