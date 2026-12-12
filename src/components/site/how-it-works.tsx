import { howItWorks } from "@/lib/data/landing";
import { SectionHeading } from "@/components/site/section-heading";
import { getIcon } from "@/lib/icons";

export function HowItWorks() {
  return (
    <section id="how-it-works" className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
      <SectionHeading
        eyebrow="How it works"
        title="From question to solution in three steps"
        description="A simple flow that mirrors how students already ask for help — just faster."
      />
      <ol className="mt-10 grid gap-5 sm:grid-cols-3">
        {howItWorks.map((step) => {
          const Icon = getIcon(step.icon);
          return (
            <li
              key={step.step}
              className="group relative rounded-xl border bg-card p-5 transition-all hover:-translate-y-0.5 hover:shadow-lg hover:shadow-slate-900/5"
            >
              <div className="flex items-center justify-between">
                <span className="flex size-10 items-center justify-center rounded-lg bg-brand-soft text-brand transition-transform group-hover:scale-105">
                  <Icon className="size-5" aria-hidden="true" />
                </span>
                <span className="font-heading text-3xl font-semibold text-muted-foreground/25 tabular-nums">
                  {step.step}
                </span>
              </div>
              <h3 className="mt-4 font-heading text-base font-semibold">
                {step.title}
              </h3>
              <p className="mt-2 text-sm leading-relaxed text-muted-foreground">
                {step.description}
              </p>
            </li>
          );
        })}
      </ol>
    </section>
  );
}
