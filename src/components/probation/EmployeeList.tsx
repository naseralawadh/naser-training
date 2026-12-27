"use client";

import { Card } from "@/components/ui/Card";
import { duePeriods } from "@/lib/dates";
import { dict } from "@/lib/dict";
import { useEmployees, useToday } from "@/lib/store";
import type { Lang } from "@/lib/types";
import { EmployeeCard } from "./EmployeeCard";

export function EmployeeList({ lang }: { lang: Lang }) {
  const employees = useEmployees();
  const today = useToday();
  const t = dict[lang];
  if (!employees || !today) return <Card>{t.loading}</Card>;
  if (!employees.length) return <Card>{t.probation.empty}</Card>;
  const sorted = [...employees].sort((a, b) => duePeriods(b, today).length - duePeriods(a, today).length);
  return (
    <div className="grid gap-4">
      {sorted.map((employee) => <EmployeeCard key={employee.id} lang={lang} employee={employee} today={today} />)}
    </div>
  );
}
