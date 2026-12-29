import Link from "next/link";
import { updates } from "@/data/updates";
import { dict } from "@/lib/dict";
import type { Lang } from "@/lib/types";
import { SourceLink } from "@/components/ui/SourceLink";
import { UpdateNote } from "./UpdateNote";

const PROPOSALS = "https://www.kuna.net.kw/ArticleDetails.aspx?id=3271130&language=ar";

export function LatestChanges({ lang }: { lang: Lang }) {
  const t = dict[lang].sources;
  return (
    <section>
      <h2 className="mb-4 text-2xl font-bold">{t.changesTitle}</h2>
      <ul className="grid gap-6 md:grid-cols-2">
        {updates.map((update) => (
          <li key={update.doc + update.no} className="min-w-0">
            <div className="mb-2 flex flex-wrap items-center justify-between gap-x-4">
              <h3 className="font-bold">{update.doc === "reg" ? t.regArticle : t.lawArticle} <bdi>{update.no}</bdi></h3>
              <Link
                href={{ pathname: `/${lang}/advisor`, query: { q: `المادة ${update.no} ${update.doc === "law" ? "القانون" : "النظام"}` } }}
                className="flex min-h-11 items-center font-medium text-brand underline underline-offset-4"
              >
                {t.openArticle}
              </Link>
            </div>
            <UpdateNote lang={lang} update={update} />
          </li>
        ))}
      </ul>
      <p className="mt-6 max-w-3xl">{t.pending} <SourceLink href={PROPOSALS}>{t.readSource}</SourceLink></p>
    </section>
  );
}
