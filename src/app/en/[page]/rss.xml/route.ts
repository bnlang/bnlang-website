import { GET as get, generateStaticParams } from "@/routes/rss";
import { withLocale } from "@/routes/locale-route";

export const dynamic = "force-static";
export const dynamicParams = false;
export { generateStaticParams };

export function GET(request: Request, context: RouteContext<"/en/[page]/rss.xml">) {
  return get(request, withLocale("en", context));
}
