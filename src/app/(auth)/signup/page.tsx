"use client";

import * as React from "react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import {
  CheckIcon,
  EyeIcon,
  EyeOffIcon,
  Loader2Icon,
  XIcon,
} from "lucide-react";
import { toast } from "sonner";

import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import {
  NativeSelect,
  NativeSelectOption,
} from "@/components/ui/native-select";
import { GoogleIcon } from "@/components/site/google-icon";
import { DEPARTMENTS, SEMESTERS } from "@/lib/data/meta";
import { cn } from "@/lib/utils";
import { signUp } from "@/lib/auth-client";
import { profileService } from "@/services/profile.service";

interface FormState {
  fullName: string;
  email: string;
  studentId: string;
  department: string;
  semester: string;
  password: string;
  confirmPassword: string;
}

type FieldKey = keyof FormState;
type FieldErrors = Partial<Record<FieldKey, string>>;

const initialState: FormState = {
  fullName: "",
  email: "",
  studentId: "",
  department: "",
  semester: "",
  password: "",
  confirmPassword: "",
};

function passwordChecks(password: string) {
  return {
    length: password.length >= 8,
    letter: /[A-Za-z]/.test(password),
    number: /\d/.test(password),
  };
}

export default function SignupPage() {
  const router = useRouter();

  const [values, setValues] = React.useState<FormState>(initialState);
  const [errors, setErrors] = React.useState<FieldErrors>({});
  const [showPassword, setShowPassword] = React.useState(false);
  const [showConfirm, setShowConfirm] = React.useState(false);
  const [submitting, setSubmitting] = React.useState(false);

  const checks = passwordChecks(values.password);

  const setValue = (key: FieldKey, value: string) => {
    setValues((prev) => ({ ...prev, [key]: value }));

    setErrors((prev) => ({
      ...prev,
      [key]: undefined,
    }));
  };

  const validate = (): FieldErrors => {
    const next: FieldErrors = {};

    if (!values.fullName.trim()) {
      next.fullName = "Full name is required.";
    } else if (values.fullName.trim().length < 3) {
      next.fullName = "Enter at least 3 characters.";
    }

    if (!values.email.trim()) {
      next.email = "Email is required.";
    } else if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())
    ) {
      next.email = "Enter a valid email address.";
    }

    if (!values.studentId.trim()) {
      next.studentId = "Student ID is required.";
    } else if (values.studentId.trim().length < 6) {
      next.studentId = "Student ID looks too short.";
    }

    if (!values.department) {
      next.department = "Select your department.";
    }

    if (!values.semester) {
      next.semester = "Select your semester.";
    }

    if (!values.password) {
      next.password = "Password is required.";
    } else if (!Object.values(checks).every(Boolean)) {
      next.password =
        "Use 8+ characters with a letter and a number.";
    }

    if (!values.confirmPassword) {
      next.confirmPassword = "Confirm your password.";
    } else if (values.confirmPassword !== values.password) {
      next.confirmPassword = "Passwords do not match.";
    }

    return next;
  };

  const handleSubmit = async (
    event: React.FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    const nextErrors = validate();

    setErrors(nextErrors);

    if (Object.keys(nextErrors).length > 0) {
      toast.error("Please fix the highlighted fields.");
      return;
    }

    setSubmitting(true);

    try {
      const { data, error } = await signUp.email({
        name: values.fullName.trim(),
        email: values.email.trim(),
        password: values.password,
      });

      if (error) {
        const message =
          error.code === "user_already_exists"
            ? "An account with this email already exists."
            : (error.message || "Registration failed.");
        toast.error(message);
        return;
      }

      if (!data) {
        toast.error("Account creation could not be confirmed.");
        return;
      }

      // The session is already active — save the academic details to the
      // backend profile (the server creates the profile on first access).
      try {
        await profileService.update({
          studentId: values.studentId.trim(),
          department: values.department,
          semester: values.semester,
        });
        toast.success("Account created successfully!");
      } catch (profileError) {
        toast.warning(
          "Account created, but your academic details could not be saved. You can add them from your profile page.",
        );
        console.error("Profile setup failed:", profileError);
      }

      router.replace("/dashboard");
      router.refresh();
    } catch (error) {
      console.error("Signup error:", error);

      toast.error(
        error instanceof Error
          ? error.message
          : "Something went wrong. Please try again."
      );
    } finally {
      setSubmitting(false);
    }
  };

  const fieldClass = (key: FieldKey) =>
    errors[key] ? "border-destructive" : undefined;

  return (
    <div className="rounded-2xl border bg-card p-6 shadow-[0_1px_2px_rgba(15,23,42,0.04)] sm:p-8">
      <div className="space-y-1">
        <p className="text-xs font-semibold tracking-widest text-brand uppercase">
          Student registration
        </p>

        <h1 className="font-heading text-2xl font-semibold tracking-tight">
          Create your account
        </h1>

        <p className="text-sm text-muted-foreground">
          Register with your student information to access the university helpdesk.
        </p>
      </div>

      <Button
        type="button"
        variant="outline"
        className="mt-6 w-full"
        onClick={() =>
          toast.info("Google authentication will be available soon.")
        }
      >
        <GoogleIcon />
        Sign up with Google
      </Button>

      <div className="my-5 flex items-center gap-3">
        <span className="h-px flex-1 bg-border" />

        <span className="text-[0.7rem] tracking-wide text-muted-foreground uppercase">
          or with email
        </span>

        <span className="h-px flex-1 bg-border" />
      </div>

      <form
        onSubmit={handleSubmit}
        noValidate
        className="space-y-4"
      >
        {/* Full Name */}
        <div className="space-y-1.5">
          <Label htmlFor="fullName">Full Name</Label>

          <Input
            id="fullName"
            autoComplete="name"
            placeholder="e.g. Tanvir Ahmed"
            value={values.fullName}
            aria-invalid={Boolean(errors.fullName)}
            onChange={(event) =>
              setValue("fullName", event.target.value)
            }
            className={fieldClass("fullName")}
          />

          {errors.fullName && (
            <p className="text-xs text-destructive">
              {errors.fullName}
            </p>
          )}
        </div>

        {/* Email */}
        <div className="space-y-1.5">
          <Label htmlFor="signup-email">Email</Label>

          <Input
            id="signup-email"
            type="email"
            autoComplete="email"
            placeholder="you@student.nubt.edu.bd"
            value={values.email}
            aria-invalid={Boolean(errors.email)}
            onChange={(event) =>
              setValue("email", event.target.value)
            }
            className={fieldClass("email")}
          />

          {errors.email && (
            <p className="text-xs text-destructive">
              {errors.email}
            </p>
          )}
        </div>

        {/* Student ID and Semester */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="studentId">Student ID</Label>

            <Input
              id="studentId"
              placeholder="NUBT-CSE-26-0001"
              value={values.studentId}
              aria-invalid={Boolean(errors.studentId)}
              onChange={(event) =>
                setValue("studentId", event.target.value)
              }
              className={fieldClass("studentId")}
            />

            {errors.studentId && (
              <p className="text-xs text-destructive">
                {errors.studentId}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="semester">Semester</Label>

            <NativeSelect
              id="semester"
              value={values.semester}
              aria-invalid={Boolean(errors.semester)}
              onChange={(event) =>
                setValue("semester", event.target.value)
              }
              className={cn(
                "w-full",
                fieldClass("semester")
              )}
            >
              <NativeSelectOption value="">
                Select semester
              </NativeSelectOption>

              {SEMESTERS.map((semester) => (
                <NativeSelectOption
                  key={semester}
                  value={semester}
                >
                  {semester}
                </NativeSelectOption>
              ))}
            </NativeSelect>

            {errors.semester && (
              <p className="text-xs text-destructive">
                {errors.semester}
              </p>
            )}
          </div>
        </div>

        {/* Department */}
        <div className="space-y-1.5">
          <Label htmlFor="department">Department</Label>

          <NativeSelect
            id="department"
            value={values.department}
            aria-invalid={Boolean(errors.department)}
            onChange={(event) =>
              setValue("department", event.target.value)
            }
            className={cn(
              "w-full",
              fieldClass("department")
            )}
          >
            <NativeSelectOption value="">
              Select department
            </NativeSelectOption>

            {DEPARTMENTS.map((department) => (
              <NativeSelectOption
                key={department}
                value={department}
              >
                {department}
              </NativeSelectOption>
            ))}
          </NativeSelect>

          {errors.department && (
            <p className="text-xs text-destructive">
              {errors.department}
            </p>
          )}
        </div>

        {/* Password and Confirm Password */}
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="space-y-1.5">
            <Label htmlFor="password">Password</Label>

            <div className="relative">
              <Input
                id="password"
                type={showPassword ? "text" : "password"}
                autoComplete="new-password"
                placeholder="••••••••"
                value={values.password}
                aria-invalid={Boolean(errors.password)}
                onChange={(event) =>
                  setValue("password", event.target.value)
                }
                className={cn(
                  fieldClass("password"),
                  "pr-10"
                )}
              />

              <button
                type="button"
                onClick={() =>
                  setShowPassword((value) => !value)
                }
                aria-label={
                  showPassword ? "Hide password" : "Show password"
                }
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-1 text-muted-foreground transition-colors hover:text-foreground"
              >
                {showPassword ? (
                  <EyeOffIcon className="size-4" />
                ) : (
                  <EyeIcon className="size-4" />
                )}
              </button>
            </div>

            {errors.password && (
              <p className="text-xs text-destructive">
                {errors.password}
              </p>
            )}
          </div>

          <div className="space-y-1.5">
            <Label htmlFor="confirmPassword">
              Confirm Password
            </Label>

            <div className="relative">
              <Input
                id="confirmPassword"
                type={showConfirm ? "text" : "password"}
                autoComplete="new-password"
                placeholder="••••••••"
                value={values.confirmPassword}
                aria-invalid={Boolean(errors.confirmPassword)}
                onChange={(event) =>
                  setValue("confirmPassword", event.target.value)
                }
                className={cn(
                  fieldClass("confirmPassword"),
                  "pr-10"
                )}
              />

              <button
                type="button"
                onClick={() =>
                  setShowConfirm((value) => !value)
                }
                aria-label={
                  showConfirm
                    ? "Hide confirm password"
                    : "Show confirm password"
                }
                className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded-md p-1 text-muted-foreground transition-colors hover:text-foreground"
              >
                {showConfirm ? (
                  <EyeOffIcon className="size-4" />
                ) : (
                  <EyeIcon className="size-4" />
                )}
              </button>
            </div>

            {errors.confirmPassword && (
              <p className="text-xs text-destructive">
                {errors.confirmPassword}
              </p>
            )}
          </div>
        </div>

        {/* Password Requirements */}
        <ul className="flex flex-wrap gap-x-4 gap-y-1.5 text-[0.7rem] text-muted-foreground">
          {[
            { key: "length", label: "8+ characters" },
            { key: "letter", label: "One letter" },
            { key: "number", label: "One number" },
          ].map((rule) => {
            const passed =
              checks[rule.key as keyof typeof checks];

            return (
              <li
                key={rule.key}
                className={cn(
                  "inline-flex items-center gap-1",
                  passed &&
                    "text-emerald-600 dark:text-emerald-400"
                )}
              >
                {passed ? (
                  <CheckIcon className="size-3" />
                ) : (
                  <XIcon className="size-3" />
                )}

                {rule.label}
              </li>
            );
          })}
        </ul>

        {/* Submit */}
        <Button
          type="submit"
          className="w-full"
          size="lg"
          disabled={submitting}
        >
          {submitting && (
            <Loader2Icon className="animate-spin" />
          )}

          {submitting
            ? "Creating account..."
            : "Create account"}
        </Button>
      </form>

      <p className="mt-5 text-center text-sm text-muted-foreground">
        Already registered?{" "}
        <Link
          href="/login"
          className="font-medium text-brand hover:underline"
        >
          Sign in
        </Link>
      </p>
    </div>
  );
}