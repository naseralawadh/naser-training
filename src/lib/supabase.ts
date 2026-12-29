import { type SupabaseClient, createClient } from "@supabase/supabase-js";

// Both values are public by design. The access rules in the database decide what each account can see.
const URL = process.env.NEXT_PUBLIC_SUPABASE_URL ?? "https://aexprtowoosxxqqjahsq.supabase.co";
const PUBLISHABLE_KEY = process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY ?? "sb_publishable_l8-rwMTLOqAoyZQoEx3lkQ_mWtTrioQ";

let client: SupabaseClient | null = null;

/** Browser only: the session is kept in the browser. */
export const supabase = () => (client ??= createClient(URL, PUBLISHABLE_KEY));
