"use client";

import { useEffect, useState } from "react";
import { Button } from "@/components/ui/Button";
import { inputLook } from "@/components/ui/Field";
import { Notice } from "@/components/ui/Notice";
import type { BooksResponse } from "@/lib/books";
import { dict } from "@/lib/dict";
import type { Lang } from "@/lib/types";
import { BookCard } from "./BookCard";

const FIRST_SEARCH = "flowers inauthor:keyes";

export function BookShelf({ lang }: { lang: Lang }) {
  const t = dict[lang].books;
  const [text, setText] = useState("");
  const [query, setQuery] = useState(FIRST_SEARCH);
  const [result, setResult] = useState<{ query: string; data: BooksResponse } | null>(null);

  useEffect(() => {
    const control = new AbortController();
    fetch(`/api/books?${new URLSearchParams({ q: query })}`, { signal: control.signal })
      .then((response) => response.json() as Promise<BooksResponse>)
      .catch((): BooksResponse => ({ problem: "unavailable" }))
      .then((data) => {
        if (!control.signal.aborted) setResult({ query, data });
      });
    return () => control.abort();
  }, [query]);

  function searchFor(value: string) {
    setText(value);
    if (value.trim()) setQuery(value.trim());
  }

  const data = result?.query === query ? result.data : null;
  const books = data && "books" in data ? data.books : [];

  return (
    <section className="mt-14 print:hidden">
      <h2 className="text-2xl font-bold">{t.title}</h2>
      <p className="mb-5 text-muted">{t.lead}</p>
      <form
        role="search"
        onSubmit={(event) => {
          event.preventDefault();
          searchFor(text);
        }}
      >
        <label htmlFor="book-search" className="mb-1 block font-medium">{t.label}</label>
        <div className="flex flex-col gap-2 sm:flex-row">
          <input id="book-search" type="search" dir="auto" maxLength={200} className={`${inputLook} text-start`} placeholder={t.placeholder} value={text} onChange={(e) => setText(e.target.value)} />
          <Button type="submit" className="sm:px-8">{t.submit}</Button>
        </div>
        <div className="mt-2 flex flex-wrap items-center gap-x-4">
          <span className="text-muted">{dict[lang].advisor.examplesLabel}:</span>
          {t.examples.map((example) => (
            <button key={example} type="button" className="min-h-11 text-brand underline underline-offset-4" onClick={() => searchFor(example)}>
              {example}
            </button>
          ))}
        </div>
      </form>
      <div role="status" className="mt-4 empty:hidden">
        {!data && dict[lang].loading}
        {data && "problem" in data && <Notice>{t.problems[data.problem]}</Notice>}
        {data && "books" in data && !books.length && <Notice>{t.none}</Notice>}
      </div>
      {books.length > 0 && (
        <ul className="mt-4 grid gap-4 md:grid-cols-2">
          {books.map((book) => <BookCard key={book.id} lang={lang} book={book} />)}
        </ul>
      )}
    </section>
  );
}
