"use client";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { signOut } from "@/lib/auth";
import { formatDate } from "@/lib/dates";
import { dict } from "@/lib/dict";
import type { Lang } from "@/lib/types";
import { AccountGate } from "./AccountGate";
import { DeleteAccount } from "./DeleteAccount";
import { PhotoCard } from "./PhotoCard";

export function ProfileScreen({ lang }: { lang: Lang }) {
  const t = dict[lang].account;
  return (
    <AccountGate lang={lang}>
      {({ email, profile }) => (
        <div className="grid gap-6">
          <PhotoCard lang={lang} name={profile.name} />
          <Card>
            <dl className="grid gap-x-8 gap-y-5 sm:grid-cols-2">
              {[
                { label: t.profile.name, value: <bdi>{profile.name}</bdi> },
                { label: t.email, value: <bdi dir="ltr" className="break-all">{email}</bdi> },
                { label: t.password, value: <span className="font-normal text-muted">{t.profile.passwordHidden}</span> },
                { label: t.profile.department, value: <bdi>{profile.department}</bdi> },
                { label: t.profile.birthDate, value: formatDate(profile.birthDate, lang) },
                { label: t.profile.phone, value: <bdi dir="ltr">{profile.phone}</bdi> },
              ].map((row) => (
                <div key={row.label} className="min-w-0">
                  <dt className="text-sm text-muted">{row.label}</dt>
                  <dd className="font-medium break-words">{row.value}</dd>
                </div>
              ))}
            </dl>
            <Button look="outline" className="mt-6" onClick={signOut}>{t.signOut}</Button>
          </Card>
          <DeleteAccount lang={lang} />
        </div>
      )}
    </AccountGate>
  );
}
