"use client";

import { Card } from "@/components/ui/Card";
import { duePeriods } from "@/lib/dates";
import { dict } from "@/lib/dict";
import { useToday } from "@/lib/store";
import type { Employee, Lang } from "@/lib/types";
import { EmployeeCard } from "./EmployeeCard";

export function EmployeeList({ lang, employees, empty }: { lang: Lang; employees: Employee[]; empty: string }) {
  const today = useToday();
  const t = dict[lang];
  if (!today) return <Card>{t.loading}</Card>;
  const sorted = [...employees].sort((a, b) => duePeriods(b, today).length - duePeriods(a, today).length);
  return (
    <div className="grid gap-4">
      {!employees.length && <Card>{empty}</Card>}
      {sorted.map((employee) => <EmployeeCard key={employee.id} lang={lang} employee={employee} today={today} />)}
    </div>
  );
}
