import Link from "next/link";
import { ArrowRightIcon, MegaphoneIcon } from "lucide-react";

import { SectionHeading } from "@/components/site/section-heading";
import { buttonVariants } from "@/components/ui/button";
import { cn } from "@/lib/utils";

export function AnnouncementsPreview() {
  return (
    <section
      id="announcements"
      className="mx-auto w-full max-w-6xl px-4 py-16 sm:px-6 sm:py-20 lg:px-8"
    >
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <SectionHeading
          eyebrow="Latest announcements"
          title="Campus notices, in one feed"
          description="Announcements are not published through this service yet."
          align="left"
        />
        <Link
          href="/help-center"
          className={cn(
            buttonVariants({ variant: "ghost", size: "sm" }),
            "shrink-0",
          )}
        >
          View all <ArrowRightIcon />
        </Link>
      </div>

      <div className="mt-8 rounded-xl border border-dashed bg-card p-10 text-center">
        <MegaphoneIcon
          className="mx-auto size-6 text-muted-foreground/50"
          aria-hidden="true"
        />
        <p className="mt-3 text-sm text-muted-foreground">
          No data available yet.
        </p>
      </div>
    </section>
  );
}
