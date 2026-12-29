import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ProbationDesk } from "@/components/probation/ProbationDesk";
import { Notice } from "@/components/ui/Notice";
import { PageHeader } from "@/components/ui/PageHeader";
import { dict, isLang } from "@/lib/dict";

export async function generateMetadata({ params }: PageProps<"/[lang]/probation">): Promise<Metadata> {
  const { lang } = await params;
  return { title: dict[isLang(lang) ? lang : "ar"].probation.title };
}

export default async function ProbationPage({ params }: PageProps<"/[lang]/probation">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = dict[lang].probation;
  return (
    <div className="mx-auto max-w-6xl px-4 pt-10 sm:px-6">
      <PageHeader title={t.title} lead={t.lead} />
      <Notice className="mb-8">
        {t.legal}{" "}
        <Link href={{ pathname: `/${lang}/advisor`, query: { q: "المادة 13 النظام" } }} className="font-semibold underline underline-offset-4">
          {t.legalLink}
        </Link>
      </Notice>
      <ProbationDesk lang={lang} />
    </div>
  );
}
