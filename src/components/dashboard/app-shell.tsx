"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  BellIcon,
  GraduationCapIcon,
  LogOutIcon,
  MenuIcon,
  PanelLeftIcon,
  SearchIcon,
  SettingsIcon,
  UserRoundIcon,
} from "lucide-react";

import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuGroup,
  DropdownMenuItem,
  DropdownMenuLabel,
  DropdownMenuSeparator,
  DropdownMenuTrigger,
} from "@/components/ui/dropdown-menu";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetDescription,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";
import { ThemeToggle } from "@/components/providers/theme-toggle";
import { useAuth } from "@/components/providers/auth-provider";
import { UserAvatar } from "@/components/shared/user-avatar";
import {
  adminNav,
  staffNav,
  studentNav,
  type NavGroup,
  type NavItem,
} from "@/components/dashboard/nav";
import { cn } from "@/lib/utils";

export type ShellNavKey = "student" | "staff" | "admin";

const navByKey: Record<ShellNavKey, NavGroup[]> = {
  student: studentNav,
  staff: staffNav,
  admin: adminNav,
};

const roleLabelByKey: Record<ShellNavKey, string> = {
  student: "Student portal",
  staff: "Staff workspace",
  admin: "Administrator",
};

export interface ShellUser {
  name: string;
  email: string;
  avatarFallback: string;
  roleLabel: string;
}

function initialsOf(name: string): string {
  const parts = name.trim().split(/\s+/).filter(Boolean);
  if (parts.length === 0) return "?";
  if (parts.length === 1) return parts[0].slice(0, 2).toUpperCase();
  return `${parts[0][0]}${parts[parts.length - 1][0]}`.toUpperCase();
}

function isActivePath(pathname: string, href: string) {
  if (pathname === href) return true;
  if (href === "/" ) return false;
  return pathname.startsWith(`${href}/`);
}

function SidebarContent({
  groups,
  pathname,
  collapsed,
  user,
  homeHref,
  onNavigate,
  className,
}: {
  groups: NavGroup[];
  pathname: string;
  collapsed: boolean;
  user: ShellUser;
  homeHref: string;
  onNavigate?: () => void;
  className?: string;
}) {
  return (
    <div className={cn("flex h-full flex-col bg-sidebar", className)}>
      <div className="flex h-14 shrink-0 items-center gap-2.5 border-b border-sidebar-border px-4">
        <Link
          href={homeHref}
          onClick={onNavigate}
          className="flex min-w-0 items-center gap-2.5"
        >
          <span className="flex size-8 shrink-0 items-center justify-center rounded-lg bg-primary text-primary-foreground">
            <GraduationCapIcon className="size-4" />
          </span>
          <span className={cn("min-w-0", collapsed && "lg:hidden")}>
            <span className="block truncate text-sm font-semibold tracking-tight">
              NUBT Helpdesk
            </span>
            <span className="block truncate text-[0.7rem] text-muted-foreground">
              {user.roleLabel}
            </span>
          </span>
        </Link>
      </div>

      <nav
        aria-label="Dashboard navigation"
        className="thin-scrollbar flex-1 overflow-y-auto px-3 py-4"
      >
        <div className="space-y-5">
          {groups.map((group) => (
            <div key={group.label}>
              <p
                className={cn(
                  "px-2.5 pb-1.5 text-[0.68rem] font-semibold tracking-wider text-muted-foreground uppercase",
                  collapsed && "lg:hidden",
                )}
              >
                {group.label}
              </p>
              <ul className="space-y-1">
                {group.items.map((item) => {
                  const active = isActivePath(pathname, item.href);
                  const Icon = item.icon;
                  return (
                    <li key={item.href}>
                      <Link
                        href={item.href}
                        onClick={onNavigate}
                        title={collapsed ? item.label : undefined}
                        aria-current={active ? "page" : undefined}
                        className={cn(
                          "flex items-center gap-2.5 rounded-lg px-2 py-1.5 text-sm font-medium transition-colors outline-none focus-visible:ring-2 focus-visible:ring-ring/60",
                          active
                            ? "bg-sidebar-accent text-sidebar-accent-foreground"
                            : "text-muted-foreground hover:bg-sidebar-accent/60 hover:text-foreground",
                          collapsed && "lg:justify-center lg:px-0",
                        )}
                      >
                        <span
                          className={cn(
                            "flex size-7 shrink-0 items-center justify-center rounded-md transition-colors",
                            active
                              ? "bg-brand-soft text-brand"
                              : "text-muted-foreground",
                          )}
                        >
                          <Icon className="size-4" aria-hidden="true" />
                        </span>
                        <span
                          className={cn(
                            "truncate",
                            collapsed && "lg:hidden",
                          )}
                        >
                          {item.label}
                        </span>
                        {item.badge && !collapsed ? (
                          <span className="ml-auto rounded-full bg-brand-soft px-1.5 py-0.5 text-[0.65rem] font-semibold text-brand">
                            {item.badge}
                          </span>
                        ) : null}
                      </Link>
                    </li>
                  );
                })}
              </ul>
            </div>
          ))}
        </div>
      </nav>

      <div className="shrink-0 border-t border-sidebar-border p-3">
        <div
          className={cn(
            "flex items-center gap-2.5 rounded-lg px-2 py-2",
            collapsed && "lg:justify-center lg:px-0",
          )}
        >
          <UserAvatar name={user.name} fallback={user.avatarFallback} size="sm" />
          <div className={cn("min-w-0 flex-1", collapsed && "lg:hidden")}>
            <p className="truncate text-xs font-semibold">{user.name}</p>
            <p className="truncate text-[0.68rem] text-muted-foreground">
              {user.email}
            </p>
          </div>
        </div>
        <p
          className={cn(
            "mt-2 px-2 text-center text-[0.65rem] text-muted-foreground",
            collapsed && "lg:hidden",
          )}
        >
          Signed in securely
        </p>
      </div>
    </div>
  );
}

export function AppShell({
  nav,
  homeHref,
  children,
}: {
  /** Which workspace shell to render. Imported here (client bundle) so no
   *  component references cross the server → client boundary. */
  nav: ShellNavKey;
  homeHref: string;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const router = useRouter();
  const { profile, user, signOut } = useAuth();
  const groups = navByKey[nav];
  const [collapsed, setCollapsed] = React.useState(false);
  const [mobileOpen, setMobileOpen] = React.useState(false);
  const [searchOpen, setSearchOpen] = React.useState(false);
  const [query, setQuery] = React.useState("");
  const [signingOut, setSigningOut] = React.useState(false);

  const shellUser: ShellUser = React.useMemo(() => {
    const name = profile?.name || user?.name || "Signed in";
    const email = profile?.email || user?.email || "";
    return {
      name,
      email,
      avatarFallback: initialsOf(name),
      roleLabel: profile?.role
        ? `${roleLabelByKey[nav]} · ${profile.role}`
        : roleLabelByKey[nav],
    };
  }, [profile, user, nav]);

  const items = React.useMemo(
    () => groups.flatMap((group) => group.items),
    [groups],
  );

  const activeItem: NavItem | undefined = React.useMemo(() => {
    const exact = items.find((item) => item.href === pathname);
    if (exact) return exact;
    return items.find((item) => isActivePath(pathname, item.href));
  }, [items, pathname]);

  React.useEffect(() => {
    const onKeyDown = (event: KeyboardEvent) => {
      if ((event.metaKey || event.ctrlKey) && event.key.toLowerCase() === "k") {
        event.preventDefault();
        setSearchOpen(true);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, []);

  const results = items.filter((item) =>
    item.label.toLowerCase().includes(query.trim().toLowerCase()),
  );

  const profileHref =
    homeHref === "/admin" ? "/admin/settings" : `${homeHref}/profile`;
  const settingsHref =
    homeHref === "/admin" ? "/admin/settings" : `${homeHref}/settings`;

  const closeSearch = () => {
    setSearchOpen(false);
    setQuery("");
  };

  return (
    <div className="flex min-h-dvh w-full">
      <aside
        className={cn(
          "sticky top-0 hidden h-dvh shrink-0 border-r border-sidebar-border transition-[width] duration-200 ease-out lg:flex",
          collapsed ? "w-[4.75rem]" : "w-[16.5rem]",
        )}
      >
        <SidebarContent
          groups={groups}
          pathname={pathname}
          collapsed={collapsed}
          user={shellUser}
          homeHref={homeHref}
        />
      </aside>

      <Sheet open={mobileOpen} onOpenChange={setMobileOpen}>
        <SheetContent
          side="left"
          showCloseButton={false}
          className="w-[16.5rem] overflow-hidden p-0"
        >
          <SheetHeader className="sr-only">
            <SheetTitle>Navigation menu</SheetTitle>
            <SheetDescription>
              Navigate between dashboard sections.
            </SheetDescription>
          </SheetHeader>
          <SidebarContent
            groups={groups}
            pathname={pathname}
            collapsed={false}
            user={shellUser}
            homeHref={homeHref}
            onNavigate={() => setMobileOpen(false)}
          />
        </SheetContent>
      </Sheet>

      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-14 shrink-0 items-center gap-2 border-b bg-background/85 px-4 backdrop-blur supports-[backdrop-filter]:bg-background/75 sm:px-6">
          <Button
            variant="ghost"
            size="icon-sm"
            className="lg:hidden"
            aria-label="Open navigation menu"
            onClick={() => setMobileOpen(true)}
          >
            <MenuIcon />
          </Button>
          <Button
            variant="ghost"
            size="icon-sm"
            className="hidden lg:inline-flex"
            aria-label={collapsed ? "Expand sidebar" : "Collapse sidebar"}
            onClick={() => setCollapsed((value) => !value)}
          >
            <PanelLeftIcon />
          </Button>

          <div className="min-w-0">
            <p className="truncate text-sm font-semibold tracking-tight">
              {activeItem?.label ?? "Dashboard"}
            </p>
            <p className="hidden truncate text-[0.7rem] text-muted-foreground sm:block">
              NUBT Helpdesk
            </p>
          </div>

          <div className="ml-auto flex items-center gap-1.5">
            <Button
              variant="outline"
              size="sm"
              className="hidden text-muted-foreground md:inline-flex"
              onClick={() => setSearchOpen(true)}
            >
              <SearchIcon />
              Search
              <kbd className="ml-2 rounded border bg-muted px-1.5 py-0.5 text-[0.65rem] font-medium">
                ⌘K
              </kbd>
            </Button>

            <ThemeToggle />

            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    variant="ghost"
                    size="icon-sm"
                    aria-label="Notifications"
                    className="relative"
                  />
                }
              >
                <BellIcon />
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-80">
                <DropdownMenuLabel>
                  <span>Notifications</span>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <p className="px-3 py-6 text-center text-sm text-muted-foreground">
                  No notifications yet.
                </p>
              </DropdownMenuContent>
            </DropdownMenu>

            <DropdownMenu>
              <DropdownMenuTrigger
                render={
                  <Button
                    variant="ghost"
                    size="sm"
                    className="gap-2 pr-1 pl-1"
                    aria-label="Account menu"
                  />
                }
              >
                <UserAvatar
                  name={shellUser.name}
                  fallback={shellUser.avatarFallback}
                  size="sm"
                />
                <span className="hidden max-w-28 truncate text-sm sm:block">
                  {shellUser.name.split(" ")[0]}
                </span>
              </DropdownMenuTrigger>
              <DropdownMenuContent align="end" className="w-64">
                <DropdownMenuLabel>
                  <span className="block truncate text-sm font-medium">
                    {shellUser.name}
                  </span>
                  <span className="block truncate text-xs font-normal text-muted-foreground">
                    {shellUser.email}
                  </span>
                </DropdownMenuLabel>
                <DropdownMenuSeparator />
                <DropdownMenuGroup>
                  <DropdownMenuItem onClick={() => router.push(profileHref)}>
                    <UserRoundIcon /> My profile
                  </DropdownMenuItem>
                  <DropdownMenuItem onClick={() => router.push(settingsHref)}>
                    <SettingsIcon /> Settings
                  </DropdownMenuItem>
                </DropdownMenuGroup>
                <DropdownMenuSeparator />
                <DropdownMenuItem
                  variant="destructive"
                  disabled={signingOut}
                  onClick={() => {
                    setSigningOut(true);
                    void signOut().finally(() => setSigningOut(false));
                  }}
                >
                  <LogOutIcon /> {signingOut ? "Signing out…" : "Sign out"}
                </DropdownMenuItem>
              </DropdownMenuContent>
            </DropdownMenu>
          </div>
        </header>

        <main className="mx-auto w-full max-w-[96rem] flex-1 px-4 py-5 sm:px-6 lg:px-8">
          {children}
        </main>
      </div>

      <Dialog open={searchOpen} onOpenChange={setSearchOpen}>
        <DialogContent className="top-24 gap-0 p-0 sm:max-w-lg">
          <DialogHeader className="sr-only">
            <DialogTitle>Quick search</DialogTitle>
            <DialogDescription>
              Search dashboard sections.
            </DialogDescription>
          </DialogHeader>
          <div className="flex items-center gap-2 border-b px-3">
            <SearchIcon className="size-4 text-muted-foreground" />
            <Input
              autoFocus
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Jump to a page…"
              aria-label="Search dashboard pages"
              className="h-11 border-0 bg-transparent px-0 shadow-none focus-visible:ring-0"
            />
          </div>
          <div className="max-h-72 overflow-y-auto p-2 thin-scrollbar">
            {results.length === 0 ? (
              <p className="px-2 py-6 text-center text-sm text-muted-foreground">
                No matching pages.
              </p>
            ) : (
              results.map((item) => {
                const Icon = item.icon;
                return (
                  <Link
                    key={item.href}
                    href={item.href}
                    onClick={closeSearch}
                    className="flex items-center gap-2.5 rounded-lg px-2 py-2 text-sm transition-colors hover:bg-accent focus-visible:bg-accent focus-visible:outline-none"
                  >
                    <Icon className="size-4 text-muted-foreground" />
                    {item.label}
                    <span className="ml-auto text-xs text-muted-foreground">
                      {item.href}
                    </span>
                  </Link>
                );
              })
            )}
          </div>
        </DialogContent>
      </Dialog>
    </div>
  );
}
