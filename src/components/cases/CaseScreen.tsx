"use client";

import { useRef, useState } from "react";
import { Card } from "@/components/ui/Card";
import { Notice } from "@/components/ui/Notice";
import { dict } from "@/lib/dict";
import type { CaseReport, Lang } from "@/lib/types";
import { CaseForm } from "./CaseForm";
import { CaseResults } from "./CaseResults";

type State = "idle" | "working" | "error" | CaseReport;

export function CaseScreen({ lang }: { lang: Lang }) {
  const t = dict[lang].cases;
  const [text, setText] = useState("");
  const [state, setState] = useState<State>("idle");
  const latest = useRef(0);

  async function analyse(value: string) {
    setText(value);
    if (!value.trim()) return;
    const turn = ++latest.current;
    setState("working");
    let next: State;
    try {
      const response = await fetch("/api/case", { method: "POST", body: JSON.stringify({ text: value, lang }) });
      next = response.ok ? ((await response.json()) as CaseReport) : "error";
    } catch {
      next = "error";
    }
    if (turn === latest.current) setState(next);
  }

  return (
    <div className="grid gap-8">
      <Card>
        <CaseForm lang={lang} text={text} busy={state === "working"} onText={setText} onSubmit={analyse} />
      </Card>
      <div role="status" className="empty:hidden">
        {state === "working" && t.working}
        {state === "error" && <Notice>{t.error}</Notice>}
        {typeof state === "object" && !state.findings.length && (
          <Notice>
            <p className="font-bold">{t.noneTitle}</p>
            <p>{t.noneBody}</p>
          </Notice>
        )}
      </div>
      {typeof state === "object" && <CaseResults lang={lang} report={state} />}
    </div>
  );
}
