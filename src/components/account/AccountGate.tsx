"use client";

import type { ReactNode } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { dict } from "@/lib/dict";
import { reloadEmployees, useEmployeeState } from "@/lib/store";
import type { Employee, Lang, Profile } from "@/lib/types";
import { AccountBar } from "./AccountBar";
import { CompleteProfile } from "./CompleteProfile";
import { SignInForm } from "./SignInForm";

interface Props {
  lang: Lang;
  children: (signedIn: { email: string; profile: Profile; manager: string | null; employees: Employee[] }) => ReactNode;
}

/** Shows its content only to someone signed in with a complete profile. */
export function AccountGate({ lang, children }: Props) {
  const state = useEmployeeState();
  const t = dict[lang];
  if (state.status === "loading") return <Card>{t.loading}</Card>;
  if (state.status === "signedOut") return <SignInForm lang={lang} />;
  const { email } = state.account;
  if (state.status === "failed")
    return (
      <>
        <AccountBar lang={lang} email={email} />
        <Card role="alert">
          <p>{t.account.loadError}</p>
          <Button look="outline" className="mt-3" onClick={reloadEmployees}>{t.probation.retry}</Button>
        </Card>
      </>
    );
  if (!state.profile)
    return (
      <>
        <AccountBar lang={lang} email={email} />
        <CompleteProfile lang={lang} />
      </>
    );
  return children({ email, profile: state.profile, manager: state.manager, employees: state.employees });
}
