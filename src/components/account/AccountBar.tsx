import { Badge } from "@/components/ui/Badge";
import { Button } from "@/components/ui/Button";
import { signOut } from "@/lib/auth";
import { dict } from "@/lib/dict";
import type { Lang } from "@/lib/types";

export function AccountBar({ lang, email, manager }: { lang: Lang; email: string; manager?: string | null }) {
  const t = dict[lang].account;
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
      <p className="min-w-0">
        <span className="text-muted">{t.signedInAs}</span> <bdi className="font-medium break-all">{email}</bdi>
        {manager && <span className="mt-1 block"><Badge tone="brand">{t.manager}:&nbsp;<bdi>{manager}</bdi></Badge></span>}
      </p>
      <Button look="outline" onClick={signOut}>{t.signOut}</Button>
    </div>
  );
}
