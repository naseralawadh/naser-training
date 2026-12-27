import Link from "next/link";
import type { ArticleRef } from "@/data/guide";
import { dict } from "@/lib/dict";
import type { Lang } from "@/lib/types";

/** Links that open the cited article in the law advisor. */
export function ArticleRefs({ lang, refs }: { lang: Lang; refs: ArticleRef[] }) {
  const t = dict[lang].onboarding;
  return (
    <p className="flex flex-wrap items-center gap-x-4 text-sm">
      {refs.map(({ doc, no }) => (
        <Link
          key={doc + no}
          href={{ pathname: `/${lang}/advisor`, query: { q: `المادة ${no.split(" ")[0]} ${doc === "law" ? "القانون" : "النظام"}` } }}
          className="flex min-h-11 items-center gap-1 font-medium text-brand underline underline-offset-4"
        >
          {doc === "law" ? t.lawShort : t.regShort} <bdi>{no}</bdi>
        </Link>
      ))}
    </p>
  );
}
