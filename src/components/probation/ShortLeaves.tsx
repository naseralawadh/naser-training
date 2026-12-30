"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { dict } from "@/lib/dict";
import { byMonth, monthOf } from "@/lib/shortLeave";
import type { Employee, Lang } from "@/lib/types";
import { ShortLeaveForm } from "./ShortLeaveForm";
import { ShortLeaveMonth } from "./ShortLeaveMonth";

/** Short leaves of one employee: this month first, other months folded. */
export function ShortLeaves({ lang, employee, today }: { lang: Lang; employee: Employee; today: string }) {
  const t = dict[lang].probation.shortLeave;
  const [adding, setAdding] = useState(false);
  const thisMonth = monthOf(today);
  const months = byMonth(employee.shortLeaves);
  const current = months.find(([month]) => month === thisMonth)?.[1] ?? [];
  const others = months.filter(([month]) => month !== thisMonth);

  return (
    <section aria-label={t.title} className="mt-6 border-t border-line pt-4">
      <h4 className="mb-2 text-lg font-bold">{t.title}</h4>
      <ShortLeaveMonth lang={lang} employee={employee} today={today} month={thisMonth} leaves={current} />
      {employee.mine && (adding ? (
        <ShortLeaveForm lang={lang} employee={employee} today={today} onClose={() => setAdding(false)} />
      ) : (
        <Button look="outline" className="mt-3" onClick={() => setAdding(true)}>{t.add}</Button>
      ))}
      {others.length > 0 && (
        <details className="mt-3">
          <summary className="min-h-11 cursor-pointer py-2 font-medium text-brand">{t.otherMonths} ({others.length})</summary>
          <div className="grid gap-5">
            {others.map(([month, leaves]) => <ShortLeaveMonth key={month} lang={lang} employee={employee} today={today} month={month} leaves={leaves} />)}
          </div>
        </details>
      )}
    </section>
  );
}
