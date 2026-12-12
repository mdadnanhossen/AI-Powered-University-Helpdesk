import { QuoteIcon } from "lucide-react";

import { SectionHeading } from "@/components/site/section-heading";

export function Testimonials() {
  return (
    <section id="testimonials" className="border-y bg-muted/40">
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeading
          eyebrow="Testimonials"
          title="What students say about the helpdesk"
          description="Testimonials are not published yet — no data is available to show here."
        />
        <div className="mt-10 rounded-xl border border-dashed bg-card p-10 text-center">
          <QuoteIcon
            className="mx-auto size-6 text-muted-foreground/50"
            aria-hidden="true"
          />
          <p className="mt-3 text-sm text-muted-foreground">
            No data available yet.
          </p>
        </div>
      </div>
    </section>
  );
}
