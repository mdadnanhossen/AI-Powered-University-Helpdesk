"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRightIcon,
  LifeBuoyIcon,
  SearchIcon,
  SparklesIcon,
} from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  FilterDropdown,
  type FilterOption,
} from "@/components/shared/filter-dropdown";
import { EmptyState } from "@/components/shared/empty-state";
import { CardListSkeleton } from "@/components/shared/loading-skeleton";
import { RequestError } from "@/components/shared/request-error";
import { useApi } from "@/hooks/use-api";
import { faqService } from "@/services/faq.service";
import { FAQ_CATEGORIES } from "@/lib/data/meta";
import type { FaqDto, Paginated } from "@/types/api";

const categoryOptions: FilterOption[] = [
  { value: "all", label: "All categories" },
  ...FAQ_CATEGORIES.map((category) => ({ value: category, label: category })),
];

export default function FaqsPage() {
  const [query, setQuery] = React.useState("");
  const [category, setCategory] = React.useState("all");
  const [debouncedQuery, setDebouncedQuery] = React.useState("");

  // Debounce the search so we don't fire a request per keystroke.
  React.useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedQuery(query), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const faqsRequest = useApi<Paginated<FaqDto>>(
    `public:faqs:${category}:${debouncedQuery}`,
    () =>
      faqService.list({
        ...(category === "all" ? {} : { category }),
        ...(debouncedQuery.trim() ? { search: debouncedQuery.trim() } : {}),
        limit: 100,
      }),
    { keepPreviousData: true },
  );

  const faqs = faqsRequest.data?.items ?? [];
  const total = faqsRequest.data?.total ?? 0;

  return (
    <>
      <section className="border-b bg-muted/40">
        <div className="mx-auto w-full max-w-6xl px-4 py-14 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-widest text-brand uppercase">
            FAQs
          </p>
          <h1 className="mx-auto mt-3 max-w-2xl font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            Frequently asked questions
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground sm:text-base">
            Answers published by the university helpdesk team. For anything
            specific to your case, raise a ticket and the team will get back to
            you.
          </p>
        </div>
      </section>

      <section className="mx-auto w-full max-w-3xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <SearchIcon className="pointer-events-none absolute top-1/2 left-3 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search questions…"
              aria-label="Search FAQs"
              className="pl-9"
            />
          </div>
          <FilterDropdown
            value={category}
            onValueChange={setCategory}
            options={categoryOptions}
            ariaLabel="Filter FAQs by category"
            className="w-full sm:w-56"
          />
        </div>

        {faqsRequest.error ? (
          <div className="mt-5">
            <RequestError
              message={faqsRequest.error.message}
              onRetry={faqsRequest.reload}
            />
          </div>
        ) : (
          <>
            <p className="mt-3 text-xs text-muted-foreground">
              Showing {faqs.length} of {total}{" "}
              {total === 1 ? "question" : "questions"}
            </p>

            <div className="mt-5">
              {faqsRequest.loading ? (
                <CardListSkeleton rows={5} />
              ) : faqs.length === 0 ? (
                <EmptyState
                  icon={SearchIcon}
                  title="No questions matched"
                  description="Try a broader keyword or reset the category filter."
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
                <div className="rounded-xl border bg-card px-4 sm:px-5">
                  <Accordion defaultValue={[faqs[0].id]}>
                    {faqs.map((faq) => (
                      <AccordionItem key={faq.id} value={faq.id}>
                        <AccordionTrigger>
                          <span className="flex flex-col gap-1">
                            <span>{faq.question}</span>
                            <span className="flex items-center gap-2 text-[0.68rem] font-normal text-muted-foreground">
                              {faq.category} · {faq.views.toLocaleString()}{" "}
                              {faq.views === 1 ? "view" : "views"}
                            </span>
                          </span>
                        </AccordionTrigger>
                        <AccordionContent>
                          <p className="leading-relaxed text-muted-foreground">
                            {faq.answer}
                          </p>
                        </AccordionContent>
                      </AccordionItem>
                    ))}
                  </Accordion>
                </div>
              )}
            </div>
          </>
        )}

        <div className="mt-10 grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border bg-card p-5">
            <SparklesIcon className="size-5 text-brand" />
            <h2 className="mt-3 font-heading text-sm font-semibold">
              Ask the assistant instead
            </h2>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Chat with the campus assistant and keep the conversation in your
              history.
            </p>
            <Button
              size="sm"
              className="mt-4"
              render={<Link href="/dashboard/assistant" />}
            >
              Open AI assistant <ArrowRightIcon />
            </Button>
          </div>
          <div className="rounded-xl border bg-card p-5">
            <LifeBuoyIcon className="size-5 text-brand" />
            <h2 className="mt-3 font-heading text-sm font-semibold">
              Talk to a person
            </h2>
            <p className="mt-1.5 text-sm text-muted-foreground">
              Raise a ticket and track the reply in your dashboard.
            </p>
            <Button
              size="sm"
              variant="outline"
              className="mt-4"
              render={<Link href="/dashboard/tickets/new" />}
            >
              Create a ticket <ArrowRightIcon />
            </Button>
          </div>
        </div>
      </section>
    </>
  );
}
