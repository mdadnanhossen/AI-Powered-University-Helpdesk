"use client";

import Link from "next/link";
import { MegaphoneIcon, SparklesIcon } from "lucide-react";

import { Button } from "@/components/ui/button";
import { PageHeader } from "@/components/shared/page-header";
import { EmptyState } from "@/components/shared/empty-state";

export default function AnnouncementsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Announcements"
        description="Campus notices, exam updates and service announcements."
        actions={
          <Button render={<Link href="/dashboard/assistant" />}>
            <SparklesIcon /> Ask the assistant
          </Button>
        }
      />

      <EmptyState
        icon={MegaphoneIcon}
        title="No announcements available yet"
        description="Announcements will appear here once they are published through the backend."
      />
    </div>
  );
}
