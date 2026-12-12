import { SectionHeading } from "@/components/site/section-heading";

const statPlaceholders = [
  { label: "Tickets resolved" },
  { label: "Students supported" },
  { label: "FAQ articles" },
  { label: "Avg. response time" },
];

export function Stats() {
  return (
    <section aria-label="Helpdesk statistics" className="border-y bg-card/60">
      <div className="mx-auto w-full max-w-6xl px-4 py-10 sm:px-6 lg:px-8">
        <SectionHeading
          eyebrow="By the numbers"
          title="A helpdesk built for campus scale"
          description="Statistics are not published yet — no data is available to show here."
        />
        <dl className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
          {statPlaceholders.map((stat) => (
            <div
              key={stat.label}
              className="rounded-xl border border-dashed bg-background p-4 text-center sm:p-5"
            >
              <dt className="font-heading text-2xl font-semibold tracking-tight tabular-nums sm:text-3xl">
                —
              </dt>
              <dd className="mt-1.5 text-sm text-muted-foreground">
                {stat.label}
              </dd>
              <dd className="mt-2 text-[0.65rem] tracking-wide text-muted-foreground/70 uppercase">
                No data available yet
              </dd>
            </div>
          ))}
        </dl>
      </div>
    </section>
  );
}
