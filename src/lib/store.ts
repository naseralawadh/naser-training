"use client";

import { useSyncExternalStore } from "react";
import { addMonths, localIso } from "./dates";
import type { Employee, Evaluation, PeriodNo } from "./types";

const KEY = "probation-employees-v1";
const listeners = new Set<() => void>();
let cache: Employee[] | null = null;

const sampleEvaluation = (savedOn: string): Evaluation => ({
  scores: { quality: 4, learning: 4, attendance: 5, teamwork: 4, conduct: 5 },
  recommendation: "continue",
  notes: "",
  savedOn,
});

/** Made-up people only. Sample civil IDs start with 0, so they can't belong to anyone. */
function sampleEmployees(): Employee[] {
  const today = localIso(new Date());
  const first = addMonths(today, -3);
  const second = addMonths(today, -8);
  const third = addMonths(today, -1);
  return [
    {
      id: "demo-1",
      name: { ar: "موظف تجريبي (أ)", en: "Demo Employee A" },
      civilId: "000000000001",
      department: { ar: "إدارة تجريبية للشؤون المالية", en: "Demo Finance Department" },
      startDate: first,
      evaluations: {},
    },
    {
      id: "demo-2",
      name: { ar: "موظف تجريبي (ب)", en: "Demo Employee B" },
      civilId: "000000000002",
      department: { ar: "إدارة تجريبية لنظم المعلومات", en: "Demo IT Department" },
      startDate: second,
      evaluations: {
        1: sampleEvaluation(addMonths(second, 3)),
        2: sampleEvaluation(addMonths(second, 6)),
      },
    },
    {
      id: "demo-3",
      name: { ar: "موظف تجريبي (ج)", en: "Demo Employee C" },
      civilId: "000000000003",
      department: { ar: "إدارة تجريبية للموارد البشرية", en: "Demo HR Department" },
      startDate: third,
      evaluations: {},
    },
  ];
}

function read(): Employee[] {
  if (cache) return cache;
  try {
    const saved = localStorage.getItem(KEY);
    if (saved) return (cache = JSON.parse(saved) as Employee[]);
  } catch {
    // Storage is blocked or damaged: fall back to the samples.
  }
  return (cache = sampleEmployees());
}

function write(next: Employee[]) {
  cache = next;
  try {
    localStorage.setItem(KEY, JSON.stringify(next));
  } catch {
    // Keep working in memory when storage is blocked.
  }
  listeners.forEach((notify) => notify());
}

function subscribe(notify: () => void) {
  const onStorage = (event: StorageEvent) => {
    if (event.key !== KEY) return;
    cache = null;
    notify();
  };
  listeners.add(notify);
  window.addEventListener("storage", onStorage);
  return () => {
    listeners.delete(notify);
    window.removeEventListener("storage", onStorage);
  };
}

/** Returns null while the page is rendered on the server. */
export const useEmployees = () => useSyncExternalStore(subscribe, read, () => null);

export const addEmployee = (employee: Omit<Employee, "id" | "evaluations">) =>
  write([{ ...employee, id: crypto.randomUUID(), evaluations: {} }, ...read()]);

export const removeEmployee = (id: string) => write(read().filter((e) => e.id !== id));

export const saveEvaluation = (id: string, period: PeriodNo, evaluation: Evaluation) =>
  write(
    read().map((e) =>
      e.id === id ? { ...e, evaluations: { ...e.evaluations, [period]: evaluation } } : e,
    ),
  );

function subscribeToClock(notify: () => void) {
  const timer = setInterval(notify, 60_000);
  return () => clearInterval(timer);
}

/** Today's date, checked every minute. Null on the server. */
export const useToday = () =>
  useSyncExternalStore(subscribeToClock, () => localIso(new Date()), () => null);
