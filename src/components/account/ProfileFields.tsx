import type { ReactNode } from "react";
import { Field } from "@/components/ui/Field";
import { dict } from "@/lib/dict";
import type { ProfileErrors } from "@/lib/profile";
import type { Lang } from "@/lib/types";

/** The details every account needs. Children go right after the name. */
export function ProfileFields({ lang, errors, children }: { lang: Lang; errors: ProfileErrors; children?: ReactNode }) {
  const t = dict[lang].account.profile;
  const error = (name: keyof ProfileErrors) => (errors[name] ? t.errors[name] : undefined);
  return (
    <>
      <p className="text-sm text-muted">{t.madeUp}</p>
      <Field id="profile-name" name="name" label={t.name} error={error("name")} maxLength={80} autoComplete="off" />
      {children}
      <Field id="profile-department" name="department" label={t.department} error={error("department")} maxLength={80} autoComplete="off" />
      <Field id="profile-birthDate" name="birthDate" type="date" label={t.birthDate} error={error("birthDate")} min="1900-01-01" autoComplete="off" />
      <Field id="profile-phone" name="phone" type="tel" inputMode="numeric" label={t.phone} hint={t.phoneHint} error={error("phone")} maxLength={12} autoComplete="off" dir="ltr" />
    </>
  );
}
