"use client";

import { useState } from "react";
import { CaseScreen } from "@/components/cases/CaseScreen";
import { ChoiceGroup } from "@/components/ui/ChoiceGroup";
import { dict } from "@/lib/dict";
import type { Lang } from "@/lib/types";
import { AdvisorScreen } from "./AdvisorScreen";

type Mode = "search" | "case";

/** Both screens stay in place, so switching does not lose what was typed. */
export function AdvisorModes({ lang }: { lang: Lang }) {
  const t = dict[lang].advisor;
  const [mode, setMode] = useState<Mode>("search");
  const options = (Object.entries(t.modes) as [Mode, string][]).map(([value, label]) => ({ value, label }));
  return (
    <div className="grid gap-6">
      <ChoiceGroup name="mode" label={t.modeLabel} hideLabel options={options} value={mode} onChange={setMode} />
      <div hidden={mode !== "search"}><AdvisorScreen lang={lang} /></div>
      <div hidden={mode !== "case"}><CaseScreen lang={lang} /></div>
    </div>
  );
}
