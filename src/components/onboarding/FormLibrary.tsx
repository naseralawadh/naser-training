"use client";

import { useState } from "react";
import { Button } from "@/components/ui/Button";
import { ChoiceGroup } from "@/components/ui/ChoiceGroup";
import { forms } from "@/data/forms";
import { dict } from "@/lib/dict";
import type { Lang } from "@/lib/types";
import { FormSheet } from "./FormSheet";

export function FormLibrary({ lang }: { lang: Lang }) {
  const t = dict[lang].onboarding;
  const [id, setId] = useState(forms[0].id);
  const form = forms.find((f) => f.id === id) ?? forms[0];
  return (
    <section className="mt-14 print:mt-0">
      <div className="mb-5 grid gap-4 print:hidden">
        <div>
          <h2 className="text-2xl font-bold">{t.formsTitle}</h2>
          <p className="text-muted">{t.formsLead}</p>
        </div>
        <div className="flex flex-wrap items-center justify-between gap-3">
          <ChoiceGroup name="form" label={t.formsTitle} hideLabel options={forms.map((f) => ({ value: f.id, label: f.title[lang] }))} value={id} onChange={setId} />
          <Button look="gold" onClick={() => window.print()}>{t.print}</Button>
        </div>
      </div>
      <FormSheet lang={lang} form={form} />
    </section>
  );
}
