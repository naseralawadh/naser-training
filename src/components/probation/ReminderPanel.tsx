"use client";

import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { dict } from "@/lib/dict";
import { askForAlerts, showAlert, usePermission } from "@/lib/notify";
import type { Lang } from "@/lib/types";

export function ReminderPanel({ lang }: { lang: Lang }) {
  const t = dict[lang].probation;
  const permission = usePermission();
  const message = { granted: t.remindersOn, denied: t.remindersDenied, unsupported: t.remindersNone, default: t.remindersOff }[
    permission ?? "default"
  ];
  return (
    <Card>
      <h2 className="mb-2 text-xl font-bold">{t.remindersTitle}</h2>
      <p role="status">{message}</p>
      {permission === "default" && <Button look="gold" className="mt-4 w-full" onClick={askForAlerts}>{t.enable}</Button>}
      {permission === "granted" && (
        <Button look="outline" className="mt-4 w-full" onClick={() => showAlert(t.calendarTitle, t.testBody, lang, "test")}>
          {t.test}
        </Button>
      )}
      <p className="mt-4 text-sm text-muted">{t.calendarHint}</p>
    </Card>
  );
}
