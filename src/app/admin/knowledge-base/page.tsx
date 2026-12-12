"use client";

import { FileTextIcon } from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { EmptyState } from "@/components/shared/empty-state";

export default function AdminKnowledgeBasePage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Knowledge Base"
        description="Curate the document library that powers the assistant."
      />

      <EmptyState
        icon={FileTextIcon}
        title="No data available yet."
        description="The backend has no knowledge base endpoint yet, so documents cannot be listed or managed here."
      />
    </div>
  );
}
