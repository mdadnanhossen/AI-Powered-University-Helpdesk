"use client";

import * as React from "react";
import Link from "next/link";
import {
  ArrowRightIcon,
  BookOpenIcon,
  HelpCircleIcon,
  MegaphoneIcon,
  SearchIcon,
} from "lucide-react";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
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

function formatDate(value: string) {
  return new Date(value).toLocaleDateString("en-GB", {
    day: "numeric",
    month: "short",
    year: "numeric",
  });
}

const faqOptions: FilterOption[] = [
  { value: "all", label: "All categories" },
  ...FAQ_CATEGORIES.map((category) => ({
    value: category,
    label: category,
  })),
];

export default function HelpCenterPage() {
  const [query, setQuery] = React.useState("");
  const [faqCategory, setFaqCategory] = React.useState("all");
  const [debouncedQuery, setDebouncedQuery] = React.useState("");

  React.useEffect(() => {
    const timer = window.setTimeout(() => setDebouncedQuery(query), 300);
    return () => window.clearTimeout(timer);
  }, [query]);

  const faqsRequest = useApi<Paginated<FaqDto>>(
    `help-center:faqs:${faqCategory}:${debouncedQuery}`,
    () =>
      faqService.list({
        ...(faqCategory === "all" ? {} : { category: faqCategory }),
        ...(debouncedQuery.trim() ? { search: debouncedQuery.trim() } : {}),
        limit: 100,
      }),
    { keepPreviousData: true },
  );

  const faqs = faqsRequest.data?.items ?? [];

  return (
    <>
      <section className="border-b bg-muted/40">
        <div className="mx-auto w-full max-w-6xl px-4 py-14 text-center sm:px-6 lg:px-8">
          <p className="text-xs font-semibold tracking-widest text-brand uppercase">
            Help Center
          </p>
          <h1 className="mx-auto mt-3 max-w-2xl font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl">
            Search answers, notices and resources
          </h1>
          <p className="mx-auto mt-3 max-w-xl text-sm text-muted-foreground sm:text-base">
            Search the published FAQs from the helpdesk team. Notices and
            documents are not available yet.
          </p>
          <div className="relative mx-auto mt-7 max-w-xl">
            <SearchIcon className="pointer-events-none absolute top-1/2 left-3.5 size-4 -translate-y-1/2 text-muted-foreground" />
            <Input
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search FAQs…"
              aria-label="Search the help center"
              className="h-11 bg-background pl-10 shadow-sm"
            />
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <Tabs defaultValue="faqs">
          <TabsList>
            <TabsTrigger value="faqs">
              <HelpCircleIcon /> FAQs ({faqsRequest.loading ? "…" : faqs.length})
            </TabsTrigger>
            <TabsTrigger value="announcements">
              <MegaphoneIcon /> Announcements
            </TabsTrigger>
            <TabsTrigger value="resources">
              <BookOpenIcon /> Resources
            </TabsTrigger>
          </TabsList>

          <TabsContent value="faqs" className="mt-5">
            <div className="mb-4 flex flex-wrap items-center justify-between gap-3">
              <p className="text-sm text-muted-foreground">
                Frequently asked questions published by the helpdesk team.
              </p>
              <FilterDropdown
                value={faqCategory}
                onValueChange={setFaqCategory}
                options={faqOptions}
                ariaLabel="Filter FAQs by category"
              />
            </div>

            {faqsRequest.error ? (
              <RequestError
                message={faqsRequest.error.message}
                onRetry={faqsRequest.reload}
              />
            ) : faqsRequest.loading ? (
              <CardListSkeleton rows={5} />
            ) : faqs.length === 0 ? (
              <EmptyState
                icon={HelpCircleIcon}
                title="No FAQs match your search"
                description="Try a different keyword or clear the category filter."
              />
            ) : (
              <div className="rounded-xl border bg-card px-4 sm:px-5">
                <Accordion defaultValue={[faqs[0].id]}>
                  {faqs.map((faq) => (
                    <AccordionItem key={faq.id} value={faq.id}>
                      <AccordionTrigger>
                        <span className="flex flex-col gap-1">
                          <span>{faq.question}</span>
                          <span className="text-[0.68rem] font-normal text-muted-foreground">
                            {faq.category} · updated {formatDate(faq.updatedAt)}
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
          </TabsContent>

          <TabsContent value="announcements" className="mt-5">
            <EmptyState
              icon={MegaphoneIcon}
              title="No data available yet."
              description="Announcements are not published through this service yet. Check back later."
            />
          </TabsContent>

          <TabsContent value="resources" className="mt-5">
            <EmptyState
              icon={BookOpenIcon}
              title="No data available yet."
              description="The resource library is not available yet. Check back later."
            />
          </TabsContent>
        </Tabs>

        <div className="mt-12 rounded-xl border bg-primary p-6 text-primary-foreground sm:p-8">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div>
              <h2 className="font-heading text-lg font-semibold">
                Still need a human?
              </h2>
              <p className="mt-1 text-sm text-primary-foreground/75">
                Create a support ticket and the helpdesk team will pick it up.
              </p>
            </div>
            <div className="flex gap-2">
              <Button
                className="bg-background text-foreground hover:bg-background/90"
                render={<Link href="/dashboard/tickets/new" />}
              >
                Create ticket <ArrowRightIcon />
              </Button>
              <Button
                variant="outline"
                className="border-white/25 bg-transparent text-primary-foreground hover:bg-white/10 hover:text-primary-foreground"
                render={<Link href="/contact" />}
              >
                Contact page
              </Button>
            </div>
          </div>
        </div>
      </section>
    </>
  );
}
