"use client";

import * as React from "react";
import { useTheme } from "next-themes";
import {
  BellIcon,
  GlobeIcon,
  LaptopIcon,
  LogOutIcon,
  MoonIcon,
  ShieldCheckIcon,
  SunIcon,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { PageHeader } from "@/components/shared/page-header";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { useAuth } from "@/components/providers/auth-provider";
import { useMounted } from "@/hooks/use-mounted";
import { cn } from "@/lib/utils";

const themeOptions = [
  { value: "light", label: "Light", icon: SunIcon },
  { value: "dark", label: "Dark", icon: MoonIcon },
  { value: "system", label: "System", icon: LaptopIcon },
];

function formatDate(value: string | Date) {
  return new Date(value).toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

export default function SettingsPage() {
  const { theme, setTheme } = useTheme();
  const mounted = useMounted();
  const { user, session, profile, signOut } = useAuth();
  const [signingOut, setSigningOut] = React.useState(false);

  return (
    <div className="space-y-6">
      <PageHeader
        title="Settings"
        description="Appearance and account preferences for your helpdesk account."
      />

      <Tabs defaultValue="appearance">
        <TabsList>
          <TabsTrigger value="appearance">Appearance</TabsTrigger>
          <TabsTrigger value="account">Account</TabsTrigger>
        </TabsList>

        <TabsContent value="appearance" className="mt-5 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Theme</CardTitle>
              <CardDescription>
                Choose how the interface looks on this device.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="grid gap-3 sm:grid-cols-3">
                {themeOptions.map((option) => {
                  const Icon = option.icon;
                  const active = mounted && theme === option.value;
                  return (
                    <button
                      key={option.value}
                      type="button"
                      onClick={() => {
                        setTheme(option.value);
                        toast.success(`Theme set to ${option.label}`);
                      }}
                      className={cn(
                        "flex flex-col items-center gap-2 rounded-xl border p-4 transition-all",
                        active
                          ? "border-brand bg-brand-soft text-brand"
                          : "hover:border-brand/40 hover:bg-accent/50",
                      )}
                    >
                      <Icon className="size-5" />
                      <span className="text-sm font-medium">{option.label}</span>
                    </button>
                  );
                })}
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Notifications</CardTitle>
              <CardDescription>
                Notification preferences are not available yet — the backend
                does not manage notifications for this account.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <div className="flex items-center gap-3 rounded-lg border border-dashed bg-muted/40 p-3.5 text-sm text-muted-foreground">
                <BellIcon className="size-4 shrink-0" />
                No notification settings to configure yet.
              </div>
            </CardContent>
          </Card>
        </TabsContent>

        <TabsContent value="account" className="mt-5 space-y-4">
          <Card>
            <CardHeader>
              <CardTitle>Account & session</CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border bg-muted/40 p-3.5">
                <div className="flex items-center gap-3">
                  <ShieldCheckIcon className="size-4 text-brand" />
                  <div>
                    <p className="text-sm font-medium">
                      {profile?.name || user?.name}
                    </p>
                    <p className="text-xs text-muted-foreground">
                      {profile?.email || user?.email} ·{" "}
                      {profile?.role ?? "signed in"}
                    </p>
                  </div>
                </div>
              </div>

              <div className="flex flex-wrap items-center justify-between gap-3 rounded-lg border p-3.5">
                <div className="flex items-center gap-3">
                  <GlobeIcon className="size-4 text-brand" />
                  <div>
                    <p className="text-sm font-medium">Current session</p>
                    <p className="text-xs text-muted-foreground">
                      {session
                        ? `Signed in ${formatDate(session.createdAt)} · expires ${formatDate(session.expiresAt)}`
                        : "Session active"}
                    </p>
                  </div>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card className="border-destructive/40">
            <CardHeader>
              <CardTitle className="text-destructive">Danger zone</CardTitle>
              <CardDescription>
                Sign out of your helpdesk account on this device.
              </CardDescription>
            </CardHeader>
            <CardContent>
              <ConfirmDialog
                trigger={
                  <Button variant="destructive">
                    <LogOutIcon /> Sign out
                  </Button>
                }
                title="Sign out?"
                description="You will be returned to the sign-in screen."
                confirmLabel="Sign out"
                destructive
                onConfirm={() => {
                  setSigningOut(true);
                  void signOut().finally(() => setSigningOut(false));
                }}
              />
              {signingOut ? (
                <span className="ml-3 text-xs text-muted-foreground">
                  Signing out…
                </span>
              ) : null}
            </CardContent>
          </Card>
        </TabsContent>
      </Tabs>
    </div>
  );
}
