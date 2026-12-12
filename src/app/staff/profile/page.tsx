"use client";

import * as React from "react";
import { CheckIcon, PencilIcon, XIcon } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";
import { Card, CardAction, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { PageHeader } from "@/components/shared/page-header";
import { UserAvatar } from "@/components/shared/user-avatar";
import { RoleBadge } from "@/components/shared/status-badge";
import { CardListSkeleton } from "@/components/shared/loading-skeleton";
import { useAuth } from "@/components/providers/auth-provider";
import { profileService } from "@/services/profile.service";
import { ticketService } from "@/services/ticket.service";
import { useApi } from "@/hooks/use-api";
import { isApiError } from "@/lib/api";
import { DEPARTMENTS } from "@/lib/data/meta";
import { getInitials } from "@/lib/utils";
import type { UpdateProfileInput } from "@/types/api";

interface FormState {
  name: string;
  department: string;
  phone: string;
  bio: string;
}

type FieldKey = keyof FormState;

const PHONE_PATTERN = /^[0-9+\-\s()]{5,20}$/;

export default function StaffProfilePage() {
  const { profile, refreshProfile } = useAuth();

  const [editing, setEditing] = React.useState(false);
  const [saving, setSaving] = React.useState(false);
  const [errors, setErrors] = React.useState<Partial<Record<FieldKey, string>>>({});
  const [form, setForm] = React.useState<FormState>({
    name: profile?.name ?? "",
    department: profile?.department ?? "",
    phone: profile?.phone ?? "",
    bio: profile?.bio ?? "",
  });

  const tickets = useApi("staff-profile:tickets", () =>
    ticketService.listAll({ limit: 200 }),
  );

  if (!profile) return null; // AuthGuard already handles this state.

  const setValue = (key: FieldKey, value: string) => {
    setForm((prev) => ({ ...prev, [key]: value }));
    setErrors((prev) => ({ ...prev, [key]: undefined }));
  };

  const validate = (): Partial<Record<FieldKey, string>> => {
    const next: Partial<Record<FieldKey, string>> = {};
    const name = form.name.trim();
    if (!name) next.name = "Full name is required.";
    else if (name.length < 2) next.name = "Enter at least 2 characters.";
    else if (name.length > 100) next.name = "Keep the name under 100 characters.";

    if (form.phone.trim() && !PHONE_PATTERN.test(form.phone.trim()))
      next.phone = "Enter a valid phone number (5–20 digits).";

    if (form.bio.length > 500) next.bio = "Keep the bio under 500 characters.";

    return next;
  };

  const cancel = () => {
    setForm({
      name: profile.name,
      department: profile.department,
      phone: profile.phone,
      bio: profile.bio,
    });
    setErrors({});
    setEditing(false);
  };

  const save = async () => {
    const nextErrors = validate();
    setErrors(nextErrors);
    if (Object.keys(nextErrors).length > 0) {
      toast.error("Please fix the highlighted fields.");
      return;
    }

    const input: UpdateProfileInput = {
      name: form.name.trim(),
      department: form.department,
      phone: form.phone.trim(),
      bio: form.bio.trim(),
    };

    setSaving(true);
    try {
      await profileService.update(input);
      refreshProfile();
      setEditing(false);
      toast.success("Profile updated.");
    } catch (error) {
      if (isApiError(error) && error.details.length > 0) {
        setErrors(error.fieldErrors() as Partial<Record<FieldKey, string>>);
        toast.error("Please fix the highlighted fields.");
      } else if (isApiError(error)) {
        toast.error(error.message);
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    } finally {
      setSaving(false);
    }
  };

  const joinedDate = new Date(profile.createdAt).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });

  const ticketItems = tickets.data?.items ?? [];
  const workloadStats = [
    {
      label: "Total tickets",
      value: tickets.loading ? "…" : (tickets.data?.total ?? "—"),
    },
    {
      label: "Open",
      value: tickets.loading
        ? "…"
        : ticketItems.filter((ticket) => ticket.status === "open").length,
    },
    {
      label: "In progress",
      value: tickets.loading
        ? "…"
        : ticketItems.filter((ticket) => ticket.status === "in_progress")
            .length,
    },
    {
      label: "Resolved",
      value: tickets.loading
        ? "…"
        : ticketItems.filter(
            (ticket) =>
              ticket.status === "resolved" || ticket.status === "closed",
          ).length,
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="Staff Profile"
        description="Your support staff record and contact details."
        actions={
          <>
            {editing ? (
              <>
                <Button variant="outline" onClick={cancel} disabled={saving}>
                  <XIcon /> Cancel
                </Button>
                <Button onClick={save} disabled={saving}>
                  {saving ? null : <CheckIcon />}
                  {saving ? "Saving…" : "Save changes"}
                </Button>
              </>
            ) : (
              <Button onClick={() => setEditing(true)}>
                <PencilIcon /> Edit profile
              </Button>
            )}
          </>
        }
      />

      <div className="grid gap-4 lg:grid-cols-[20rem_1fr]">
        <Card>
          <CardContent className="flex flex-col items-center text-center">
            <UserAvatar
              name={form.name || profile.name}
              fallback={getInitials(form.name || profile.name)}
              size="lg"
              className="size-16 text-lg"
            />
            <h2 className="mt-3 font-heading text-base font-semibold">
              {form.name || profile.name}
            </h2>
            <p className="text-xs text-muted-foreground">{profile.email}</p>
            <div className="mt-3 flex items-center gap-2">
              <RoleBadge role={profile.role} />
              <span className="text-[0.68rem] text-muted-foreground">
                {profile.emailVerified ? "Email verified" : "Email not verified"}
              </span>
            </div>

            <dl className="mt-5 w-full space-y-2 border-t pt-4 text-left text-xs">
              <div className="flex justify-between gap-3">
                <dt className="text-muted-foreground">Department</dt>
                <dd className="truncate font-medium">
                  {form.department || "—"}
                </dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted-foreground">Phone</dt>
                <dd className="truncate font-medium">{form.phone || "—"}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted-foreground">Joined</dt>
                <dd className="font-medium">{joinedDate}</dd>
              </div>
            </dl>
          </CardContent>
        </Card>

        <div className="space-y-4">
          <Card>
            <CardHeader>
              <CardAction>
                <span className="text-[0.68rem] text-muted-foreground">
                  {editing ? "editing" : "read only"}
                </span>
              </CardAction>
              <CardTitle>Contact information</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="staff-name">Full name</Label>
                <Input
                  id="staff-name"
                  value={form.name}
                  disabled={!editing}
                  aria-invalid={Boolean(errors.name)}
                  onChange={(event) => setValue("name", event.target.value)}
                  className={errors.name ? "border-destructive" : undefined}
                />
                {errors.name ? (
                  <p className="text-xs text-destructive">{errors.name}</p>
                ) : null}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="staff-email">Email</Label>
                <Input
                  id="staff-email"
                  type="email"
                  value={profile.email}
                  disabled
                />
                <p className="text-[0.68rem] text-muted-foreground">
                  Contact an administrator to change your email.
                </p>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="staff-phone">Phone</Label>
                <Input
                  id="staff-phone"
                  value={form.phone}
                  disabled={!editing}
                  placeholder="e.g. +880 1700 000000"
                  aria-invalid={Boolean(errors.phone)}
                  onChange={(event) => setValue("phone", event.target.value)}
                  className={errors.phone ? "border-destructive" : undefined}
                />
                {errors.phone ? (
                  <p className="text-xs text-destructive">{errors.phone}</p>
                ) : null}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="staff-department">Department</Label>
                <NativeSelect
                  id="staff-department"
                  value={form.department}
                  disabled={!editing}
                  onChange={(event) => setValue("department", event.target.value)}
                  className="w-full"
                >
                  <NativeSelectOption value="">
                    Select department
                  </NativeSelectOption>
                  {DEPARTMENTS.map((department) => (
                    <NativeSelectOption key={department} value={department}>
                      {department}
                    </NativeSelectOption>
                  ))}
                </NativeSelect>
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="staff-bio">Bio</Label>
                <Textarea
                  id="staff-bio"
                  value={form.bio}
                  disabled={!editing}
                  rows={3}
                  maxLength={500}
                  placeholder="A short introduction (optional)"
                  aria-invalid={Boolean(errors.bio)}
                  onChange={(event) => setValue("bio", event.target.value)}
                  className={errors.bio ? "border-destructive" : undefined}
                />
                <div className="flex justify-between">
                  {errors.bio ? (
                    <p className="text-xs text-destructive">{errors.bio}</p>
                  ) : (
                    <span />
                  )}
                  <span className="text-[0.68rem] text-muted-foreground">
                    {form.bio.length}/500
                  </span>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardHeader>
              <CardTitle>Workload</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {tickets.loading ? (
                <div className="col-span-2 sm:col-span-4">
                  <CardListSkeleton rows={1} />
                </div>
              ) : (
                workloadStats.map((stat) => (
                  <div
                    key={stat.label}
                    className="rounded-lg border bg-muted/40 p-3 text-center"
                  >
                    <p className="font-heading text-lg font-semibold tabular-nums">
                      {stat.value}
                    </p>
                    <p className="text-[0.68rem] text-muted-foreground">
                      {stat.label}
                    </p>
                  </div>
                ))
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
