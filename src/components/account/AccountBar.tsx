import { Button } from "@/components/ui/Button";
import { signOut } from "@/lib/auth";
import { dict } from "@/lib/dict";
import type { Lang } from "@/lib/types";

export function AccountBar({ lang, email }: { lang: Lang; email: string }) {
  const t = dict[lang].account;
  return (
    <div className="mb-6 flex flex-wrap items-center justify-between gap-x-4 gap-y-2">
      <p className="min-w-0">
        <span className="text-muted">{t.signedInAs}</span> <bdi className="font-medium break-all">{email}</bdi>
      </p>
      <Button look="outline" onClick={signOut}>{t.signOut}</Button>
    </div>
  );
}
