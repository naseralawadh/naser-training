import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { MyLeaves } from "@/components/probation/MyLeaves";
import { PageHeader } from "@/components/ui/PageHeader";
import { dict, isLang } from "@/lib/dict";

export async function generateMetadata({ params }: PageProps<"/[lang]/my-leaves">): Promise<Metadata> {
  const { lang } = await params;
  return { title: dict[isLang(lang) ? lang : "ar"].myLeaves.title };
}

export default async function MyLeavesPage({ params }: PageProps<"/[lang]/my-leaves">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = dict[lang].myLeaves;
  return (
    <div className="mx-auto max-w-3xl px-4 pt-10 sm:px-6">
      <PageHeader title={t.title} lead={t.lead} />
      <MyLeaves lang={lang} />
    </div>
  );
}
