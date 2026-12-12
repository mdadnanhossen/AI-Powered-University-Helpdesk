"use client";

import { SettingsIcon } from "lucide-react";

import { PageHeader } from "@/components/shared/page-header";
import { EmptyState } from "@/components/shared/empty-state";

export default function AdminSettingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Platform Settings"
        description="Configuration for the helpdesk platform."
      />

      <EmptyState
        icon={SettingsIcon}
        title="No data available yet."
        description="The backend has no platform settings endpoint yet, so configuration cannot be viewed or changed here."
      />
    </div>
  );
}
