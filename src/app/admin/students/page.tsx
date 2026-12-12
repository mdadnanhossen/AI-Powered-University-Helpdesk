"use client";

import { UserRoundIcon } from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { EmptyState } from "@/components/shared/empty-state";

export default function AdminStudentsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Manage Students"
        description="Browse student records and academic details."
      />

      <EmptyState
        icon={UserRoundIcon}
        title="No data available yet."
        description="The backend has no student directory endpoint yet, so student records cannot be listed here."
      />
    </div>
  );
}
