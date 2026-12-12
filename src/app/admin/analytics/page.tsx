"use client";

import { SparklesIcon } from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { EmptyState } from "@/components/shared/empty-state";

export default function AdminAnalyticsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="AI Analytics"
        description="How the assistant is used across the platform."
      />

      <EmptyState
        icon={SparklesIcon}
        title="No data available yet."
        description="The backend has no analytics endpoint — and the AI service is not configured — so no usage metrics exist yet."
      />
    </div>
  );
}
