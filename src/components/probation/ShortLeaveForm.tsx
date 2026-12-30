"use client";

import { type FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { Notice } from "@/components/ui/Notice";
import { formatDate } from "@/lib/dates";
import { isDate } from "@/lib/day";
import { dict } from "@/lib/dict";
import { MONTHLY, approvedIn, monthOf, usage } from "@/lib/shortLeave";
import { addShortLeave, editShortLeave } from "@/lib/store";
import type { Employee, Lang, ShortLeave } from "@/lib/types";

interface Props {
  lang: Lang;
  employee: Employee;
  today: string;
  /** The short leave to edit. Leave it out to record a new one. */
  leave?: ShortLeave;
  /** True when the employee sends this as a request. */
  asRequest?: boolean;
  onClose: () => void;
}

const whole = (text: string, max: number) => {
  const n = Number(text || 0);
  return Number.isInteger(n) && n >= 0 && n <= max ? n : null;
};

export function ShortLeaveForm({ lang, employee, today, leave, asRequest = false, onClose }: Props) {
  const t = dict[lang].probation;
  const s = t.shortLeave;
  const [date, setDate] = useState(leave?.date ?? today);
  const [hours, setHours] = useState(leave ? String(Math.floor(leave.minutes / 60)) : "");
  const [minutes, setMinutes] = useState(leave ? String(leave.minutes % 60) : "");
  const [reason, setReason] = useState(leave?.reason ?? "");
  const [errors, setErrors] = useState<{ date?: string; hours?: string }>({});
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const id = leave ? `edit-leave-${leave.id}` : `leave-${employee.id}`;

  const h = whole(hours, 12);
  const m = whole(minutes, 59);
  const total = h === null || m === null ? 0 : h * 60 + m;
  const goodLength = total >= 1 && total <= MONTHLY.minutes;
  const goodDate = isDate(date) && date >= employee.startDate;
  const sameMonth = approvedIn(employee.shortLeaves, monthOf(date)).filter((other) => other.id !== leave?.id);
  const willBeOver = goodDate && goodLength && usage([...sameMonth, { minutes: total }]).over;

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    setFailed(false);
    setErrors({ date: goodDate ? undefined : s.errors.date, hours: goodLength ? undefined : s.errors.length });
    if (!goodDate || !goodLength) {
      document.getElementById(`${id}-${goodDate ? "hours" : "date"}`)?.focus();
      return;
    }
    setBusy(true);
    const entry = { date, minutes: total, reason: reason.trim() };
    const problem = await (leave ? editShortLeave(employee.id, leave.id, entry) : addShortLeave(employee.id, entry, asRequest));
    setBusy(false);
    if (problem) return setFailed(true);
    onClose();
  }

  return (
    <form onSubmit={submit} noValidate aria-label={leave ? `${s.edit} ${formatDate(leave.date, lang)}` : asRequest ? s.request : s.add} className="mt-4 grid gap-4 rounded-lg bg-paper p-4">
      <div className="grid gap-4 sm:grid-cols-3">
        <Field id={`${id}-date`} label={s.date} error={errors.date} type="date" min={employee.startDate} max="2099-12-31" value={date} onChange={(e) => setDate(e.target.value)} />
        <Field id={`${id}-hours`} label={s.hours} error={errors.hours} type="number" inputMode="numeric" min={0} max={12} step={1} value={hours} onChange={(e) => setHours(e.target.value)} />
        <Field id={`${id}-minutes`} label={s.minutes} type="number" inputMode="numeric" min={0} max={59} step={1} value={minutes} onChange={(e) => setMinutes(e.target.value)} />
      </div>
      <Field id={`${id}-reason`} label={s.reason} hint={s.reasonHint} maxLength={200} autoComplete="off" value={reason} onChange={(e) => setReason(e.target.value)} />
      <div role="status" className="empty:hidden">{willBeOver && <Notice>{asRequest ? s.requestOver : s.willBeOver}</Notice>}</div>
      <p role="alert" className="font-medium text-danger empty:hidden">{failed ? t.saveError : ""}</p>
      <div className="flex flex-wrap gap-2">
        <Button type="submit" disabled={busy}>{busy ? t.saving : asRequest ? s.send : s.save}</Button>
        <Button look="quiet" onClick={onClose}>{t.cancel}</Button>
      </div>
    </form>
  );
}
