"use client";

import { LifeBuoyIcon } from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { EmptyState } from "@/components/shared/empty-state";

export default function AdminStaffPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Manage Staff"
        description="Browse support staff accounts and workloads."
      />

      <EmptyState
        icon={LifeBuoyIcon}
        title="No data available yet."
        description="The backend has no staff directory endpoint yet, so staff accounts cannot be listed here."
      />
    </div>
  );
}
