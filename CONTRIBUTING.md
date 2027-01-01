# Contributing to bnlang.dev

Thanks for helping. Most changes are to the text: a correction, a translation, a tutorial or
a blog post. They are Markdown files in `content/`, and need no code.

## Reporting a problem

Open an issue with the page's address and what is wrong (a mistake, a broken link, a page
that looks wrong: with your browser and system).

## Making a change

1. Open an issue first for anything bigger than a small fix, such as a new page or section.
2. Fork the repository and make a branch.
3. Make the change and look at it with `npm run dev`.
4. Before the pull request, these must pass:

   ```
   npm run lint
   npm run check-docs
   npm run build
   ```

5. Open a pull request that says what changed and why.

## Pages

How to add a page, a blog post, a tutorial or a showcase entry is in
[content/README.md](content/README.md). In short:

- **Every page in both languages**, English in `en/` and Bangla in `bn/`, with the same
  headings and the same code. `npm run check-docs` checks it.
- **Bangla code** is the English code with Bangla keywords and names: write the English one,
  then `npm run translate-docs`.
- **The guides** in `content/docs/*/guides/` come from bnl's `docs/language/`: change them
  there, then `npm run sync-docs`. The Bangla guides are kept here by hand.
- **Code examples** must compile with the newest `bnl`, and show what it really prints.

## Writing

- Plain words and short sentences, for someone new to programming.
- Bangla uses the respectful form: `লিখুন`, `চালান`, `দেখুন`, never `লিখো`, `চালাও` or
  `দেখাও`.
- Pages are about Bnlang itself: no comparisons with other languages.

## Code

- Pages are rendered when the site is built; code that runs in the browser only where it
  is needed (the theme and language switch, search, copy buttons, tabs).
- Texts shown on the pages go in `locales/`, in both languages, not in the code.
- No tracking, no cookies and no scripts from other sites.
- LF line endings.

## License

By contributing, you agree that your code is licensed under the [MIT license](LICENSE)
and your text under [CC BY 4.0](LICENSE-CONTENT), as the rest of the site is.
