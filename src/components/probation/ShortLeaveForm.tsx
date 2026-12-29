"use client";

import { type FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { Notice } from "@/components/ui/Notice";
import { isDate } from "@/lib/day";
import { dict } from "@/lib/dict";
import { MONTHLY, monthOf, usage } from "@/lib/shortLeave";
import { addShortLeave } from "@/lib/store";
import type { Employee, Lang } from "@/lib/types";

const whole = (text: string, max: number) => {
  const n = Number(text || 0);
  return Number.isInteger(n) && n >= 0 && n <= max ? n : null;
};

export function ShortLeaveForm({ lang, employee, today, onClose }: { lang: Lang; employee: Employee; today: string; onClose: () => void }) {
  const t = dict[lang].probation;
  const s = t.shortLeave;
  const [date, setDate] = useState(today);
  const [hours, setHours] = useState("");
  const [minutes, setMinutes] = useState("");
  const [reason, setReason] = useState("");
  const [errors, setErrors] = useState<{ date?: string; hours?: string }>({});
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const id = `leave-${employee.id}`;

  const h = whole(hours, 12);
  const m = whole(minutes, 59);
  const total = h === null || m === null ? 0 : h * 60 + m;
  const goodLength = total >= 1 && total <= MONTHLY.minutes;
  const goodDate = isDate(date) && date >= employee.startDate;
  const sameMonth = employee.shortLeaves.filter((leave) => monthOf(leave.date) === monthOf(date));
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
    const problem = await addShortLeave(employee.id, { date, minutes: total, reason: reason.trim() });
    setBusy(false);
    if (problem) return setFailed(true);
    onClose();
  }

  return (
    <form onSubmit={submit} noValidate aria-label={s.add} className="mt-4 grid gap-4 rounded-lg bg-paper p-4">
      <div className="grid gap-4 sm:grid-cols-3">
        <Field id={`${id}-date`} label={s.date} error={errors.date} type="date" min={employee.startDate} max="2099-12-31" value={date} onChange={(e) => setDate(e.target.value)} />
        <Field id={`${id}-hours`} label={s.hours} error={errors.hours} type="number" inputMode="numeric" min={0} max={12} step={1} value={hours} onChange={(e) => setHours(e.target.value)} />
        <Field id={`${id}-minutes`} label={s.minutes} type="number" inputMode="numeric" min={0} max={59} step={1} value={minutes} onChange={(e) => setMinutes(e.target.value)} />
      </div>
      <Field id={`${id}-reason`} label={s.reason} hint={s.reasonHint} maxLength={200} autoComplete="off" value={reason} onChange={(e) => setReason(e.target.value)} />
      <div role="status" className="empty:hidden">{willBeOver && <Notice>{s.willBeOver}</Notice>}</div>
      <p role="alert" className="font-medium text-danger empty:hidden">{failed ? t.saveError : ""}</p>
      <div className="flex flex-wrap gap-2">
        <Button type="submit" disabled={busy}>{busy ? t.saving : s.save}</Button>
        <Button look="quiet" onClick={onClose}>{t.cancel}</Button>
      </div>
    </form>
  );
}
