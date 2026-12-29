import type { Employee, Lang, PeriodNo } from "./types";

export const PERIODS: PeriodNo[] = [1, 2, 3, 4];
const SOON_DAYS = 14;
const DAY = 86_400_000;

export type PeriodStatus = "done" | "due" | "soon" | "scheduled";

const parse = (iso: string) => {
  const [y, m, d] = iso.split("-").map(Number);
  return new Date(Date.UTC(y, m - 1, d));
};
const toIso = (d: Date) => d.toISOString().slice(0, 10);

export function localIso(d: Date) {
  const pad = (n: number) => String(n).padStart(2, "0");
  return `${d.getFullYear()}-${pad(d.getMonth() + 1)}-${pad(d.getDate())}`;
}

/** Adds calendar months. 30 November + 3 months gives the last day of February. */
export function addMonths(iso: string, months: number) {
  const d = parse(iso);
  const day = d.getUTCDate();
  const target = new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth() + months, 1));
  const last = new Date(Date.UTC(target.getUTCFullYear(), target.getUTCMonth() + 1, 0)).getUTCDate();
  target.setUTCDate(Math.min(day, last));
  return toIso(target);
}

export const daysBetween = (from: string, to: string) =>
  Math.round((parse(to).getTime() - parse(from).getTime()) / DAY);

export const dueDate = (startDate: string, period: PeriodNo) => addMonths(startDate, period * 3);

/** Article 13: a decision is possible up to one month after the probation year. */
export const decisionDeadline = (startDate: string) => addMonths(addMonths(startDate, 12), 1);

export function periodStatus(employee: Employee, period: PeriodNo, today: string): PeriodStatus {
  if (employee.evaluations[period]) return "done";
  const left = daysBetween(today, dueDate(employee.startDate, period));
  if (left <= 0) return "due";
  return left <= SOON_DAYS ? "soon" : "scheduled";
}

export const duePeriods = (employee: Employee, today: string) =>
  PERIODS.filter((p) => periodStatus(employee, p, today) === "due");

export function formatWeekday(iso: string, lang: Lang) {
  return new Intl.DateTimeFormat(lang === "ar" ? "ar-KW" : "en-GB", { weekday: "long", timeZone: "UTC" }).format(parse(iso));
}

/** Takes YYYY-MM. */
export function formatMonth(month: string, lang: Lang) {
  return new Intl.DateTimeFormat(lang === "ar" ? "ar-KW-u-nu-latn-ca-gregory" : "en-GB", { month: "long", year: "numeric", timeZone: "UTC" }).format(parse(`${month}-01`));
}

export function formatDate(iso: string, lang: Lang) {
  return new Intl.DateTimeFormat(lang === "ar" ? "ar-KW-u-nu-latn-ca-gregory" : "en-GB", {
    day: "numeric",
    month: "long",
    year: "numeric",
    timeZone: "UTC",
  }).format(parse(iso));
}
