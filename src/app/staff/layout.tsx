import { AppShell } from "@/components/dashboard/app-shell";
import { AuthGuard } from "@/components/providers/auth-provider";

export default function StaffLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <AuthGuard role={["staff", "admin"]} homeHref="/staff">
      <AppShell nav="staff" homeHref="/staff">
        {children}
      </AppShell>
    </AuthGuard>
  );
}
