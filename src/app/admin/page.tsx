"use client";

import Link from "next/link";
import {
  ArrowRightIcon,
  ActivityIcon,
  FileTextIcon,
  MessagesSquareIcon,
  TicketIcon,
  UsersIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import {
  Card,
  CardAction,
  CardContent,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { StatCardSkeleton, CardListSkeleton } from "@/components/shared/loading-skeleton";
import { RequestError } from "@/components/shared/request-error";
import { useApi } from "@/hooks/use-api";
import { ticketService } from "@/services/ticket.service";
import { faqService } from "@/services/faq.service";
import type { FaqDto, Paginated, TicketDto } from "@/types/api";

export default function AdminOverviewPage() {
  const ticketsRequest = useApi<Paginated<TicketDto>>("admin:tickets", () =>
    ticketService.listAll({ limit: 200 }),
  );
  const faqsRequest = useApi<Paginated<FaqDto>>("admin:faqs:overview", () =>
    faqService.list({ limit: 1 }),
  );

  const tickets = ticketsRequest.data?.items ?? [];
  const openTickets = tickets.filter(
    (ticket) => ticket.status === "open" || ticket.status === "in_progress",
  );
  const publishedFaqs =
    faqsRequest.data?.items.filter((faq) => faq.published).length ?? 0;

  const statsError = ticketsRequest.error;

  return (
    <div className="space-y-6">
      <PageHeader
        title="Admin Overview"
        description="Platform health, content and support volume across the helpdesk."
        actions={
          <Button render={<Link href="/admin/tickets" />}>
            <TicketIcon /> Manage tickets
          </Button>
        }
      />

      {statsError ? (
        <RequestError
          message={statsError.message}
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
                label="Registered users"
                value="—"
                description="No data available yet"
                icon={UsersIcon}
                tone="brand"
              />
              <StatCard
                label="Open tickets"
                value={openTickets.length}
                description="Awaiting resolution"
                icon={TicketIcon}
                tone="warning"
              />
              <StatCard
                label="Conversations"
                value="—"
                description="No data available yet"
                icon={MessagesSquareIcon}
                tone="accent"
              />
              <StatCard
                label="Published FAQs"
                value={faqsRequest.loading ? "…" : publishedFaqs}
                description="In the public help center"
                icon={FileTextIcon}
                tone="success"
              />
            </>
          )}
        </div>
      )}

      <div className="grid gap-4 lg:grid-cols-[1.4fr_1fr]">
        <Card>
          <CardHeader>
            <CardTitle>Ticket volume</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed bg-muted/40 py-14 text-center">
              <TicketIcon className="size-6 text-muted-foreground/50" />
              <p className="mt-3 text-sm text-muted-foreground">
                No data available yet.
              </p>
              <p className="mt-1 text-xs text-muted-foreground/70">
                Historical ticket statistics are not available from the backend.
              </p>
            </div>
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Recent activity</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="flex flex-col items-center justify-center rounded-xl border border-dashed bg-muted/40 py-14 text-center">
              <ActivityIcon className="size-6 text-muted-foreground/50" />
              <p className="mt-3 text-sm text-muted-foreground">
                No data available yet.
              </p>
              <p className="mt-1 text-xs text-muted-foreground/70">
                Activity logs are not available from the backend.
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
              render={<Link href="/admin/tickets" />}
            >
              Manage all <ArrowRightIcon />
            </Button>
          </CardAction>
          <CardTitle>Recently updated tickets</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {ticketsRequest.loading ? (
            <CardListSkeleton rows={5} />
          ) : tickets.length === 0 ? (
            <p className="py-6 text-center text-sm text-muted-foreground">
              No tickets yet. New support requests will show up here.
            </p>
          ) : (
            [...tickets]
              .sort(
                (a, b) =>
                  new Date(b.updatedAt).getTime() -
                  new Date(a.updatedAt).getTime(),
              )
              .slice(0, 6)
              .map((ticket) => (
                <Link
                  key={ticket.id}
                  href="/admin/tickets"
                  className="flex flex-wrap items-center gap-3 rounded-lg border bg-background/60 px-3.5 py-3 transition-colors hover:bg-muted/60"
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
                  <ArrowRightIcon className="size-4 shrink-0 text-muted-foreground" />
                </Link>
              ))
          )}
        </CardContent>
      </Card>

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardTitle>Quick management</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {[
              {
                href: "/admin/tickets",
                label: "Support tickets",
                note: "Review and assign",
              },
              {
                href: "/admin/faqs",
                label: "FAQs",
                note: "Publish help center answers",
              },
              {
                href: "/admin/users",
                label: "Manage users",
                note: "No data available yet",
              },
              {
                href: "/admin/announcements",
                label: "Announcements",
                note: "No data available yet",
              },
              {
                href: "/admin/settings",
                label: "Platform settings",
                note: "Session and theme",
              },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center justify-between gap-3 rounded-lg border bg-background/60 px-3.5 py-3 transition-colors hover:bg-muted/60"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium">{link.label}</p>
                  <p className="text-[0.68rem] text-muted-foreground">
                    {link.note}
                  </p>
                </div>
                <ArrowRightIcon className="size-4 shrink-0 text-muted-foreground" />
              </Link>
            ))}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardTitle>Content</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {[
              {
                href: "/admin/students",
                label: "Students",
                note: "No data available yet",
              },
              {
                href: "/admin/staff",
                label: "Staff",
                note: "No data available yet",
              },
              {
                href: "/admin/knowledge-base",
                label: "Knowledge base",
                note: "No data available yet",
              },
              {
                href: "/admin/activity",
                label: "Activity log",
                note: "No data available yet",
              },
              {
                href: "/admin/analytics",
                label: "Analytics",
                note: "No data available yet",
              },
            ].map((link) => (
              <Link
                key={link.href}
                href={link.href}
                className="flex items-center justify-between gap-3 rounded-lg border bg-background/60 px-3.5 py-3 transition-colors hover:bg-muted/60"
              >
                <div className="min-w-0">
                  <p className="text-sm font-medium">{link.label}</p>
                  <p className="text-[0.68rem] text-muted-foreground">
                    {link.note}
                  </p>
                </div>
                <ArrowRightIcon className="size-4 shrink-0 text-muted-foreground" />
              </Link>
            ))}
          </CardContent>
        </Card>
      </div>
    </div>
  );
}
