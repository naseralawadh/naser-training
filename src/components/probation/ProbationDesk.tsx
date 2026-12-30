"use client";

import { AccountBar } from "@/components/account/AccountBar";
import { AccountGate } from "@/components/account/AccountGate";
import { dict } from "@/lib/dict";
import type { Lang } from "@/lib/types";
import { EmployeeForm } from "./EmployeeForm";
import { EmployeeList } from "./EmployeeList";
import { LeaveRequests } from "./LeaveRequests";
import { OtherEmployees } from "./OtherEmployees";
import { ReminderPanel } from "./ReminderPanel";

/** The employees, for signed-in accounts only. */
export function ProbationDesk({ lang }: { lang: Lang }) {
  return (
    <AccountGate lang={lang}>
      {({ email, manager, employees }) => (
        <>
          <AccountBar lang={lang} email={email} manager={manager} />
          <LeaveRequests lang={lang} email={email} employees={employees} />
          <div className="grid items-start gap-8 lg:grid-cols-[20rem_minmax(0,1fr)]">
            <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-1">
              <EmployeeForm lang={lang} />
              <ReminderPanel lang={lang} />
            </div>
            <section id="employees" className="min-w-0 scroll-mt-4">
              <h2 className="mb-4 text-2xl font-bold">{dict[lang].probation.listTitle}</h2>
              <EmployeeList lang={lang} employees={employees.filter((e) => e.mine)} empty={dict[lang].probation.empty} />
              {manager && <OtherEmployees lang={lang} employees={employees.filter((e) => !e.mine)} />}
            </section>
          </div>
        </>
      )}
    </AccountGate>
  );
}
