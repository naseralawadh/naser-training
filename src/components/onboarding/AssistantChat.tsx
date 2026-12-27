"use client";

import { type FormEvent, useEffect, useRef, useState } from "react";
import { ArticleRefs } from "@/components/ui/ArticleRefs";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { inputLook } from "@/components/ui/Field";
import { guide } from "@/data/guide";
import { type Reply, answer } from "@/lib/assistant";
import { dict } from "@/lib/dict";
import type { Lang } from "@/lib/types";
import { ChatMessage } from "./ChatMessage";

const STARTERS = ["duration", "who-assesses", "annual-leave", "weak"];

function ReplyBody({ lang, reply }: { lang: Lang; reply: Reply }) {
  const t = dict[lang].onboarding;
  if (reply.kind === "unknown") return t.unknown;
  const refs = reply.kind === "entry" ? reply.entry.refs : reply.refs;
  return (
    <>
      <p>{reply.kind === "entry" ? reply.entry.answer[lang] : t.fallback}</p>
      {reply.kind === "entry" && <p className="mt-2 text-sm text-muted">{t.summary}</p>}
      <ArticleRefs lang={lang} refs={refs} />
    </>
  );
}

export function AssistantChat({ lang }: { lang: Lang }) {
  const t = dict[lang].onboarding;
  const [turns, setTurns] = useState<{ question: string; reply: Reply }[]>([]);
  const [text, setText] = useState("");
  const [busy, setBusy] = useState(false);
  const log = useRef<HTMLOListElement>(null);

  useEffect(() => {
    if (turns.length) log.current?.scrollTo({ top: log.current.scrollHeight, behavior: "smooth" });
  }, [turns]);

  async function ask(question: string) {
    if (!question.trim() || busy) return;
    setBusy(true);
    const reply = await answer(question);
    setTurns((old) => [...old, { question: question.trim(), reply }]);
    setText("");
    setBusy(false);
  }

  function submit(event: FormEvent) {
    event.preventDefault();
    void ask(text);
  }

  return (
    <Card className="flex flex-col gap-4">
      <ol ref={log} aria-live="polite" tabIndex={0} aria-label={t.assistant} className="flex max-h-[28rem] flex-col gap-4 overflow-y-auto">
        <ChatMessage from="assistant" name={t.assistant}>{t.welcome}</ChatMessage>
        {turns.flatMap(({ question, reply }, i) => [
          <ChatMessage key={`q${i}`} from="you" name={t.you}>{question}</ChatMessage>,
          <ChatMessage key={`a${i}`} from="assistant" name={t.assistant}><ReplyBody lang={lang} reply={reply} /></ChatMessage>,
        ])}
      </ol>
      <div className="flex flex-wrap gap-2">
        {guide.filter((g) => STARTERS.includes(g.id)).map((g) => (
          <button key={g.id} type="button" className="min-h-11 rounded-lg border border-line px-3 py-1.5 text-start text-brand hover:bg-brand-soft" onClick={() => ask(g.question[lang])}>
            {g.question[lang]}
          </button>
        ))}
      </div>
      <form onSubmit={submit}>
        <label htmlFor="ask" className="mb-1 block font-medium">{t.askLabel}</label>
        <div className="flex flex-col gap-2 sm:flex-row">
          <input id="ask" dir="auto" maxLength={200} autoComplete="off" className={`${inputLook} text-start`} placeholder={t.askPlaceholder} value={text} onChange={(e) => setText(e.target.value)} />
          <Button type="submit" disabled={busy}>{t.ask}</Button>
        </div>
      </form>
    </Card>
  );
}
