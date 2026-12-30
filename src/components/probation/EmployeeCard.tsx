"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { PERIODS, decisionDeadline, dueDate, formatDate, periodStatus } from "@/lib/dates";
import { dict } from "@/lib/dict";
import { downloadCalendar } from "@/lib/ics";
import { removeEmployee } from "@/lib/store";
import type { Employee, Lang, PeriodNo } from "@/lib/types";
import { EmployeeAccount } from "./EmployeeAccount";
import { EvaluationForm } from "./EvaluationForm";
import { EvaluationSummary } from "./EvaluationSummary";
import { PeriodStep } from "./PeriodStep";
import { ShortLeaves } from "./ShortLeaves";
import { StartWeekday } from "./StartWeekday";

export function EmployeeCard({ lang, employee, today }: { lang: Lang; employee: Employee; today: string }) {
  const t = dict[lang].probation;
  const [open, setOpen] = useState<PeriodNo | null>(null);
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const review = !employee.mine && open ? employee.evaluations[open] : undefined;
  const facts = [
    { label: t.civilId, value: <bdi dir="ltr">{employee.civilId}</bdi> },
    { label: t.started, value: formatDate(employee.startDate, lang) },
    { label: t.deadline, value: formatDate(decisionDeadline(employee.startDate), lang) },
  ];

  async function remove() {
    setBusy(true);
    setFailed(false);
    const problem = await removeEmployee(employee.id);
    setBusy(false);
    if (problem) setFailed(true);
  }

  return (
    <Card>
      <h3 className="text-xl font-bold break-words"><bdi>{employee.name[lang]}</bdi></h3>
      <p className="break-words text-muted"><bdi>{employee.department[lang]}</bdi></p>
      <dl className="mt-3 flex flex-wrap gap-x-8 gap-y-2">
        {facts.map((fact) => (
          <div key={fact.label}>
            <dt className="text-sm text-muted">{fact.label}</dt>
            <dd className="font-medium">{fact.value}</dd>
          </div>
        ))}
      </dl>
      <div className="mt-3">
        <StartWeekday lang={lang} date={employee.startDate} />
      </div>
      {employee.mine && <EmployeeAccount lang={lang} employee={employee} />}
      <ol className="mt-5 grid grid-cols-2 gap-x-3 gap-y-5 md:grid-cols-4">
        {PERIODS.map((period) => (
          <PeriodStep
            key={period}
            lang={lang}
            period={period}
            status={periodStatus(employee, period, today)}
            due={dueDate(employee.startDate, period)}
            open={open === period}
            readOnly={!employee.mine}
            onOpen={() => setOpen(open === period ? null : period)}
          />
        ))}
      </ol>
      {open && employee.mine && <EvaluationForm key={open} lang={lang} employee={employee} period={open} today={today} onClose={() => setOpen(null)} />}
      {review && open && <EvaluationSummary lang={lang} period={open} evaluation={review} />}
      <ShortLeaves lang={lang} employee={employee} today={today} />
      <div className="mt-5 flex flex-wrap gap-2 border-t border-line pt-4">
        <Button look="outline" onClick={() => downloadCalendar(employee, lang)}>{t.calendar}</Button>
        {employee.mine && (confirming ? (
          <>
            <Button look="danger" disabled={busy} onClick={remove}>{t.confirmRemove}</Button>
            <Button look="quiet" onClick={() => setConfirming(false)}>{t.cancel}</Button>
          </>
        ) : (
          <Button look="quiet" onClick={() => setConfirming(true)}>{t.removeEmployee}</Button>
        ))}
      </div>
      <p role="alert" className="mt-2 font-medium text-danger empty:hidden">{failed ? t.saveError : ""}</p>
    </Card>
  );
}
