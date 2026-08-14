"use client";

import type { PostgrestError } from "@supabase/supabase-js";

export function toSupabaseError(error: PostgrestError | Error | unknown): Error {
  return new Error(formatSupabaseError(error));
}

export function formatSupabaseError(
  error: PostgrestError | Error | unknown,
): string {
  if (!error || typeof error !== "object") {
    return "Supabase request failed.";
  }

  const maybeError = error as PostgrestError & { message?: string };

  if (maybeError.details) {
    return maybeError.details;
  }

  if (maybeError.hint) {
    return maybeError.hint;
  }

  return maybeError.message ?? "Supabase request failed.";
}
