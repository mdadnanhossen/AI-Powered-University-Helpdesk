"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { Loader2Icon, ShieldAlertIcon, TriangleAlertIcon } from "lucide-react";
import { toast } from "sonner";

import { ApiError } from "@/lib/api";
import { authClient } from "@/lib/auth-client";
import { useApi } from "@/hooks/use-api";
import { profileService } from "@/services/profile.service";
import type { ProfileDto, Role } from "@/types/api";
import { Button } from "@/components/ui/button";

/* ------------------------------------------------------------------ */
/* Context                                                             */
/* ------------------------------------------------------------------ */

export interface AuthUser {
  id: string;
  name: string;
  email: string;
}

export interface AuthSessionInfo {
  createdAt: string | Date;
  expiresAt: string | Date;
}

interface AuthContextValue {
  /** True while the Better Auth session is being resolved. */
  isPending: boolean;
  /** The signed-in user (from Better Auth), or null. */
  user: AuthUser | null;
  /** Session timestamps (for the settings page). */
  session: AuthSessionInfo | null;
  /** The user's backend profile (auto-created by the server on first access). */
  profile: ProfileDto | null;
  profileLoading: boolean;
  profileError: ApiError | null;
  /** Re-fetch the backend profile. */
  refreshProfile: () => void;
  /** Sign out via Better Auth and return to the login page. */
  signOut: () => Promise<void>;
}

const AuthContext = React.createContext<AuthContextValue | null>(null);

export function useAuth(): AuthContextValue {
  const context = React.useContext(AuthContext);
  if (!context) {
    throw new Error("useAuth must be used within an <AuthProvider>");
  }
  return context;
}

/* ------------------------------------------------------------------ */
/* Provider                                                            */
/* ------------------------------------------------------------------ */

export function AuthProvider({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  const { data, isPending } = authClient.useSession();

  const sessionUser = data?.user ?? null;
  const user: AuthUser | null = React.useMemo(
    () =>
      sessionUser
        ? { id: sessionUser.id, name: sessionUser.name, email: sessionUser.email }
        : null,
    [sessionUser],
  );

  const rawSession = data?.session ?? null;
  const session: AuthSessionInfo | null = React.useMemo(
    () =>
      rawSession
        ? { createdAt: rawSession.createdAt, expiresAt: rawSession.expiresAt }
        : null,
    [rawSession],
  );

  const profileKey = user ? `profile:${user.id}` : null;
  const {
    data: profile,
    loading: profileLoading,
    error: profileError,
    reload: refreshProfile,
  } = useApi<ProfileDto>(profileKey, () => profileService.get());

  const signOut = React.useCallback(async () => {
    const { error } = await authClient.signOut();
    if (error) {
      toast.error(error.message ?? "Sign out failed. Please try again.");
      return;
    }
    router.replace("/login");
    router.refresh();
  }, [router]);

  const value = React.useMemo<AuthContextValue>(
    () => ({
      isPending,
      user,
      session,
      profile,
      profileLoading: profileKey !== null && profileLoading,
      profileError,
      refreshProfile,
      signOut,
    }),
    [isPending, user, session, profile, profileKey, profileLoading, profileError, refreshProfile, signOut],
  );

  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

/* ------------------------------------------------------------------ */
/* Guard                                                               */
/* ------------------------------------------------------------------ */

function AuthLoading({ label }: { label: string }) {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-3 px-4">
      <Loader2Icon className="size-6 animate-spin text-brand" aria-hidden="true" />
      <p className="text-sm text-muted-foreground">{label}</p>
    </div>
  );
}

function AccessDenied({ homeHref }: { homeHref: string }) {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-4 px-4 text-center">
      <span className="flex size-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
        <ShieldAlertIcon className="size-6" aria-hidden="true" />
      </span>
      <div className="space-y-1">
        <h1 className="text-lg font-semibold tracking-tight">Access denied</h1>
        <p className="max-w-sm text-sm text-muted-foreground">
          Your account does not have permission to view this area. If you think
          this is a mistake, contact an administrator.
        </p>
      </div>
      <Button render={<Link href={homeHref} />}>Go to my dashboard</Button>
    </div>
  );
}

function AuthErrorState({
  error,
  onRetry,
}: {
  error: ApiError;
  onRetry: () => void;
}) {
  return (
    <div className="flex min-h-dvh flex-col items-center justify-center gap-4 px-4 text-center">
      <span className="flex size-12 items-center justify-center rounded-full bg-destructive/10 text-destructive">
        <TriangleAlertIcon className="size-6" aria-hidden="true" />
      </span>
      <div className="space-y-1">
        <h1 className="text-lg font-semibold tracking-tight">
          We couldn&apos;t load your account
        </h1>
        <p className="max-w-sm text-sm text-muted-foreground">{error.message}</p>
      </div>
      <div className="flex gap-2">
        <Button variant="outline" onClick={onRetry}>
          Try again
        </Button>
      </div>
    </div>
  );
}

interface AuthGuardProps {
  children: React.ReactNode;
  /** Role(s) allowed to view this area. Omit to allow any signed-in user. */
  role?: Role | Role[];
  /** Where to send users without the required role. */
  homeHref?: string;
}

/**
 * Client-side route guard: redirects unauthenticated users to `/login`,
 * waits for the backend profile, and blocks users without the required role.
 */
export function AuthGuard({ children, role, homeHref = "/dashboard" }: AuthGuardProps) {
  const router = useRouter();
  const { isPending, user, profile, profileError, refreshProfile } = useAuth();

  const allowedRoles: Role[] | null = role
    ? Array.isArray(role)
      ? role
      : [role]
    : null;
  const roleAllowed =
    allowedRoles === null || (profile !== null && allowedRoles.includes(profile.role));

  // No session → login.
  React.useEffect(() => {
    if (!isPending && user === null) {
      router.replace("/login");
    }
  }, [isPending, user, router]);

  // Backend rejected our session (expired / invalid) → login.
  React.useEffect(() => {
    if (profileError?.status === 401 && user !== null) {
      router.replace("/login");
    }
  }, [profileError, user, router]);

  if (isPending || user === null) {
    return <AuthLoading label="Checking your session…" />;
  }

  if (profileError && profileError.status !== 401) {
    return <AuthErrorState error={profileError} onRetry={refreshProfile} />;
  }

  // Session valid but the profile hasn't arrived yet (or 401 → redirecting).
  if (profile === null) {
    return <AuthLoading label="Loading your profile…" />;
  }

  if (!roleAllowed) {
    return <AccessDenied homeHref={homeHref} />;
  }

  return <>{children}</>;
}
