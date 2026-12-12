"use client";

import { useMemo, useState } from "react";
import {
  EyeIcon,
  SearchIcon,
  TicketIcon,
} from "lucide-react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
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
import { toApiError } from "@/lib/api";
import { cn } from "@/lib/utils";
import type { Paginated, TicketDto, TicketStatus } from "@/types/api";

function formatDateTime(value: string) {
  return new Date(value).toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function AdminTicketsPage() {
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState("all");
  const [priority, setPriority] = useState("all");
  const [activeId, setActiveId] = useState<string | null>(null);
  const [draftStatus, setDraftStatus] = useState<TicketStatus>("open");
  const [saving, setSaving] = useState(false);

  const ticketsRequest = useApi<Paginated<TicketDto>>(
    "admin:tickets:all",
    () => ticketService.listAll({ limit: 200 }),
    { keepPreviousData: true },
  );

  const tickets = useMemo(
    () => ticketsRequest.data?.items ?? [],
    [ticketsRequest.data],
  );
  const active = tickets.find((ticket) => ticket.id === activeId) ?? null;

  const filtered = useMemo(() => {
    const normalised = query.trim().toLowerCase();
    return tickets.filter((ticket) => {
      const matchesStatus = status === "all" || ticket.status === status;
      const matchesPriority =
        priority === "all" || ticket.priority === priority;
      const matchesQuery =
        normalised === "" ||
        ticket.subject.toLowerCase().includes(normalised) ||
        ticket.ticketNumber.toLowerCase().includes(normalised) ||
        ticket.studentName.toLowerCase().includes(normalised) ||
        ticket.category.toLowerCase().includes(normalised);
      return matchesStatus && matchesPriority && matchesQuery;
    });
  }, [tickets, query, status, priority]);

  const openDetail = (ticket: TicketDto) => {
    setActiveId(ticket.id);
    setDraftStatus(ticket.status);
  };

  const saveTicket = async () => {
    if (!active || draftStatus === active.status) {
      setActiveId(null);
      return;
    }
    setSaving(true);
    try {
      const updated = await ticketService.updateStatus(active.id, draftStatus);
      ticketsRequest.setData((prev) =>
        prev
          ? {
              ...prev,
              items: prev.items.map((ticket) =>
                ticket.id === updated.id ? updated : ticket,
              ),
            }
          : prev!,
      );
      setActiveId(null);
      toast.success(`Status updated to ${draftStatus.replace("_", " ")}`);
    } catch (error) {
      toast.error(toApiError(error).message);
    } finally {
      setSaving(false);
    }
  };

  const columns: DataTableColumn<TicketDto>[] = [
    {
      key: "ticket",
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
      className: "hidden lg:table-cell",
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
      mobileLabel: "Actions",
      cell: (ticket) => (
        <Button
          size="sm"
          variant="outline"
          onClick={() => openDetail(ticket)}
          aria-label={`View ${ticket.ticketNumber}`}
        >
          <EyeIcon /> View
        </Button>
      ),
    },
  ];

  const statusCounts = {
    open: tickets.filter((ticket) => ticket.status === "open").length,
    inProgress: tickets.filter((ticket) => ticket.status === "in_progress")
      .length,
    resolved: tickets.filter((ticket) => ticket.status === "resolved").length,
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="Support Tickets"
        description="Platform-wide queue with status control."
        actions={
          <Badge variant="outline" className="text-muted-foreground">
            {ticketsRequest.loading ? "…" : tickets.length} tickets
          </Badge>
        }
      />

      <div className="grid gap-3 sm:grid-cols-3">
        {[
          { label: "Open", value: statusCounts.open, tone: "text-indigo-600 dark:text-indigo-300" },
          {
            label: "In progress",
            value: statusCounts.inProgress,
            tone: "text-amber-600 dark:text-amber-300",
          },
          {
            label: "Resolved",
            value: statusCounts.resolved,
            tone: "text-emerald-600 dark:text-emerald-300",
          },
        ].map((item) => (
          <div
            key={item.label}
            className="flex items-center justify-between rounded-xl border bg-card px-4 py-3"
          >
            <span className="text-sm text-muted-foreground">{item.label}</span>
            <span className={cn("text-xl font-semibold tabular-nums", item.tone)}>
              {ticketsRequest.loading ? "…" : item.value}
            </span>
          </div>
        ))}
      </div>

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
          <span className="text-xs text-muted-foreground">
            {filtered.length} of {tickets.length}
          </span>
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
          onRowClick={openDetail}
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
            <Button onClick={saveTicket} disabled={saving}>
              <TicketIcon /> {saving ? "Saving…" : "Save changes"}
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
                {active.studentName} · {active.studentId} · {active.department}
              </span>
            </div>

            <div className="rounded-lg border bg-background p-3 text-sm leading-relaxed">
              <p className="mb-1 text-[0.68rem] font-medium tracking-wide text-muted-foreground uppercase">
                Description
              </p>
              {active.description}
            </div>

            <div className="grid gap-4 border-t pt-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="ticket-status">Status</Label>
                <NativeSelect
                  id="ticket-status"
                  value={draftStatus}
                  disabled={saving}
                  onChange={(event) =>
                    setDraftStatus(event.target.value as TicketStatus)
                  }
                  className="w-full"
                >
                  <NativeSelectOption value="open">Open</NativeSelectOption>
                  <NativeSelectOption value="in_progress">
                    In progress
                  </NativeSelectOption>
                  <NativeSelectOption value="resolved">Resolved</NativeSelectOption>
                  <NativeSelectOption value="closed">Closed</NativeSelectOption>
                </NativeSelect>
              </div>

              <div className="space-y-1.5">
                <Label>Assigned to</Label>
                <div className="rounded-md border bg-muted/40 px-3 py-2 text-sm text-muted-foreground">
                  {active.assignee?.name ?? "Unassigned"}
                </div>
                <p className="text-[0.68rem] text-muted-foreground">
                  Assignment is not editable yet — no staff directory endpoint.
                </p>
              </div>
            </div>

            <div className="space-y-2 border-t pt-4">
              <p className="text-[0.68rem] font-medium tracking-wide text-muted-foreground uppercase">
                Replies
              </p>
              <div className="flex flex-col items-center rounded-lg border border-dashed bg-muted/40 py-8 text-center">
                <p className="text-sm text-muted-foreground">
                  No data available yet.
                </p>
                <p className="mt-1 max-w-sm text-xs text-muted-foreground/70">
                  Ticket replies are not supported by the backend yet.
                </p>
              </div>
            </div>

            <p className="rounded-lg border border-dashed bg-muted/40 p-3 text-xs text-muted-foreground">
              Created {formatDateTime(active.createdAt)} · last updated{" "}
              {formatDateTime(active.updatedAt)}
            </p>
          </div>
        ) : null}
      </FormDialog>
    </div>
  );
}
