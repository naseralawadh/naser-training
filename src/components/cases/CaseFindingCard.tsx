import { ArticleResult } from "@/components/advisor/ArticleResult";
import { DocumentResult } from "@/components/advisor/DocumentResult";
import { Card } from "@/components/ui/Card";
import { dict } from "@/lib/dict";
import type { CaseFinding, Lang } from "@/lib/types";

const tones = {
  ok: "bg-ok-soft text-ok",
  gold: "bg-gold-soft text-gold-ink",
  danger: "bg-danger-soft text-danger",
};

export function CaseFindingCard({ lang, finding }: { lang: Lang; finding: CaseFinding }) {
  const t = dict[lang].cases;
  const { outcome, articles, documents } = finding;
  const names = dict[lang].onboarding;
  const cited = articles.map((a) => `${a.doc === "law" ? names.lawShort : names.regShort} ${a.no}`);
  return (
    <Card>
      <h3 className="text-lg font-bold">{finding.title}</h3>
      {outcome && (
        <div className={`mt-3 rounded-lg p-3 ${tones[outcome.tone]}`}>
          <p className="text-sm font-bold">{t.onCase}</p>
          <p>{outcome.text}</p>
        </div>
      )}
      <p className="mt-3 text-sm text-muted">{t.ruleLabel}</p>
      <p>{finding.rule}</p>
      <details className="mt-3">
        <summary className="min-h-11 cursor-pointer py-2 font-medium text-brand">
          {t.texts}
          <span className="block text-sm font-normal text-muted">
            {[...cited, documents.length ? `${t.documents}: ${documents.length}` : ""].filter(Boolean).join(" · ")}
          </span>
        </summary>
        <div className="mt-2 grid gap-3">
          {articles.map((article) => <ArticleResult key={article.doc + article.no} lang={lang} article={article} />)}
          {documents.length > 0 && (
            <ul className="divide-y divide-line">
              {documents.map((d) => <DocumentResult key={d.id} lang={lang} document={d} />)}
            </ul>
          )}
        </div>
      </details>
    </Card>
  );
}
