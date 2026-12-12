"use client";

import { useMemo, useState } from "react";
import {
  EyeIcon,
  HelpCircleIcon,
  SearchIcon,
  Trash2Icon,
} from "lucide-react";
import { toast } from "sonner";

import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

export default function AdminFaqsPage() {
  const [query, setQuery] = useState("");
  const [category, setCategory] = useState("all");
  const [viewId, setViewId] = useState<string | null>(null);

  const faqsRequest = useApi<Paginated<FaqDto>>("admin:faqs", () =>
    faqService.list({ limit: 200 }),
  );

  const faqs = useMemo(
    () => faqsRequest.data?.items ?? [],
    [faqsRequest.data],
  );
  const viewing = faqs.find((faq) => faq.id === viewId) ?? null;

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
        <span className="text-sm tabular-nums text-muted-foreground">
          {faq.views}
        </span>
      ),
    },
    {
      key: "status",
      header: "Published",
      mobileLabel: "Published",
      cell: (faq) => (
        <div className="flex items-center gap-2">
          <Switch
            checked={faq.published}
            onCheckedChange={() => togglePublished(faq)}
            aria-label={`Publish ${faq.question}`}
          />
          <Badge variant={faq.published ? "default" : "outline"}>
            {faq.published ? "Live" : "Draft"}
          </Badge>
        </div>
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
            size="sm"
            variant="outline"
            onClick={() => setViewId(faq.id)}
            aria-label={`View ${faq.question}`}
          >
            <EyeIcon /> View
          </Button>
          <ConfirmDialog
            title="Delete FAQ?"
            description="This answer will be removed from the help center for everyone."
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

  const publishedCount = faqs.filter((faq) => faq.published).length;

  return (
    <div className="space-y-6">
      <PageHeader
        title="FAQs"
        description="Review and publish the answers shown in the public help center."
        actions={
          <Badge variant="outline" className="text-muted-foreground">
            {faqsRequest.loading
              ? "…"
              : `${publishedCount} live of ${faqs.length}`}
          </Badge>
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
          description="Adjust the category filter or search term."
          action={
            <Button
              variant="outline"
              onClick={() => {
                setQuery("");
                setCategory("all");
              }}
            >
              Reset filters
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
        open={viewing !== null}
        onOpenChange={(open) => {
          if (!open) setViewId(null);
        }}
        title={viewing ? viewing.question : ""}
        description={
          viewing
            ? `${viewing.category} · ${viewing.views} views`
            : ""
        }
        footer={
          <>
            <Button variant="outline" onClick={() => setViewId(null)}>
              Close
            </Button>
            <Button
              onClick={() => {
                if (viewing) togglePublished(viewing);
                setViewId(null);
              }}
            >
              {viewing?.published ? "Unpublish" : "Publish"}
            </Button>
          </>
        }
      >
        {viewing ? (
          <div className="space-y-3">
            <div className="flex items-center gap-2">
              <Badge variant={viewing.published ? "default" : "outline"}>
                {viewing.published ? "Live" : "Draft"}
              </Badge>
              <span className="text-xs text-muted-foreground">
                Updated {formatDate(viewing.updatedAt)}
              </span>
            </div>
            <p className="whitespace-pre-line rounded-lg border bg-muted/40 p-3 text-sm leading-relaxed">
              {viewing.answer}
            </p>
          </div>
        ) : null}
      </FormDialog>
    </div>
  );
}
