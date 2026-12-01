import { AlertCircle, Inbox, Loader2, RefreshCw } from "lucide-react";
import { Button } from "./Button";

interface StatePanelProps {
  kind: "loading" | "empty" | "error" | "fallback";
  title: string;
  description: string;
  actionLabel?: string;
  onAction?: () => void;
}

export function StatePanel({
  kind,
  title,
  description,
  actionLabel,
  onAction,
}: StatePanelProps) {
  return (
    <div
      role={kind === "error" ? "alert" : "status"}
      className="flex flex-col items-start gap-3 rounded-[16px] bg-plate p-6 hairline-border"
    >
      <div className="flex items-center gap-2 text-ink-muted">
        {kind === "loading" && (
          <Loader2
            size={16}
            strokeWidth={1.5}
            className="animate-spin"
            aria-hidden="true"
          />
        )}
        {kind === "empty" && (
          <Inbox size={16} strokeWidth={1.5} aria-hidden="true" />
        )}
        {kind === "error" && (
          <AlertCircle
            size={16}
            strokeWidth={1.5}
            className="text-negative"
            aria-hidden="true"
          />
        )}
        {kind === "fallback" && (
          <RefreshCw size={16} strokeWidth={1.5} aria-hidden="true" />
        )}
        <span className="font-mono text-[12px] leading-4 text-ink-muted">
          {kind === "loading"
            ? "Loading"
            : kind === "empty"
              ? "No entries"
              : kind === "error"
                ? "Error"
                : "Fallback"}
        </span>
      </div>

      <div className="space-y-1">
        <h3 className="text-[15px] font-medium text-ink">{title}</h3>
        <p className="max-w-[44ch] text-[14px] leading-5 text-ink-secondary">
          {description}
        </p>
      </div>

      {actionLabel && onAction && (
        <Button variant="secondary" size="nav" onClick={onAction}>
          {actionLabel}
        </Button>
      )}
    </div>
  );
}
