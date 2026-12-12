"use client";

import { useMemo, useState } from "react";
import {
  HelpCircleIcon,
  PencilIcon,
  PlusIcon,
  SearchIcon,
  Trash2Icon,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Badge } from "@/components/ui/badge";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import { Label } from "@/components/ui/label";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";
import { Switch } from "@/components/ui/switch";
import { PageHeader } from "@/components/shared/page-header";
import { SearchInput } from "@/components/shared/search-input";
import {
  FilterDropdown,
  type FilterOption,
} from "@/components/shared/filter-dropdown";
import { DataTable, type DataTableColumn } from "@/components/shared/data-table";
import { FormDialog } from "@/components/shared/form-dialog";
import { EmptyState } from "@/components/shared/empty-state";
import { ConfirmDialog } from "@/components/shared/confirm-dialog";
import { CardListSkeleton } from "@/components/shared/loading-skeleton";
import { RequestError } from "@/components/shared/request-error";
import { useApi } from "@/hooks/use-api";
import { faqService } from "@/services/faq.service";
import { faqCategoryOptions } from "@/lib/constants";
import { toApiError } from "@/lib/api";
import type { FaqDto, Paginated } from "@/types/api";

type FaqDraft = { question: string; answer: string; category: string };

const initialDraft: FaqDraft = {
  question: "",
  answer: "",
  category: "Admissions",
};

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function StaffFaqsPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [dialogOpen, setDialogOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);
  const [draft, setDraft] = useState<FaqDraft>(initialDraft);
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [saving, setSaving] = useState(false);

  const faqsRequest = useApi<Paginated<FaqDto>>("staff:faqs", () =>
    faqService.list({ limit: 200 }),
  );

  const faqs = useMemo(
    () => faqsRequest.data?.items ?? [],
    [faqsRequest.data],
  );

  const filtered = useMemo(() => {
    const normalised = query.trim().toLowerCase();
    return faqs.filter((faq) => {
      const matchesCategory = category === "all" || faq.category === category;
      const matchesQuery =
        normalised === "" ||
        faq.question.toLowerCase().includes(normalised) ||
        faq.answer.toLowerCase().includes(normalised);
      return matchesCategory && matchesQuery;
    });
  }, [faqs, query, category]);

  const openCreate = () => {
    setEditingId(null);
    setDraft(initialDraft);
    setErrors({});
    setDialogOpen(true);
  };

  const openEdit = (faq: FaqDto) => {
    setEditingId(faq.id);
    setDraft({
      question: faq.question,
      answer: faq.answer,
      category: faq.category,
    });
    setErrors({});
    setDialogOpen(true);
  };

  const replaceFaq = (updated: FaqDto) => {
    faqsRequest.setData((prev) =>
      prev
        ? {
            ...prev,
            items: prev.items.map((item) =>
              item.id === updated.id ? updated : item,
            ),
          }
        : prev!,
    );
  };

  const saveFaq = async () => {
    const next: Record<string, string> = {};
    if (draft.question.trim().length < 8) {
      next.question = "Question must be at least 8 characters";
    }
    if (draft.answer.trim().length < 15) {
      next.answer = "Answer must be at least 15 characters";
    }
    setErrors(next);
    if (Object.keys(next).length > 0) return;

    setSaving(true);
    try {
      if (editingId) {
        const updated = await faqService.update(editingId, draft);
        replaceFaq(updated);
        toast.success("FAQ updated");
      } else {
        const created = await faqService.create(draft);
        faqsRequest.setData((prev) =>
          prev
            ? { ...prev, items: [created, ...prev.items], total: prev.total + 1 }
            : prev!,
        );
        toast.success("FAQ created as a draft");
      }
      setDialogOpen(false);
    } catch (error) {
      const apiError = toApiError(error);
      const fieldErrors = apiError.fieldErrors();
      if (Object.keys(fieldErrors).length > 0) {
        setErrors(fieldErrors);
      }
      toast.error(apiError.message);
    } finally {
      setSaving(false);
    }
  };

  const togglePublished = async (faq: FaqDto) => {
    try {
      const updated = await faqService.update(faq.id, {
        published: !faq.published,
      });
      replaceFaq(updated);
      toast.success(updated.published ? "FAQ published" : "FAQ unpublished");
    } catch (error) {
      toast.error(toApiError(error).message);
    }
  };

  const deleteFaq = async (faq: FaqDto) => {
    try {
      await faqService.remove(faq.id);
      faqsRequest.setData((prev) =>
        prev
          ? {
              ...prev,
              items: prev.items.filter((item) => item.id !== faq.id),
              total: Math.max(0, prev.total - 1),
            }
          : prev!,
      );
      toast.success("FAQ deleted");
    } catch (error) {
      toast.error(toApiError(error).message);
    }
  };

  const columns: DataTableColumn<FaqDto>[] = [
    {
      key: "question",
      header: "Question",
      mobileLabel: "Question",
      cell: (faq) => (
        <div className="flex items-start gap-2.5">
          <span className="mt-0.5 flex size-8 shrink-0 items-center justify-center rounded-md bg-brand-soft text-brand">
            <HelpCircleIcon className="size-4" />
          </span>
          <div className="min-w-0">
            <p className="line-clamp-1 max-w-80 font-medium">{faq.question}</p>
            <p className="line-clamp-1 max-w-80 text-[0.68rem] text-muted-foreground">
              {faq.answer}
            </p>
          </div>
        </div>
      ),
    },
    {
      key: "category",
      header: "Category",
      mobileLabel: "Category",
      className: "hidden lg:table-cell",
      cell: (faq) => (
        <span className="text-sm text-muted-foreground">{faq.category}</span>
      ),
    },
    {
      key: "views",
      header: "Views",
      mobileLabel: "Views",
      className: "hidden md:table-cell",
      cell: (faq) => (
        <span className="text-sm text-muted-foreground">{faq.views}</span>
      ),
    },
    {
      key: "status",
      header: "Status",
      mobileLabel: "Status",
      cell: (faq) => (
        <div className="flex items-center gap-2">
          <Switch
            checked={faq.published}
            onCheckedChange={() => togglePublished(faq)}
            aria-label={`Publish status for ${faq.question}`}
          />
          <Badge variant={faq.published ? "default" : "outline"}>
            {faq.published ? "Published" : "Draft"}
          </Badge>
        </div>
      ),
    },
    {
      key: "updated",
      header: "Updated",
      mobileLabel: "Updated",
      className: "hidden md:table-cell",
      cell: (faq) => (
        <span className="text-sm text-muted-foreground">
          {formatDate(faq.updatedAt)}
        </span>
      ),
    },
    {
      key: "actions",
      header: "",
      align: "end",
      mobileLabel: "Actions",
      cell: (faq) => (
        <div className="flex items-center justify-end gap-1">
          <Button
            variant="ghost"
            size="icon"
            aria-label={`Edit ${faq.question}`}
            onClick={() => openEdit(faq)}
          >
            <PencilIcon className="size-4" />
          </Button>
          <ConfirmDialog
            title="Delete FAQ?"
            description="This FAQ will be permanently removed from the help center."
            confirmLabel="Delete"
            destructive
            icon={Trash2Icon}
            onConfirm={() => deleteFaq(faq)}
            trigger={
              <Button
                variant="ghost"
                size="icon"
                aria-label={`Delete ${faq.question}`}
              >
                <Trash2Icon className="size-4 text-destructive" />
              </Button>
            }
          />
        </div>
      ),
    },
  ];

  return (
    <div className="space-y-6">
      <PageHeader
        title="FAQs"
        description="Create and maintain the answers shown in the public help center."
        actions={
          <Button onClick={openCreate}>
            <PlusIcon /> New FAQ
          </Button>
        }
      />

      <div className="flex flex-col gap-3 rounded-xl border bg-card p-3 lg:flex-row lg:items-center">
        <SearchInput
          value={query}
          onValueChange={setQuery}
          placeholder="Search questions or answers…"
          ariaLabel="Search FAQs"
          className="lg:max-w-sm lg:flex-1"
        />
        <div className="flex flex-wrap items-center gap-2 lg:ml-auto">
          <FilterDropdown
            value={category}
            onValueChange={setCategory}
            options={faqCategoryOptions as FilterOption[]}
            ariaLabel="Filter by category"
          />
          <span className="text-xs text-muted-foreground">
            {filtered.length} of {faqs.length}
          </span>
        </div>
      </div>

      {faqsRequest.error ? (
        <RequestError
          message={faqsRequest.error.message}
          onRetry={faqsRequest.reload}
        />
      ) : faqsRequest.loading ? (
        <CardListSkeleton rows={6} />
      ) : filtered.length === 0 ? (
        <EmptyState
          icon={SearchIcon}
          title="No FAQs found"
          description="Try another search term, or create a new FAQ."
          action={
            <Button variant="outline" onClick={openCreate}>
              <PlusIcon /> New FAQ
            </Button>
          }
        />
      ) : (
        <DataTable
          columns={columns}
          rows={filtered}
          rowKey={(faq) => faq.id}
          mobileTitle={(faq) => faq.question}
          emptyMessage="No FAQs found."
        />
      )}

      <FormDialog
        open={dialogOpen}
        onOpenChange={setDialogOpen}
        title={editingId ? "Edit FAQ" : "New FAQ"}
        description="Answers are saved to the help center knowledge base."
        footer={
          <>
            <Button variant="outline" onClick={() => setDialogOpen(false)}>
              Cancel
            </Button>
            <Button onClick={saveFaq} disabled={saving}>
              {saving
                ? "Saving…"
                : editingId
                  ? "Save changes"
                  : "Create FAQ"}
            </Button>
          </>
        }
      >
        <div className="space-y-4">
          <div className="space-y-1.5">
            <Label htmlFor="faq-question">Question</Label>
            <Input
              id="faq-question"
              value={draft.question}
              onChange={(event) =>
                setDraft((prev) => ({ ...prev, question: event.target.value }))
              }
              placeholder="e.g. How do I reset my student portal password?"
              aria-invalid={Boolean(errors.question)}
            />
            {errors.question ? (
              <p className="text-xs text-destructive">{errors.question}</p>
            ) : null}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="faq-answer">Answer</Label>
            <Textarea
              id="faq-answer"
              rows={5}
              value={draft.answer}
              onChange={(event) =>
                setDraft((prev) => ({ ...prev, answer: event.target.value }))
              }
              placeholder="Write a clear, step-by-step answer"
              aria-invalid={Boolean(errors.answer)}
            />
            {errors.answer ? (
              <p className="text-xs text-destructive">{errors.answer}</p>
            ) : null}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="faq-category">Category</Label>
            <NativeSelect
              id="faq-category"
              value={draft.category}
              onChange={(event) =>
                setDraft((prev) => ({ ...prev, category: event.target.value }))
              }
              className="w-full"
            >
              {faqCategoryOptions
                .filter((option) => option.value !== "all")
                .map((option) => (
                  <NativeSelectOption key={option.value} value={option.value}>
                    {option.label}
                  </NativeSelectOption>
                ))}
            </NativeSelect>
          </div>
        </div>
      </FormDialog>
    </div>
  );
}
