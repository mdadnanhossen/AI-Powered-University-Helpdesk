"use client";

import Link from "next/link";

import {
  Accordion,
  AccordionContent,
  AccordionItem,
  AccordionTrigger,
} from "@/components/ui/accordion";
import { Button } from "@/components/ui/button";
import { CardListSkeleton } from "@/components/shared/loading-skeleton";
import { RequestError } from "@/components/shared/request-error";
import { useApi } from "@/hooks/use-api";
import { faqService } from "@/services/faq.service";
import { SectionHeading } from "@/components/site/section-heading";
import type { FaqDto, Paginated } from "@/types/api";

export function PopularQuestions() {
  const faqsRequest = useApi<Paginated<FaqDto>>("landing:faqs", () =>
    faqService.list({ limit: 5 }),
  );

  const faqs = faqsRequest.data?.items ?? [];

  return (
    <section id="questions" className="border-y bg-muted/40">
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:items-start">
          <div>
            <SectionHeading
              eyebrow="Popular questions"
              title="The questions students ask most"
              description="Straight answers from the helpdesk team's published FAQs. Open the AI assistant for an interactive version."
              align="left"
            />
            <div className="mt-6 flex flex-wrap gap-3">
              <Button render={<Link href="/dashboard/assistant" />}>
                Ask the AI assistant
              </Button>
              <Button variant="outline" render={<Link href="/faqs" />}>
                View all FAQs
              </Button>
            </div>
          </div>

          <div className="rounded-xl border bg-card px-4 py-1 sm:px-5">
            {faqsRequest.error ? (
              <div className="py-6">
                <RequestError
                  message={faqsRequest.error.message}
                  onRetry={faqsRequest.reload}
                  className="border-0"
                />
              </div>
            ) : faqsRequest.loading ? (
              <div className="py-4">
                <CardListSkeleton rows={4} />
              </div>
            ) : faqs.length === 0 ? (
              <p className="py-8 text-center text-sm text-muted-foreground">
                No FAQs published yet. Check back soon.
              </p>
            ) : (
              <Accordion defaultValue={[faqs[0].id]}>
                {faqs.map((faq) => (
                  <AccordionItem key={faq.id} value={faq.id}>
                    <AccordionTrigger>
                      <span className="flex flex-col gap-1">
                        <span>{faq.question}</span>
                        <span className="text-[0.68rem] font-normal text-muted-foreground">
                          {faq.category}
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
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
