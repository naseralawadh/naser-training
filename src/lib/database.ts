import { supabase } from "./supabase";
import type { Employee, Evaluation, NewEmployee, NewShortLeave, PeriodNo, Profile, SaveProblem, ShortLeave } from "./types";

const CRITERIA = ["quality", "learning", "attendance", "teamwork", "conduct"] as const;
const EMPLOYEE = "id, name, civil_id, department, start_date";
const EVALUATION = "employee_id, period, quality, learning, attendance, teamwork, conduct, recommendation, notes, saved_on";
const SHORT_LEAVE = "id, leave_date, minutes, reason";

type EvaluationRow = Record<(typeof CRITERIA)[number], number> & {
  period: PeriodNo;
  recommendation: Evaluation["recommendation"];
  notes: string | null;
  saved_on: string;
};
interface ShortLeaveRow {
  id: number;
  leave_date: string;
  minutes: number;
  reason: string | null;
}
interface EmployeeRow {
  id: number;
  name: string;
  civil_id: string;
  department: string;
  start_date: string;
  evaluations?: EvaluationRow[];
  short_leaves?: ShortLeaveRow[];
}

const both = (text: string) => ({ ar: text, en: text });

const toShortLeave = (row: ShortLeaveRow): ShortLeave => ({
  id: String(row.id),
  date: row.leave_date,
  minutes: row.minutes,
  reason: row.reason ?? "",
});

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
  shortLeaves: (row.short_leaves ?? []).map(toShortLeave),
});

/** The tables check every value, so a refused row means bad or repeated data. */
const problem = (error: { code?: string } | null): SaveProblem | null =>
  !error ? null : error.code === "23505" ? "duplicate" : "failed";

/** The database returns only the signed-in account's employees. */
export async function listEmployees(): Promise<Employee[]> {
  const { data, error } = await supabase()
    .from("employees")
    .select(`${EMPLOYEE}, evaluations (${EVALUATION}), short_leaves (${SHORT_LEAVE})`)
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

export async function insertShortLeave(employeeId: string, leave: NewShortLeave) {
  const { data, error } = await supabase()
    .from("short_leaves")
    .insert({ employee_id: employeeId, leave_date: leave.date, minutes: leave.minutes, reason: leave.reason || null })
    .select(SHORT_LEAVE)
    .single();
  return error ? { problem: problem(error), leave: null } : { problem: null, leave: toShortLeave(data as ShortLeaveRow) };
}

/** Unlike employees, a short leave entered by mistake is deleted for good. */
export async function deleteShortLeave(id: string) {
  const { error } = await supabase().from("short_leaves").delete().eq("id", id);
  return problem(error);
}

/** Null when this account has not filled in its profile yet. */
export async function getProfile(): Promise<Profile | null> {
  const { data, error } = await supabase().from("profiles").select("name, department, birth_date, phone").maybeSingle();
  if (error) throw new Error(`Database error ${error.code}`);
  return data && { name: data.name, department: data.department, birthDate: data.birth_date, phone: data.phone };
}

export async function insertProfile(profile: Profile) {
  const { error } = await supabase()
    .from("profiles")
    .insert({ name: profile.name, department: profile.department, birth_date: profile.birthDate, phone: profile.phone });
  return problem(error);
}

/** Deletes the signed-in account and everything it owns, for good. */
export async function deleteMyAccount() {
  const { error } = await supabase().rpc("delete_my_account");
  return problem(error);
}
