"use client";

import { duePeriods } from "@/lib/dates";
import { dict } from "@/lib/dict";
import { useEmployees, useToday } from "@/lib/store";
import type { Lang } from "@/lib/types";

export function LiveSummary({ lang }: { lang: Lang }) {
  const employees = useEmployees();
  const today = useToday();
  const t = dict[lang].home;
  const due = employees && today ? employees.reduce((n, e) => n + duePeriods(e, today).length, 0) : "–";
  const items = [
    { label: t.due, value: due },
    { label: t.tracked, value: employees?.length ?? "–" },
  ];
  return (
    <dl className="flex flex-wrap gap-x-10 gap-y-3">
      {items.map((item) => (
        <div key={item.label} className="flex items-baseline gap-3">
          <dt className="order-2 text-muted">{item.label}</dt>
          <dd className="text-3xl font-bold text-brand">{item.value}</dd>
        </div>
      ))}
    </dl>
  );
}
