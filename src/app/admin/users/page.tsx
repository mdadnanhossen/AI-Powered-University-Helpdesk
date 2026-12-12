"use client";

import { UsersIcon } from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { EmptyState } from "@/components/shared/empty-state";

export default function AdminUsersPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Manage Users"
        description="Search accounts, change roles and control access."
      />

      <EmptyState
        icon={UsersIcon}
        title="No data available yet."
        description="The backend has no user management endpoint yet, so accounts cannot be listed or changed here."
      />
    </div>
  );
}
