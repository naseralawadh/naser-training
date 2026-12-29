import { supabase } from "./supabase";
import type { Employee, Evaluation, NewEmployee, PeriodNo, SaveProblem } from "./types";

const CRITERIA = ["quality", "learning", "attendance", "teamwork", "conduct"] as const;
const EMPLOYEE = "id, name, civil_id, department, start_date";
const EVALUATION = "employee_id, period, quality, learning, attendance, teamwork, conduct, recommendation, notes, saved_on";

type EvaluationRow = Record<(typeof CRITERIA)[number], number> & {
  period: PeriodNo;
  recommendation: Evaluation["recommendation"];
  notes: string | null;
  saved_on: string;
};
interface EmployeeRow {
  id: number;
  name: string;
  civil_id: string;
  department: string;
  start_date: string;
  evaluations?: EvaluationRow[];
}

const both = (text: string) => ({ ar: text, en: text });

const toEmployee = (row: EmployeeRow): Employee => ({
  id: String(row.id),
  name: both(row.name),
  civilId: row.civil_id,
  department: both(row.department),
  startDate: row.start_date,
  evaluations: Object.fromEntries(
    (row.evaluations ?? []).map((e) => [
      e.period,
      {
        scores: Object.fromEntries(CRITERIA.map((c) => [c, e[c]])),
        recommendation: e.recommendation,
        notes: e.notes ?? "",
        savedOn: e.saved_on,
      },
    ]),
  ),
});

/** The tables check every value, so a refused row means bad or repeated data. */
const problem = (error: { code?: string } | null): SaveProblem | null =>
  !error ? null : error.code === "23505" ? "duplicate" : "failed";

/** The database returns only the signed-in account's employees. */
export async function listEmployees(): Promise<Employee[]> {
  const { data, error } = await supabase()
    .from("employees")
    .select(`${EMPLOYEE}, evaluations (${EVALUATION})`)
    .is("hidden_at", null)
    .order("id", { ascending: false });
  if (error) throw new Error(`Database error ${error.code}`);
  return (data as EmployeeRow[]).map(toEmployee);
}

export async function insertEmployee(employee: NewEmployee) {
  const { data, error } = await supabase()
    .from("employees")
    .insert({ name: employee.name, civil_id: employee.civilId, department: employee.department, start_date: employee.startDate })
    .select(EMPLOYEE)
    .single();
  return error ? { problem: problem(error), employee: null } : { problem: null, employee: toEmployee(data as EmployeeRow) };
}

/** Deleting in the app hides the employee. The record and its reviews stay. */
export async function hideEmployee(id: string) {
  const { error } = await supabase().from("employees").update({ hidden_at: new Date().toISOString() }).eq("id", id).is("hidden_at", null);
  return problem(error);
}

/** One review for each employee and period. A new one replaces the old one. */
export async function upsertEvaluation(id: string, period: PeriodNo, evaluation: Evaluation) {
  const { error } = await supabase().from("evaluations").upsert(
    {
      ...Object.fromEntries(CRITERIA.map((c) => [c, evaluation.scores[c]])),
      employee_id: id,
      period,
      recommendation: evaluation.recommendation,
      notes: evaluation.notes || null,
      saved_on: evaluation.savedOn,
    },
    { onConflict: "employee_id,period" },
  );
  return problem(error);
}
