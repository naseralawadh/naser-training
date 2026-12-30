"use client";

import { type FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Field } from "@/components/ui/Field";
import { dict } from "@/lib/dict";
import { linkAccount } from "@/lib/store";
import type { Employee, Lang } from "@/lib/types";

/** The email the employee signs in with, so they can ask for short leave. */
export function EmployeeAccount({ lang, employee }: { lang: Lang; employee: Employee }) {
  const t = dict[lang].probation;
  const a = t.account;
  const [editing, setEditing] = useState(false);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const email = String(new FormData(event.currentTarget).get("email") ?? "").trim().toLowerCase();
    if (email && !/^\S+@\S+\.\S+$/.test(email)) return setError(dict[lang].account.errors.emailMissing);
    setError("");
    setBusy(true);
    const problem = await linkAccount(employee.id, email);
    setBusy(false);
    if (problem) return setError(problem === "duplicate" ? a.duplicate : t.saveError);
    setEditing(false);
  }

  if (!editing)
    return (
      <div className="mt-3 flex flex-wrap items-center justify-between gap-x-3">
        <p className="min-w-0"><span className="text-muted">{a.label}:</span> {employee.email ? <bdi dir="ltr" className="break-all">{employee.email}</bdi> : a.none}</p>
        <Button look="quiet" aria-label={`${a.label}: ${employee.name[lang]}`} onClick={() => setEditing(true)}>{employee.email ? t.edit : a.link}</Button>
      </div>
    );

  return (
    <form onSubmit={submit} noValidate className="mt-3 grid gap-3 rounded-lg bg-paper p-4">
      <Field id={`account-${employee.id}`} name="email" type="email" label={a.label} hint={a.hint} error={error} defaultValue={employee.email} maxLength={254} autoComplete="off" dir="ltr" />
      <div className="flex flex-wrap gap-2">
        <Button type="submit" disabled={busy}>{busy ? t.saving : a.save}</Button>
        <Button look="quiet" onClick={() => { setError(""); setEditing(false); }}>{t.cancel}</Button>
      </div>
    </form>
  );
}
