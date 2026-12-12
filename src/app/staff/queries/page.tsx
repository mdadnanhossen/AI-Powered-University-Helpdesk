"use client";

import { MessageSquareIcon } from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { EmptyState } from "@/components/shared/empty-state";

export default function StaffQueriesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Student Queries"
        description="Questions students send to the helpdesk, in one queue."
      />

      <EmptyState
        icon={MessageSquareIcon}
        title="No data available yet."
        description="The student query queue is not available from the backend yet. Support tickets are available under All Tickets."
      />
    </div>
  );
}
