"use client";

import { useState } from "react";
import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { Card } from "@/components/ui/Card";
import { SourceLink } from "@/components/ui/SourceLink";
import { articleSource } from "@/data/sources";
import { dict } from "@/lib/dict";
import type { Article, Lang } from "@/lib/types";

const LONG = 700;

export function ArticleResult({ lang, article }: { lang: Lang; article: Article }) {
  const t = dict[lang].advisor;
  const isLong = article.text.join(" ").length > LONG;
  const [open, setOpen] = useState(!isLong);
  return (
    <Card>
      <div className="flex flex-wrap items-center gap-2">
        <h3 className="text-lg font-bold">{t.article} <bdi>{article.no}</bdi></h3>
        <Badge tone={article.doc === "law" ? "brand" : "gold"}>{t[article.doc]}</Badge>
      </div>
      <div lang="ar" dir="rtl" className="mt-3">
        {article.section && <p className="text-sm text-muted">{article.section}</p>}
        {article.note && <p className="mt-1 rounded-md bg-paper px-3 py-2 text-sm">{article.note}</p>}
        <div className={`mt-2 space-y-2 break-words ${open ? "" : "line-clamp-6"}`}>
          {article.text.map((paragraph, i) => <p key={i}>{paragraph}</p>)}
        </div>
      </div>
      <div className="mt-3 flex flex-wrap items-center justify-between gap-2">
        <SourceLink href={articleSource(article.page)}>{t.openPdf} {article.page}</SourceLink>
        {isLong && <Button look="quiet" aria-expanded={open} onClick={() => setOpen(!open)}>{open ? t.less : t.more}</Button>}
      </div>
    </Card>
  );
}
