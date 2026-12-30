"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { ChoiceGroup } from "@/components/ui/ChoiceGroup";
import { inputLook } from "@/components/ui/Field";
import { dict } from "@/lib/dict";
import { saveEvaluation } from "@/lib/store";
import type { Employee, Lang, PeriodNo, Recommendation } from "@/lib/types";

export const CRITERIA = ["quality", "learning", "attendance", "teamwork", "conduct"] as const;
const SCORES = ["1", "2", "3", "4", "5"].map((value) => ({ value, label: value }));
const RECOMMENDATIONS: Recommendation[] = ["continue", "improve", "unfit"];

interface Props {
  lang: Lang;
  employee: Employee;
  period: PeriodNo;
  today: string;
  onClose: () => void;
}

export function EvaluationForm({ lang, employee, period, today, onClose }: Props) {
  const t = dict[lang].probation;
  const saved = employee.evaluations[period];
  const [scores, setScores] = useState<Record<string, number>>(saved?.scores ?? {});
  const [recommendation, setRecommendation] = useState<Recommendation>(saved?.recommendation ?? "continue");
  const [notes, setNotes] = useState(saved?.notes ?? "");
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const values = CRITERIA.map((c) => scores[c]).filter(Boolean);
  const complete = values.length === CRITERIA.length;
  const id = `${employee.id}-${period}`;

  async function save() {
    if (!complete) return setError(t.missingScores);
    setError("");
    setBusy(true);
    const problem = await saveEvaluation(employee.id, period, { scores, recommendation, notes: notes.trim(), savedOn: today });
    setBusy(false);
    if (problem) return setError(t.saveError);
    onClose();
  }

  return (
    <section aria-label={t.periods[period]} className="mt-6 grid gap-5 rounded-lg bg-paper p-4 sm:p-5">
      <div>
        <h4 className="text-lg font-bold">{t.periods[period]}</h4>
        <p className="text-sm text-muted">{t.criteriaNote}</p>
      </div>
      <div className="grid gap-4 md:grid-cols-2">
        {CRITERIA.map((criterion) => (
          <ChoiceGroup
            key={criterion}
            name={`${id}-${criterion}`}
            label={t.criteria[criterion]}
            options={SCORES}
            value={scores[criterion] ? String(scores[criterion]) : null}
            onChange={(value) => {
              setScores({ ...scores, [criterion]: Number(value) });
              setError("");
            }}
          />
        ))}
        {complete && (
          <p className="self-end text-lg">
            {t.average}: <strong>{(values.reduce((a, b) => a + b, 0) / values.length).toFixed(1)}</strong> / 5
          </p>
        )}
      </div>
      <ChoiceGroup
        name={`${id}-recommendation`}
        label={t.recommendation}
        options={RECOMMENDATIONS.map((value) => ({ value, label: t.recommendations[value] }))}
        value={recommendation}
        onChange={setRecommendation}
      />
      <div>
        <label htmlFor={`${id}-notes`} className="mb-1 block font-medium">{t.notes}</label>
        <textarea id={`${id}-notes`} rows={3} maxLength={1000} className={inputLook} value={notes} onChange={(e) => setNotes(e.target.value)} />
      </div>
      <p role="alert" className="font-medium text-danger empty:hidden">{error}</p>
      <div className="flex flex-wrap gap-2">
        <Button onClick={save} disabled={busy}>{busy ? t.saving : t.save}</Button>
        <Button look="quiet" onClick={onClose}>{t.cancel}</Button>
      </div>
    </section>
  );
}
