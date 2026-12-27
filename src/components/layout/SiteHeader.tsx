import Link from "next/link";
import { Suspense } from "react";
import { dict } from "@/lib/dict";
import type { Lang } from "@/lib/types";
import { LanguageSwitch } from "./LanguageSwitch";
import { NavLinks } from "./NavLinks";

export function SiteHeader({ lang }: { lang: Lang }) {
  const t = dict[lang];
  return (
    <header className="border-b border-line bg-white print:hidden">
      <div className="mx-auto grid max-w-6xl grid-cols-[1fr_auto] items-center gap-x-6 gap-y-3 px-4 py-3 sm:px-6 lg:grid-cols-[auto_1fr_auto]">
        <Link href={`/${lang}`} className="min-w-0 leading-tight">
          <span className="block text-xl font-bold text-brand">{t.siteName}</span>
          <span className="block text-sm text-muted">{t.siteTag}</span>
        </Link>
        <div className="col-span-2 row-start-2 lg:col-span-1 lg:col-start-2 lg:row-start-1 lg:justify-self-center">
          <Suspense fallback={<div className="min-h-11" />}>
            <NavLinks lang={lang} />
          </Suspense>
        </div>
        <Suspense fallback={<div className="min-h-11" />}>
          <LanguageSwitch lang={lang} />
        </Suspense>
      </div>
    </header>
  );
}
