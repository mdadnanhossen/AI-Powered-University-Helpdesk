"use client";

import Link from "next/link";
import { MailIcon } from "lucide-react";

import { Button } from "@/components/ui/button";

export default function ForgotPasswordPage() {
  return (
    <div className="rounded-2xl border bg-card p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:p-8">
      <span className="flex size-11 items-center justify-center rounded-xl bg-brand-soft text-brand">
        <MailIcon className="size-5" />
      </span>
      <div className="mt-4 space-y-1">
        <p className="text-xs font-semibold tracking-widest text-brand uppercase">
          Account recovery
        </p>
        <h1 className="font-heading text-2xl font-semibold tracking-tight">
          Forgot your password?
        </h1>
        <p className="text-sm text-muted-foreground">
          Password reset by email is not configured on this helpdesk yet. If you
          can&apos;t access your account, contact the support team to have your
          password reset.
        </p>
      </div>

      <div className="mt-6 flex flex-col gap-2">
        <Button size="lg" render={<Link href="/login" />}>
          Back to sign in
        </Button>
        <Button variant="outline" size="lg" render={<Link href="/contact" />}>
          Contact support
        </Button>
      </div>

      <p className="mt-5 text-center text-sm text-muted-foreground">
        Remembered it?{" "}
        <Link href="/login" className="font-medium text-brand hover:underline">
          Sign in
        </Link>
      </p>
    </div>
  );
}
