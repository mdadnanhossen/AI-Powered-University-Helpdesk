"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowLeftIcon,
  Building2Icon,
  CalendarIcon,
  CheckCircle2Icon,
  Loader2Icon,
  MessagesSquareIcon,
  PencilIcon,
  StarIcon,
  UserRoundIcon,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";
import { FormDialog } from "@/components/shared/form-dialog";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { PriorityBadge, StatusBadge } from "@/components/shared/status-badge";
import { RequestError } from "@/components/shared/request-error";
import { CardListSkeleton } from "@/components/shared/loading-skeleton";
import { useAuth } from "@/components/providers/auth-provider";
import { useApi } from "@/hooks/use-api";
import { isApiError } from "@/lib/api";
import { ticketService } from "@/services/ticket.service";
import { feedbackService } from "@/services/feedback.service";
import { TICKET_CATEGORIES } from "@/lib/data/meta";
import { cn } from "@/lib/utils";
import type {
  FeedbackDto,
  Paginated,
  TicketDto,
  TicketPriority,
  TicketStatus,
} from "@/types/api";

function formatDateTime(value: string) {
  return new Date(value).toLocaleString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
    hour: "2-digit",
    minute: "2-digit",
  });
}

interface EditForm {
  subject: string;
  description: string;
  category: string;
  priority: TicketPriority;
}

export function TicketDetail({ ticketId }: { ticketId: string }) {
  const { profile } = useAuth();
  const isStaff =
    profile?.role === "staff" || profile?.role === "admin";

  const request = useApi<TicketDto>(`ticket:${ticketId}`, () =>
    ticketService.getById(ticketId),
  );
  const ticket = request.data;

  const [editOpen, setEditOpen] = React.useState(false);
  const [editForm, setEditForm] = React.useState<EditForm>({
    subject: "",
    description: "",
    category: "",
    priority: "medium",
  });
  const [editErrors, setEditErrors] = React.useState<Partial<Record<keyof EditForm, string>>>({});
  const [saving, setSaving] = React.useState(false);
  const [changingStatus, setChangingStatus] = React.useState(false);

  // Feedback is only meaningful once the ticket is resolved or closed, and
  // only one feedback entry per ticket is allowed.
  const feedbackKey =
    ticket && (ticket.status === "resolved" || ticket.status === "closed")
      ? `ticket-feedback:${ticketId}`
      : null;
  const feedbackRequest = useApi<Paginated<FeedbackDto>>(feedbackKey, () =>
    feedbackService.listMy({ limit: 100 }),
  );
  const existingFeedback =
    feedbackRequest.data?.items.find((item) => item.ticketId === ticketId) ?? null;

  const [rating, setRating] = React.useState(0);
  const [hoveredRating, setHoveredRating] = React.useState(0);
  const [comment, setComment] = React.useState("");
  const [submittingFeedback, setSubmittingFeedback] = React.useState(false);

  if (request.error) {
    return (
      <div className="space-y-5">
        <Button variant="ghost" size="sm" render={<Link href="/dashboard/tickets" />}>
          <ArrowLeftIcon /> My tickets
        </Button>
        <RequestError message={request.error.message} onRetry={request.reload} />
      </div>
    );
  }

  if (!ticket) {
    return (
      <div className="space-y-5">
        <Button variant="ghost" size="sm" render={<Link href="/dashboard/tickets" />}>
          <ArrowLeftIcon /> My tickets
        </Button>
        <CardListSkeleton rows={4} />
      </div>
    );
  }

  const openEdit = () => {
    setEditForm({
      subject: ticket.subject,
      description: ticket.description,
      category: ticket.category,
      priority: ticket.priority,
    });
    setEditErrors({});
    setEditOpen(true);
  };

  const saveEdit = async () => {
    const next: Partial<Record<keyof EditForm, string>> = {};
    if (editForm.subject.trim().length < 5)
      next.subject = "Subject should be at least 5 characters.";
    if (editForm.description.trim().length < 10)
      next.description = "Description should be at least 10 characters.";
    if (!editForm.category) next.category = "Choose a category.";
    setEditErrors(next);
    if (Object.keys(next).length > 0) return;

    setSaving(true);
    try {
      const updated = await ticketService.update(ticket.id, {
        subject: editForm.subject.trim(),
        description: editForm.description.trim(),
        category: editForm.category,
        priority: editForm.priority,
      });
      request.setData(updated);
      setEditOpen(false);
      toast.success("Ticket updated.");
    } catch (error) {
      if (isApiError(error) && error.details.length > 0) {
        setEditErrors(error.fieldErrors() as Partial<Record<keyof EditForm, string>>);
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

  const changeStatus = async (status: TicketStatus) => {
    setChangingStatus(true);
    try {
      const updated = await ticketService.updateStatus(ticket.id, status);
      request.setData(updated);
      toast.success(
        status === "closed" ? "Ticket closed." : `Ticket marked as ${status.replace("_", " ")}.`,
      );
    } catch (error) {
      toast.error(isApiError(error) ? error.message : "Something went wrong.");
    } finally {
      setChangingStatus(false);
    }
  };

  const submitFeedback = async () => {
    if (rating < 1) {
      toast.error("Choose a rating first.");
      return;
    }
    setSubmittingFeedback(true);
    try {
      await feedbackService.create({
        rating,
        comment: comment.trim(),
        ticketId: ticket.id,
      });
      setComment("");
      setRating(0);
      feedbackRequest.reload();
      toast.success("Thanks for your feedback!");
    } catch (error) {
      toast.error(isApiError(error) ? error.message : "Something went wrong.");
    } finally {
      setSubmittingFeedback(false);
    }
  };

  const isOpen = ticket.status === "open" || ticket.status === "in_progress";

  return (
    <div className="space-y-5">
      <div className="flex flex-wrap items-center justify-between gap-3">
        <Button variant="ghost" size="sm" render={<Link href="/dashboard/tickets" />}>
          <ArrowLeftIcon /> My tickets
        </Button>
        <div className="flex flex-wrap items-center gap-2">
          {ticket.status !== "closed" ? (
            <Button variant="outline" size="sm" onClick={openEdit}>
              <PencilIcon /> Edit ticket
            </Button>
          ) : null}
          {isStaff ? (
            isOpen ? (
              <ConfirmDialog
                trigger={
                  <Button variant="outline" size="sm" disabled={changingStatus}>
                    <CheckCircle2Icon /> Close ticket
                  </Button>
                }
                title="Close this ticket?"
                description="Closing marks the ticket as resolved for the student."
                confirmLabel="Close ticket"
                onConfirm={() => void changeStatus("closed")}
              />
            ) : (
              <Button
                size="sm"
                disabled={changingStatus}
                onClick={() => void changeStatus("open")}
              >
                Reopen ticket
              </Button>
            )
          ) : null}
        </div>
      </div>

      <div className="rounded-2xl border bg-card p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)]">
        <div className="flex flex-wrap items-start justify-between gap-4">
          <div className="min-w-0">
            <p className="text-[0.68rem] font-medium tracking-wide text-muted-foreground uppercase">
              {ticket.ticketNumber} · {ticket.category}
            </p>
            <h1 className="mt-1 font-heading text-lg font-semibold tracking-tight sm:text-xl">
              {ticket.subject}
            </h1>
          </div>
          <div className="flex shrink-0 gap-2">
            <StatusBadge status={ticket.status} />
            <PriorityBadge priority={ticket.priority} />
          </div>
        </div>

        <dl className="mt-4 grid gap-3 border-t pt-4 text-xs sm:grid-cols-2 lg:grid-cols-4">
          <div className="flex items-center gap-2 text-muted-foreground">
            <CalendarIcon className="size-3.5 text-brand" />
            Created {formatDateTime(ticket.createdAt)}
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <UserRoundIcon className="size-3.5 text-brand" />
            Assigned to {ticket.assignee?.name ?? "nobody yet"}
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <MessagesSquareIcon className="size-3.5 text-brand" />
            Updated {formatDateTime(ticket.updatedAt)}
          </div>
          <div className="flex items-center gap-2 text-muted-foreground">
            <Building2Icon className="size-3.5 text-brand" />
            {ticket.department || "—"}
          </div>
        </dl>

        <div className="mt-4 rounded-xl border bg-muted/40 p-3.5 text-sm leading-relaxed">
          <p className="mb-1 text-[0.68rem] font-medium tracking-wide text-muted-foreground uppercase">
            Original request · {ticket.studentName || "You"}
            {ticket.studentId ? ` (${ticket.studentId})` : ""}
          </p>
          {ticket.description}
        </div>

        {!isStaff && ticket.status !== "closed" ? (
          <p className="mt-3 text-[0.68rem] text-muted-foreground">
            Only support staff can change a ticket&apos;s status.
          </p>
        ) : null}
      </div>

      <div className="rounded-2xl border bg-card">
        <div className="border-b px-5 py-3.5">
          <h2 className="font-heading text-sm font-semibold">
            Conversation thread
          </h2>
          <p className="text-[0.68rem] text-muted-foreground">
            Student messages, staff replies and system events
          </p>
        </div>

        <div className="px-5 py-8 text-center">
          <span className="mx-auto flex size-10 items-center justify-center rounded-full bg-muted text-muted-foreground">
            <MessagesSquareIcon className="size-5" aria-hidden="true" />
          </span>
          <p className="mt-3 text-sm font-medium">No replies yet</p>
          <p className="mx-auto mt-1 max-w-md text-sm text-muted-foreground">
            Ticket replies are not available in this version of the helpdesk.
            Your original request above is visible to the support team.
          </p>
        </div>
      </div>

      {feedbackKey ? (
        <div className="rounded-2xl border bg-card p-5">
          <h2 className="font-heading text-sm font-semibold">
            Rate this ticket
          </h2>
          {feedbackRequest.loading ? (
            <p className="mt-3 text-sm text-muted-foreground">Loading…</p>
          ) : existingFeedback ? (
            <div className="mt-3 flex items-center gap-2 text-sm text-muted-foreground">
              <span className="flex gap-0.5" aria-hidden="true">
                {[1, 2, 3, 4, 5].map((star) => (
                  <StarIcon
                    key={star}
                    className={cn(
                      "size-4",
                      star <= existingFeedback.rating
                        ? "fill-amber-400 text-amber-400"
                        : "text-muted-foreground/40",
                    )}
                  />
                ))}
              </span>
              You rated this {existingFeedback.rating}/5
              {existingFeedback.comment ? (
                <span className="truncate">— “{existingFeedback.comment}”</span>
              ) : null}
            </div>
          ) : (
            <div className="mt-3 space-y-3">
              <div className="flex items-center gap-1">
                {[1, 2, 3, 4, 5].map((star) => (
                  <button
                    key={star}
                    type="button"
                    aria-label={`Rate ${star} star${star > 1 ? "s" : ""}`}
                    onMouseEnter={() => setHoveredRating(star)}
                    onMouseLeave={() => setHoveredRating(0)}
                    onClick={() => setRating(star)}
                    className="rounded p-0.5 transition-transform hover:scale-110"
                  >
                    <StarIcon
                      className={cn(
                        "size-5",
                        star <= (hoveredRating || rating)
                          ? "fill-amber-400 text-amber-400"
                          : "text-muted-foreground/40",
                      )}
                    />
                  </button>
                ))}
                <span className="ml-2 text-xs text-muted-foreground">
                  {rating > 0 ? `${rating}/5` : "Select a rating"}
                </span>
              </div>
              <Textarea
                rows={2}
                value={comment}
                onChange={(event) => setComment(event.target.value)}
                placeholder="Anything you'd like to add? (optional)"
                aria-label="Feedback comment"
                maxLength={1000}
              />
              <Button
                size="sm"
                disabled={rating < 1 || submittingFeedback}
                onClick={() => void submitFeedback()}
              >
                {submittingFeedback ? (
                  <Loader2Icon className="animate-spin" />
                ) : null}
                {submittingFeedback ? "Submitting…" : "Submit feedback"}
              </Button>
            </div>
          )}
        </div>
      ) : null}

      <FormDialog
        open={editOpen}
        onOpenChange={setEditOpen}
        title="Edit ticket"
        description="Update your request. Status and assignment are managed by the support team."
        footer={
          <>
            <Button variant="outline" onClick={() => setEditOpen(false)} disabled={saving}>
              Cancel
            </Button>
            <Button onClick={() => void saveEdit()} disabled={saving}>
              {saving ? <Loader2Icon className="animate-spin" /> : null}
              {saving ? "Saving…" : "Save changes"}
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="edit-subject">Subject</Label>
            <Input
              id="edit-subject"
              value={editForm.subject}
              aria-invalid={Boolean(editErrors.subject)}
              onChange={(event) => {
                setEditForm((prev) => ({ ...prev, subject: event.target.value }));
                setEditErrors((prev) => ({ ...prev, subject: undefined }));
              }}
              className={editErrors.subject ? "border-destructive" : undefined}
            />
            {editErrors.subject ? (
              <p className="text-xs text-destructive">{editErrors.subject}</p>
            ) : null}
          </div>
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-1.5">
              <Label htmlFor="edit-category">Category</Label>
              <NativeSelect
                id="edit-category"
                value={editForm.category}
                onChange={(event) => {
                  setEditForm((prev) => ({ ...prev, category: event.target.value }));
                  setEditErrors((prev) => ({ ...prev, category: undefined }));
                }}
                className="w-full"
              >
                <NativeSelectOption value="">Select a category</NativeSelectOption>
                {TICKET_CATEGORIES.map((item) => (
                  <NativeSelectOption key={item} value={item}>
                    {item}
                  </NativeSelectOption>
                ))}
              </NativeSelect>
              {editErrors.category ? (
                <p className="text-xs text-destructive">{editErrors.category}</p>
              ) : null}
            </div>
            <div className="space-y-1.5">
              <Label htmlFor="edit-priority">Priority</Label>
              <NativeSelect
                id="edit-priority"
                value={editForm.priority}
                onChange={(event) =>
                  setEditForm((prev) => ({
                    ...prev,
                    priority: event.target.value as TicketPriority,
                  }))
                }
                className="w-full"
              >
                <NativeSelectOption value="low">Low</NativeSelectOption>
                <NativeSelectOption value="medium">Medium</NativeSelectOption>
                <NativeSelectOption value="high">High</NativeSelectOption>
                <NativeSelectOption value="urgent">Urgent</NativeSelectOption>
              </NativeSelect>
            </div>
          </div>
          <div className="space-y-1.5">
            <Label htmlFor="edit-description">Description</Label>
            <Textarea
              id="edit-description"
              rows={6}
              value={editForm.description}
              aria-invalid={Boolean(editErrors.description)}
              onChange={(event) => {
                setEditForm((prev) => ({ ...prev, description: event.target.value }));
                setEditErrors((prev) => ({ ...prev, description: undefined }));
              }}
              className={editErrors.description ? "border-destructive" : undefined}
            />
            {editErrors.description ? (
              <p className="text-xs text-destructive">{editErrors.description}</p>
            ) : null}
          </div>
        </div>
      </FormDialog>
    </div>
  );
}
