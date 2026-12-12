import { api } from "@/lib/api";
import type {
  CreateTicketInput,
  Paginated,
  TicketDto,
  TicketListQuery,
  TicketStatus,
  UpdateTicketInput,
} from "@/types/api";

export const ticketService = {
  /** Create a ticket for the authenticated user. Returns the created ticket. */
  create: (input: CreateTicketInput) => api.post<TicketDto>("/api/tickets", input),

  /** The authenticated user's own tickets (server enforces ownership). */
  listMine: (query: TicketListQuery = {}, signal?: AbortSignal) =>
    api.get<Paginated<TicketDto>>("/api/tickets/my", { query: { ...query }, signal }),

  /** All tickets — staff/admin only (403 otherwise). */
  listAll: (query: TicketListQuery = {}, signal?: AbortSignal) =>
    api.get<Paginated<TicketDto>>("/api/tickets", { query: { ...query }, signal }),

  /** Single ticket — owner or staff/admin. */
  getById: (id: string, signal?: AbortSignal) =>
    api.get<TicketDto>(`/api/tickets/${id}`, { signal }),

  /** Edit ticket fields (subject/description/category/priority). */
  update: (id: string, input: UpdateTicketInput) =>
    api.put<TicketDto>(`/api/tickets/${id}`, input),

  /** Change status — staff/admin only. */
  updateStatus: (id: string, status: TicketStatus) =>
    api.patch<TicketDto>(`/api/tickets/${id}/status`, { status }),

  /** Assign/unassign — staff/admin only. `assigneeId` of null unassigns. */
  assign: (id: string, assigneeId: string | null) =>
    api.patch<TicketDto>(`/api/tickets/${id}/assign`, { assignedTo: assigneeId }),
};
