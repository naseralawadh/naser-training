"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { dict } from "@/lib/dict";
import { removeAccount } from "@/lib/store";
import type { Lang } from "@/lib/types";

export function DeleteAccount({ lang }: { lang: Lang }) {
  const t = dict[lang].account.remove;
  const [confirming, setConfirming] = useState(false);
  const [busy, setBusy] = useState(false);
  const [failed, setFailed] = useState(false);

  async function remove() {
    setBusy(true);
    setFailed(false);
    const problem = await removeAccount();
    setBusy(false);
    if (problem) setFailed(true);
  }

  return (
    <Card>
      <h2 className="text-xl font-bold">{t.title}</h2>
      <p className="mt-1 text-muted">{t.lead}</p>
      {confirming && <p role="alert" className="mt-4 rounded-lg bg-danger-soft p-4 font-medium text-danger">{t.warning}</p>}
      <div className="mt-4 flex flex-wrap gap-2">
        {confirming ? (
          <>
            <Button look="danger" disabled={busy} onClick={remove}>{busy ? dict[lang].account.working : t.confirm}</Button>
            <Button look="quiet" disabled={busy} onClick={() => setConfirming(false)}>{dict[lang].probation.cancel}</Button>
          </>
        ) : (
          <Button look="danger" onClick={() => setConfirming(true)}>{t.title}</Button>
        )}
      </div>
      <p role="alert" className="mt-2 font-medium text-danger empty:hidden">{failed ? t.failed : ""}</p>
    </Card>
  );
}
