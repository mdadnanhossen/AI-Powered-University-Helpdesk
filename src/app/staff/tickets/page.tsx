"use client";

import * as React from "react";
import {
  EyeIcon,
  MessageSquareIcon,
  SearchIcon,
  TicketIcon,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";
import { PageHeader } from "@/components/shared/page-header";
import { SearchInput } from "@/components/shared/search-input";
import {
  FilterDropdown,
  type FilterOption,
} from "@/components/shared/filter-dropdown";
import { DataTable, type DataTableColumn } from "@/components/shared/data-table";
import { FormDialog } from "@/components/shared/form-dialog";
import { EmptyState } from "@/components/shared/empty-state";
import { CardListSkeleton } from "@/components/shared/loading-skeleton";
import { RequestError } from "@/components/shared/request-error";
import {
  PriorityBadge,
  StatusBadge,
} from "@/components/shared/status-badge";
import { useApi } from "@/hooks/use-api";
import { ticketService } from "@/services/ticket.service";
import {
  ticketPriorityOptions,
  ticketStatusOptions,
} from "@/lib/constants";
import type { Paginated, TicketDto, TicketStatus } from "@/types/api";

function formatDateTime(value: string) {
  return new Date(value).toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function StaffTicketsPage() {
  const [query, setQuery] = React.useState("");
  const [status, setStatus] = React.useState("all");
  const [priority, setPriority] = React.useState("all");
  const [activeId, setActiveId] = React.useState<string | null>(null);
  const [updating, setUpdating] = React.useState(false);

  const ticketsRequest = useApi<Paginated<TicketDto>>(
    "staff:tickets:all",
    () => ticketService.listAll({ limit: 200 }),
    { keepPreviousData: true },
  );

  const tickets = ticketsRequest.data?.items ?? [];
  const active = tickets.find((ticket) => ticket.id === activeId) ?? null;

  const filtered = tickets.filter((ticket) => {
    const normalised = query.trim().toLowerCase();
    const matchesQuery =
      normalised === "" ||
      ticket.subject.toLowerCase().includes(normalised) ||
      ticket.ticketNumber.toLowerCase().includes(normalised) ||
      ticket.studentName.toLowerCase().includes(normalised);
    const matchesStatus = status === "all" || ticket.status === status;
    const matchesPriority = priority === "all" || ticket.priority === priority;
    return matchesQuery && matchesStatus && matchesPriority;
  });

  const updateStatus = async (ticketId: string, nextStatus: TicketStatus) => {
    setUpdating(true);
    try {
      const updated = await ticketService.updateStatus(ticketId, nextStatus);
      ticketsRequest.setData((prev) =>
        prev
          ? {
              ...prev,
              items: prev.items.map((ticket) =>
                ticket.id === ticketId ? updated : ticket,
              ),
            }
          : prev!,
      );
      toast.success(
        `Status updated to ${nextStatus.replace("_", " ")}`,
      );
    } catch (error) {
      const message =
        error instanceof Error ? error.message : "Could not update status";
      toast.error(message);
    } finally {
      setUpdating(false);
    }
  };

  const columns: DataTableColumn<TicketDto>[] = [
    {
      key: "subject",
      header: "Ticket",
      mobileLabel: "Ticket",
      cell: (ticket) => (
        <div className="min-w-0">
          <p className="truncate font-medium">{ticket.subject}</p>
          <p className="text-[0.68rem] text-muted-foreground">
            {ticket.ticketNumber} · {ticket.category}
          </p>
        </div>
      ),
    },
    {
      key: "student",
      header: "Student",
      mobileLabel: "Student",
      cell: (ticket) => (
        <div className="min-w-0">
          <p className="truncate text-sm">{ticket.studentName}</p>
          <p className="text-[0.68rem] text-muted-foreground">
            {ticket.studentId}
          </p>
        </div>
      ),
    },
    {
      key: "priority",
      header: "Priority",
      mobileLabel: "Priority",
      cell: (ticket) => <PriorityBadge priority={ticket.priority} />,
    },
    {
      key: "status",
      header: "Status",
      mobileLabel: "Status",
      cell: (ticket) => <StatusBadge status={ticket.status} />,
    },
    {
      key: "assigned",
      header: "Assigned to",
      mobileLabel: "Assigned",
      className: "hidden lg:table-cell",
      cell: (ticket) => (
        <span className="text-sm text-muted-foreground">
          {ticket.assignee?.name ?? "Unassigned"}
        </span>
      ),
    },
    {
      key: "updated",
      header: "Updated",
      mobileLabel: "Updated",
      className: "hidden md:table-cell",
      cell: (ticket) => (
        <span className="text-sm text-muted-foreground">
          {formatDateTime(ticket.updatedAt)}
        </span>
      ),
    },
    {
      key: "actions",
      header: "",
      align: "end",
      hideOnMobile: false,
      mobileLabel: "",
      cell: (ticket) => (
        <Button
          size="sm"
          variant="outline"
          onClick={() => setActiveId(ticket.id)}
          aria-label={`View ${ticket.ticketNumber}`}
        >
          <EyeIcon /> View
        </Button>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="All Tickets"
        description="Search, filter and update the status of support tickets across the university."
      />

      <div className="flex flex-col gap-3 rounded-xl border bg-card p-3 lg:flex-row lg:items-center">
        <SearchInput
          value={query}
          onValueChange={setQuery}
          placeholder="Search ticket number, subject or student…"
          ariaLabel="Search tickets"
          className="lg:max-w-sm lg:flex-1"
        />
        <div className="flex flex-wrap items-center gap-2 lg:ml-auto">
          <FilterDropdown
            value={status}
            onValueChange={setStatus}
            options={ticketStatusOptions as FilterOption[]}
            ariaLabel="Filter by status"
          />
          <FilterDropdown
            value={priority}
            onValueChange={setPriority}
            options={ticketPriorityOptions as FilterOption[]}
            ariaLabel="Filter by priority"
          />
        </div>
      </div>

      {ticketsRequest.error ? (
        <RequestError
          message={ticketsRequest.error.message}
          onRetry={ticketsRequest.reload}
        />
      ) : ticketsRequest.loading ? (
        <CardListSkeleton rows={6} />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={SearchIcon}
          title="No tickets match your filters"
          description="Adjust the search term or reset the status and priority filters."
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
        <DataTable
          columns={columns}
          rows={filtered}
          rowKey={(ticket) => ticket.id}
          pageSize={8}
          onRowClick={(ticket) => setActiveId(ticket.id)}
          mobileTitle={(ticket) => ticket.subject}
          emptyMessage="No tickets found."
        />
      )}

      <FormDialog
        open={active !== null}
        onOpenChange={(open) => {
          if (!open) setActiveId(null);
        }}
        title={active ? `${active.ticketNumber} · ${active.category}` : ""}
        description={active?.subject}
        wide
        footer={
          <>
            <Button variant="outline" onClick={() => setActiveId(null)}>
              Close
            </Button>
          </>
        }
      >
        {active ? (
          <div className="space-y-4">
            <div className="flex flex-wrap items-center gap-2">
              <StatusBadge status={active.status} />
              <PriorityBadge priority={active.priority} />
              <span className="text-xs text-muted-foreground">
                {active.studentName} · {active.studentId} ·{" "}
                {active.department}
              </span>
            </div>

            <div className="flex flex-wrap items-center gap-3 rounded-lg border bg-muted/40 p-3">
              <Label htmlFor="ticket-status" className="text-sm">
                Update status
              </Label>
              <NativeSelect
                id="ticket-status"
                value={active.status}
                disabled={updating}
                onChange={(event) =>
                  updateStatus(active.id, event.target.value as TicketStatus)
                }
                className="w-full sm:w-48"
              >
                <NativeSelectOption value="open">Open</NativeSelectOption>
                <NativeSelectOption value="in_progress">
                  In progress
                </NativeSelectOption>
                <NativeSelectOption value="resolved">Resolved</NativeSelectOption>
                <NativeSelectOption value="closed">Closed</NativeSelectOption>
              </NativeSelect>
              <span className="ml-auto text-[0.68rem] text-muted-foreground">
                Created {formatDateTime(active.createdAt)}
              </span>
            </div>

            <div className="rounded-lg border bg-background p-3 text-sm leading-relaxed">
              <p className="mb-1 text-[0.68rem] font-medium tracking-wide text-muted-foreground uppercase">
                Original description
              </p>
              {active.description}
            </div>

            <div className="space-y-3 border-t pt-3">
              <p className="flex items-center gap-2 text-[0.68rem] font-medium tracking-wide text-muted-foreground uppercase">
                <MessageSquareIcon className="size-3.5" />
                Replies
              </p>
              <div className="flex flex-col items-center rounded-lg border border-dashed bg-muted/40 py-8 text-center">
                <p className="text-sm text-muted-foreground">
                  No data available yet.
                </p>
                <p className="mt-1 max-w-sm text-xs text-muted-foreground/70">
                  Ticket replies are not supported by the backend yet, so no
                  conversation thread can be shown here.
                </p>
              </div>
            </div>
          </div>
        ) : null}
      </FormDialog>

      {filtered.length === 0 ? null : (
        <p className="flex items-center gap-2 text-xs text-muted-foreground">
          <TicketIcon className="size-3.5" />
          {filtered.length} ticket(s) in the current view
        </p>
      )}
    </div>
  );
}
