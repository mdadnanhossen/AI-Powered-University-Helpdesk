import type { LucideIcon } from "lucide-react";
import {
  Activity,
  BookOpen,
  FileText,
  LayoutGrid,
  LibraryBig,
  LifeBuoy,
  ListChecks,
  Megaphone,
  MessagesSquare,
  Settings,
  Sparkles,
  Ticket,
  UserRound,
  Users,
} from "lucide-react";

export interface NavItem {
  href: string;
  label: string;
  icon: LucideIcon;
  badge?: string;
}

export interface NavGroup {
  label: string;
  items: NavItem[];
}

export const studentNav: NavGroup[] = [
  {
    label: "Workspace",
    items: [
      { href: "/dashboard", label: "Overview", icon: LayoutGrid },
      { href: "/dashboard/assistant", label: "AI Assistant", icon: Sparkles },
      {
        href: "/dashboard/conversations",
        label: "My Conversations",
        icon: MessagesSquare,
      },
    ],
  },
  {
    label: "Support",
    items: [
      { href: "/dashboard/tickets", label: "My Tickets", icon: Ticket },
      { href: "/dashboard/resources", label: "Academic Resources", icon: BookOpen },
      { href: "/dashboard/announcements", label: "Announcements", icon: Megaphone },
    ],
  },
  {
    label: "Account",
    items: [
      { href: "/dashboard/profile", label: "My Profile", icon: UserRound },
      { href: "/dashboard/settings", label: "Settings", icon: Settings },
    ],
  },
];

export const staffNav: NavGroup[] = [
  {
    label: "Workspace",
    items: [
      { href: "/staff", label: "Overview", icon: LayoutGrid },
      { href: "/staff/tickets", label: "Assigned Tickets", icon: Ticket },
      { href: "/staff/queries", label: "Student Queries", icon: MessagesSquare },
    ],
  },
  {
    label: "Knowledge",
    items: [
      { href: "/staff/knowledge-base", label: "Knowledge Base", icon: LibraryBig },
      { href: "/staff/faqs", label: "FAQ Management", icon: ListChecks },
    ],
  },
  {
    label: "Account",
    items: [{ href: "/staff/profile", label: "My Profile", icon: UserRound }],
  },
];

export const adminNav: NavGroup[] = [
  {
    label: "Overview",
    items: [{ href: "/admin", label: "Overview", icon: LayoutGrid }],
  },
  {
    label: "Management",
    items: [
      { href: "/admin/users", label: "Manage Users", icon: Users },
      { href: "/admin/students", label: "Manage Students", icon: UserRound },
      { href: "/admin/staff", label: "Manage Staff", icon: LifeBuoy },
      { href: "/admin/tickets", label: "Support Tickets", icon: Ticket },
    ],
  },
  {
    label: "Content",
    items: [
      { href: "/admin/knowledge-base", label: "Knowledge Base", icon: FileText },
      { href: "/admin/faqs", label: "FAQs", icon: ListChecks },
      { href: "/admin/announcements", label: "Announcements", icon: Megaphone },
    ],
  },
  {
    label: "Insights",
    items: [
      { href: "/admin/analytics", label: "AI Analytics", icon: Sparkles },
      { href: "/admin/activity", label: "Activity Logs", icon: Activity },
      { href: "/admin/settings", label: "Settings", icon: Settings },
    ],
  },
];
