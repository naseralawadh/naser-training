"use client";

import { AccountBar } from "@/components/account/AccountBar";
import { AccountGate } from "@/components/account/AccountGate";
import { Card } from "@/components/ui/Card";
import { dict } from "@/lib/dict";
import { useToday } from "@/lib/store";
import type { Lang } from "@/lib/types";
import { ShortLeaves } from "./ShortLeaves";

/** An employee's own short leaves, where they send new requests. */
export function MyLeaves({ lang }: { lang: Lang }) {
  const today = useToday();
  return (
    <AccountGate lang={lang}>
      {({ email, self }) => (
        <>
          <AccountBar lang={lang} email={email} />
          <Card>
            {!self ? dict[lang].myLeaves.notLinked : today && <ShortLeaves lang={lang} employee={self} today={today} self />}
          </Card>
        </>
      )}
    </AccountGate>
  );
}
