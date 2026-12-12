import Link from "next/link";

import { supportCategories } from "@/lib/data/landing";
import { SectionHeading } from "@/components/site/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { getIcon } from "@/lib/icons";
import { cn } from "@/lib/utils";

export function Categories() {
  return (
    <section
      id="categories"
      className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <SectionHeading
        eyebrow="University support categories"
        title="Every campus question, organised"
        description="Browse the categories the helpdesk covers — each one maps to a real dashboard area."
      />
      <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {supportCategories.map((category) => {
          const Icon = getIcon(category.icon);
          return (
            <Link
              key={category.title}
              href="/help-center"
              className="group flex items-start gap-4 rounded-xl border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-lg hover:shadow-slate-900/5"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-brand-soft text-brand transition-transform group-hover:scale-105">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <span className="min-w-0">
                <span className="flex items-center gap-2 font-heading text-base font-semibold">
                  {category.title}
                </span>
                <span className="mt-1 block text-sm leading-relaxed text-muted-foreground">
                  {category.description}
                </span>
              </span>
            </Link>
          );
        })}
      </div>
      <div className="mt-8 flex justify-center">
        <Link
          href="/help-center"
          className={cn(buttonVariants({ variant: "outline", size: "lg" }))}
        >
          Browse the full help center
        </Link>
      </div>
    </section>
  );
}
