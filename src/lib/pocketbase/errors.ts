"use client";

type PocketBaseFieldError = {
  code?: string;
  message?: string;
};

type PocketBaseErrorResponse = {
  message?: string;
  data?: Record<string, PocketBaseFieldError | PocketBaseFieldError[]>;
};

type MaybePocketBaseError = {
  message?: string;
  response?: PocketBaseErrorResponse;
};

export function toPocketBaseError(error: unknown): Error {
  const formatted = formatPocketBaseError(error);
  return new Error(formatted);
}

export function formatPocketBaseError(error: unknown): string {
  const maybeError = error as MaybePocketBaseError;
  const response = maybeError.response;
  const fieldMessages = response?.data ? formatFieldErrors(response.data) : [];

  if (fieldMessages.length) {
    return fieldMessages.join(" ");
  }

  return response?.message ?? maybeError.message ?? "PocketBase request failed.";
}

function formatFieldErrors(
  data: Record<string, PocketBaseFieldError | PocketBaseFieldError[]>
): string[] {
  return Object.entries(data).flatMap(([field, value]) => {
    const errors = Array.isArray(value) ? value : [value];

    return errors.map((fieldError) => {
      const message = fieldError.message ?? fieldError.code ?? "Invalid value.";
      return `${field}: ${message}`;
    });
  });
}
