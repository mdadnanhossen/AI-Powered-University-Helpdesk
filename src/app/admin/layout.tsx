import { AppShell } from "@/components/dashboard/app-shell";
import { AuthGuard } from "@/components/providers/auth-provider";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard role="admin" homeHref="/admin">
      <AppShell nav="admin" homeHref="/admin">
        {children}
      </AppShell>
    </AuthGuard>
  );
}
