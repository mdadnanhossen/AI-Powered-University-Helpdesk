/**
 * Response shapes returned by the university helpdesk backend
 * (http://localhost:5000 — see `university-helpdesk-server`).
 *
 * Every app endpoint responds with one of these envelopes:
 *   success: { success: true; data: T }
 *   failure: { success: false; error: { message: string; details?: { path, message }[] } }
 */

export interface ApiErrorDetail {
  path: string;
  message: string;
}

export interface ApiSuccessEnvelope<T> {
  success: true;
  data: T;
}

export interface ApiFailureEnvelope {
  success: false;
  error: {
    message: string;
    details?: ApiErrorDetail[];
  };
}

export type ApiEnvelope<T> = ApiSuccessEnvelope<T> | ApiFailureEnvelope;

/* ------------------------------------------------------------------ */
/* Shared enums (must mirror the backend validators)                   */
/* ------------------------------------------------------------------ */

export type Role = "student" | "staff" | "admin";

export type TicketStatus = "open" | "in_progress" | "resolved" | "closed";

export type TicketPriority = "low" | "medium" | "high" | "urgent";

export type TicketCategory =
  | "Admissions"
  | "Examinations"
  | "Academics"
  | "IT Support"
  | "Finance & Fees"
  | "Library"
  | "Student Affairs"
  | "Transport"
  | "Other";

export type FaqCategory =
  | "Admissions"
  | "Academics"
  | "Examinations"
  | "Fees & Finance"
  | "Campus Services"
  | "AI Assistant";

export type Department =
  | "Computer Science & Engineering"
  | "Business Administration"
  | "Accounting & Finance"
  | "Marketing"
  | "Electrical & Electronic Engineering"
  | "English"
  | "Law"
  | "Public Health";

export type Semester =
  | "1st Semester"
  | "2nd Semester"
  | "3rd Semester"
  | "4th Semester"
  | "5th Semester"
  | "6th Semester"
  | "7th Semester"
  | "8th Semester";

/* ------------------------------------------------------------------ */
/* DTOs                                                                */
/* ------------------------------------------------------------------ */

export interface HealthDto {
  status: "ok" | "degraded";
  database: "connected" | "disconnected";
  environment: string;
  timestamp: string;
  uptimeSeconds: number;
}

/** `GET/PUT /api/profile` */
export interface ProfileDto {
  id: string;
  userId: string;
  name: string;
  email: string;
  role: Role;
  department: string;
  semester: string;
  studentId: string;
  phone: string;
  bio: string;
  emailVerified: boolean;
  createdAt: string;
  updatedAt: string;
}

/** Fields accepted by `PUT /api/profile` (role/email can never be self-edited). */
export interface UpdateProfileInput {
  name?: string;
  department?: string;
  semester?: string;
  studentId?: string;
  phone?: string;
  bio?: string;
}

export interface TicketAssignee {
  id: string;
  name: string | null;
  email: string | null;
}

/** `TicketDto` returned by the ticket endpoints. */
export interface TicketDto {
  id: string;
  ticketNumber: string;
  subject: string;
  description: string;
  category: string;
  status: TicketStatus;
  priority: TicketPriority;
  assignedTo: string | null;
  resolutionNote: string | null;
  studentName: string;
  studentId: string;
  department: string;
  createdAt: string;
  updatedAt: string;
  assignee: TicketAssignee | null;
}

export interface CreateTicketInput {
  subject: string;
  description: string;
  category: string;
  priority?: TicketPriority;
}

export interface UpdateTicketInput {
  subject?: string;
  description?: string;
  category?: string;
  priority?: TicketPriority;
}

export interface TicketListQuery {
  status?: TicketStatus | "";
  category?: string;
  priority?: TicketPriority | "";
  search?: string;
  assignedTo?: string;
  page?: number;
  limit?: number;
}

/** `FaqDto` returned by the FAQ endpoints. */
export interface FaqDto {
  id: string;
  question: string;
  answer: string;
  category: string;
  published: boolean;
  views: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateFaqInput {
  question: string;
  answer: string;
  category: string;
  published?: boolean;
}

export interface UpdateFaqInput {
  question?: string;
  answer?: string;
  category?: string;
  published?: boolean;
}

export interface FaqListQuery {
  category?: string;
  search?: string;
  published?: boolean;
  page?: number;
  limit?: number;
}

/** `ConversationDto` — a chat thread owned by the signed-in user. */
export interface ConversationDto {
  id: string;
  title: string;
  category: string;
  preview: string;
  messageCount: number;
  createdAt: string;
  updatedAt: string;
}

export interface CreateConversationInput {
  title?: string;
  category?: string;
}

/** `MessageDto` — note: the backend only ever stores `role: "user"` today. */
export interface MessageDto {
  id: string;
  conversationId: string;
  role: "user" | "assistant";
  content: string;
  createdAt: string;
}

/** `FeedbackDto` — ticket satisfaction feedback. */
export interface FeedbackDto {
  id: string;
  rating: number;
  comment: string;
  ticketId: string | null;
  createdAt: string;
}

export interface CreateFeedbackInput {
  rating: number;
  comment?: string;
  ticketId?: string | null;
}

/* ------------------------------------------------------------------ */
/* Pagination                                                          */
/* ------------------------------------------------------------------ */

export interface Paginated<T> {
  items: T[];
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface ListQuery {
  page?: number;
  limit?: number;
}
