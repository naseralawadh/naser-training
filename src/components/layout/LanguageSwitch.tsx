"use client";

import { usePathname } from "next/navigation";
import { dict } from "@/lib/dict";
import type { Lang } from "@/lib/types";

/** A full page load, so the page direction and language always change together. */
export function LanguageSwitch({ lang }: { lang: Lang }) {
  const pathname = usePathname();
  const other = lang === "ar" ? "en" : "ar";
  return (
    <a
      href={pathname.replace(/^\/(ar|en)/, `/${other}`)}
      lang={other}
      aria-label={dict[lang].switchLabel}
      className="inline-flex min-h-11 shrink-0 items-center rounded-lg border border-line px-4 font-semibold text-brand hover:bg-brand-soft"
    >
      {dict[lang].switchTo}
    </a>
  );
}
