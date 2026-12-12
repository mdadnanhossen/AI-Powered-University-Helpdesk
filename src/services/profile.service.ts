import { api } from "@/lib/api";
import type { ProfileDto, UpdateProfileInput } from "@/types/api";

export const profileService = {
  /** Fetch the profile of the currently authenticated user. */
  get: (signal?: AbortSignal) => api.get<ProfileDto>("/api/profile", { signal }),

  /** Update the current user's profile (role/email are stripped by the server). */
  update: (input: UpdateProfileInput) => api.put<ProfileDto>("/api/profile", input),
};
