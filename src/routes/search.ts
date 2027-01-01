import { searchEntries } from "@/lib/search";
import type { LocaleProps } from "@/routes/locale-route";

// The search box's list, per language: /search.json, /en/search.json.
export async function GET(_request: Request, { params }: LocaleProps) {
  const { lang } = await params;
  return Response.json(await searchEntries(lang));
}
