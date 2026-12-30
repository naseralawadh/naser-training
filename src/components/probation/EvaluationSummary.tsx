import { formatDate } from "@/lib/dates";
import { dict } from "@/lib/dict";
import type { Evaluation, Lang, PeriodNo } from "@/lib/types";
import { CRITERIA } from "./EvaluationForm";

/** A saved review that can be read but not changed. */
export function EvaluationSummary({ lang, period, evaluation }: { lang: Lang; period: PeriodNo; evaluation: Evaluation }) {
  const t = dict[lang].probation;
  const average = CRITERIA.reduce((sum, c) => sum + evaluation.scores[c], 0) / CRITERIA.length;
  const facts = [
    ...CRITERIA.map((c) => ({ label: t.criteria[c], value: `${evaluation.scores[c]} / 5` })),
    { label: t.average, value: `${average.toFixed(1)} / 5` },
    { label: t.recommendation, value: t.recommendations[evaluation.recommendation] },
  ];
  return (
    <section aria-label={t.periods[period]} className="mt-6 rounded-lg bg-paper p-4 sm:p-5">
      <h4 className="text-lg font-bold">{t.periods[period]}</h4>
      <p className="text-sm text-muted">{formatDate(evaluation.savedOn, lang)}</p>
      <dl className="mt-4 grid gap-x-8 gap-y-3 sm:grid-cols-2">
        {facts.map((fact) => (
          <div key={fact.label}>
            <dt className="text-sm text-muted">{fact.label}</dt>
            <dd className="font-medium"><bdi>{fact.value}</bdi></dd>
          </div>
        ))}
      </dl>
      {evaluation.notes && (
        <>
          <p className="mt-3 text-sm text-muted">{t.notes}</p>
          <p className="break-words whitespace-pre-line"><bdi>{evaluation.notes}</bdi></p>
        </>
      )}
    </section>
  );
}
