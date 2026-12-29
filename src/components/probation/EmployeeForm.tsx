"use client";

import { type FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { Field } from "@/components/ui/Field";
import { isDate } from "@/lib/day";
import { dict } from "@/lib/dict";
import { addEmployee } from "@/lib/store";
import type { Lang } from "@/lib/types";
import { StartDayInfo } from "./StartDayInfo";

type FieldName = "name" | "civilId" | "department" | "startDate";
const latinDigits = (s: string) => s.replace(/[٠-٩]/g, (d) => String(d.charCodeAt(0) - 0x660));

export function EmployeeForm({ lang }: { lang: Lang }) {
  const t = dict[lang].probation;
  const [errors, setErrors] = useState<Partial<Record<FieldName, string>>>({});
  const [startDate, setStartDate] = useState("");
  const [added, setAdded] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const value = (name: FieldName) => String(data.get(name) ?? "").trim();
    const civilId = latinDigits(value("civilId"));
    const next: typeof errors = {};
    if (!value("name")) next.name = t.errors.name;
    if (!/^\d{12}$/.test(civilId)) next.civilId = t.errors.civilId;
    if (!value("department")) next.department = t.errors.department;
    if (!isDate(value("startDate"))) next.startDate = t.errors.startDate;
    setErrors(next);
    setAdded(false);
    setFailed(false);
    const firstError = (["name", "civilId", "department", "startDate"] as const).find((name) => next[name]);
    if (firstError) {
      (form.elements.namedItem(firstError) as HTMLInputElement).focus();
      return;
    }
    setBusy(true);
    const problem = await addEmployee({ name: value("name"), civilId, department: value("department"), startDate: value("startDate") });
    setBusy(false);
    if (problem === "duplicate") {
      setErrors({ civilId: t.errors.duplicate });
      (form.elements.namedItem("civilId") as HTMLInputElement).focus();
      return;
    }
    if (problem) return setFailed(true);
    form.reset();
    setStartDate("");
    setAdded(true);
  }

  return (
    <Card>
      <h2 className="mb-4 text-xl font-bold">{t.addTitle}</h2>
      <form onSubmit={submit} noValidate className="grid gap-4">
        <Field id="name" name="name" label={t.name} error={errors.name} maxLength={80} autoComplete="off" />
        <Field id="civilId" name="civilId" label={t.civilId} hint={t.civilHint} error={errors.civilId} inputMode="numeric" maxLength={12} autoComplete="off" dir="ltr" />
        <Field id="department" name="department" label={t.department} error={errors.department} maxLength={80} autoComplete="off" />
        <Field id="startDate" name="startDate" label={t.startDate} error={errors.startDate} type="date" min="1990-01-01" max="2099-12-31" onChange={(e) => setStartDate(e.target.value)} />
        <StartDayInfo lang={lang} date={startDate} open />
        <Button type="submit" disabled={busy}>{busy ? t.saving : t.add}</Button>
        <p role="alert" className="font-medium text-danger empty:hidden">{failed ? t.saveError : ""}</p>
        <p role="status" className="font-medium text-ok empty:hidden">{added ? t.added : ""}</p>
      </form>
    </Card>
  );
}
