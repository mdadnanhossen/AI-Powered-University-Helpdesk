import { api } from "@/lib/api";
import type { HealthDto } from "@/types/api";

export const healthService = {
  get: (signal?: AbortSignal) => api.get<HealthDto>("/api/health", { signal }),
};
