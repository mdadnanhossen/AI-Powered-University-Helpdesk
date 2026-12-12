import type { ApiEnvelope, ApiErrorDetail } from "@/types/api";

/**
 * Centralised API client for the university helpdesk backend.
 *
 * - Base URL comes from `NEXT_PUBLIC_API_URL` (never hardcode localhost).
 * - Every request sends `credentials: "include"` so the Better Auth session
 *   cookie (`better-auth.session_token`) is attached to cross-origin calls.
 * - Success responses are unwrapped from `{ success, data }`; failures throw
 *   a typed {@link ApiError} carrying the HTTP status and any validation
 *   details, so components never deal with raw fetch/JSON handling.
 */

const API_URL = (process.env.NEXT_PUBLIC_API_URL ?? "http://localhost:5000").replace(/\/+$/, "");

export class ApiError extends Error {
  readonly status: number;
  readonly details: ApiErrorDetail[];

  constructor(message: string, status: number, details: ApiErrorDetail[] = []) {
    super(message);
    this.name = "ApiError";
    this.status = status;
    this.details = details;
  }

  /** Field-level validation message for a given form field, if the server sent one. */
  fieldError(path: string): string | undefined {
    return this.details.find((detail) => detail.path === path)?.message;
  }

  /** True when every failure for `path` should be shown against `path`. */
  fieldErrors(): Record<string, string> {
    return this.details.reduce<Record<string, string>>((acc, detail) => {
      if (!acc[detail.path]) acc[detail.path] = detail.message;
      return acc;
    }, {});
  }
}

const STATUS_MESSAGES: Record<number, string> = {
  400: "The request was invalid. Please check your input and try again.",
  401: "Your session has expired. Please sign in again.",
  403: "You do not have permission to perform this action.",
  404: "We could not find what you were looking for.",
  409: "This change conflicts with the current state. Please refresh and try again.",
  413: "The upload is too large.",
  422: "Some of the information you entered is invalid.",
  500: "Something went wrong on the server. Please try again later.",
  502: "The server is unavailable right now. Please try again later.",
  503: "The server is unavailable right now. Please try again later.",
};

export function isApiError(error: unknown): error is ApiError {
  return error instanceof ApiError;
}

/** Converts any thrown value into an ApiError with a user-friendly message. */
export function toApiError(error: unknown): ApiError {
  if (isApiError(error)) return error;
  if (error instanceof Error) return new ApiError(error.message, 0);
  return new ApiError("Something went wrong. Please try again.", 0);
}

type QueryValue = string | number | boolean | null | undefined;

interface RequestOptions {
  method?: "GET" | "POST" | "PUT" | "PATCH" | "DELETE";
  body?: unknown;
  query?: Record<string, QueryValue>;
  signal?: AbortSignal;
  headers?: Record<string, string>;
}

function buildUrl(path: string, query?: Record<string, QueryValue>): string {
  const url = new URL(`${API_URL}${path}`);
  if (query) {
    for (const [key, value] of Object.entries(query)) {
      if (value === undefined || value === null || value === "") continue;
      url.searchParams.set(key, String(value));
    }
  }
  return url.toString();
}

async function request<T>(path: string, options: RequestOptions = {}): Promise<T> {
  const { method = "GET", body, query, signal, headers } = options;

  let response: Response;
  try {
    response = await fetch(buildUrl(path, query), {
      method,
      credentials: "include",
      signal,
      headers: {
        ...(body !== undefined ? { "Content-Type": "application/json" } : {}),
        ...headers,
      },
      body: body !== undefined ? JSON.stringify(body) : undefined,
    });
  } catch {
    // fetch only rejects for network-level failures (server down, offline, CORS).
    throw new ApiError(
      "Unable to reach the server. Please check your connection and try again.",
      0,
    );
  }

  const text = await response.text();
  let json: unknown = null;
  if (text) {
    try {
      json = JSON.parse(text);
    } catch {
      json = null;
    }
  }

  if (!response.ok) {
    const envelope = json as { error?: { message?: string; details?: ApiErrorDetail[] } } | null;
    const serverMessage = envelope?.error?.message;
    const message =
      serverMessage && response.status !== 500
        ? serverMessage
        : (STATUS_MESSAGES[response.status] ??
          "Something went wrong. Please try again.");
    throw new ApiError(message, response.status, envelope?.error?.details ?? []);
  }

  const success = json as ApiEnvelope<T>;
  if (success && typeof success === "object" && "success" in success && success.success) {
    return success.data;
  }

  // Non-enveloped success body (should not happen for app endpoints).
  return json as T;
}

export const api = {
  get: <T>(path: string, options?: Omit<RequestOptions, "method" | "body">) =>
    request<T>(path, { ...options, method: "GET" }),
  post: <T>(path: string, body?: unknown, options?: Omit<RequestOptions, "method" | "body">) =>
    request<T>(path, { ...options, method: "POST", body }),
  put: <T>(path: string, body?: unknown, options?: Omit<RequestOptions, "method" | "body">) =>
    request<T>(path, { ...options, method: "PUT", body }),
  patch: <T>(path: string, body?: unknown, options?: Omit<RequestOptions, "method" | "body">) =>
    request<T>(path, { ...options, method: "PATCH", body }),
  delete: <T>(path: string, options?: Omit<RequestOptions, "method" | "body">) =>
    request<T>(path, { ...options, method: "DELETE" }),
};

export { API_URL };
