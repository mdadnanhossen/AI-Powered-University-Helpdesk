"use client";

import { ActivityIcon } from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { EmptyState } from "@/components/shared/empty-state";

export default function AdminActivityPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Activity Logs"
        description="Audit trail of actions taken across the platform."
      />

      <EmptyState
        icon={ActivityIcon}
        title="No data available yet."
        description="The backend has no activity log endpoint yet, so no audit records can be shown."
      />
    </div>
  );
}
