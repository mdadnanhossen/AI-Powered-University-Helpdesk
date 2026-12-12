import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { cn } from "@/lib/utils";

export function UserAvatar({
  name,
  fallback,
  className,
  size = "default",
}: {
  name: string;
  fallback: string;
  className?: string;
  size?: "default" | "sm" | "lg";
}) {
  return (
    <Avatar size={size} className={cn("shrink-0", className)}>
      <AvatarFallback
        title={name}
        className="bg-brand-soft font-medium text-brand"
      >
        {fallback}
      </AvatarFallback>
    </Avatar>
  );
}
