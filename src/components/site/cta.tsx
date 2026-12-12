import Link from "next/link";
import { ArrowRightIcon, SparklesIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

export function CallToAction() {
  return (
    <section className="mx-auto w-full max-w-6xl px-4 pb-16 sm:px-6 sm:pb-20 lg:px-8">
      <div className="relative overflow-hidden rounded-2xl bg-primary px-6 py-12 text-center text-primary-foreground sm:px-10 sm:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-16 left-1/2 h-56 w-[36rem] -translate-x-1/2 rounded-full bg-brand/40 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute right-0 bottom-0 size-56 rounded-full bg-brand-accent/25 blur-2xl"
        />

        <div className="relative mx-auto max-w-2xl">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium">
            <SparklesIcon className="size-3.5" />
            Your Smart Campus Assistant
          </span>
          <h2 className="mt-4 font-heading text-2xl font-semibold tracking-tight text-balance sm:text-3xl lg:text-4xl">
            Ready to get an answer in seconds?
          </h2>
          <p className="mx-auto mt-3 max-w-xl text-sm leading-relaxed text-primary-foreground/75 sm:text-base">
            Open the assistant, ask a question and see how a modern university
            helpdesk works end to end.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button
              size="lg"
              className="h-11 bg-background px-5 text-foreground hover:bg-background/90"
              render={<Link href="/dashboard/assistant" />}
            >
              Ask AI now <ArrowRightIcon />
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="h-11 border-white/25 bg-transparent px-5 text-primary-foreground hover:bg-white/10 hover:text-primary-foreground"
              render={<Link href="/signup" />}
            >
              Create account
            </Button>
          </div>
          <p className="mt-5 text-[0.7rem] text-primary-foreground/60">
            Accounts, tickets and FAQs are backed by a real API · AI replies
            are not configured yet.
          </p>
        </div>
      </div>
    </section>
  );
}
