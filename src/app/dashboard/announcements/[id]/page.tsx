import Link from "next/link";
import {
  ArrowLeftIcon,
  MegaphoneIcon,
} from "lucide-react";

import { Button } from "@/components/ui/button";
import { EmptyState } from "@/components/shared/empty-state";

// The dashboard shell reads `usePathname()`, which is unknown for this dynamic
// segment at build time — allow the route to block instead of failing.
export const instant = false;

export default async function AnnouncementDetailsPage() {
  return (
    <div className="mx-auto max-w-3xl space-y-6">
      <Button
        variant="ghost"
        size="sm"
        render={<Link href="/dashboard/announcements" />}
      >
        <ArrowLeftIcon /> All announcements
      </Button>

      <EmptyState
        icon={MegaphoneIcon}
        title="Announcement not available"
        description="This announcement could not be loaded because announcements are not served by the backend yet."
        action={
          <Button variant="outline" render={<Link href="/dashboard/announcements" />}>
            Back to announcements
          </Button>
        }
      />
    </div>
  );
}
