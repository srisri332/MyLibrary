"use client";

import { Button } from "@/components/ui/button";
import { Notice } from "@/components/ui/notice";

export default function ErrorPage({
  error,
  reset
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  return (
    <Notice title="Something broke" tone="error">
      <p>{error.message || "The page could not be rendered."}</p>
      <Button className="mt-4" onClick={reset} variant="secondary">
        Try again
      </Button>
    </Notice>
  );
}
