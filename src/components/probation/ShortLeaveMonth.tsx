import { Notice } from "@/components/ui/Notice";
import { formatMonth } from "@/lib/dates";
import { dict } from "@/lib/dict";
import { MONTHLY, approvedIn, formatMinutes, usage } from "@/lib/shortLeave";
import type { Employee, Lang, ShortLeave } from "@/lib/types";
import { ShortLeaveRow } from "./ShortLeaveRow";

interface Props {
  lang: Lang;
  employee: Employee;
  today: string;
  month: string;
  leaves: ShortLeave[];
  self: boolean;
}

/** What was used and what is left in one month, with each short leave. */
export function ShortLeaveMonth({ lang, employee, today, month, leaves, self }: Props) {
  const t = dict[lang].probation.shortLeave;
  const used = usage(approvedIn(leaves, month));
  const facts = [
    { label: t.times, used: String(used.times), limit: String(MONTHLY.times), left: String(used.timesLeft) },
    { label: t.time, used: formatMinutes(used.minutes, lang), limit: formatMinutes(MONTHLY.minutes, lang), left: formatMinutes(used.minutesLeft, lang) },
  ];
  return (
    <div>
      <p className="font-medium">{formatMonth(month, lang)}</p>
      <dl className="mt-1 flex flex-wrap gap-x-8 gap-y-2">
        {facts.map((fact) => (
          <div key={fact.label}>
            <dt className="text-sm text-muted">{fact.label}</dt>
            <dd><strong>{fact.used}</strong> {t.of} {fact.limit}</dd>
            <dd className="text-sm text-muted">{t.left}: {fact.left}</dd>
          </div>
        ))}
      </dl>
      {used.over && <Notice className="mt-3">{t.over}</Notice>}
      {leaves.length > 0 && (
        <ul className="mt-2">
          {leaves.map((leave) => <ShortLeaveRow key={leave.id} lang={lang} employee={employee} today={today} leave={leave} self={self} />)}
        </ul>
      )}
    </div>
  );
}
