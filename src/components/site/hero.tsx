"use client";

import Link from "next/link";
import { motion, type Variants } from "framer-motion";
import {
  ArrowRightIcon,
  FileTextIcon,
  GraduationCapIcon,
  SendIcon,
  SparklesIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";

const container: Variants = {
  hidden: {},
  show: { transition: { staggerChildren: 0.08, delayChildren: 0.05 } },
};

const item: Variants = {
  hidden: { opacity: 0, y: 18 },
  show: {
    opacity: 1,
    y: 0,
    transition: { duration: 0.5, ease: "easeOut" },
  },
};

export function Hero() {
  return (
    <section className="relative overflow-hidden">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 bg-[linear-gradient(to_right,theme(borderColor)_1px,transparent_1px),linear-gradient(to_bottom,theme(borderColor)_1px,transparent_1px)] [mask-image:radial-gradient(ellipse_70%_60%_at_50%_0%,black_20%,transparent_100%)] opacity-60"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -top-24 right-[-10%] size-[28rem] rounded-full bg-brand/20 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute top-40 left-[-12%] size-[24rem] rounded-full bg-brand-accent/20 blur-3xl"
      />

      <div className="relative mx-auto grid w-full max-w-6xl gap-12 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.05fr_0.95fr] lg:items-center lg:gap-10 lg:px-8 lg:py-24">
        <motion.div
          variants={container}
          initial="hidden"
          animate="show"
          className="flex flex-col items-start"
        >
          <motion.span
            variants={item}
            className="inline-flex items-center gap-2 rounded-full border bg-card px-3 py-1.5 text-xs font-medium text-muted-foreground shadow-sm"
          >
            <SparklesIcon className="size-3.5 text-brand" />
            AI-Powered University Helpdesk
          </motion.span>

          <motion.h1
            variants={item}
            className="mt-5 font-heading text-4xl font-semibold leading-[1.08] tracking-tight text-balance sm:text-5xl lg:text-[3.4rem]"
          >
            Your University,{" "}
            <span className="relative whitespace-nowrap text-brand">
              One Smart Assistant
              <svg
                aria-hidden="true"
                viewBox="0 0 300 12"
                preserveAspectRatio="none"
                className="absolute -bottom-2 left-0 h-2.5 w-full text-brand-accent"
              >
                <path
                  d="M2 9C60 3 120 3 180 6C220 8 260 9 298 6"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="3"
                  strokeLinecap="round"
                />
              </svg>
            </span>{" "}
            Away.
          </motion.h1>

          <motion.p
            variants={item}
            className="mt-6 max-w-xl text-base leading-relaxed text-muted-foreground sm:text-lg"
          >
            Get instant answers to academic questions, university services,
            admissions, examinations, and more with your AI-powered university
            assistant.
          </motion.p>

          <motion.div variants={item} className="mt-8 flex flex-wrap gap-3">
            <Button
              size="lg"
              className="h-11 px-5"
              render={<Link href="/dashboard/assistant" />}
            >
              <SparklesIcon /> Ask AI
            </Button>
            <Button
              variant="outline"
              size="lg"
              className="h-11 px-5"
              render={<Link href="/help-center" />}
            >
              Explore Help Center <ArrowRightIcon />
            </Button>
          </motion.div>

          <motion.dl
            variants={item}
            className="mt-10 grid w-full max-w-lg grid-cols-3 gap-4 border-t pt-6"
          >
            {[
              { term: "24/7", label: "Instant answers" },
              { term: "6", label: "Support categories" },
              { term: "1", label: "Campus assistant" },
            ].map((stat) => (
              <div key={stat.label}>
                <dt className="text-lg font-semibold tracking-tight tabular-nums">
                  {stat.term}
                </dt>
                <dd className="text-xs text-muted-foreground">{stat.label}</dd>
              </div>
            ))}
          </motion.dl>
        </motion.div>

        <motion.div
          initial={{ opacity: 0, y: 24 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.15, ease: "easeOut" }}
          className="relative"
        >
          <div className="absolute -inset-3 rounded-3xl bg-gradient-to-br from-brand/10 via-transparent to-brand-accent/10 blur-xl" />

          <div className="relative overflow-hidden rounded-2xl border bg-card shadow-xl shadow-slate-900/5">
            <div className="flex items-center gap-3 border-b bg-muted/40 px-4 py-3">
              <span className="flex size-8 items-center justify-center rounded-full bg-primary text-primary-foreground">
                <GraduationCapIcon className="size-4" />
              </span>
              <div className="min-w-0">
                <p className="truncate text-sm font-semibold">
                  NUBT Assistant
                </p>
                <p className="flex items-center gap-1.5 text-xs text-muted-foreground">
                  <span className="size-1.5 rounded-full bg-emerald-500" />
                  Online
                </p>
              </div>
              <span className="ml-auto rounded-full border border-dashed px-2 py-1 text-[0.65rem] text-muted-foreground">
                Preview
              </span>
            </div>

            <div className="space-y-4 px-4 py-5">
              <div className="flex justify-end">
                <p className="max-w-[85%] rounded-2xl rounded-br-sm bg-primary px-3.5 py-2.5 text-sm text-primary-foreground">
                  How do I register for this semester?
                </p>
              </div>

              <div className="flex gap-2.5">
                <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                  <SparklesIcon className="size-3.5" />
                </span>
                <div className="min-w-0 space-y-2.5">
                  <div className="rounded-2xl rounded-tl-sm border bg-background px-3.5 py-3 text-sm leading-relaxed">
                    Open{" "}
                    <span className="font-medium">Semester Registration</span>,
                    select your courses, review the credit load, then confirm.
                    Any unpaid fee must be cleared first.
                    <div className="mt-3 flex flex-wrap gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-md border bg-card px-2 py-1 text-[0.68rem] text-muted-foreground">
                        <FileTextIcon className="size-3 text-brand" />
                        Registration guide
                      </span>
                      <span className="inline-flex items-center gap-1.5 rounded-md border bg-card px-2 py-1 text-[0.68rem] text-muted-foreground">
                        <FileTextIcon className="size-3 text-brand" />
                        Fee policy
                      </span>
                    </div>
                  </div>
                  <p className="px-1 text-[0.65rem] text-muted-foreground">
                    Illustrative preview · AI replies are not configured yet
                  </p>
                </div>
              </div>

              <div className="flex gap-2.5">
                <span className="mt-0.5 flex size-7 shrink-0 items-center justify-center rounded-full bg-brand-soft text-brand">
                  <SparklesIcon className="size-3.5" />
                </span>
                <div className="flex items-center gap-1.5 rounded-2xl rounded-tl-sm border bg-background px-3.5 py-3">
                  {[0, 1, 2].map((index) => (
                    <span
                      key={index}
                      className="size-1.5 animate-pulse rounded-full bg-muted-foreground/70"
                      style={{ animationDelay: `${index * 180}ms` }}
                    />
                  ))}
                </div>
              </div>
            </div>

            <div className="flex items-center gap-2 border-t bg-muted/30 px-3 py-3">
              <div className="flex h-9 flex-1 items-center rounded-lg border bg-card px-3 text-sm text-muted-foreground">
                Ask about exams, fees, resources…
              </div>
              <span className="flex size-9 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <SendIcon className="size-4" />
              </span>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}
