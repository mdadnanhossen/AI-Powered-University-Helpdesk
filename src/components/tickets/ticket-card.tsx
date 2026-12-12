import Link from "next/link";
import { CalendarIcon, UserRoundIcon } from "lucide-react";

import {
  PriorityBadge,
  StatusBadge,
} from "@/components/shared/status-badge";
import type { TicketDto } from "@/types/api";
import { cn } from "@/lib/utils";

export function TicketCard({
  ticket,
  className,
  href,
}: {
  ticket: TicketDto;
  className?: string;
  href: string;
}) {
  const updated = new Date(ticket.updatedAt).toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });

  return (
    <Link
      href={href}
      className={cn(
        "group block rounded-xl border bg-card p-4 transition-all hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-md focus-visible:ring-2 focus-visible:ring-ring/60",
        className,
      )}
    >
      <div className="flex items-start justify-between gap-3">
        <div className="min-w-0">
          <p className="text-[0.68rem] font-medium tracking-wide text-muted-foreground uppercase">
            {ticket.ticketNumber} · {ticket.category}
          </p>
          <h3 className="mt-1 truncate font-heading text-sm font-semibold transition-colors group-hover:text-brand">
            {ticket.subject}
          </h3>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-1.5">
          <StatusBadge status={ticket.status} />
          <PriorityBadge priority={ticket.priority} />
        </div>
      </div>

      <p className="mt-2 line-clamp-2 text-sm leading-relaxed text-muted-foreground">
        {ticket.description}
      </p>

      <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-1.5 border-t pt-3 text-[0.68rem] text-muted-foreground">
        <span className="inline-flex items-center gap-1.5">
          <CalendarIcon className="size-3" /> Updated {updated}
        </span>
        <span className="inline-flex items-center gap-1.5">
          <UserRoundIcon className="size-3" />
          {ticket.assignee?.name ?? "Unassigned"}
        </span>
      </div>
    </Link>
  );
}
