"use client";

import Link from "next/link";
import { BookOpenIcon, SparklesIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/page-header";
import { EmptyState } from "@/components/shared/empty-state";

export default function ResourcesPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Academic Resources"
        description="Browse course documents, syllabi and study materials."
        actions={
          <Button variant="outline" render={<Link href="/dashboard/assistant" />}>
            <SparklesIcon /> Ask the assistant
          </Button>
        }
      />

      <EmptyState
        icon={BookOpenIcon}
        title="No resources available yet"
        description="Academic resources will appear here once they are published through the backend."
      />
    </div>
  );
}
