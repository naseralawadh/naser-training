import { ArticleResult } from "@/components/advisor/ArticleResult";
import { Notice } from "@/components/ui/Notice";
import { dict } from "@/lib/dict";
import type { CaseReport, Lang } from "@/lib/types";
import { CaseFindingCard } from "./CaseFindingCard";

export function CaseResults({ lang, report }: { lang: Lang; report: CaseReport }) {
  const t = dict[lang].cases;
  const { findings, related } = report;
  if (!findings.length && !related.length) return null;
  return (
    <section className="grid min-w-0 gap-4">
      <h2 className="text-2xl font-bold">{findings.length ? t.resultTitle : t.related}</h2>
      {findings.length > 0 && <Notice>{t.caution}</Notice>}
      {findings.map((finding) => <CaseFindingCard key={finding.id} lang={lang} finding={finding} />)}
      {related.map((article) => <ArticleResult key={article.doc + article.no} lang={lang} article={article} />)}
    </section>
  );
}
