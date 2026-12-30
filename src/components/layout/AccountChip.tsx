"use client";

import Link from "next/link";
import { Avatar } from "@/components/ui/Avatar";
import { dict } from "@/lib/dict";
import { useEmployeeState } from "@/lib/store";
import type { Lang } from "@/lib/types";

/** The signed-in person's photo and name, on every screen. */
export function AccountChip({ lang }: { lang: Lang }) {
  const state = useEmployeeState();
  if (state.status !== "ready" || !state.profile) return null;
  const { name } = state.profile;
  return (
    <Link href={`/${lang}/profile`} aria-label={`${dict[lang].nav.profile}: ${name}`} className="flex min-h-11 min-w-0 items-center gap-2 rounded-lg px-1 hover:bg-brand-soft">
      <Avatar name={name} photo={state.photo} />
      <bdi className="max-w-12 truncate min-[360px]:max-w-20 font-medium sm:max-w-40">{name}</bdi>
    </Link>
  );
}
