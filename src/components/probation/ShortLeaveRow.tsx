"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { formatDate } from "@/lib/dates";
import { dict } from "@/lib/dict";
import { formatMinutes } from "@/lib/shortLeave";
import { removeShortLeave } from "@/lib/store";
import type { Employee, Lang, ShortLeave } from "@/lib/types";
import { LeaveStatus } from "./LeaveStatus";
import { ShortLeaveForm } from "./ShortLeaveForm";

interface Props {
  lang: Lang;
  employee: Employee;
  today: string;
  leave: ShortLeave;
  self: boolean;
}

export function ShortLeaveRow({ lang, employee, today, leave, self }: Props) {
  const t = dict[lang].probation;
  const [editing, setEditing] = useState(false);
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);
  // Employees can only cancel a request that has no answer yet.
  const canRemove = self ? leave.status === "pending" : employee.mine;
  const date = formatDate(leave.date, lang);

  async function remove() {
    setBusy(true);
    setFailed(false);
    const problem = await removeShortLeave(employee.id, leave.id);
    setBusy(false);
    if (problem) setFailed(true);
  }

  if (editing)
    return (
      <li className="border-t border-line pb-3">
        <ShortLeaveForm lang={lang} employee={employee} today={today} leave={leave} onClose={() => setEditing(false)} />
      </li>
    );

  return (
    <li className="border-t border-line py-1">
      <div className="flex flex-wrap items-center justify-between gap-x-3">
        <p className="min-w-0 py-1 break-words">
          {date} · <strong className="font-semibold">{formatMinutes(leave.minutes, lang)}</strong>
          {(self || leave.status !== "approved") && <> <LeaveStatus lang={lang} status={leave.status} /></>}
          {leave.reason && <span className="block text-sm text-muted"><bdi>{leave.reason}</bdi></span>}
        </p>
        {canRemove && <div className="flex flex-wrap gap-2">
          {confirming ? (
            <>
              <Button look="danger" disabled={busy} onClick={remove}>{self ? t.shortLeave.confirmCancel : t.confirmRemove}</Button>
              <Button look="quiet" onClick={() => setConfirming(false)}>{self ? t.shortLeave.keep : t.cancel}</Button>
            </>
          ) : (
            <>
              {!self && leave.status === "approved" && <Button look="quiet" aria-label={`${t.shortLeave.edit} ${date}`} onClick={() => setEditing(true)}>{t.edit}</Button>}
              <Button look="quiet" aria-label={`${self ? t.shortLeave.cancelRequest : t.shortLeave.remove} ${date}`} onClick={() => setConfirming(true)}>{self ? t.shortLeave.cancelRequest : t.remove}</Button>
            </>
          )}
        </div>}
      </div>
      <p role="alert" className="font-medium text-danger empty:hidden">{failed ? t.saveError : ""}</p>
    </li>
  );
}
