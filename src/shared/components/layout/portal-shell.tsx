"use client";

import * as React from "react";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  Award,
  BarChart3,
  Bell,
  BookOpen,
  Briefcase,
  Building2,
  Calendar,
  ChevronLeft,
  ChevronRight,
  ClipboardList,
  Compass,
  CreditCard,
  FileText,
  FolderLock,
  GitBranch,
  GraduationCap,
  Landmark,
  LayoutDashboard,
  Lock,
  Menu,
  Receipt,
  Search,
  Send,
  Settings,
  ShieldCheck,
  Sparkles,
  Star,
  Upload,
  User,
  UserCheck,
  Users,
  X,
} from "lucide-react";
import { cn } from "@/lib/utils";
import {
  PORTAL_NAVIGATION,
  ROLE_LABELS,
  useAppStore,
  type NavItem,
} from "@/src/shared/lib";
import type { PortalType } from "@/src/shared/types";
import { Avatar, Button } from "@/src/shared/components/ui";

const ICON_MAP: Record<NavItem["icon"], React.ComponentType<{ className?: string }>> = {
  "layout-dashboard": LayoutDashboard,
  "building-2": Building2,
  users: Users,
  "credit-card": CreditCard,
  receipt: Receipt,
  "bar-chart-3": BarChart3,
  "shield-check": ShieldCheck,
  settings: Settings,
  landmark: Landmark,
  "book-open": BookOpen,
  "graduation-cap": GraduationCap,
  upload: Upload,
  "user-check": UserCheck,
  send: Send,
  "file-text": FileText,
  user: User,
  sparkles: Sparkles,
  briefcase: Briefcase,
  award: Award,
  "folder-lock": FolderLock,
  compass: Compass,
  lock: Lock,
  "git-branch": GitBranch,
  search: Search,
  star: Star,
  calendar: Calendar,
  "clipboard-list": ClipboardList,
};

const PORTAL_SWITCH_LINKS: { portal: PortalType; label: string; href: string }[] = [
  { portal: "admin", label: "Admin", href: "/admin" },
  { portal: "university", label: "University", href: "/university" },
  { portal: "student", label: "Student", href: "/student" },
  { portal: "company", label: "Company HR", href: "/company" },
];

export function PortalShell({
  portal,
  children,
}: {
  portal: PortalType;
  children: React.ReactNode;
}) {
  const pathname = usePathname();
  const config = PORTAL_NAVIGATION[portal];
  const {
    user,
    sidebarCollapsed,
    toggleSidebar,
    mobileSidebarOpen,
    setMobileSidebarOpen,
    setNotificationDrawerOpen,
    notificationDrawerOpen,
  } = useAppStore();

  const isActive = (href: string) => {
    if (href === config.basePath) return pathname === href;
    return pathname === href || pathname.startsWith(`${href}/`);
  };

  const SidebarContent = (
    <div className="flex h-full flex-col">
      <div
        className={cn(
          "flex h-16 items-center border-b border-sidebar-border px-4",
          sidebarCollapsed ? "justify-center px-2" : "justify-between",
        )}
      >
        <Link href="/" className="flex items-center gap-2.5 overflow-hidden">
          <div className="flex h-8 w-8 shrink-0 items-center justify-center rounded-lg bg-primary text-xs font-bold text-primary-foreground shadow-xs">
            UTC
          </div>
          {!sidebarCollapsed && (
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-foreground">
                {config.title}
              </p>
              <p className="truncate text-[11px] text-muted-foreground">
                {config.subtitle}
              </p>
            </div>
          )}
        </Link>
        <button
          type="button"
          onClick={() => setMobileSidebarOpen(false)}
          className="rounded-md p-1 text-muted-foreground hover:bg-muted lg:hidden"
          aria-label="Close navigation menu"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      <nav className="flex-1 space-y-1 overflow-y-auto px-2.5 py-3">
        {config.items.map((item) => {
          const Icon = ICON_MAP[item.icon];
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileSidebarOpen(false)}
              title={sidebarCollapsed ? item.label : undefined}
              className={cn(
                "flex items-center gap-2.5 rounded-lg px-2.5 py-2 text-sm font-medium transition-colors",
                sidebarCollapsed && "justify-center px-2",
                active
                  ? "bg-sidebar-accent text-sidebar-accent-foreground"
                  : "text-muted-foreground hover:bg-muted hover:text-foreground",
              )}
            >
              <Icon className="h-4 w-4 shrink-0" />
              {!sidebarCollapsed && (
                <span className="truncate">{item.label}</span>
              )}
            </Link>
          );
        })}
      </nav>

      <div className="border-t border-sidebar-border p-3">
        <button
          type="button"
          onClick={toggleSidebar}
          className={cn(
            "hidden w-full items-center gap-2 rounded-lg px-2.5 py-2 text-xs font-medium text-muted-foreground transition-colors hover:bg-muted hover:text-foreground lg:flex",
            sidebarCollapsed && "justify-center",
          )}
        >
          {sidebarCollapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <>
              <ChevronLeft className="h-4 w-4" />
              <span>Collapse sidebar</span>
            </>
          )}
        </button>
      </div>
    </div>
  );

  return (
    <div className="flex min-h-screen w-full bg-background text-foreground">
      {/* Desktop Sidebar */}
      <aside
        className={cn(
          "hidden shrink-0 border-r border-sidebar-border bg-sidebar transition-all duration-200 lg:block",
          sidebarCollapsed ? "w-[68px]" : "w-60",
        )}
      >
        <div className="sticky top-0 h-screen">{SidebarContent}</div>
      </aside>

      {/* Mobile Drawer */}
      {mobileSidebarOpen ? (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-slate-900/40"
            onClick={() => setMobileSidebarOpen(false)}
          />
          <aside className="relative z-10 h-full w-64 border-r border-sidebar-border bg-sidebar shadow-xl">
            {SidebarContent}
          </aside>
        </div>
      ) : null}

      {/* Main Content Area */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-16 items-center justify-between gap-3 border-b border-border bg-card/95 px-4 backdrop-blur sm:px-6">
          <div className="flex items-center gap-3">
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(true)}
              className="inline-flex h-9 w-9 items-center justify-center rounded-lg border border-border text-muted-foreground hover:bg-muted lg:hidden"
              aria-label="Open navigation menu"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="hidden items-center gap-1 rounded-lg border border-border bg-muted/40 p-1 md:flex">
              {PORTAL_SWITCH_LINKS.map((item) => (
                <Link
                  key={item.portal}
                  href={item.href}
                  className={cn(
                    "rounded-md px-2.5 py-1 text-xs font-medium transition-colors",
                    portal === item.portal
                      ? "bg-card text-primary shadow-xs"
                      : "text-muted-foreground hover:text-foreground",
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-2.5">
            <Button
              variant="ghost"
              size="icon"
              onClick={() => setNotificationDrawerOpen(!notificationDrawerOpen)}
              aria-label="Notifications"
              className="relative"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute right-1.5 top-1.5 h-2 w-2 rounded-full bg-primary" />
            </Button>
            <div className="hidden text-right sm:block">
              <p className="text-xs font-semibold text-foreground">
                {user?.fullName ?? "Guest User"}
              </p>
              <p className="text-[11px] text-muted-foreground">
                {user ? ROLE_LABELS[user.role] : "Signed Out"}
              </p>
            </div>
            <Avatar name={user?.fullName ?? "UTC User"} className="h-8 w-8" />
          </div>
        </header>

        <main className="flex-1 p-4 sm:p-6">
          <div className="mx-auto max-w-[1400px]">{children}</div>
        </main>
      </div>
    </div>
  );
}
