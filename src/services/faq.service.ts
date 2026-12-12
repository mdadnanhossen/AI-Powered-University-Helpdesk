import { api } from "@/lib/api";
import type {
  CreateFaqInput,
  FaqDto,
  FaqListQuery,
  Paginated,
  UpdateFaqInput,
} from "@/types/api";

export const faqService = {
  /** Public FAQ list (only published FAQs are returned for non-staff users). */
  list: (query: FaqListQuery = {}, signal?: AbortSignal) =>
    api.get<Paginated<FaqDto>>("/api/faqs", { query: { ...query }, signal }),

  /** Single FAQ — increments the view counter. */
  getById: (id: string, signal?: AbortSignal) =>
    api.get<FaqDto>(`/api/faqs/${id}`, { signal }),

  /** Create an FAQ — staff/admin only. */
  create: (input: CreateFaqInput) => api.post<FaqDto>("/api/faqs", input),

  /** Update an FAQ — staff/admin only. */
  update: (id: string, input: UpdateFaqInput) =>
    api.put<FaqDto>(`/api/faqs/${id}`, input),

  /** Delete an FAQ — staff/admin only. */
  remove: (id: string) => api.delete<{ id: string; deleted: boolean }>(`/api/faqs/${id}`),
};
