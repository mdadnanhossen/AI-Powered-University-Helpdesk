"use client";

import * as React from "react";
import { toast } from "sonner";
import {
  HistoryIcon,
  MessageSquarePlusIcon,
  SparklesIcon,
  Trash2Icon,
  XIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { ChatMessage } from "@/components/chat/chat-message";
import { ChatInput } from "@/components/chat/chat-input";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { CardListSkeleton } from "@/components/shared/loading-skeleton";
import { RequestError } from "@/components/shared/request-error";
import { useApi } from "@/hooks/use-api";
import { isApiError } from "@/lib/api";
import { conversationService } from "@/services/conversation.service";
import { suggestedQuestions } from "@/lib/constants";
import type { ConversationDto, MessageDto, Paginated } from "@/types/api";
import { cn } from "@/lib/utils";

function formatTime(value: string) {
  return new Date(value).toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function AssistantPage() {
  const [activeId, setActiveId] = React.useState<string | null>(null);
  const [input, setInput] = React.useState("");
  const [sending, setSending] = React.useState(false);
  const [historyOpen, setHistoryOpen] = React.useState(false);

  const conversationsRequest = useApi<Paginated<ConversationDto>>(
    "assistant:conversations",
    () => conversationService.list({ limit: 100 }),
  );

  const messagesRequest = useApi<Paginated<MessageDto>>(
    activeId ? `assistant:messages:${activeId}` : null,
    () => conversationService.listMessages(activeId as string, { limit: 200 }),
  );

  const conversations = conversationsRequest.data?.items ?? [];
  const messages = messagesRequest.data?.items ?? [];
  const activeConversation =
    conversations.find((item) => item.id === activeId) ?? null;

  const bottomRef = React.useRef<HTMLDivElement>(null);

  React.useEffect(() => {
    bottomRef.current?.scrollIntoView({ behavior: "smooth", block: "end" });
  }, [messages.length, sending, messagesRequest.loading]);

  const handleSend = async (text?: string) => {
    const content = (text ?? input).trim();
    if (!content || sending) return;

    setSending(true);
    setInput("");

    try {
      if (activeId) {
        const message = await conversationService.sendMessage(activeId, content);
        messagesRequest.setData((prev) =>
          prev
            ? { ...prev, items: [...prev.items, message] }
            : { items: [message], page: 1, limit: 200, total: 1, totalPages: 1 },
        );
        conversationsRequest.reload();
      } else {
        // First message of a new thread: create the conversation, save the
        // message, then open it (the message list loads from the server).
        const conversation = await conversationService.create({
          title: content.slice(0, 80),
        });
        await conversationService.sendMessage(conversation.id, content);
        conversationsRequest.reload();
        setActiveId(conversation.id);
      }
    } catch (error) {
      setInput(content); // Don't lose what the user typed.
      toast.error(
        isApiError(error)
          ? error.message
          : "Unable to send your message. Please try again.",
      );
    } finally {
      setSending(false);
    }
  };

  const handleNewChat = () => {
    setActiveId(null);
    setInput("");
    setHistoryOpen(false);
  };

  const openConversation = (conversation: ConversationDto) => {
    setActiveId(conversation.id);
    setHistoryOpen(false);
  };

  const deleteConversation = async (conversation: ConversationDto) => {
    try {
      await conversationService.remove(conversation.id);
      if (conversation.id === activeId) setActiveId(null);
      conversationsRequest.reload();
      toast.success("Conversation deleted.");
    } catch (error) {
      toast.error(isApiError(error) ? error.message : "Something went wrong.");
    }
  };

  const historySidebar = (
    <div className="flex h-full flex-col bg-muted/30">
      <div className="flex items-center gap-2 border-b px-3 py-3">
        <Button className="flex-1" onClick={handleNewChat}>
          <MessageSquarePlusIcon /> New chat
        </Button>
        <Button
          variant="ghost"
          size="icon-sm"
          className="lg:hidden"
          aria-label="Close history"
          onClick={() => setHistoryOpen(false)}
        >
          <XIcon />
        </Button>
      </div>

      <div className="flex-1 overflow-y-auto px-2 py-3 thin-scrollbar">
        <p className="px-2 pb-2 text-[0.68rem] font-semibold tracking-wider text-muted-foreground uppercase">
          History
        </p>

        {conversationsRequest.loading ? (
          <p className="px-2 py-6 text-center text-xs text-muted-foreground">
            Loading…
          </p>
        ) : conversationsRequest.error ? (
          <RequestError
            message={conversationsRequest.error.message}
            onRetry={conversationsRequest.reload}
            className="border-0 py-6"
          />
        ) : conversations.length === 0 ? (
          <p className="px-2 py-6 text-center text-xs text-muted-foreground">
            No saved conversations yet.
          </p>
        ) : (
          <ul className="space-y-1">
            {conversations.map((conversation) => (
              <li key={conversation.id} className="group relative">
                <button
                  type="button"
                  onClick={() => openConversation(conversation)}
                  className={cn(
                    "w-full rounded-lg px-2.5 py-2 pr-8 text-left transition-colors",
                    conversation.id === activeId
                      ? "bg-accent text-accent-foreground"
                      : "hover:bg-accent/60",
                  )}
                >
                  <span className="block truncate text-sm font-medium">
                    {conversation.title}
                  </span>
                  <span className="block truncate text-[0.68rem] text-muted-foreground">
                    {conversation.category} · {formatTime(conversation.updatedAt)}
                  </span>
                </button>
                <button
                  type="button"
                  aria-label={`Delete ${conversation.title}`}
                  onClick={() => void deleteConversation(conversation)}
                  className="absolute top-1/2 right-1.5 hidden -translate-y-1/2 rounded-md p-1.5 text-muted-foreground transition-colors hover:bg-background hover:text-destructive group-hover:block"
                >
                  <Trash2Icon className="size-3.5" />
                </button>
              </li>
            ))}
          </ul>
        )}
      </div>

      <div className="border-t px-3 py-3 text-[0.65rem] leading-relaxed text-muted-foreground">
        Messages are saved to your conversation history on the university
        helpdesk.
      </div>
    </div>
  );

  return (
    <div className="flex h-[calc(100dvh-6.75rem)] overflow-hidden rounded-xl border bg-card shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
      <aside className="hidden w-72 shrink-0 border-r lg:block">
        {historySidebar}
      </aside>

      {historyOpen ? (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="absolute inset-0 bg-black/30"
            onClick={() => setHistoryOpen(false)}
            aria-hidden="true"
          />
          <div className="relative h-full w-72 border-r bg-popover shadow-xl">
            {historySidebar}
          </div>
        </div>
      ) : null}

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="flex h-14 shrink-0 items-center gap-2 border-b px-3 sm:px-4">
          <Button
            variant="ghost"
            size="icon-sm"
            className="lg:hidden"
            aria-label="Open conversation history"
            onClick={() => setHistoryOpen(true)}
          >
            <HistoryIcon />
          </Button>
          <div className="min-w-0">
            <p className="truncate text-sm font-semibold">
              {activeConversation?.title ?? "New conversation"}
            </p>
            <p className="hidden truncate text-[0.68rem] text-muted-foreground sm:block">
              NUBT Assistant
            </p>
          </div>
          <div className="ml-auto flex items-center gap-2">
            <Badge
              variant="outline"
              className="hidden border-dashed text-muted-foreground sm:inline-flex"
            >
              AI replies not configured
            </Badge>
            {activeId ? (
              <ConfirmDialog
                trigger={
                  <Button variant="ghost" size="sm">
                    <Trash2Icon /> Delete
                  </Button>
                }
                title="Delete this conversation?"
                description="The conversation and all of its messages will be permanently removed."
                confirmLabel="Delete"
                destructive
                onConfirm={() => {
                  const conversation = conversations.find(
                    (item) => item.id === activeId,
                  );
                  if (conversation) void deleteConversation(conversation);
                }}
              />
            ) : null}
          </div>
        </header>

        <div className="flex-1 overflow-y-auto px-3 py-5 thin-scrollbar sm:px-6">
          <div className="mx-auto flex max-w-3xl flex-col gap-6">
            {messagesRequest.loading ? (
              <CardListSkeleton rows={3} />
            ) : messagesRequest.error ? (
              <RequestError
                message={messagesRequest.error.message}
                onRetry={messagesRequest.reload}
              />
            ) : messages.length === 0 && !sending ? (
              <div className="flex flex-col items-center py-8 text-center">
                <span className="flex size-12 items-center justify-center rounded-2xl bg-primary text-primary-foreground shadow-sm">
                  <SparklesIcon className="size-6" />
                </span>
                <h1 className="mt-4 font-heading text-xl font-semibold tracking-tight">
                  Ask your campus assistant
                </h1>
                <p className="mt-2 max-w-md text-sm text-muted-foreground">
                  Send a message to start a conversation. AI replies are not
                  configured on the server yet — your messages are saved to
                  your history.
                </p>

                <div className="mt-6 grid w-full max-w-2xl gap-2 sm:grid-cols-2">
                  {suggestedQuestions.map((question) => (
                    <button
                      key={question}
                      type="button"
                      onClick={() => void handleSend(question)}
                      className="group rounded-xl border bg-card p-3 text-left text-sm transition-all hover:-translate-y-0.5 hover:border-brand/50 hover:shadow-sm"
                    >
                      <span className="flex items-start gap-2">
                        <SparklesIcon className="mt-0.5 size-3.5 shrink-0 text-brand" />
                        <span>{question}</span>
                      </span>
                    </button>
                  ))}
                </div>
              </div>
            ) : (
              messages.map((message) => (
                <ChatMessage key={message.id} message={message} />
              ))
            )}

            {sending ? (
              <p className="mx-auto rounded-full border border-dashed px-3 py-1.5 text-[0.68rem] text-muted-foreground">
                Saving your message…
              </p>
            ) : null}

            {messages.length > 0 && !messagesRequest.loading ? (
              <p className="mx-auto max-w-lg rounded-full border border-dashed px-3 py-1.5 text-center text-[0.68rem] text-muted-foreground">
                The AI response service is not configured yet — messages are
                saved, but no automatic reply is generated.
              </p>
            ) : null}
            <div ref={bottomRef} />
          </div>
        </div>

        <div className="shrink-0 border-t bg-card px-3 py-3 sm:px-6">
          <div className="mx-auto max-w-3xl">
            <ChatInput
              value={input}
              onChange={setInput}
              onSend={() => void handleSend()}
              busy={false}
            />
          </div>
        </div>
      </div>
    </div>
  );
}
