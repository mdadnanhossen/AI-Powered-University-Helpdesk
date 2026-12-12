"use client";

import { FileTextIcon } from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { EmptyState } from "@/components/shared/empty-state";

export default function StaffKnowledgeBasePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Knowledge Base"
        description="Documents the helpdesk team maintains for students."
      />

      <EmptyState
        icon={FileTextIcon}
        title="No data available yet."
        description="The knowledge base has no backend endpoint yet, so no documents can be shown or managed here."
      />
    </div>
  );
}
