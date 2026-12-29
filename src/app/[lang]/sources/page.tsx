import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { LatestChanges } from "@/components/sources/LatestChanges";
import { SourceItem } from "@/components/sources/SourceItem";
import { PageHeader } from "@/components/ui/PageHeader";
import { sourceList } from "@/data/sourceList";
import { dict, isLang } from "@/lib/dict";

export async function generateMetadata({ params }: PageProps<"/[lang]/sources">): Promise<Metadata> {
  const { lang } = await params;
  return { title: dict[isLang(lang) ? lang : "ar"].sources.title };
}

export default async function SourcesPage({ params }: PageProps<"/[lang]/sources">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = dict[lang].sources;
  return (
    <div className="mx-auto max-w-5xl px-4 pt-10 sm:px-6">
      <PageHeader title={t.title} lead={t.lead} />
      <LatestChanges lang={lang} />
      <section className="mt-12">
        <h2 className="text-2xl font-bold">{t.listTitle}</h2>
        <ul className="divide-y divide-line border-b border-line">
          {sourceList.map((source) => <SourceItem key={source.id} lang={lang} source={source} />)}
        </ul>
      </section>
      <section className="mt-12 max-w-3xl">
        <h2 className="mb-3 text-2xl font-bold">{t.gapsTitle}</h2>
        <ul className="list-disc space-y-2 ps-5">{t.gaps.map((line) => <li key={line}>{line}</li>)}</ul>
      </section>
    </div>
  );
}
