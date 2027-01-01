// The outline of a book (the docs, Learn): groups of pages, a page with pages under it.
export interface NavTitle {
  en: string;
  bn: string;
}

export interface NavItem {
  slug: string;
  title: NavTitle;
  code?: boolean; // the name is code (a keyword, a function), shown in a code font
  children?: NavItem[];
}

export interface NavGroup {
  id: string;
  title: NavTitle;
  items: NavItem[];
}

export function page(slug: string, en: string, bn: string, children?: NavItem[]): NavItem {
  return { slug, title: { en, bn }, children };
}
