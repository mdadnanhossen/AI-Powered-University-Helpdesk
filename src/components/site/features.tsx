import { aiFeatures } from "@/lib/data/landing";
import { SectionHeading } from "@/components/site/section-heading";
import { getIcon } from "@/lib/icons";

export function Features() {
  return (
    <section
      id="features"
      className="border-y bg-muted/40"
    >
      <div className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
        <SectionHeading
          eyebrow="AI assistant features"
          title="Everything a modern campus assistant should do"
          description="Designed around the way students actually use helpdesk tools, with traceable answers at every step."
        />
        <div className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {aiFeatures.map((feature) => {
            const Icon = getIcon(feature.icon);
            return (
              <div
                key={feature.title}
                className="group rounded-xl border bg-card p-5 transition-all hover:-translate-y-0.5 hover:border-brand/40 hover:shadow-lg hover:shadow-slate-900/5"
              >
                <span className="flex size-9 items-center justify-center rounded-lg bg-brand-soft text-brand">
                  <Icon className="size-4" aria-hidden="true" />
                </span>
                <h3 className="mt-4 font-heading text-base font-semibold">
                  {feature.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {feature.description}
                </p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}

