"use client";

import Link from "next/link";
import {
  ArrowRightIcon,
  BellIcon,
  BookOpenIcon,
  MessageSquareIcon,
  PlusIcon,
  SparklesIcon,
  TicketIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/page-header";
import { StatCard } from "@/components/shared/stat-card";
import { StatCardSkeleton, CardListSkeleton } from "@/components/shared/loading-skeleton";
import { StatusBadge, PriorityBadge } from "@/components/shared/status-badge";
import { RequestError } from "@/components/shared/request-error";
import { UserAvatar } from "@/components/shared/user-avatar";
import { RelativeTime } from "@/components/shared/relative-time";
import { useAuth } from "@/components/providers/auth-provider";
import { useApi } from "@/hooks/use-api";
import { ticketService } from "@/services/ticket.service";
import { conversationService } from "@/services/conversation.service";
import { getInitials } from "@/lib/utils";
import type { ConversationDto, Paginated, TicketDto } from "@/types/api";

export default function StudentOverviewPage() {
  const { profile, user } = useAuth();

  const tickets = useApi<Paginated<TicketDto>>("dashboard:tickets", () =>
    ticketService.listMine({ limit: 100 }),
  );
  const conversations = useApi<Paginated<ConversationDto>>(
    "dashboard:conversations",
    () => conversationService.list({ limit: 5 }),
  );

  const myTickets = tickets.data?.items ?? [];
  const openTickets = myTickets.filter(
    (ticket) => ticket.status === "open" || ticket.status === "in_progress",
  );
  const recentConversations = conversations.data?.items ?? [];
  const conversationTotal = conversations.data?.total ?? 0;

  const name = profile?.name || user?.name || "";
  const firstName = name.split(" ")[0] || "there";
  const profileSummary = profile
    ? [profile.department, profile.semester, profile.studentId]
        .filter(Boolean)
        .join(" · ") || "No academic details added yet"
    : "";

  const statsLoading = tickets.loading;
  const statsError = tickets.error;

  return (
    <div className="space-y-6">
      <PageHeader
        title={`Welcome back, ${firstName} 👋`}
        description={profileSummary}
        actions={
          <>
            <Button render={<Link href="/dashboard/assistant" />}>
              <SparklesIcon /> Ask AI
            </Button>
            <Button variant="outline" render={<Link href="/dashboard/tickets/new" />}>
              <PlusIcon /> New ticket
            </Button>
          </>
        }
      />

      {statsError ? (
        <RequestError
          message={statsError.message}
          onRetry={tickets.reload}
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {statsLoading ? (
            <>
              <StatCardSkeleton />
              <StatCardSkeleton />
              <StatCardSkeleton />
              <StatCardSkeleton />
            </>
          ) : (
            <>
              <StatCard
                label="Active tickets"
                value={openTickets.length}
                description={`${myTickets.length} total submitted`}
                icon={TicketIcon}
                tone="brand"
              />
              <StatCard
                label="Conversations"
                value={conversationTotal}
                description="Chat threads you've started"
                icon={SparklesIcon}
                tone="accent"
              />
              <StatCard
                label="Announcements"
                value="—"
                description="No data available yet"
                icon={BellIcon}
                tone="warning"
              />
              <StatCard
                label="Saved resources"
                value="—"
                description="No data available yet"
                icon={BookOpenIcon}
                tone="success"
              />
            </>
          )}
        </div>
      )}

      <div className="grid gap-4 lg:grid-cols-2">
        <Card>
          <CardHeader>
            <CardAction>
              <Button
                variant="ghost"
                size="sm"
                render={<Link href="/dashboard/conversations" />}
              >
                View all <ArrowRightIcon />
              </Button>
            </CardAction>
            <CardTitle>Recent conversations</CardTitle>
          </CardHeader>
          <CardContent className="space-y-1">
            {conversations.loading ? (
              <CardListSkeleton rows={3} />
            ) : conversations.error ? (
              <RequestError
                message={conversations.error.message}
                onRetry={conversations.reload}
                className="border-0 py-8"
              />
            ) : recentConversations.length === 0 ? (
              <p className="py-6 text-center text-sm text-muted-foreground">
                No conversations yet. Start one with the AI assistant.
              </p>
            ) : (
              recentConversations.slice(0, 4).map((conversation) => (
                <Link
                  key={conversation.id}
                  href="/dashboard/assistant"
                  className="flex items-center gap-3 rounded-lg px-2 py-2.5 transition-colors hover:bg-accent"
                >
                  <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                    <SparklesIcon className="size-4" />
                  </span>
                  <span className="min-w-0 flex-1">
                    <span className="block truncate text-sm font-medium">
                      {conversation.title}
                    </span>
                    <span className="block truncate text-xs text-muted-foreground">
                      {conversation.preview || "No messages yet"}
                    </span>
                  </span>
                  <span className="shrink-0 text-[0.68rem] text-muted-foreground">
                    <RelativeTime value={conversation.updatedAt} />
                  </span>
                </Link>
              ))
            )}
          </CardContent>
        </Card>

        <Card>
          <CardHeader>
            <CardAction>
              <Button
                variant="ghost"
                size="sm"
                render={<Link href="/dashboard/tickets" />}
              >
                View all <ArrowRightIcon />
              </Button>
            </CardAction>
            <CardTitle>Active support tickets</CardTitle>
          </CardHeader>
          <CardContent className="space-y-2">
            {tickets.loading ? (
              <CardListSkeleton rows={3} />
            ) : openTickets.length === 0 ? (
              <p className="py-6 text-center text-sm text-muted-foreground">
                No active tickets right now.
              </p>
            ) : (
              openTickets.map((ticket) => (
                <Link
                  key={ticket.id}
                  href={`/dashboard/tickets/${ticket.id}`}
                  className="block rounded-lg border bg-background/60 p-3 transition-colors hover:border-brand/40 hover:bg-accent/40"
                >
                  <div className="flex items-start justify-between gap-3">
                    <span className="min-w-0">
                      <span className="block truncate text-sm font-medium">
                        {ticket.subject}
                      </span>
                      <span className="mt-1 flex flex-wrap items-center gap-2 text-[0.68rem] text-muted-foreground">
                        {ticket.ticketNumber} · {ticket.category}
                      </span>
                    </span>
                    <StatusBadge status={ticket.status} />
                  </div>
                  <div className="mt-2 flex items-center justify-between">
                    <PriorityBadge priority={ticket.priority} />
                    <span className="text-[0.68rem] text-muted-foreground">
                      Updated <RelativeTime value={ticket.updatedAt} />
                    </span>
                  </div>
                </Link>
              ))
            )}
          </CardContent>
        </Card>
      </div>

      <Card>
        <CardHeader>
          <CardAction>
            <Button
              variant="ghost"
              size="sm"
              render={<Link href="/dashboard/announcements" />}
            >
              All announcements <ArrowRightIcon />
            </Button>
          </CardAction>
          <CardTitle>Recent announcements</CardTitle>
        </CardHeader>
        <CardContent>
          <p className="py-6 text-center text-sm text-muted-foreground">
            No announcements available yet.
          </p>
        </CardContent>
      </Card>

      <section>
        <h2 className="mb-3 font-heading text-sm font-semibold">
          Quick actions
        </h2>
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-4">
          {[
            {
              href: "/dashboard/assistant",
              icon: SparklesIcon,
              title: "Open the AI assistant",
              text: "Ask campus questions",
            },
            {
              href: "/dashboard/tickets/new",
              icon: PlusIcon,
              title: "Create a ticket",
              text: "Track a support request",
            },
            {
              href: "/dashboard/resources",
              icon: BookOpenIcon,
              title: "Browse resources",
              text: "Academic materials",
            },
            {
              href: "/dashboard/conversations",
              icon: MessageSquareIcon,
              title: "Conversation history",
              text: "Reopen past chats",
            },
          ].map((action) => {
            const Icon = action.icon;
            return (
              <Link
                key={action.href}
                href={action.href}
                className="group flex items-start gap-3 rounded-xl border bg-card p-4 transition-all hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-md"
              >
                <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
                  <Icon className="size-4" />
                </span>
                <span className="min-w-0">
                  <span className="block truncate text-sm font-medium">
                    {action.title}
                  </span>
                  <span className="block truncate text-xs text-muted-foreground">
                    {action.text}
                  </span>
                </span>
                <ArrowRightIcon className="ml-auto mt-1 size-4 shrink-0 text-muted-foreground transition-transform group-hover:translate-x-0.5" />
              </Link>
            );
          })}
        </div>
      </section>

      <div className="flex items-center gap-3 rounded-xl border bg-card p-4">
        <UserAvatar
          name={name || "Signed in"}
          fallback={getInitials(name || "?")}
        />
        <div className="min-w-0">
          <p className="truncate text-sm font-medium">
            Signed in as {name || user?.email}
          </p>
          <p className="truncate text-xs text-muted-foreground">
            {profile?.email || user?.email}
          </p>
        </div>
        <Button
          variant="outline"
          size="sm"
          className="ml-auto"
          render={<Link href="/dashboard/profile" />}
        >
          View profile
        </Button>
      </div>
    </div>
  );
}
