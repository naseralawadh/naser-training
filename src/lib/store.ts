"use client";

import { useSyncExternalStore } from "react";
import { deleteShortLeave, hideEmployee, insertEmployee, insertShortLeave, listEmployees, upsertEvaluation } from "./database";
import { localIso } from "./dates";
import { supabase } from "./supabase";
import type { Employee, Evaluation, NewEmployee, NewShortLeave, PeriodNo, SaveProblem, ShortLeave } from "./types";

type Account = { id: string; email: string };
type State = { status: "loading" } | { status: "signedOut" } | { status: "failed"; account: Account } | { status: "ready"; account: Account; employees: Employee[] };

const LOADING: State = { status: "loading" };
const listeners = new Set<() => void>();
let state: State = LOADING;
/** Undefined until Supabase says whether someone is signed in. */
let account: Account | null | undefined;
let watching = false;

function show(next: State) {
  state = next;
  listeners.forEach((notify) => notify());
}

export async function reloadEmployees() {
  const owner = account;
  if (!owner) return show({ status: "signedOut" });
  show(LOADING);
  let next: State;
  try {
    next = { status: "ready", account: owner, employees: await listEmployees() };
  } catch {
    next = { status: "failed", account: owner };
  }
  // Someone may have signed out or switched accounts while this was loading.
  if (account?.id === owner.id) show(next);
}

function watchAccount() {
  if (watching) return;
  watching = true;
  supabase().auth.onAuthStateChange((_event, session) => {
    const next = session && { id: session.user.id, email: session.user.email ?? "" };
    if (account !== undefined && next?.id === account?.id) return;
    account = next;
    // Supabase must finish this callback before it can answer another request.
    setTimeout(reloadEmployees, 0);
  });
}

function subscribe(notify: () => void) {
  listeners.add(notify);
  watchAccount();
  return () => {
    listeners.delete(notify);
  };
}

export const useEmployeeState = () => useSyncExternalStore(subscribe, () => state, () => LOADING);

/** Null until the employees are ready, and while signed out. */
export function useEmployees() {
  const current = useEmployeeState();
  return current.status === "ready" ? current.employees : null;
}

function change(update: (employees: Employee[]) => Employee[]) {
  if (state.status === "ready") show({ ...state, employees: update(state.employees) });
}

/** These save first, then update the page. They return what went wrong, or null. */
export async function addEmployee(employee: NewEmployee): Promise<SaveProblem | null> {
  const { problem, employee: added } = await insertEmployee(employee);
  if (added) change((all) => [added, ...all]);
  return problem;
}

export async function removeEmployee(id: string) {
  const problem = await hideEmployee(id);
  if (!problem) change((all) => all.filter((e) => e.id !== id));
  return problem;
}

export async function saveEvaluation(id: string, period: PeriodNo, evaluation: Evaluation) {
  const problem = await upsertEvaluation(id, period, evaluation);
  if (!problem) change((all) => all.map((e) => (e.id === id ? { ...e, evaluations: { ...e.evaluations, [period]: evaluation } } : e)));
  return problem;
}

const changeLeaves = (id: string, update: (leaves: ShortLeave[]) => ShortLeave[]) =>
  change((all) => all.map((e) => (e.id === id ? { ...e, shortLeaves: update(e.shortLeaves) } : e)));

export async function addShortLeave(id: string, leave: NewShortLeave) {
  const { problem, leave: added } = await insertShortLeave(id, leave);
  if (added) changeLeaves(id, (leaves) => [...leaves, added]);
  return problem;
}

export async function removeShortLeave(id: string, leaveId: string) {
  const problem = await deleteShortLeave(leaveId);
  if (!problem) changeLeaves(id, (leaves) => leaves.filter((leave) => leave.id !== leaveId));
  return problem;
}

function subscribeToClock(notify: () => void) {
  const timer = setInterval(notify, 60_000);
  return () => clearInterval(timer);
}

/** Today's date, checked every minute. Null on the server. */
export const useToday = () =>
  useSyncExternalStore(subscribeToClock, () => localIso(new Date()), () => null);
