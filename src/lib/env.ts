export const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL?.trim() ?? "";
// Client-facing publishable key (safe to expose in the browser)
export const supabasePublishableKey =
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY?.trim() ?? "";
// Server-only service role key — DO NOT expose this to the browser
export const supabaseServiceRoleKey =
  process.env.SUPABASE_SERVICE_ROLE_KEY?.trim() ?? "";

export const localFallbackEnabled =
  process.env.NEXT_PUBLIC_ENABLE_LOCAL_FALLBACK !== "false";

export function isSupabaseConfigured(): boolean {
  return /^https?:\/\//i.test(supabaseUrl) && supabasePublishableKey.length > 0;
}
