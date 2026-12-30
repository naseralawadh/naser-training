"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Notice } from "@/components/ui/Notice";
import { formatDate } from "@/lib/dates";
import { dict } from "@/lib/dict";
import { approvedIn, formatMinutes, monthOf, usage } from "@/lib/shortLeave";
import { decideLeave } from "@/lib/store";
import type { Employee, Lang, ShortLeave } from "@/lib/types";

export function LeaveRequest({ lang, employee, leave }: { lang: Lang; employee: Employee; leave: ShortLeave }) {
  const t = dict[lang].probation;
  const s = t.shortLeave;
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  const name = employee.name[lang];
  const over = usage([...approvedIn(employee.shortLeaves, monthOf(leave.date)), leave]).over;

  async function decide(approve: boolean) {
    setBusy(true);
    setFailed(false);
    const problem = await decideLeave(employee.id, leave.id, approve);
    setBusy(false);
    if (problem) setFailed(true);
  }

  return (
    <li className="border-t border-line py-3">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="min-w-0 break-words">
          <strong className="block font-semibold"><bdi>{name}</bdi></strong>
          {formatDate(leave.date, lang)} · {formatMinutes(leave.minutes, lang)}
          {leave.reason && <span className="block text-sm text-muted"><bdi>{leave.reason}</bdi></span>}
        </p>
        <div className="flex flex-wrap gap-2">
          <Button disabled={busy} aria-label={`${s.approve}: ${name}`} onClick={() => decide(true)}>{s.approve}</Button>
          <Button look="outline" disabled={busy} aria-label={`${s.reject}: ${name}`} onClick={() => decide(false)}>{s.reject}</Button>
        </div>
      </div>
      {over && <Notice className="mt-3">{s.requestOver}</Notice>}
      <p role="alert" className="mt-2 font-medium text-danger empty:hidden">{failed ? s.decideError : ""}</p>
    </li>
  );
}
