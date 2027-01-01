import { GET as get } from "@/routes/search";
import { withLocale } from "@/routes/locale-route";

export const dynamic = "force-static";

export function GET(request: Request, context: RouteContext<"/en/search.json">) {
  return get(request, withLocale("en", context));
}
