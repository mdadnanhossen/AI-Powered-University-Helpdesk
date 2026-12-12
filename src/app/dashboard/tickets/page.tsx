"use client";

import * as React from "react";
import Link from "next/link";
import { PlusIcon, SearchIcon, TicketIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/page-header";
import { SearchInput } from "@/components/shared/search-input";
import {
  FilterDropdown,
  type FilterOption,
} from "@/components/shared/filter-dropdown";
import { EmptyState } from "@/components/shared/empty-state";
import { CardListSkeleton } from "@/components/shared/loading-skeleton";
import { RequestError } from "@/components/shared/request-error";
import { TicketCard } from "@/components/tickets/ticket-card";
import { ticketPriorityOptions, ticketStatusOptions } from "@/lib/constants";
import { useApi } from "@/hooks/use-api";
import { ticketService } from "@/services/ticket.service";
import type { Paginated, TicketDto } from "@/types/api";

export default function MyTicketsPage() {
  const [query, setQuery] = React.useState("");
  const [status, setStatus] = React.useState("all");
  const [priority, setPriority] = React.useState("all");

  // The server only ever returns the signed-in user's own tickets.
  const myTicketsRequest = useApi<Paginated<TicketDto>>(
    "my-tickets",
    () => ticketService.listMine({ limit: 100 }),
    { keepPreviousData: true },
  );

  const myTickets = myTicketsRequest.data?.items ?? [];

  const filtered = myTickets.filter((ticket) => {
    const normalised = query.trim().toLowerCase();
    const matchesQuery =
      normalised === "" ||
      ticket.subject.toLowerCase().includes(normalised) ||
      ticket.ticketNumber.toLowerCase().includes(normalised) ||
      ticket.description.toLowerCase().includes(normalised);
    const matchesStatus = status === "all" || ticket.status === status;
    const matchesPriority = priority === "all" || ticket.priority === priority;
    return matchesQuery && matchesStatus && matchesPriority;
  });

  const statusCounts = myTickets.reduce<Record<string, number>>(
    (acc, ticket) => ({ ...acc, [ticket.status]: (acc[ticket.status] ?? 0) + 1 }),
    {},
  );

  const hasFilters =
    query.trim() !== "" || status !== "all" || priority !== "all";

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Tickets"
        description="Track your support requests and their current status in one place."
        actions={
          <Button render={<Link href="/dashboard/tickets/new" />}>
            <PlusIcon /> Create ticket
          </Button>
        }
      />

      <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
        {[
          { label: "Open", value: statusCounts.open ?? 0 },
          { label: "In progress", value: statusCounts.in_progress ?? 0 },
          { label: "Resolved", value: statusCounts.resolved ?? 0 },
          { label: "Closed", value: statusCounts.closed ?? 0 },
        ].map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between rounded-xl border bg-card px-4 py-3"
          >
            <span className="text-sm text-muted-foreground">{item.label}</span>
            <span className="font-heading text-lg font-semibold tabular-nums">
              {myTicketsRequest.loading ? "…" : item.value}
            </span>
          </div>
        ))}
      </div>

      <div className="flex flex-col gap-3 rounded-xl border bg-card p-3 sm:flex-row sm:items-center">
        <SearchInput
          value={query}
          onValueChange={setQuery}
          placeholder="Search by subject, ticket number or keyword…"
          ariaLabel="Search tickets"
          className="sm:max-w-sm sm:flex-1"
        />
        <div className="flex flex-wrap items-center gap-2 sm:ml-auto">
          <FilterDropdown
            value={status}
            onValueChange={setStatus}
            options={ticketStatusOptions as FilterOption[]}
            ariaLabel="Filter tickets by status"
          />
          <FilterDropdown
            value={priority}
            onValueChange={setPriority}
            options={ticketPriorityOptions as FilterOption[]}
            ariaLabel="Filter tickets by priority"
          />
        </div>
      </div>

      {myTicketsRequest.error ? (
        <RequestError
          message={myTicketsRequest.error.message}
          onRetry={myTicketsRequest.reload}
        />
      ) : myTicketsRequest.loading ? (
        <CardListSkeleton rows={5} />
      ) : myTickets.length === 0 ? (
        <EmptyState
          icon={TicketIcon}
          title="You haven't created any tickets yet"
          description="Submit a support ticket and it will show up here with its live status."
          action={
            <Button render={<Link href="/dashboard/tickets/new" />}>
              <PlusIcon /> Create your first ticket
            </Button>
          }
        />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={TicketIcon}
          title="No tickets match your filters"
          description="Adjust your search or clear the filters to see your support requests again."
          action={
            <Button
              variant="outline"
              onClick={() => {
                setQuery("");
                setStatus("all");
                setPriority("all");
              }}
            >
              Reset filters
            </Button>
          }
        />
      ) : (
        <div className="grid gap-3 lg:grid-cols-2">
          {filtered.map((ticket) => (
            <TicketCard
              key={ticket.id}
              ticket={ticket}
              href={`/dashboard/tickets/${ticket.id}`}
            />
          ))}
        </div>
      )}

      <p className="flex items-center gap-2 text-xs text-muted-foreground">
        <SearchIcon className="size-3.5" />
        Showing {filtered.length} of {myTickets.length}{" "}
        {myTickets.length === 1 ? "ticket" : "tickets"}
        {hasFilters ? " (filtered)" : ""}
      </p>
    </div>
  );
}
