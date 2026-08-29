import { createClient, type SupabaseClient } from "@supabase/supabase-js";

/**
 * Server-only Supabase client.
 *
 * It uses the secret key (`sb_secret_...`, formerly the `service_role` key),
 * which bypasses row-level security — so this module must never be imported
 * from a client component. The publishable/anon key will NOT work here: the
 * `leads` table has RLS on with no policies, so its inserts would be rejected.
 */
let client: SupabaseClient | null = null;

export function getSupabase(): SupabaseClient | null {
  const url = process.env.SUPABASE_URL;
  const secretKey =
    process.env.SUPABASE_SECRET_KEY ?? process.env.SUPABASE_SERVICE_ROLE_KEY;

  if (!url || !secretKey) return null;

  client ??= createClient(url, secretKey, {
    auth: { persistSession: false, autoRefreshToken: false },
  });

  return client;
}

export type Lead = {
  name: string;
  email: string;
  company?: string;
  role?: string;
  message?: string;
  source?: string;
};

export async function saveLead(lead: Lead): Promise<{ saved: boolean; reason?: string }> {
  const supabase = getSupabase();

  if (!supabase) {
    console.warn("[chat] Supabase is not configured; lead was not saved:", lead.email);
    return { saved: false, reason: "lead storage is not configured" };
  }

  const { error } = await supabase
    .from("leads")
    .insert({ ...lead, source: lead.source ?? "portfolio-chat" });

  if (error) {
    console.error("[chat] Failed to save lead:", error.message);
    return { saved: false, reason: "the message could not be stored" };
  }

  return { saved: true };
}
