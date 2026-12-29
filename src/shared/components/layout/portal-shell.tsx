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
  HelpCircle,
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
import {
  PrivacyChoicesIcon,
  useGdprConsent,
} from "@/src/shared/components/privacy/gdpr-consent";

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
  { portal: "supervisor", label: "Supervisor", href: "/supervisor" },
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
  const [navSearch, setNavSearch] = React.useState("");
  const { openPreferences, preferences } = useGdprConsent();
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

  const filteredItems = navSearch.trim()
    ? config.items.filter((item) =>
        item.label.toLowerCase().includes(navSearch.toLowerCase().trim()),
      )
    : config.items;

  const SidebarContent = (
    <div className="flex h-full flex-col bg-sidebar">
      <div
        className={cn(
          "flex h-12 shrink-0 items-center border-b border-sidebar-border",
          sidebarCollapsed ? "justify-center px-2" : "justify-between px-3.5",
        )}
      >
        <Link href="/" className="flex items-center gap-2 overflow-hidden">
          <div className="flex h-6 w-6 shrink-0 items-center justify-center rounded bg-primary text-[10px] font-bold tracking-tight text-primary-foreground">
            U
          </div>
          {!sidebarCollapsed && (
            <span className="truncate text-[13px] font-semibold text-foreground">
              {config.title}
            </span>
          )}
        </Link>
        <button
          type="button"
          onClick={() => setMobileSidebarOpen(false)}
          className="rounded p-1 text-muted-foreground hover:bg-muted lg:hidden"
          aria-label="Close navigation menu"
        >
          <X className="h-4 w-4" />
        </button>
      </div>

      {!sidebarCollapsed ? (
        <div className="px-3 pt-3 pb-1.5">
          <div className="relative">
            <Search className="pointer-events-none absolute left-2.5 top-1/2 h-3.5 w-3.5 -translate-y-1/2 text-muted-foreground" />
            <input
              type="text"
              value={navSearch}
              onChange={(e) => setNavSearch(e.target.value)}
              placeholder="Quick search..."
              className="h-8 w-full rounded-md border border-border bg-card pl-8 pr-8 text-[12px] text-foreground placeholder:text-muted-foreground focus:border-ring focus:outline-none focus:ring-1 focus:ring-ring/30"
            />
            <span className="pointer-events-none absolute right-2 top-1/2 -translate-y-1/2 rounded border border-border px-1 text-[10px] text-muted-foreground">
              ⌘K
            </span>
          </div>
        </div>
      ) : null}

      <nav className="flex-1 space-y-0.5 overflow-y-auto px-2 py-2">
        {!sidebarCollapsed ? (
          <p className="px-2 pb-1 pt-1 text-[11px] font-medium text-muted-foreground">
            {config.subtitle}
          </p>
        ) : null}
        {filteredItems.map((item) => {
          const Icon = ICON_MAP[item.icon];
          const active = isActive(item.href);
          return (
            <Link
              key={item.href}
              href={item.href}
              onClick={() => setMobileSidebarOpen(false)}
              title={sidebarCollapsed ? item.label : undefined}
              className={cn(
                "flex items-center gap-2.5 rounded-md px-2 py-1.5 text-[13px] transition-colors",
                sidebarCollapsed && "justify-center px-1.5 py-2",
                active
                  ? "bg-sidebar-accent font-medium text-sidebar-accent-foreground"
                  : "text-sidebar-foreground hover:bg-muted hover:text-foreground",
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

      <div className="border-t border-sidebar-border p-2">
        <button
          type="button"
          onClick={toggleSidebar}
          title={sidebarCollapsed ? "Expand sidebar" : "Collapse sidebar"}
          className={cn(
            "hidden w-full items-center gap-2 rounded-md px-2 py-1.5 text-[12px] text-muted-foreground transition-colors hover:bg-muted hover:text-foreground lg:flex",
            sidebarCollapsed && "justify-center",
          )}
        >
          {sidebarCollapsed ? (
            <ChevronRight className="h-4 w-4" />
          ) : (
            <>
              <ChevronLeft className="h-3.5 w-3.5" />
              <span>Collapse</span>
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
          "hidden shrink-0 border-r border-sidebar-border bg-sidebar transition-all duration-150 lg:block",
          sidebarCollapsed ? "w-[52px]" : "w-[236px]",
        )}
      >
        <div className="sticky top-0 h-screen">{SidebarContent}</div>
      </aside>

      {/* Mobile Drawer */}
      {mobileSidebarOpen ? (
        <div className="fixed inset-0 z-50 flex lg:hidden">
          <div
            className="fixed inset-0 bg-black/25"
            onClick={() => setMobileSidebarOpen(false)}
          />
          <aside className="relative z-10 h-full w-60 border-r border-sidebar-border bg-sidebar">
            {SidebarContent}
          </aside>
        </div>
      ) : null}

      {/* Main Column */}
      <div className="flex min-w-0 flex-1 flex-col">
        <header className="sticky top-0 z-30 flex h-12 shrink-0 items-center justify-between gap-3 border-b border-border bg-card px-4">
          <div className="flex items-center gap-2.5">
            <button
              type="button"
              onClick={() => setMobileSidebarOpen(true)}
              className="inline-flex h-8 w-8 items-center justify-center rounded-md border border-border text-muted-foreground hover:bg-muted lg:hidden"
              aria-label="Open navigation menu"
            >
              <Menu className="h-4 w-4" />
            </button>
            <div className="hidden items-center gap-1 md:flex">
              {PORTAL_SWITCH_LINKS.map((item) => (
                <Link
                  key={item.portal}
                  href={item.href}
                  className={cn(
                    "rounded-md px-2.5 py-1 text-[12px] font-medium transition-colors",
                    portal === item.portal
                      ? "bg-muted text-foreground"
                      : "text-muted-foreground hover:bg-muted/60 hover:text-foreground",
                  )}
                >
                  {item.label}
                </Link>
              ))}
            </div>
          </div>

          <div className="flex items-center gap-3 text-[12px] text-muted-foreground">
            <Link
              href="/privacy"
              className="hidden items-center gap-1 hover:text-foreground sm:inline-flex"
            >
              <ShieldCheck className="h-3.5 w-3.5 text-primary" />
              GDPR Center
            </Link>
            <Link
              href="/privacy"
              className="hidden items-center gap-1 hover:text-foreground md:inline-flex"
            >
              <HelpCircle className="h-3.5 w-3.5" />
              Support
            </Link>
            <button
              type="button"
              onClick={() => setNotificationDrawerOpen(!notificationDrawerOpen)}
              aria-label="Notifications"
              className="relative rounded-md p-1.5 hover:bg-muted hover:text-foreground"
            >
              <Bell className="h-4 w-4" />
              <span className="absolute right-1 top-1 h-1.5 w-1.5 rounded-full bg-primary" />
            </button>
            <Link
              href="/login"
              title={`${user?.fullName ?? "Guest"} (${user ? ROLE_LABELS[user.role] : "Signed Out"})`}
              className="inline-flex h-7 w-7 items-center justify-center rounded-full border border-border bg-muted/50 text-foreground hover:bg-muted"
            >
              <User className="h-3.5 w-3.5" />
            </Link>
          </div>
        </header>

        {/* Content + Right Contextual Rail (Cloudflare-style) */}
        <div className="flex flex-1">
          <main className="min-w-0 flex-1 px-5 py-6 sm:px-8">
            <div className="mx-auto max-w-[1160px]">{children}</div>
          </main>

          <aside className="hidden w-[256px] shrink-0 border-l border-border bg-card px-5 py-6 xl:block">
            <div className="space-y-6 text-[12px]">
              <section className="space-y-2.5">
                <h2 className="text-[13px] font-semibold text-foreground">
                  GDPR & Privacy Status
                </h2>
                <div className="space-y-2 rounded-md border border-border p-3">
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Consent Mode</span>
                    <span className="font-medium text-foreground">Opt-in</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Tenant Isolation</span>
                    <span className="font-medium text-foreground">Active</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-muted-foreground">Analytics</span>
                    <span className="font-medium text-foreground">
                      {preferences.analytics ? "Enabled" : "Off"}
                    </span>
                  </div>
                  <button
                    type="button"
                    onClick={openPreferences}
                    className="mt-1 w-full rounded-md border border-border bg-card px-2.5 py-1.5 text-[12px] font-medium text-foreground transition-colors hover:bg-muted"
                  >
                    Manage Cookie Preferences
                  </button>
                </div>
              </section>

              <section className="space-y-2 border-t border-border pt-5">
                <h2 className="text-[13px] font-semibold text-foreground">
                  Data Subject Rights
                </h2>
                <ul className="space-y-2 text-muted-foreground">
                  <li>
                    <Link href="/privacy" className="hover:text-primary hover:underline">
                      Right of Access (Art. 15)
                    </Link>
                  </li>
                  <li>
                    <Link href="/privacy" className="hover:text-primary hover:underline">
                      Right to Erasure (Art. 17)
                    </Link>
                  </li>
                  <li>
                    <Link href="/privacy" className="hover:text-primary hover:underline">
                      Data Portability (Art. 20)
                    </Link>
                  </li>
                  <li>
                    <Link href="/student/privacy" className="hover:text-primary hover:underline">
                      Student Consent Controls
                    </Link>
                  </li>
                </ul>
              </section>

              <section className="space-y-2 border-t border-border pt-5">
                <h2 className="text-[13px] font-semibold text-foreground">
                  Compliance Updates
                </h2>
                <div className="space-y-3 text-muted-foreground">
                  <div>
                    <p className="text-foreground">Explicit consent schema v2.1</p>
                    <p className="text-[11px]">Dec 20, 2026</p>
                  </div>
                  <div>
                    <p className="text-foreground">Audit logging enabled for verifications</p>
                    <p className="text-[11px]">Dec 12, 2026</p>
                  </div>
                </div>
              </section>
            </div>
          </aside>
        </div>

        {/* Minimal Footer (matches Cloudflare reference screenshots) */}
        <footer className="border-t border-border bg-card px-4 py-3 text-[11px] text-muted-foreground">
          <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
            <Link href="/privacy" className="hover:text-foreground">
              Support
            </Link>
            <Link href="/admin/audit-logs" className="hover:text-foreground">
              Audit Status
            </Link>
            <Link href="/privacy" className="hover:text-foreground">
              Terms of Use
            </Link>
            <Link href="/privacy" className="hover:text-foreground">
              Report Security Issues
            </Link>
            <Link href="/privacy" className="hover:text-foreground">
              Privacy Policy
            </Link>
            <button
              type="button"
              onClick={openPreferences}
              className="inline-flex items-center gap-1.5 hover:text-foreground"
            >
              <PrivacyChoicesIcon className="h-3.5 w-7" />
              Cookie Preferences
            </button>
            <span>© 2026 University Talent Connect</span>
          </div>
        </footer>
      </div>
    </div>
  );
}
