"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { ArrowLeftIcon, Loader2Icon, TicketIcon } from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { Textarea } from "@/components/ui/textarea";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";
import { PageHeader } from "@/components/shared/page-header";
import { TICKET_CATEGORIES } from "@/lib/data/meta";
import { isApiError } from "@/lib/api";
import { ticketService } from "@/services/ticket.service";
import type { TicketPriority } from "@/types/api";

interface FormErrors {
  subject?: string;
  category?: string;
  description?: string;
  priority?: string;
}

const priorities: { value: TicketPriority; label: string }[] = [
  { value: "low", label: "Low — general question" },
  { value: "medium", label: "Medium — needs a reply soon" },
  { value: "high", label: "High — blocking coursework" },
  { value: "urgent", label: "Urgent — deadline today" },
];

export default function CreateTicketPage() {
  const router = useRouter();
  const [subject, setSubject] = React.useState("");
  const [category, setCategory] = React.useState("");
  const [description, setDescription] = React.useState("");
  const [priority, setPriority] = React.useState<TicketPriority>("medium");
  const [errors, setErrors] = React.useState<FormErrors>({});
  const [submitting, setSubmitting] = React.useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const next: FormErrors = {};
    if (!subject.trim()) next.subject = "Add a short subject.";
    else if (subject.trim().length < 8)
      next.subject = "Subject should be at least 8 characters.";
    if (!category) next.category = "Choose a category so we can route it.";
    if (description.trim().length < 20)
      next.description = "Describe the issue in at least 20 characters.";

    setErrors(next);
    if (Object.keys(next).length > 0) {
      toast.error("Please fix the highlighted fields.");
      return;
    }

    setSubmitting(true);
    try {
      const ticket = await ticketService.create({
        subject: subject.trim(),
        description: description.trim(),
        category,
        priority,
      });
      toast.success(`Ticket ${ticket.ticketNumber} created.`);
      router.push("/dashboard/tickets");
      router.refresh();
    } catch (error) {
      if (isApiError(error) && error.details.length > 0) {
        setErrors(error.fieldErrors() as FormErrors);
        toast.error("Please fix the highlighted fields.");
      } else if (isApiError(error)) {
        toast.error(error.message);
      } else {
        toast.error("Something went wrong. Please try again.");
      }
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <PageHeader
        title="Create a support ticket"
        description="Describe your issue and the support team will pick it up."
      />

      <Button variant="ghost" size="sm" render={<Link href="/dashboard/tickets" />}>
        <ArrowLeftIcon /> Back to my tickets
      </Button>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-5 rounded-2xl border bg-card p-5 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:p-7"
      >
        <div className="space-y-1.5">
          <Label htmlFor="ticket-subject">Subject</Label>
          <Input
            id="ticket-subject"
            placeholder="e.g. Cannot access the student portal after reset"
            value={subject}
            aria-invalid={Boolean(errors.subject)}
            onChange={(event) => {
              setSubject(event.target.value);
              setErrors((prev) => ({ ...prev, subject: undefined }));
            }}
            className={errors.subject ? "border-destructive" : undefined}
          />
          {errors.subject ? (
            <p className="text-xs text-destructive">{errors.subject}</p>
          ) : null}
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="ticket-category">Category</Label>
            <NativeSelect
              id="ticket-category"
              value={category}
              aria-invalid={Boolean(errors.category)}
              onChange={(event) => {
                setCategory(event.target.value);
                setErrors((prev) => ({ ...prev, category: undefined }));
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
            {errors.category ? (
              <p className="text-xs text-destructive">{errors.category}</p>
            ) : null}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="ticket-priority">Priority</Label>
            <NativeSelect
              id="ticket-priority"
              value={priority}
              onChange={(event) =>
                setPriority(event.target.value as TicketPriority)
              }
              className="w-full"
            >
              {priorities.map((item) => (
                <NativeSelectOption key={item.value} value={item.value}>
                  {item.label}
                </NativeSelectOption>
              ))}
            </NativeSelect>
          </div>
        </div>

        <div className="space-y-1.5">
          <div className="flex items-center justify-between">
            <Label htmlFor="ticket-description">Description</Label>
            <span className="text-xs text-muted-foreground tabular-nums">
              {description.length} characters
            </span>
          </div>
          <Textarea
            id="ticket-description"
            rows={7}
            placeholder="What happened? What have you already tried? Include any error messages or references."
            value={description}
            aria-invalid={Boolean(errors.description)}
            onChange={(event) => {
              setDescription(event.target.value);
              setErrors((prev) => ({ ...prev, description: undefined }));
            }}
            className={errors.description ? "border-destructive" : undefined}
          />
          {errors.description ? (
            <p className="text-xs text-destructive">{errors.description}</p>
          ) : (
            <p className="text-xs text-muted-foreground">
              Minimum 20 characters — the more detail, the faster the reply.
            </p>
          )}
        </div>

        <div className="flex flex-wrap items-center gap-3 border-t pt-5">
          <Button type="submit" disabled={submitting}>
            {submitting ? <Loader2Icon className="animate-spin" /> : <TicketIcon />}
            {submitting ? "Submitting…" : "Submit ticket"}
          </Button>
          <Button
            type="button"
            variant="outline"
            render={<Link href="/dashboard/tickets" />}
          >
            Cancel
          </Button>
          <p className="ml-auto text-[0.68rem] text-muted-foreground">
            Visible to you and the support team
          </p>
        </div>
      </form>
    </div>
  );
}
