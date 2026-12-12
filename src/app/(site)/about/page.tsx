import Link from "next/link";
import {
  ArrowRightIcon,
  BotIcon,
  DatabaseZapIcon,
  LayoutDashboardIcon,
  PaletteIcon,
  ShieldCheckIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { SectionHeading } from "@/components/site/section-heading";
import { UNIVERSITY } from "@/lib/data/meta";

const included = [
  {
    icon: BotIcon,
    title: "AI assistant workspace",
    text: "A ChatGPT-style workspace with conversation history and suggested questions. Conversations are saved to your account — AI replies are not configured yet.",
  },
  {
    icon: LayoutDashboardIcon,
    title: "Three role dashboards",
    text: "Separate student, staff and admin experiences, each with its own navigation, statistics, tables and workflows.",
  },
  {
    icon: DatabaseZapIcon,
    title: "Support ticket system",
    text: "Create tickets, filter by status and priority, and follow each request from creation to resolution with live status updates.",
  },
  {
    icon: PaletteIcon,
    title: "Consistent design system",
    text: "One colour palette, spacing scale, card style and icon language across every screen, with light and dark themes.",
  },
];

const placeholderStats = [
  { label: "Tickets resolved" },
  { label: "Students supported" },
  { label: "FAQ articles" },
  { label: "Avg. response time" },
];

export default function AboutPage() {
  return (
    <>
      <section className="border-b bg-muted/40">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 text-center sm:px-6 sm:py-20 lg:px-8">
          <p className="text-xs font-semibold tracking-widest text-brand uppercase">
            About the project
          </p>
          <h1 className="mx-auto mt-3 max-w-3xl font-heading text-3xl font-semibold tracking-tight text-balance sm:text-4xl lg:text-[2.75rem] lg:leading-tight">
            A campus helpdesk that behaves like a modern SaaS product
          </h1>
          <p className="mx-auto mt-4 max-w-2xl text-sm leading-relaxed text-muted-foreground sm:text-base">
            NUBT Helpdesk is a university helpdesk application for{" "}
            {UNIVERSITY.name}. Accounts, tickets, FAQs and conversations are
            served by a real backend API.
          </p>
          <div className="mt-7 flex flex-wrap justify-center gap-3">
            <Button render={<Link href="/dashboard/assistant" />}>
              Try the AI assistant <ArrowRightIcon />
            </Button>
            <Button variant="outline" render={<Link href="/contact" />}>
              Contact page
            </Button>
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <div className="grid gap-10 lg:grid-cols-[0.9fr_1.1fr] lg:gap-14">
          <SectionHeading
            eyebrow="What this is"
            title="Frontend design, taken seriously"
            description="The goal of this phase is a complete, clickable product experience."
            align="left"
          />
          <div className="space-y-4 text-sm leading-relaxed text-muted-foreground sm:text-base">
            <p>
              The interface covers the full student journey: asking the
              assistant a question, tracking announcements and following a
              support ticket from creation to resolution.
            </p>
            <p>
              Staff get a workspace for assigned tickets, FAQs and student
              queries. Administrators get content controls and ticket oversight.
            </p>
            <p>
              Authentication and data are powered by a real backend API. Where a
              feature has no backend endpoint yet — such as announcements,
              analytics or knowledge base articles — the interface says so
              honestly instead of showing sample data.
            </p>
            <p className="rounded-lg border border-dashed bg-muted/60 p-3 text-xs text-muted-foreground">
              Note: some pages still contain placeholder statistics or
              unavailable features, clearly marked as such. Nothing shown there
              is an official {UNIVERSITY.short} statement.
            </p>
          </div>
        </div>
      </section>

      <section className="border-y bg-muted/40">
        <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
          <SectionHeading eyebrow="What's included" title="A complete product surface" />
          <div className="mt-10 grid gap-4 sm:grid-cols-2">
            {included.map((feature) => {
              const Icon = feature.icon;
              return (
                <div
                  key={feature.title}
                  className="flex gap-4 rounded-xl border bg-card p-5"
                >
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand">
                    <Icon className="size-5" />
                  </span>
                  <div>
                    <h3 className="font-heading text-base font-semibold">
                      {feature.title}
                    </h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                      {feature.text}
                    </p>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      <section className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="By the numbers"
          title="Statistics for the helpdesk"
          description="Statistics are not published yet — no data is available to show here."
        />
        <dl className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {placeholderStats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-dashed bg-card p-5 text-center"
            >
              <dt className="text-2xl font-semibold tracking-tight tabular-nums">
                —
              </dt>
              <dd className="mt-1 text-sm text-muted-foreground">
                {stat.label}
              </dd>
              <dd className="mt-1 text-[0.65rem] tracking-wide text-muted-foreground/70 uppercase">
                No data available yet
              </dd>
            </div>
          ))}
        </dl>

        <div className="mt-10 flex items-center justify-center gap-3 rounded-xl border border-dashed bg-muted/50 px-5 py-4 text-sm text-muted-foreground">
          <ShieldCheckIcon className="size-4 text-brand" />
          Features without a backend endpoint show honest empty states
        </div>
      </section>
    </>
  );
}
