import { api } from "@/lib/api";
import type {
  ConversationDto,
  CreateConversationInput,
  ListQuery,
  MessageDto,
  Paginated,
} from "@/types/api";

export const conversationService = {
  /** The authenticated user's conversations (newest first, with a live preview). */
  list: (query: ListQuery = {}, signal?: AbortSignal) =>
    api.get<Paginated<ConversationDto>>("/api/conversations", { query: { ...query }, signal }),

  /** Create a new conversation thread. */
  create: (input: CreateConversationInput = {}) =>
    api.post<ConversationDto>("/api/conversations", input),

  /** Single conversation — owner or staff/admin. */
  getById: (id: string, signal?: AbortSignal) =>
    api.get<ConversationDto>(`/api/conversations/${id}`, { signal }),

  /** Rename/recategorise — owner only. */
  update: (id: string, input: { title?: string; category?: string }) =>
    api.put<ConversationDto>(`/api/conversations/${id}`, input),

  /** Delete a conversation and all of its messages — owner only. */
  remove: (id: string) =>
    api.delete<{ id: string; deleted: boolean }>(`/api/conversations/${id}`),

  /** Messages of a conversation, chronological (oldest first). */
  listMessages: (id: string, query: ListQuery = {}, signal?: AbortSignal) =>
    api.get<Paginated<MessageDto>>(`/api/conversations/${id}/messages`, {
      query: { ...query },
      signal,
    }),

  /**
   * Send a message — owner only. The server forces `role: "user"`.
   * NOTE: the backend does not generate AI replies yet; it only persists
   * the message.
   */
  sendMessage: (id: string, content: string) =>
    api.post<MessageDto>(`/api/conversations/${id}/messages`, { content }),
};
