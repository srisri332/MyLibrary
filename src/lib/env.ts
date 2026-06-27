export const pocketBaseUrl = process.env.NEXT_PUBLIC_POCKETBASE_URL?.trim() ?? "";

export const localFallbackEnabled =
  process.env.NEXT_PUBLIC_ENABLE_LOCAL_FALLBACK !== "false";

export function isPocketBaseConfigured(): boolean {
  return /^https?:\/\//i.test(pocketBaseUrl);
}
