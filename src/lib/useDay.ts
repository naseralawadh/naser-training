"use client";

import { useEffect, useState } from "react";
import { type DayInfo, isDate } from "./day";

const loaded = new Map<string, Promise<DayInfo>>();

function load(date: string) {
  let request = loaded.get(date);
  if (!request) {
    request = fetch(`/api/day?date=${date}`).then((r) => {
      if (!r.ok) throw new Error(String(r.status));
      return r.json() as Promise<DayInfo>;
    });
    request.catch(() => loaded.delete(date)); // Allow another try later.
    loaded.set(date, request);
  }
  return request;
}

export type DayState = { status: "idle" | "loading" | "error" } | { status: "ready"; day: DayInfo };

export function useDay(date: string): DayState {
  const [result, setResult] = useState<{ date: string; day: DayInfo | null } | null>(null);
  const valid = isDate(date);
  useEffect(() => {
    if (!valid) return;
    let current = true;
    load(date).then(
      (day) => current && setResult({ date, day }),
      () => current && setResult({ date, day: null }),
    );
    return () => {
      current = false;
    };
  }, [date, valid]);
  if (!valid) return { status: "idle" };
  if (result?.date !== date) return { status: "loading" };
  return result.day ? { status: "ready", day: result.day } : { status: "error" };
}
