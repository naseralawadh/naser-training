import { supabase } from "./supabase";

export type AuthProblem = "wrong" | "unconfirmed" | "weakPassword" | "badEmail" | "tooMany" | "closed" | "exists" | "failed";

const PROBLEMS: Record<string, AuthProblem> = {
  invalid_credentials: "wrong",
  email_not_confirmed: "unconfirmed",
  weak_password: "weakPassword",
  email_address_invalid: "badEmail",
  validation_failed: "badEmail",
  over_email_send_rate_limit: "tooMany",
  over_request_rate_limit: "tooMany",
  email_address_not_authorized: "closed",
  signup_disabled: "closed",
  user_already_exists: "exists",
  email_exists: "exists",
};
const problem = (error: { code?: string } | null) => (error ? (PROBLEMS[error.code ?? ""] ?? "failed") : null);

export async function signIn(email: string, password: string) {
  const { error } = await supabase().auth.signInWithPassword({ email, password });
  return { problem: problem(error), checkEmail: false };
}

/** `checkEmail` means the account waits for the link in the confirmation email. */
export async function signUp(email: string, password: string) {
  const { data, error } = await supabase().auth.signUp({ email, password, options: { emailRedirectTo: window.location.href.split("#")[0] } });
  return { problem: problem(error), checkEmail: !error && !data.session };
}

/** Signs out on this device only. */
export const signOut = () => supabase().auth.signOut({ scope: "local" });
