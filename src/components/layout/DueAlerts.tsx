"use client";

import Link from "next/link";
import { useRouter } from "next/navigation";
import { useEffect } from "react";
import { dueDate, duePeriods } from "@/lib/dates";
import { dict } from "@/lib/dict";
import { alertPermission, showAlert, usePermission } from "@/lib/notify";
import { useEmployees, useToday } from "@/lib/store";
import type { Lang } from "@/lib/types";

const SENT = "probation-alerts-sent-v1";

/** Runs on every page: shows the banner and sends one desktop alert per due review. */
export function DueAlerts({ lang }: { lang: Lang }) {
  const employees = useEmployees();
  const today = useToday();
  const permission = usePermission();
  const router = useRouter();
  const t = dict[lang];

  useEffect(() => {
    if (!employees || !today || permission !== "granted" || alertPermission() !== "granted") return;
    let sent: string[] = [];
    try {
      sent = JSON.parse(localStorage.getItem(SENT) ?? "[]");
    } catch {}
    const fresh = employees.flatMap((employee) =>
      duePeriods(employee, today)
        .map((period) => ({ employee, period, key: `${employee.id}:${period}:${dueDate(employee.startDate, period)}` }))
        .filter(({ key }) => !sent.includes(key)),
    );
    if (!fresh.length) return;
    fresh.forEach(({ employee, period, key }) => {
      showAlert(t.alerts.title, `${employee.name[lang]} – ${t.probation.periods[period]}`, lang, key, () =>
        router.push(`/${lang}/probation#employees`),
      );
    });
    try {
      localStorage.setItem(SENT, JSON.stringify([...sent, ...fresh.map((f) => f.key)]));
    } catch {}
  }, [employees, today, permission, lang, t, router]);

  const count = employees && today ? employees.reduce((sum, e) => sum + duePeriods(e, today).length, 0) : 0;
  if (!count) return null;

  return (
    <div role="status" className="bg-gold print:hidden">
      <div className="mx-auto flex max-w-6xl flex-wrap items-center justify-between gap-x-4 px-4 py-1 sm:px-6">
        <p className="font-semibold">{count === 1 ? t.alerts.bannerOne : `${t.alerts.bannerMany} ${count}`}</p>
        <Link href={`/${lang}/probation#employees`} className="flex min-h-11 items-center font-semibold underline underline-offset-4">
          {t.alerts.review}
        </Link>
      </div>
    </div>
  );
}
