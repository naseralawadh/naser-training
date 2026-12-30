"use client";

import { type FormEvent, useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { dict } from "@/lib/dict";
import { focusFirstError } from "@/lib/focus";
import { type ProfileErrors, readProfile } from "@/lib/profile";
import { completeProfile } from "@/lib/store";
import type { Lang } from "@/lib/types";
import { ProfileFields } from "./ProfileFields";

/** For accounts made before profiles existed, or when saving the profile failed. */
export function CompleteProfile({ lang }: { lang: Lang }) {
  const t = dict[lang].account;
  const [errors, setErrors] = useState<ProfileErrors>({});
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    if (busy) return;
    const form = event.currentTarget;
    const { profile, errors: next } = readProfile(new FormData(form));
    setErrors(next);
    setFailed(false);
    if (focusFirstError(form, next)) return;
    setBusy(true);
    const problem = await completeProfile(profile);
    setBusy(false);
    if (problem) setFailed(true);
  }

  return (
    <Card className="mx-auto w-full max-w-md">
      <h2 className="text-xl font-bold">{t.profile.completeTitle}</h2>
      <p className="mt-1 mb-4 text-muted">{t.profile.completeLead}</p>
      <form method="post" onSubmit={submit} noValidate className="grid gap-4">
        <ProfileFields lang={lang} errors={errors} />
        <p role="alert" className="font-medium text-danger empty:hidden">{failed ? dict[lang].probation.saveError : ""}</p>
        <Button type="submit" disabled={busy}>{busy ? t.working : t.profile.save}</Button>
      </form>
    </Card>
  );
}
