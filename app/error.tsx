"use client";

import { useEffect } from "react";
import { StatePanel } from "@/components/ui/StatePanel";

export default function GlobalErrorPage({
  error,
  reset,
}: {
  error: Error & { digest?: string };
  reset: () => void;
}) {
  useEffect(() => {
    void error;
  }, [error]);

  return (
    <div className="mx-auto flex min-h-[calc(100svh-180px)] max-w-[1440px] flex-col justify-center px-6 py-16 md:px-8">
      <div className="max-w-[36rem]">
        <StatePanel
          kind="error"
          title="Something went wrong"
          description="An unexpected error occurred while rendering this page. You can try loading it again."
          actionLabel="Try again"
          onAction={reset}
        />
      </div>
    </div>
  );
}
