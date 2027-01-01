import { Cpu, Globe, GraduationCap, Puzzle, Server, SquareTerminal, Workflow, type LucideIcon } from "lucide-react";

import { localePath, type Locale } from "@/lib/i18n";
import { getContentPage, type ContentPage } from "@/lib/pages";

// The use cases, in the order the page lists them; each is content/use-cases/<locale>/<slug>.md.
export const USE_CASES: { slug: string; icon: LucideIcon }[] = [
  { slug: "command-line-tools", icon: SquareTerminal },
  { slug: "web-servers", icon: Server },
  { slug: "automation-and-scripts", icon: Workflow },
  { slug: "microcontrollers", icon: Cpu },
  { slug: "webassembly", icon: Globe },
  { slug: "c-libraries", icon: Puzzle },
  { slug: "learning-in-bangla", icon: GraduationCap },
];

export function pathOfUseCase(locale: Locale, slug?: string): string {
  return localePath(locale, slug ? `use-cases/${slug}` : "use-cases");
}

export function getUseCase(locale: Locale, slug: string): Promise<ContentPage> {
  return getContentPage("use-cases", locale, slug, pathOfUseCase);
}
