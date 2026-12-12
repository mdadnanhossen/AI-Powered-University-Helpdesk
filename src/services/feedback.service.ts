import { api } from "@/lib/api";
import type { CreateFeedbackInput, FeedbackDto, ListQuery, Paginated } from "@/types/api";

export const feedbackService = {
  /** Submit ticket feedback (rating 1–5, optional related ticket). */
  create: (input: CreateFeedbackInput) => api.post<FeedbackDto>("/api/feedback", input),

  /** The authenticated user's own feedback. */
  listMy: (query: ListQuery = {}, signal?: AbortSignal) =>
    api.get<Paginated<FeedbackDto>>("/api/feedback/my", { query: { ...query }, signal }),
};
