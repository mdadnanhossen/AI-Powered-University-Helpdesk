"use client";

import { useMounted } from "@/hooks/use-mounted";
import { cn } from "@/lib/utils";

function formatAbsolute(value: string) {
  const date = new Date(value);
  if (Number.isNaN(date.getTime())) return value;
  return date.toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

function formatRelative(value: string) {
  const diff = Date.now() - new Date(value).getTime();
  const hours = Math.floor(diff / 3_600_000);
  if (hours < 1) return "just now";
  if (hours < 24) return `${hours}h ago`;
  const days = Math.floor(hours / 24);
  return days === 1 ? "yesterday" : `${days}d ago`;
}

/**
 * Renders a deterministic absolute timestamp while prerendering/hydrating and
 * switches to a relative label ("3h ago") on the client, so `Date.now()` is
 * never evaluated during static generation.
 */
export function RelativeTime({
  value,
  className,
}: {
  value: string;
  className?: string;
}) {
  const mounted = useMounted();

  return (
    <time
      dateTime={value}
      className={cn(className)}
      suppressHydrationWarning
    >
      {mounted ? formatRelative(value) : formatAbsolute(value)}
    </time>
  );
}
