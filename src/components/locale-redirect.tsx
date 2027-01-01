"use client";

import { useEffect } from "react";
import { useRouter } from "next/navigation";

import { rememberedLocale } from "@/lib/remember-locale";

// On the Bangla home page ("/"): a visitor who chose English before goes to /en/.
export function LocaleRedirect() {
  const router = useRouter();
  useEffect(() => {
    if (rememberedLocale() === "en") router.replace("/en/");
  }, [router]);
  return null;
}
