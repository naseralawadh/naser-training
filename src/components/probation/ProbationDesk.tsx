"use client";

import { AccountBar } from "@/components/account/AccountBar";
import { SignInForm } from "@/components/account/SignInForm";
import { Card } from "@/components/ui/Card";
import { dict } from "@/lib/dict";
import { useEmployeeState } from "@/lib/store";
import type { Lang } from "@/lib/types";
import { EmployeeForm } from "./EmployeeForm";
import { EmployeeList } from "./EmployeeList";
import { ReminderPanel } from "./ReminderPanel";

/** Shows the employees after sign-in, and the sign-in form before it. */
export function ProbationDesk({ lang }: { lang: Lang }) {
  const state = useEmployeeState();
  if (state.status === "loading") return <Card>{dict[lang].loading}</Card>;
  if (state.status === "signedOut") return <SignInForm lang={lang} />;
  return (
    <>
      <AccountBar lang={lang} email={state.account.email} />
      <div className="grid items-start gap-8 lg:grid-cols-[20rem_minmax(0,1fr)]">
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
          <EmployeeForm lang={lang} />
          <ReminderPanel lang={lang} />
        </div>
        <section id="employees" className="min-w-0 scroll-mt-4">
          <h2 className="mb-4 text-2xl font-bold">{dict[lang].probation.listTitle}</h2>
          <EmployeeList lang={lang} />
        </section>
      </div>
    </>
  );
}
