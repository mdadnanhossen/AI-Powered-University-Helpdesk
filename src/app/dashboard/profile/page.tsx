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
import { useAuth } from "@/components/providers/auth-provider";
import { profileService } from "@/services/profile.service";
import { ticketService } from "@/services/ticket.service";
import { conversationService } from "@/services/conversation.service";
import { feedbackService } from "@/services/feedback.service";
import { useApi } from "@/hooks/use-api";
import { isApiError } from "@/lib/api";
import { DEPARTMENTS, SEMESTERS } from "@/lib/data/meta";
import { getInitials } from "@/lib/utils";
import type { UpdateProfileInput } from "@/types/api";

interface FormState {
  name: string;
  studentId: string;
  department: string;
  semester: string;
  phone: string;
  bio: string;
}

type FieldKey = keyof FormState;

const PHONE_PATTERN = /^[0-9+\-\s()]{5,20}$/;

export default function ProfilePage() {
  const { profile, refreshProfile } = useAuth();

  const [editing, setEditing] = React.useState(false);
  const [saving, setSaving] = React.useState(false);
  const [errors, setErrors] = React.useState<Partial<Record<FieldKey, string>>>({});
  const [form, setForm] = React.useState<FormState>({
    name: profile?.name ?? "",
    studentId: profile?.studentId ?? "",
    department: profile?.department ?? "",
    semester: profile?.semester ?? "",
    phone: profile?.phone ?? "",
    bio: profile?.bio ?? "",
  });

  // Lightweight totals for the activity summary (limit=1 keeps payloads small).
  const tickets = useApi("profile:tickets", () =>
    ticketService.listMine({ limit: 1 }),
  );
  const conversations = useApi("profile:conversations", () =>
    conversationService.list({ limit: 1 }),
  );
  const feedback = useApi("profile:feedback", () =>
    feedbackService.listMy({ limit: 1 }),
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

    const studentId = form.studentId.trim();
    if (studentId && studentId.length < 3)
      next.studentId = "Student ID looks too short.";
    else if (studentId.length > 30)
      next.studentId = "Keep the student ID under 30 characters.";

    if (form.phone.trim() && !PHONE_PATTERN.test(form.phone.trim()))
      next.phone = "Enter a valid phone number (5–20 digits).";

    if (form.bio.length > 500) next.bio = "Keep the bio under 500 characters.";

    return next;
  };

  const cancel = () => {
    setForm({
      name: profile.name,
      studentId: profile.studentId,
      department: profile.department,
      semester: profile.semester,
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
      studentId: form.studentId.trim(),
      department: form.department,
      semester: form.semester,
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

  const activityStats = [
    { label: "Tickets", value: tickets.loading ? "…" : (tickets.data?.total ?? "—") },
    {
      label: "Conversations",
      value: conversations.loading ? "…" : (conversations.data?.total ?? "—"),
    },
    { label: "Feedback", value: feedback.loading ? "…" : (feedback.data?.total ?? "—") },
    { label: "Saved items", value: "—" },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Profile"
        description="Your student record as it appears in the university helpdesk."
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
                <dt className="text-muted-foreground">Student ID</dt>
                <dd className="font-medium">{form.studentId || "—"}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted-foreground">Department</dt>
                <dd className="truncate font-medium">{form.department || "—"}</dd>
              </div>
              <div className="flex justify-between gap-3">
                <dt className="text-muted-foreground">Semester</dt>
                <dd className="font-medium">{form.semester || "—"}</dd>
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
              <CardTitle>Personal information</CardTitle>
            </CardHeader>
            <CardContent className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-1.5">
                <Label htmlFor="profile-name">Full name</Label>
                <Input
                  id="profile-name"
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
                <Label htmlFor="profile-email">Email</Label>
                <Input
                  id="profile-email"
                  type="email"
                  value={profile.email}
                  disabled
                />
                <p className="text-[0.68rem] text-muted-foreground">
                  Contact support to change your email.
                </p>
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="profile-student-id">Student ID</Label>
                <Input
                  id="profile-student-id"
                  value={form.studentId}
                  disabled={!editing}
                  aria-invalid={Boolean(errors.studentId)}
                  onChange={(event) => setValue("studentId", event.target.value)}
                  className={errors.studentId ? "border-destructive" : undefined}
                />
                {errors.studentId ? (
                  <p className="text-xs text-destructive">{errors.studentId}</p>
                ) : null}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="profile-phone">Phone</Label>
                <Input
                  id="profile-phone"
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
                <Label htmlFor="profile-department">Department</Label>
                <NativeSelect
                  id="profile-department"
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
                {errors.department ? (
                  <p className="text-xs text-destructive">{errors.department}</p>
                ) : null}
              </div>
              <div className="space-y-1.5">
                <Label htmlFor="profile-semester">Semester</Label>
                <NativeSelect
                  id="profile-semester"
                  value={form.semester}
                  disabled={!editing}
                  onChange={(event) => setValue("semester", event.target.value)}
                  className="w-full"
                >
                  <NativeSelectOption value="">Select semester</NativeSelectOption>
                  {SEMESTERS.map((semester) => (
                    <NativeSelectOption key={semester} value={semester}>
                      {semester}
                    </NativeSelectOption>
                  ))}
                </NativeSelect>
                {errors.semester ? (
                  <p className="text-xs text-destructive">{errors.semester}</p>
                ) : null}
              </div>
              <div className="space-y-1.5 sm:col-span-2">
                <Label htmlFor="profile-bio">Bio</Label>
                <Textarea
                  id="profile-bio"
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
              <CardTitle>Activity summary</CardTitle>
            </CardHeader>
            <CardContent className="grid grid-cols-2 gap-3 sm:grid-cols-4">
              {activityStats.map((stat) => (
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
              ))}
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}
