import { formatWeekday } from "@/lib/dates";
import { isDate } from "@/lib/day";
import { dict } from "@/lib/dict";
import type { Lang } from "@/lib/types";

/** The weekday the employee starts on. Shows nothing until the date is complete. */
export function StartWeekday({ lang, date }: { lang: Lang; date: string }) {
  if (!isDate(date)) return null;
  return (
    <p role="status" className="rounded-lg bg-paper px-3 py-2">
      <span className="text-muted">{dict[lang].probation.weekday}: </span>
      <strong className="font-semibold">{formatWeekday(date, lang)}</strong>
    </p>
  );
}
