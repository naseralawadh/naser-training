import type { ReactNode } from "react";
import { dict } from "@/lib/dict";
import type { Lang } from "@/lib/types";

interface Props {
  lang: Lang;
  title: string;
  shown: number;
  total: number;
  children: ReactNode;
}

export function ResultSection({ lang, title, shown, total, children }: Props) {
  const t = dict[lang].advisor;
  if (!total) return null;
  return (
    <section className="min-w-0">
      <div className="mb-3 flex flex-wrap items-baseline justify-between gap-2">
        <h2 className="text-2xl font-bold">{title}</h2>
        <span className="text-muted">{t.showing} {shown} {t.of} {total}</span>
      </div>
      {children}
    </section>
  );
}
