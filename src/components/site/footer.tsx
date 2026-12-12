import Link from "next/link";
import { GraduationCapIcon } from "lucide-react";

import { publicFooterLinks } from "@/lib/data/landing";
import { UNIVERSITY } from "@/lib/data/meta";

const currentYear = new Date().getFullYear();

export function Footer() {
  return (
    <footer className="border-t bg-card/50">
      <div className="mx-auto w-full max-w-6xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-6">
          <div className="lg:col-span-2">
            <Link href="/" className="flex items-center gap-2.5">
              <span className="flex size-9 items-center justify-center rounded-xl bg-primary text-primary-foreground">
                <GraduationCapIcon className="size-5" />
              </span>
              <span className="leading-tight">
                <span className="block text-sm font-semibold tracking-tight">
                  NUBT Helpdesk
                </span>
                <span className="block text-[0.68rem] text-muted-foreground">
                  {UNIVERSITY.tagline}
                </span>
              </span>
            </Link>
            <p className="mt-4 max-w-sm text-sm leading-relaxed text-muted-foreground">
              A university helpdesk for {UNIVERSITY.name} — raise tickets,
              browse FAQs and keep every support conversation in one place.
            </p>
          </div>

          {publicFooterLinks.map((group) => (
            <nav key={group.title} aria-label={group.title}>
              <p className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                {group.title}
              </p>
              <ul className="mt-3 space-y-2">
                {group.links.map((link) => (
                  <li key={link.label + link.href}>
                    <Link
                      href={link.href}
                      className="text-sm text-muted-foreground transition-colors hover:text-foreground"
                    >
                      {link.label}
                    </Link>
                  </li>
                ))}
              </ul>
            </nav>
          ))}
        </div>

        <div className="mt-10 flex flex-col gap-3 border-t pt-6 text-xs text-muted-foreground sm:flex-row sm:items-center sm:justify-between">
          <p>
            © {currentYear} NUBT Helpdesk. Not an official university website.
          </p>
          <p>Designed with Next.js, Tailwind CSS and shadcn/ui</p>
        </div>
      </div>
    </footer>
  );
}
