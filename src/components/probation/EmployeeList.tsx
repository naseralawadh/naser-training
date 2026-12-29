"use client";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { duePeriods } from "@/lib/dates";
import { dict } from "@/lib/dict";
import { reloadEmployees, useEmployeeState, useToday } from "@/lib/store";
import type { Lang } from "@/lib/types";
import { EmployeeCard } from "./EmployeeCard";

export function EmployeeList({ lang }: { lang: Lang }) {
  const state = useEmployeeState();
  const today = useToday();
  const t = dict[lang];
  if (state.status === "failed")
    return (
      <Card role="alert">
        <p>{t.probation.loadError}</p>
        <Button look="outline" className="mt-3" onClick={reloadEmployees}>{t.probation.retry}</Button>
      </Card>
    );
  if (state.status !== "ready" || !today) return <Card>{t.loading}</Card>;
  const { employees } = state;
  const sorted = [...employees].sort((a, b) => duePeriods(b, today).length - duePeriods(a, today).length);
  return (
    <div className="grid gap-4">
      {!employees.length && <Card>{t.probation.empty}</Card>}
      {sorted.map((employee) => <EmployeeCard key={employee.id} lang={lang} employee={employee} today={today} />)}
    </div>
  );
}
