import { whyChoose } from "@/lib/data/landing";
import { SectionHeading } from "@/components/site/section-heading";
import { getIcon } from "@/lib/icons";

export function WhyChoose() {
  return (
    <section
      id="why"
      className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <SectionHeading
        eyebrow="Why choose NUBT Helpdesk"
        title="Campus support that feels like a product"
        description="A single, consistent experience instead of scattered notices, inboxes and paperwork."
      />
      <div className="mt-10 grid gap-4 sm:grid-cols-2">
        {whyChoose.map((item) => {
          const Icon = getIcon(item.icon);
          return (
            <div
              key={item.title}
              className="flex gap-4 rounded-xl border bg-card p-5 transition-all hover:border-brand/40 hover:shadow-lg hover:shadow-slate-900/5"
            >
              <span className="flex size-10 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
                <Icon className="size-5" aria-hidden="true" />
              </span>
              <div>
                <h3 className="font-heading text-base font-semibold">
                  {item.title}
                </h3>
                <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground">
                  {item.description}
                </p>
              </div>
            </div>
          );
        })}
      </div>
    </section>
  );
}
