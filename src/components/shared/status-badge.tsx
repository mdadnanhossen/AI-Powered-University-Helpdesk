import { Badge } from "@/components/ui/badge";
import { cn } from "@/lib/utils";
import type { Role, TicketPriority, TicketStatus } from "@/types/api";

const statusStyles: Record<TicketStatus, string> = {
  open: "bg-indigo-50 text-indigo-700 dark:bg-indigo-500/15 dark:text-indigo-300",
  in_progress:
    "bg-amber-50 text-amber-700 dark:bg-amber-500/15 dark:text-amber-300",
  resolved:
    "bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300",
  closed: "bg-slate-100 text-slate-600 dark:bg-slate-500/15 dark:text-slate-300",
};

const statusLabels: Record<TicketStatus, string> = {
  open: "Open",
  in_progress: "In progress",
  resolved: "Resolved",
  closed: "Closed",
};

const priorityStyles: Record<TicketPriority, string> = {
  low: "bg-slate-100 text-slate-600 dark:bg-slate-500/15 dark:text-slate-300",
  medium:
    "bg-sky-50 text-sky-700 dark:bg-sky-500/15 dark:text-sky-300",
  high:
    "bg-orange-50 text-orange-700 dark:bg-orange-500/15 dark:text-orange-300",
  urgent:
    "bg-rose-50 text-rose-700 dark:bg-rose-500/15 dark:text-rose-300",
};

const priorityLabels: Record<TicketPriority, string> = {
  low: "Low",
  medium: "Medium",
  high: "High",
  urgent: "Urgent",
};

const roleStyles: Record<Role, string> = {
  student:
    "bg-cyan-50 text-cyan-700 dark:bg-cyan-500/15 dark:text-cyan-300",
  staff:
    "bg-violet-50 text-violet-700 dark:bg-violet-500/15 dark:text-violet-300",
  admin: "bg-slate-900 text-white dark:bg-slate-100 dark:text-slate-900",
};

export function StatusBadge({
  status,
  className,
}: {
  status: TicketStatus;
  className?: string;
}) {
  return (
    <Badge className={cn(statusStyles[status], className)}>
      <span
        className="size-1.5 rounded-full bg-current"
        aria-hidden="true"
      />
      {statusLabels[status]}
    </Badge>
  );
}

export function PriorityBadge({
  priority,
  className,
}: {
  priority: TicketPriority;
  className?: string;
}) {
  return (
    <Badge className={cn(priorityStyles[priority], className)}>
      {priorityLabels[priority]}
    </Badge>
  );
}

export function RoleBadge({ role }: { role: Role }) {
  return <Badge className={roleStyles[role]}>{role}</Badge>;
}

export function PublishedBadge({ published }: { published: boolean }) {
  return published ? (
    <Badge className="bg-emerald-50 text-emerald-700 dark:bg-emerald-500/15 dark:text-emerald-300">
      Published
    </Badge>
  ) : (
    <Badge className="bg-slate-100 text-slate-600 dark:bg-slate-500/15 dark:text-slate-300">
      Draft
    </Badge>
  );
}
