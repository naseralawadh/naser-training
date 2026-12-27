import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Suspense } from "react";
import { AdvisorScreen } from "@/components/advisor/AdvisorScreen";
import { Coverage } from "@/components/advisor/Coverage";
import { PageHeader } from "@/components/ui/PageHeader";
import { dict, isLang } from "@/lib/dict";

export async function generateMetadata({ params }: PageProps<"/[lang]/advisor">): Promise<Metadata> {
  const { lang } = await params;
  return { title: dict[isLang(lang) ? lang : "ar"].advisor.title };
}

export default async function AdvisorPage({ params }: PageProps<"/[lang]/advisor">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = dict[lang];
  return (
    <div className="mx-auto max-w-5xl px-4 pt-10 sm:px-6">
      <PageHeader title={t.advisor.title} lead={t.advisor.lead} />
      <Suspense fallback={<p>{t.loading}</p>}>
        <AdvisorScreen lang={lang} />
      </Suspense>
      <Coverage lang={lang} />
    </div>
  );
}
