import { dict } from "@/lib/dict";
import type { Employee, Lang } from "@/lib/types";
import { EmployeeList } from "./EmployeeList";

/** For managers: employees that other accounts added. They can be read, not changed. */
export function OtherEmployees({ lang, employees }: { lang: Lang; employees: Employee[] }) {
  const t = dict[lang].probation;
  return (
    <section className="mt-10">
      <h2 className="text-2xl font-bold">{t.othersTitle}</h2>
      <p className="mt-1 mb-4 text-muted">{t.othersLead}</p>
      <EmployeeList lang={lang} employees={employees} empty={t.othersEmpty} />
    </section>
  );
}
