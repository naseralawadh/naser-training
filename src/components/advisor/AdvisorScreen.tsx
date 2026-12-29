"use client";

import { useSearchParams } from "next/navigation";
import { useEffect, useState } from "react";
import { Card } from "@/components/ui/Card";
import { Notice } from "@/components/ui/Notice";
import { SourceLink } from "@/components/ui/SourceLink";
import { sources } from "@/data/sources";
import { dict } from "@/lib/dict";
import type { Lang, SearchFilter, SearchResponse } from "@/lib/types";
import { ArticleResult } from "./ArticleResult";
import { DecisionResult } from "./DecisionResult";
import { DocumentResult } from "./DocumentResult";
import { InstrumentResult } from "./InstrumentResult";
import { ResultSection } from "./ResultSection";
import { SearchForm } from "./SearchForm";

type State = { key: string; data: SearchResponse | null };

export function AdvisorScreen({ lang }: { lang: Lang }) {
  const t = dict[lang].advisor;
  const start = useSearchParams().get("q") ?? "";
  const [text, setText] = useState(start);
  const [query, setQuery] = useState(start);
  const [filter, setFilter] = useState<SearchFilter>("all");
  const [result, setResult] = useState<State | null>(null);
  const active = Boolean(query.trim()) || filter === "amendments" || filter === "documents";
  const key = `${filter}|${query}`;

  useEffect(() => {
    if (!active) return;
    const control = new AbortController();
    fetch(`/api/search?${new URLSearchParams({ q: query, filter })}`, { signal: control.signal })
      .then((response) => (response.ok ? response.json() : Promise.reject(new Error(String(response.status)))))
      .then((data: SearchResponse) => setResult({ key, data }))
      .catch(() => {
        if (!control.signal.aborted) setResult({ key, data: null });
      });
    return () => control.abort();
  }, [active, query, filter, key]);

  function searchFor(value: string) {
    setText(value);
    setQuery(value);
  }

  const ready = active && result?.key === key ? result : null;
  const data = ready?.data;
  const nothing = data && !data.articles.length && !data.decisions.length && !data.instruments.length && !data.documents.length;

  return (
    <div className="grid gap-8">
      <Card>
        <SearchForm lang={lang} text={text} filter={filter} onText={setText} onFilter={setFilter} onSearch={searchFor} />
        {t.englishNote && <p className="mt-2 text-sm text-muted">{t.englishNote}</p>}
      </Card>
      <div role="status" className="empty:hidden">
        {active && !ready && dict[lang].loading}
        {ready && !data && <Notice>{t.error}</Notice>}
        {data?.partial && <Notice>{t.partial}</Notice>}
        {nothing && (
          <Notice>
            <p className="font-bold">{t.noneTitle}</p>
            <p>{t.noneBody}</p>
            <SourceLink href={sources.legislationSearch}>{t.openCsc}</SourceLink>
          </Notice>
        )}
      </div>
      {data && (
        <>
          <ResultSection lang={lang} title={t.instrumentsTitle} shown={data.instruments.length} total={data.totals.instruments}>
            <Card className="py-0! sm:py-0!">
              <ul className="divide-y divide-line">
                {data.instruments.map((x) => (
                  <InstrumentResult key={`${x.kind}${x.n}${x.y}`} lang={lang} instrument={x} onArticle={(q) => { setFilter("all"); searchFor(q); }} />
                ))}
              </ul>
            </Card>
          </ResultSection>
          <ResultSection lang={lang} title={t.articlesTitle} shown={data.articles.length} total={data.totals.articles}>
            <div className="grid gap-4">
              {data.articles.map((article) => <ArticleResult key={article.doc + article.no} lang={lang} article={article} />)}
            </div>
          </ResultSection>
          <ResultSection lang={lang} title={t.documentsTitle} shown={data.documents.length} total={data.totals.documents}>
            <p className="mb-3">{t.documentsHint}</p>
            <Card className="py-0! sm:py-0!">
              <ul className="divide-y divide-line">
                {data.documents.map((d) => <DocumentResult key={d.id} lang={lang} document={d} />)}
              </ul>
            </Card>
          </ResultSection>
          <ResultSection lang={lang} title={t.decisionsTitle} shown={data.decisions.length} total={data.totals.decisions}>
            <p className="mb-3">
              {t.cscHint} <SourceLink href={sources.legislationSearch}>{t.openCsc}</SourceLink>
            </p>
            <Card className="py-0! sm:py-0!">
              <ul className="divide-y divide-line">
                {data.decisions.map((d) => <DecisionResult key={`${d.t}${d.n}${d.y}${d.title}`} lang={lang} decision={d} />)}
              </ul>
            </Card>
          </ResultSection>
        </>
      )}
    </div>
  );
}
