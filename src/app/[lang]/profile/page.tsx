import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { ProfileScreen } from "@/components/account/ProfileScreen";
import { PageHeader } from "@/components/ui/PageHeader";
import { dict, isLang } from "@/lib/dict";

export async function generateMetadata({ params }: PageProps<"/[lang]/profile">): Promise<Metadata> {
  const { lang } = await params;
  return { title: dict[isLang(lang) ? lang : "ar"].account.profile.title };
}

export default async function ProfilePage({ params }: PageProps<"/[lang]/profile">) {
  const { lang } = await params;
  if (!isLang(lang)) notFound();
  const t = dict[lang].account.profile;
  return (
    <div className="mx-auto max-w-3xl px-4 pt-10 sm:px-6">
      <PageHeader title={t.title} lead={t.lead} />
      <ProfileScreen lang={lang} />
    </div>
  );
}
