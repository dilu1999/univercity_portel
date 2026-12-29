import type { PortalType } from "@/src/shared/types";

export interface NavItem {
  label: string;
  href: string;
  icon:
    | "layout-dashboard"
    | "building-2"
    | "users"
    | "credit-card"
    | "receipt"
    | "bar-chart-3"
    | "shield-check"
    | "settings"
    | "landmark"
    | "book-open"
    | "graduation-cap"
    | "upload"
    | "user-check"
    | "send"
    | "file-text"
    | "user"
    | "sparkles"
    | "briefcase"
    | "award"
    | "folder-lock"
    | "compass"
    | "lock"
    | "git-branch"
    | "search"
    | "star"
    | "calendar"
    | "clipboard-list";
  badge?: string;
}

export interface PortalNavConfig {
  portal: PortalType;
  title: string;
  subtitle: string;
  basePath: string;
  items: NavItem[];
}

export const PORTAL_NAVIGATION: Record<PortalType, PortalNavConfig> = {
  admin: {
    portal: "admin",
    title: "Platform Admin",
    subtitle: "UTC Control Center",
    basePath: "/admin",
    items: [
      { label: "Dashboard", href: "/admin", icon: "layout-dashboard" },
      { label: "Universities", href: "/admin/universities", icon: "building-2" },
      { label: "Job Approvals", href: "/admin/vacancies", icon: "clipboard-list" },
      { label: "Users & Roles", href: "/admin/users", icon: "users" },
      { label: "Subscription Plans", href: "/admin/plans", icon: "credit-card" },
      { label: "Payments", href: "/admin/payments", icon: "receipt" },
      { label: "Analytics", href: "/admin/analytics", icon: "bar-chart-3" },
      { label: "Audit Logs", href: "/admin/audit-logs", icon: "shield-check" },
      { label: "Settings", href: "/admin/settings", icon: "settings" },
    ],
  },
  university: {
    portal: "university",
    title: "University Portal",
    subtitle: "Academic & Placement",
    basePath: "/university",
    items: [
      { label: "Dashboard", href: "/university", icon: "layout-dashboard" },
      { label: "University Profile", href: "/university/profile", icon: "building-2" },
      { label: "Faculties", href: "/university/faculties", icon: "landmark" },
      { label: "Departments", href: "/university/departments", icon: "book-open" },
      { label: "Degree Programmes", href: "/university/programmes", icon: "graduation-cap" },
      { label: "Students", href: "/university/students", icon: "users" },
      { label: "Weekly Feedback", href: "/university/feedback", icon: "file-text" },
      { label: "Bulk Import", href: "/university/bulk-import", icon: "upload" },
      { label: "Verification", href: "/university/verification", icon: "user-check" },
      { label: "Submissions", href: "/university/submissions", icon: "send" },
      { label: "Subscription", href: "/university/subscription", icon: "credit-card" },
      { label: "Reports", href: "/university/reports", icon: "bar-chart-3" },
    ],
  },
  student: {
    portal: "student",
    title: "Student Portal",
    subtitle: "Career & Profile",
    basePath: "/student",
    items: [
      { label: "Dashboard", href: "/student", icon: "layout-dashboard" },
      { label: "Browse Jobs", href: "/student/jobs", icon: "briefcase" },
      { label: "My Profile", href: "/student/profile", icon: "user" },
      { label: "Weekly Feedback", href: "/student/feedback", icon: "file-text" },
      { label: "Career Preferences", href: "/student/preferences", icon: "compass" },
      { label: "Privacy & Consent", href: "/student/privacy", icon: "lock" },
      { label: "Recruitment Status", href: "/student/recruitment", icon: "git-branch" },
    ],
  },
  company: {
    portal: "company",
    title: "Company HR Portal",
    subtitle: "Talent Acquisition",
    basePath: "/company",
    items: [
      { label: "Dashboard", href: "/company", icon: "layout-dashboard" },
      { label: "Vacancies", href: "/company/vacancies", icon: "clipboard-list" },
      { label: "Applicants", href: "/company/applicants", icon: "user-check" },
      { label: "Candidate Search", href: "/company/candidates", icon: "search" },
      { label: "Candidate Profiles", href: "/company/profiles", icon: "user" },
      { label: "Shortlists", href: "/company/shortlists", icon: "star" },
      { label: "Pipeline", href: "/company/pipeline", icon: "git-branch" },
      { label: "Interviews", href: "/company/interviews", icon: "calendar" },
      { label: "Onboarding", href: "/company/onboarding", icon: "shield-check" },
      { label: "Supervisors", href: "/company/supervisors", icon: "user-check" },
      { label: "Reports", href: "/company/reports", icon: "bar-chart-3" },
    ],
  },
  supervisor: {
    portal: "supervisor",
    title: "Supervisor Portal",
    subtitle: "Mentorship & Reviews",
    basePath: "/supervisor",
    items: [
      { label: "My Candidates", href: "/supervisor", icon: "users" },
      { label: "Weekly Feedback", href: "/supervisor/feedback", icon: "file-text" },
    ],
  },
};
