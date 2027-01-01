import type { ReactNode } from "react";

import { CodeCopy } from "@/components/code-copy";
import { SiteFooter } from "@/components/site-footer";
import { SiteHeader } from "@/components/site-header";
import { ThemeProvider } from "@/components/theme-provider";
import { fontVariables } from "@/lib/fonts";
import type { Locale } from "@/lib/i18n";
import { cn } from "@/lib/utils";

import "@/styles/globals.css";

// The <html> of every page: its language, the fonts, the theme, the header and footer.
// (Two root layouts use it: app/(bangla) at the root and app/en.)
interface RootDocumentProps {
  locale: Locale;
  notFound?: boolean; // the 404 page
  children: ReactNode;
}

export function RootDocument({ locale, notFound, children }: RootDocumentProps) {
  return (
    <html
      lang={locale}
      data-scroll-behavior="smooth"
      className={cn("h-full antialiased", fontVariables)}
      suppressHydrationWarning
    >
      <body className="flex min-h-full flex-col font-sans">
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem disableTransitionOnChange>
          <SiteHeader locale={locale} notFound={notFound} />
          <main id="content" className="flex-1">
            {children}
          </main>
          <SiteFooter locale={locale} />
          <CodeCopy />
        </ThemeProvider>
      </body>
    </html>
  );
}
