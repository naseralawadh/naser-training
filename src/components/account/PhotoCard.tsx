"use client";

import { type ChangeEvent, useState } from "react";
import { Avatar } from "@/components/ui/Avatar";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { dict } from "@/lib/dict";
import { preparePhoto } from "@/lib/photos";
import { removePhoto, savePhoto, useEmployeeState } from "@/lib/store";
import type { Lang } from "@/lib/types";

export function PhotoCard({ lang, name }: { lang: Lang; name: string }) {
  const t = dict[lang].account.photo;
  const state = useEmployeeState();
  const photo = state.status === "ready" ? state.photo : null;
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [message, setMessage] = useState("");

  async function run(task: () => Promise<boolean>, done: string) {
    setBusy(true);
    setError("");
    setMessage("");
    const worked = await task();
    setBusy(false);
    if (worked) setMessage(done);
    else setError(t.failed);
  }

  async function choose(event: ChangeEvent<HTMLInputElement>) {
    const file = event.target.files?.[0];
    event.target.value = ""; // So the same file can be chosen again.
    if (!file) return;
    const ready = await preparePhoto(file);
    if (!ready) {
      setMessage("");
      return setError(t.badFile);
    }
    await run(() => savePhoto(ready), t.saved);
  }

  return (
    <Card>
      <h2 className="mb-4 text-xl font-bold">{t.title}</h2>
      <div className="flex flex-wrap items-center gap-5">
        <Avatar name={name} photo={photo} size="lg" />
        <div className="min-w-0 flex-1 basis-56">
          <p id="photo-hint" className="text-muted">{t.hint}</p>
          <div className="mt-3 flex flex-wrap gap-2">
            <label className={`inline-flex min-h-11 cursor-pointer items-center rounded-lg bg-brand px-5 py-2 font-semibold text-white hover:bg-brand-dark has-focus-visible:outline-3 has-focus-visible:outline-offset-2 has-focus-visible:outline-focus ${busy ? "opacity-50" : ""}`}>
              <input type="file" accept="image/*" aria-describedby="photo-hint" disabled={busy} onChange={choose} className="sr-only" />
              {busy ? dict[lang].account.working : photo ? t.change : t.add}
            </label>
            {photo && <Button look="quiet" disabled={busy} onClick={() => run(removePhoto, t.removed)}>{t.remove}</Button>}
          </div>
        </div>
      </div>
      <p role="alert" className="mt-3 font-medium text-danger empty:hidden">{error}</p>
      <p role="status" className="mt-3 font-medium text-ok empty:hidden">{message}</p>
    </Card>
  );
}
