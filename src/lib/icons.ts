import type { LucideIcon } from "lucide-react";
import * as Lucide from "lucide-react";

/**
 * Resolves a string icon name (used by the static landing-page content) into
 * a Lucide component, falling back to a neutral icon when the name is unknown.
 */
export function getIcon(name: string): LucideIcon {
  const icons = Lucide as unknown as Record<string, LucideIcon>;
  return icons[name] ?? icons.CircleIcon;
}
