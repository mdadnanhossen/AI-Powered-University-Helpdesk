"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeftIcon,
  MessagesSquareIcon,
  SearchIcon,
  SparklesIcon,
  Trash2Icon,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/page-header";
import { SearchInput } from "@/components/shared/search-input";
import { EmptyState } from "@/components/shared/empty-state";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { CardListSkeleton } from "@/components/shared/loading-skeleton";
import { RequestError } from "@/components/shared/request-error";
import { useApi } from "@/hooks/use-api";
import { isApiError } from "@/lib/api";
import { conversationService } from "@/services/conversation.service";
import type { ConversationDto, MessageDto, Paginated } from "@/types/api";
import { cn } from "@/lib/utils";

function formatDate(value: string) {
  return new Date(value).toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function ConversationsPage() {
  const [query, setQuery] = React.useState("");
  const [selectedId, setSelectedId] = React.useState<string | null>(null);
  const [deleting, setDeleting] = React.useState<string | null>(null);

  const conversationsRequest = useApi<Paginated<ConversationDto>>(
    "conversations",
    () => conversationService.list({ limit: 100 }),
  );

  const messagesRequest = useApi<Paginated<MessageDto>>(
    selectedId ? `messages:${selectedId}` : null,
    () => conversationService.listMessages(selectedId as string, { limit: 200 }),
  );

  const conversations = conversationsRequest.data?.items ?? [];

  const filtered = conversations.filter((conversation) => {
    const normalised = query.trim().toLowerCase();
    if (!normalised) return true;
    return (
      conversation.title.toLowerCase().includes(normalised) ||
      conversation.preview.toLowerCase().includes(normalised) ||
      conversation.category.toLowerCase().includes(normalised)
    );
  });

  const selected = conversations.find((item) => item.id === selectedId) ?? null;

  const removeConversation = async (conversation: ConversationDto) => {
    setDeleting(conversation.id);
    try {
      await conversationService.remove(conversation.id);
      if (conversation.id === selectedId) setSelectedId(null);
      conversationsRequest.reload();
      toast.success("Conversation deleted.");
    } catch (error) {
      toast.error(isApiError(error) ? error.message : "Something went wrong.");
    } finally {
      setDeleting(null);
    }
  };

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Conversations"
        description="Search, reopen and manage your previous chats with the assistant."
        actions={
          <Button render={<Link href="/dashboard/assistant" />}>
            <SparklesIcon /> New conversation
          </Button>
        }
      />

      <div className="grid gap-4 lg:grid-cols-[22rem_1fr]">
        <div
          className={cn(
            "flex min-h-[28rem] flex-col rounded-xl border bg-card",
            selectedId === null ? "flex" : "hidden lg:flex",
          )}
        >
          <div className="border-b p-3">
            <SearchInput
              value={query}
              onValueChange={setQuery}
              placeholder="Search conversations…"
              ariaLabel="Search conversations"
            />
          </div>

          <div className="flex-1 overflow-y-auto p-2 thin-scrollbar">
            {conversationsRequest.loading ? (
              <div className="p-2">
                <CardListSkeleton rows={4} />
              </div>
            ) : conversationsRequest.error ? (
              <div className="p-2">
                <RequestError
                  message={conversationsRequest.error.message}
                  onRetry={conversationsRequest.reload}
                  className="border-0 py-8"
                />
              </div>
            ) : filtered.length === 0 ? (
              <div className="p-3">
                <EmptyState
                  icon={SearchIcon}
                  title="No conversations found"
                  description={
                    conversations.length === 0
                      ? "You haven't started any conversations yet."
                      : "Try a different keyword."
                  }
                  action={
                    conversations.length > 0 ? (
                      <Button variant="outline" onClick={() => setQuery("")}>
                        Clear search
                      </Button>
                    ) : (
                      <Button render={<Link href="/dashboard/assistant" />}>
                        Start a chat
                      </Button>
                    )
                  }
                />
              </div>
            ) : (
              <ul className="space-y-1">
                {filtered.map((conversation) => (
                  <li key={conversation.id} className="group relative">
                    <button
                      type="button"
                      onClick={() => setSelectedId(conversation.id)}
                      className={cn(
                        "w-full rounded-lg px-3 py-2.5 pr-9 text-left transition-colors",
                        conversation.id === selectedId
                          ? "bg-accent text-accent-foreground"
                          : "hover:bg-accent/60",
                      )}
                    >
                      <span className="flex items-center gap-2">
                        <span className="truncate text-sm font-medium">
                          {conversation.title}
                        </span>
                        <span className="ml-auto shrink-0 text-[0.65rem] text-muted-foreground">
                          {conversation.category}
                        </span>
                      </span>
                      <span className="mt-1 block truncate text-xs text-muted-foreground">
                        {conversation.preview || "No messages yet"}
                      </span>
                      <span className="mt-1 block text-[0.65rem] text-muted-foreground">
                        {formatDate(conversation.updatedAt)}
                      </span>
                    </button>
                    <span className="absolute top-2.5 right-1.5">
                      <ConfirmDialog
                        trigger={
                          <Button
                            variant="ghost"
                            size="icon-xs"
                            aria-label={`Delete ${conversation.title}`}
                            disabled={deleting === conversation.id}
                            className="opacity-0 transition-opacity group-hover:opacity-100 focus-visible:opacity-100"
                          >
                            <Trash2Icon />
                          </Button>
                        }
                        title="Delete conversation?"
                        description={`“${conversation.title}” and all of its messages will be permanently removed.`}
                        confirmLabel="Delete"
                        destructive
                        onConfirm={() => void removeConversation(conversation)}
                      />
                    </span>
                  </li>
                ))}
              </ul>
            )}
          </div>
        </div>

        <div
          className={cn(
            "min-h-[28rem] rounded-xl border bg-card",
            selectedId === null ? "hidden lg:block" : "block",
          )}
        >
          {selected ? (
            <div className="flex h-full flex-col">
              <div className="flex items-start justify-between gap-3 border-b px-4 py-3.5">
                <div className="min-w-0">
                  <Button
                    variant="ghost"
                    size="xs"
                    className="mb-1 lg:hidden"
                    onClick={() => setSelectedId(null)}
                  >
                    <ArrowLeftIcon /> Back
                  </Button>
                  <h2 className="truncate font-heading text-sm font-semibold">
                    {selected.title}
                  </h2>
                  <p className="text-[0.68rem] text-muted-foreground">
                    {selected.category} · {formatDate(selected.updatedAt)}
                  </p>
                </div>
                <Button
                  size="sm"
                  render={<Link href="/dashboard/assistant" />}
                >
                  Continue in assistant
                </Button>
              </div>

              <div className="flex-1 space-y-5 overflow-y-auto px-4 py-5 thin-scrollbar">
                {messagesRequest.loading ? (
                  <CardListSkeleton rows={3} />
                ) : messagesRequest.error ? (
                  <RequestError
                    message={messagesRequest.error.message}
                    onRetry={messagesRequest.reload}
                    className="border-0"
                  />
                ) : (messagesRequest.data?.items.length ?? 0) === 0 ? (
                  <p className="py-8 text-center text-sm text-muted-foreground">
                    No messages in this conversation yet.
                  </p>
                ) : (
                  messagesRequest.data?.items.map((message) => (
                    <div key={message.id}>
                      {message.role === "user" ? (
                        <div className="flex justify-end">
                          <p className="max-w-[80%] rounded-2xl rounded-br-sm bg-primary px-3.5 py-2.5 text-sm text-primary-foreground">
                            {message.content}
                          </p>
                        </div>
                      ) : (
                        <div className="flex gap-2.5">
                          <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                            <SparklesIcon className="size-3.5" />
                          </span>
                          <div className="min-w-0 space-y-2">
                            <div className="rounded-2xl rounded-tl-sm border bg-background px-3.5 py-2.5 text-sm leading-relaxed whitespace-pre-line">
                              {message.content}
                            </div>
                          </div>
                        </div>
                      )}
                    </div>
                  ))
                )}
              </div>

              <div className="border-t px-4 py-3 text-[0.65rem] text-muted-foreground">
                Saved to your conversation history.
              </div>
            </div>
          ) : (
            <div className="flex h-full items-center justify-center p-6">
              <EmptyState
                icon={MessagesSquareIcon}
                title="Preview a conversation"
                description="Select a conversation from the list to read it here without leaving this page."
                action={
                  <Button
                    variant="outline"
                    render={<Link href="/dashboard/assistant" />}
                  >
                    Open the assistant
                  </Button>
                }
              />
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
