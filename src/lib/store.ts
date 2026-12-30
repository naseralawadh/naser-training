"use client";

import { useMemo, useSyncExternalStore } from "react";
import { signOut, signUp } from "./auth";
import { decideShortLeave, deleteMyAccount, deleteShortLeave, getManagerName, getProfile, hideEmployee, insertEmployee, insertProfile, insertShortLeave, listEmployees, updateEmployeeEmail, updateShortLeave, upsertEvaluation } from "./database";
import { localIso } from "./dates";
import { supabase } from "./supabase";
import type { Employee, Evaluation, NewEmployee, NewShortLeave, PeriodNo, Profile, SaveProblem, ShortLeave } from "./types";

type Account = { id: string; email: string };
/** `manager` is the manager's name, or null for every other account. */
type Ready = { status: "ready"; account: Account; profile: Profile | null; manager: string | null; employees: Employee[] };
type State = { status: "loading" } | { status: "signedOut" } | { status: "failed"; account: Account } | Ready;

const LOADING: State = { status: "loading" };
const listeners = new Set<() => void>();
let state: State = LOADING;
/** Undefined until Supabase says whether someone is signed in. */
let account: Account | null | undefined;
let watching = false;
/** Details typed at sign-up. They are saved once the new account is signed in. */
let newAccount: { email: string; profile: Profile } | null = null;

function show(next: State) {
  state = next;
  listeners.forEach((notify) => notify());
}

async function loadProfile(owner: Account) {
  const saved = await getProfile();
  if (saved || newAccount?.email !== owner.email.toLowerCase()) return saved;
  const { profile } = newAccount;
  // If this fails, the page asks for the details again.
  return (await insertProfile(profile)) ? null : profile;
}

export async function reloadEmployees() {
  const owner = account;
  if (!owner) return show({ status: "signedOut" });
  show(LOADING);
  let next: State;
  try {
    const [profile, manager, employees] = await Promise.all([loadProfile(owner), getManagerName(), listEmployees(owner.id)]);
    next = { status: "ready", account: owner, profile, manager, employees };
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

/** The account's own employees. Null until they are ready, and while signed out. */
export function useEmployees() {
  const current = useEmployeeState();
  const all = current.status === "ready" ? current.employees : null;
  return useMemo(() => all && all.filter((e) => e.mine), [all]);
}

/** The employee record linked to this account's email, if there is one. */
export const findSelf = (employees: Employee[], email: string) => employees.find((e) => e.email && e.email === email.toLowerCase());

function change(update: (employees: Employee[]) => Employee[]) {
  if (state.status === "ready") show({ ...state, employees: update(state.employees) });
}

export function createAccount(email: string, password: string, profile: Profile) {
  newAccount = { email: email.toLowerCase(), profile };
  return signUp(email, password);
}

export async function completeProfile(profile: Profile) {
  const problem = await insertProfile(profile);
  if (!problem && state.status === "ready") show({ ...state, profile });
  return problem;
}

export async function removeAccount() {
  const problem = await deleteMyAccount();
  if (!problem) {
    newAccount = null;
    await signOut();
  }
  return problem;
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

export async function linkAccount(id: string, email: string) {
  const problem = await updateEmployeeEmail(id, email);
  if (!problem) change((all) => all.map((e) => (e.id === id ? { ...e, email } : e)));
  return problem;
}

/** Employees send requests that wait for an answer. Everyone else records an approved short leave. */
export async function addShortLeave(id: string, leave: NewShortLeave, asRequest: boolean) {
  const { problem, leave: added } = await insertShortLeave(id, leave, asRequest ? "pending" : "approved");
  if (added) changeLeaves(id, (leaves) => [...leaves, added]);
  return problem;
}

export async function editShortLeave(id: string, leaveId: string, leave: NewShortLeave) {
  const problem = await updateShortLeave(leaveId, leave);
  if (!problem) changeLeaves(id, (leaves) => leaves.map((old) => (old.id === leaveId ? { ...old, ...leave } : old)));
  return problem;
}

export async function decideLeave(id: string, leaveId: string, approve: boolean) {
  const problem = await decideShortLeave(leaveId, approve);
  if (!problem) changeLeaves(id, (leaves) => leaves.map((old) => (old.id === leaveId ? { ...old, status: approve ? "approved" : "rejected" } : old)));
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
