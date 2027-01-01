import { Hero } from "@/components/home/hero";
import { RunsOn } from "@/components/home/runs-on";
import { Features } from "@/components/home/features";
import { Developers } from "@/components/home/developers";
import { GetStarted } from "@/components/home/get-started";
import { Targets } from "@/components/home/targets";
import { Contribute } from "@/components/home/contribute";
import type { Locale } from "@/lib/i18n";

export function HomePage({ locale }: { locale: Locale }) {
  return (
    <>
      <Hero locale={locale} />
      <RunsOn locale={locale} />
      <Features locale={locale} />
      <Developers locale={locale} />
      <Targets locale={locale} />
      <GetStarted locale={locale} />
      <Contribute locale={locale} />
    </>
  );
}
