"use client";

import * as Sentry from "@sentry/nextjs";
import { useRouter } from "next/navigation";
import { startTransition, useEffect, useState } from "react";
import { ServerErrorContent } from "@/modules/errors/ServerErrorContent";
import { useRestoreDsfrTheme } from "@/modules/errors/useRestoreDsfrTheme";

// Error boundary for every page under the root layout. Errors caught here
// never reach Sentry on their own, so report them and show the event id as a
// reference the user can give to the support team.
export default function ErrorBoundary({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useRestoreDsfrTheme();
  const router = useRouter();
  const [reference, setReference] = useState(error.digest);

  useEffect(() => {
    setReference(Sentry.captureException(error) || error.digest);
  }, [error]);

  // Re-fetch the server data too, so a retry also recovers from an error
  // thrown while rendering on the server.
  const retry = () =>
    startTransition(() => {
      router.refresh();
      reset();
    });

  return <ServerErrorContent onRetry={retry} reference={reference} />;
}
