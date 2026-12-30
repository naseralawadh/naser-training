"use client";

import { type FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { ChoiceGroup } from "@/components/ui/ChoiceGroup";
import { Field } from "@/components/ui/Field";
import { Notice } from "@/components/ui/Notice";
import { signIn } from "@/lib/auth";
import { dict } from "@/lib/dict";
import { focusFirstError } from "@/lib/focus";
import { type ProfileErrors, readProfile } from "@/lib/profile";
import { createAccount } from "@/lib/store";
import type { Lang } from "@/lib/types";
import { ProfileFields } from "./ProfileFields";

type Mode = "signIn" | "signUp";
type Errors = ProfileErrors & { email?: string; password?: string; form?: string };

export function SignInForm({ lang }: { lang: Lang }) {
  const t = dict[lang].account;
  const [mode, setMode] = useState<Mode>("signIn");
  const [errors, setErrors] = useState<Errors>({});
  const [busy, setBusy] = useState(false);
  const [checkEmail, setCheckEmail] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const data = new FormData(form);
    const email = String(data.get("email") ?? "").trim();
    const password = String(data.get("password") ?? "");
    const { profile, errors: profileErrors } = readProfile(data);
    const next: Errors = mode === "signUp" ? { ...profileErrors } : {};
    if (!/^\S+@\S+\.\S+$/.test(email)) next.email = t.errors.emailMissing;
    if (!password) next.password = t.errors.passwordMissing;
    else if (mode === "signUp" && password.length < 8) next.password = t.errors.weakPassword;
    setErrors(next);
    setCheckEmail(false);
    if (focusFirstError(form, next)) return;
    setBusy(true);
    try {
      const result = await (mode === "signIn" ? signIn(email, password) : createAccount(email, password, profile));
      if (result.problem) setErrors({ form: t.errors[result.problem] });
      if (result.checkEmail) {
        setCheckEmail(true);
        setMode("signIn");
      }
    } catch {
      setErrors({ form: t.errors.failed });
    }
    setBusy(false);
  }

  function choose(value: Mode) {
    setMode(value);
    setErrors({});
    setCheckEmail(false);
  }

  const credentials = (
    <>
      <Field id="email" name="email" type="email" label={t.email} error={errors.email} autoComplete="email" maxLength={254} dir="ltr" />
      <Field
        id="password"
        name="password"
        type="password"
        label={t.password}
        hint={mode === "signUp" ? t.passwordHint : undefined}
        error={errors.password}
        autoComplete={mode === "signIn" ? "current-password" : "new-password"}
        maxLength={72}
        dir="ltr"
      />
    </>
  );

  return (
    <Card className="mx-auto w-full max-w-md">
      <h2 className="text-xl font-bold">{t[mode]}</h2>
      <p className="mt-1 mb-4 text-muted">{t.lead}</p>
      <form method="post" onSubmit={submit} noValidate className="grid gap-4">
        <ChoiceGroup
          name="account-mode"
          label={t.mode}
          hideLabel
          options={[{ value: "signIn", label: t.signIn }, { value: "signUp", label: t.signUp }]}
          value={mode}
          onChange={choose}
        />
        <div role="status" className="empty:hidden">{checkEmail && <Notice>{t.checkEmail}</Notice>}</div>
        {mode === "signIn" ? credentials : <ProfileFields lang={lang} errors={errors}>{credentials}</ProfileFields>}
        <p role="alert" className="font-medium text-danger empty:hidden">{errors.form}</p>
        <Button type="submit" disabled={busy}>{busy ? t.working : t[mode]}</Button>
      </form>
    </Card>
  );
}
