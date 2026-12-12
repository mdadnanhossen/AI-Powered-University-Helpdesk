"use client";

import { MegaphoneIcon } from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { EmptyState } from "@/components/shared/empty-state";

export default function AdminAnnouncementsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Announcements"
        description="Publish campus notices to students."
      />

      <EmptyState
        icon={MegaphoneIcon}
        title="No data available yet."
        description="The backend has no announcements endpoint yet, so notices cannot be published from here."
      />
    </div>
  );
}
