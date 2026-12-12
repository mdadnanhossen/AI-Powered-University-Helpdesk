"use client";

import Link from "next/link";
import {
  ArrowRightIcon,
  CheckCircle2Icon,
  ClockIcon,
  InboxIcon,
  MessagesSquareIcon,
  TicketIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { StatCardSkeleton, CardListSkeleton } from "@/components/shared/loading-skeleton";
import { RelativeTime } from "@/components/shared/relative-time";
import { PriorityBadge, StatusBadge } from "@/components/shared/status-badge";
import { RequestError } from "@/components/shared/request-error";
import { useAuth } from "@/components/providers/auth-provider";
import { useApi } from "@/hooks/use-api";
import { ticketService } from "@/services/ticket.service";
import type { Paginated, TicketDto } from "@/types/api";

export default function StaffOverviewPage() {
  const { profile, user } = useAuth();

  const ticketsRequest = useApi<Paginated<TicketDto>>("staff:tickets", () =>
    ticketService.listAll({ limit: 100 }),
  );

  const tickets = ticketsRequest.data?.items ?? [];
  const pending = tickets.filter((ticket) => ticket.status === "open");
  const inProgress = tickets.filter(
    (ticket) => ticket.status === "in_progress",
  );
  const resolved = tickets.filter(
    (ticket) => ticket.status === "resolved" || ticket.status === "closed",
  );

  const recent = [...tickets]
    .sort(
      (a, b) => new Date(b.updatedAt).getTime() - new Date(a.updatedAt).getTime(),
    )
    .slice(0, 5);

  const name = profile?.name || user?.name || "there";
  const firstName = name.split(" ")[0] || "there";
  const roleLabel = profile?.role === "admin" ? "Administrator" : "Staff";

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Welcome, ${firstName}`}
        description={
          profile
            ? `${roleLabel} · ${profile.department || "No department set"}`
            : `${roleLabel} account`
        }
        actions={
          <Button render={<Link href="/staff/tickets" />}>
            <TicketIcon /> All tickets
          </Button>
        }
      />

      {ticketsRequest.error ? (
        <RequestError
          message={ticketsRequest.error.message}
          onRetry={ticketsRequest.reload}
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {ticketsRequest.loading ? (
            <>
              <StatCardSkeleton />
              <StatCardSkeleton />
              <StatCardSkeleton />
              <StatCardSkeleton />
            </>
          ) : (
            <>
              <StatCard
                label="Total tickets"
                value={tickets.length}
                description="Across all students"
                icon={TicketIcon}
                tone="brand"
              />
              <StatCard
                label="Pending (open)"
                value={pending.length}
                description="Waiting for first reply"
                icon={InboxIcon}
                tone="warning"
              />
              <StatCard
                label="In progress"
                value={inProgress.length}
                description="Being handled now"
                icon={ClockIcon}
                tone="accent"
              />
              <StatCard
                label="Resolved"
                value={resolved.length}
                description="Resolved or closed"
                icon={CheckCircle2Icon}
                tone="success"
              />
            </>
          )}
        </div>
      )}

      <div className="grid gap-4 lg:grid-cols-[1.3fr_1fr]">
        <Card>
          <CardHeader>
            <CardTitle>Support activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed bg-muted/40 py-10 text-center">
              <TicketIcon className="size-6 text-muted-foreground/50" />
              <p className="mt-3 text-sm text-muted-foreground">
                No data available yet.
              </p>
              <p className="mt-1 text-xs text-muted-foreground/70">
                Activity statistics are not available from the backend.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardAction>
              <Button
                variant="ghost"
                size="sm"
                render={<Link href="/staff/queries" />}
              >
                Open queue <ArrowRightIcon />
              </Button>
            </CardAction>
            <CardTitle>Student queries waiting</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed bg-muted/40 py-10 text-center">
              <MessagesSquareIcon className="size-6 text-muted-foreground/50" />
              <p className="mt-3 text-sm text-muted-foreground">
                No data available yet.
              </p>
            </div>
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardAction>
            <Button
              variant="ghost"
              size="sm"
              render={<Link href="/staff/tickets" />}
            >
              Manage all <ArrowRightIcon />
            </Button>
          </CardAction>
          <CardTitle>Recently updated tickets</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {ticketsRequest.loading ? (
            <CardListSkeleton rows={5} />
          ) : recent.length === 0 ? (
            <p className="py-6 text-center text-sm text-muted-foreground">
              No tickets yet. New support requests will show up here.
            </p>
          ) : (
            recent.map((ticket) => (
              <div
                key={ticket.id}
                className="flex flex-wrap items-center gap-3 rounded-lg border bg-background/60 px-3.5 py-3"
              >
                <div className="min-w-0 flex-1">
                  <p className="truncate text-sm font-medium">
                    {ticket.subject}
                  </p>
                  <p className="text-[0.68rem] text-muted-foreground">
                    {ticket.ticketNumber} · {ticket.studentName} ·{" "}
                    {ticket.category}
                  </p>
                </div>
                <div className="flex items-center gap-2">
                  <PriorityBadge priority={ticket.priority} />
                  <StatusBadge status={ticket.status} />
                </div>
                <span className="min-w-20 shrink-0 text-right text-[0.68rem] text-muted-foreground">
                  <RelativeTime value={ticket.updatedAt} />
                </span>
              </div>
            ))
          )}
        </CardContent>
      </Card>
    </div>
  );
}
