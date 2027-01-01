import type { ReactNode } from "react";

import { BookShell, type SidebarEntry } from "@/components/book/book-sidebar";
import { bookPath, isWritten, type Book } from "@/lib/book";
import { getDictionary, localePath, type Locale } from "@/lib/i18n";
import type { NavItem } from "@/lib/nav";

interface BookLayoutProps {
  book: Book;
  locale: Locale;
  current?: string;
  aside?: ReactNode; // "On this page", on wide screens
  children: ReactNode;
}

// A book's pages, the full width: the outline on the left, the page, and "On this page"
// on the right.
export function BookLayout({ book, locale, current, aside, children }: BookLayoutProps) {
  const dictionary = getDictionary(locale);
  const t = dictionary[book.id];
  const entry = (item: NavItem): SidebarEntry => ({
    key: item.slug,
    title: item.title[locale],
    href: isWritten(book, item.slug) ? bookPath(book, locale, item.slug) : undefined,
    code: item.code,
    active: item.slug === current,
    children: item.children?.map(entry),
  });
  const sections = book.nav.map((group) => ({
    id: group.id,
    title: group.title[locale],
    entries: group.items.map(entry),
  }));

  return (
    <div data-wide-page>
      <BookShell
        sections={sections}
        labels={{ menu: t.menu, soon: t.soon, open: t.openMenu, close: dictionary.nav.closeMenu }}
        home={localePath(locale, "")}
      >
        <div className="grid xl:grid-cols-[minmax(0,1fr)_16rem]">
          <div className="min-w-0 px-4 py-10 sm:px-6 lg:px-8">{children}</div>
          {aside && (
            <aside className="hidden border-l xl:block">
              <div className="sticky top-16 max-h-[calc(100svh-4rem)] overflow-y-auto px-3 py-10">{aside}</div>
            </aside>
          )}
        </div>
      </BookShell>
    </div>
  );
}
