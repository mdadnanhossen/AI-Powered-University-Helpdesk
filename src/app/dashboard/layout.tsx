import { AppShell } from "@/components/dashboard/app-shell";
import { AuthGuard } from "@/components/providers/auth-provider";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard homeHref="/dashboard">
      <AppShell nav="student" homeHref="/dashboard">
        {children}
      </AppShell>
    </AuthGuard>
  );
}
