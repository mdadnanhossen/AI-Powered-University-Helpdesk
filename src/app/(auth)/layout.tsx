import Link from "next/link";
import {
  ArrowLeftIcon,
  GraduationCapIcon,
  MessagesSquareIcon,
  ShieldCheckIcon,
  SparklesIcon,
  TicketIcon,
} from "lucide-react";

import { ThemeToggle } from "@/components/providers/theme-toggle";

const highlights = [
  {
    icon: SparklesIcon,
    title: "Instant answers",
    text: "Search published FAQs on registration, exams, fees and more.",
  },
  {
    icon: TicketIcon,
    title: "Tracked support tickets",
    text: "Submit requests and follow their status from open to resolved.",
  },
  {
    icon: MessagesSquareIcon,
    title: "Conversation history",
    text: "Search and reopen previous chats with the campus assistant.",
  },
];

export default function AuthLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <div className="grid min-h-dvh lg:grid-cols-[1fr_0.85fr]">
      <div className="flex flex-col px-4 py-5 sm:px-8 lg:px-12">
        <div className="flex items-center justify-between gap-3">
          <Link href="/" className="flex items-center gap-2.5">
            <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
              <GraduationCapIcon className="size-5" />
            </span>
            <span className="leading-tight">
              <span className="block text-sm font-semibold tracking-tight">
                NUBT Helpdesk
              </span>
              <span className="block text-[0.68rem] text-muted-foreground">
                Your Smart Campus Assistant
              </span>
            </span>
          </Link>
          <div className="flex items-center gap-2">
            <Link
              href="/"
              className="hidden items-center gap-1.5 text-sm text-muted-foreground transition-colors hover:text-foreground sm:inline-flex"
            >
              <ArrowLeftIcon className="size-3.5" /> Back to home
            </Link>
            <ThemeToggle />
          </div>
        </div>

        <div className="flex flex-1 items-center justify-center py-8">
          <div className="w-full max-w-md">{children}</div>
        </div>

        <p className="text-center text-[0.7rem] text-muted-foreground">
          Sessions are secured with Better Auth.
        </p>
      </div>

      <aside className="relative hidden overflow-hidden bg-primary text-primary-foreground lg:block">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -top-24 -right-24 size-96 rounded-full bg-brand/40 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute bottom-0 left-0 size-80 rounded-full bg-brand-accent/25 blur-3xl"
        />
        <div className="relative flex h-full flex-col justify-center gap-8 p-12">
          <div>
            <span className="inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-3 py-1 text-xs font-medium">
              <GraduationCapIcon className="size-3.5" /> NUBT Helpdesk
            </span>
            <h2 className="mt-5 font-heading text-3xl font-semibold tracking-tight text-balance">
              Your University, One Smart Assistant Away.
            </h2>
            <p className="mt-3 max-w-md text-sm leading-relaxed text-primary-foreground/75">
              Academic questions, university services, admissions, examinations
              and more — answered from a single campus helpdesk.
            </p>
          </div>

          <ul className="space-y-4">
            {highlights.map((highlight) => {
              const Icon = highlight.icon;
              return (
                <li key={highlight.title} className="flex gap-3.5">
                  <span className="flex size-9 shrink-0 items-center justify-center rounded-lg bg-white/12">
                    <Icon className="size-4" />
                  </span>
                  <span>
                    <span className="block text-sm font-semibold">
                      {highlight.title}
                    </span>
                    <span className="block text-sm text-primary-foreground/70">
                      {highlight.text}
                    </span>
                  </span>
                </li>
              );
            })}
          </ul>

          <p className="flex items-center gap-2 border-t border-white/15 pt-6 text-xs text-primary-foreground/60">
            <ShieldCheckIcon className="size-4" />
            Tickets, FAQs and conversations are stored securely on your
            university helpdesk.
          </p>
        </div>
      </aside>
    </div>
  );
}
