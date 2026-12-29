"use client";

import Link from "next/link";
import { ArrowRight, Briefcase, Building2, GraduationCap, ShieldCheck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/shared/components";
import {
  PrivacyChoicesIcon,
  useGdprConsent,
} from "@/src/shared/components/privacy/gdpr-consent";

const PORTALS = [
  {
    title: "Platform Admin Portal",
    href: "/admin",
    description:
      "Verify universities, manage RBAC users, subscription plans, payments, analytics, and audit logs.",
    icon: ShieldCheck,
    badge: "8 Modules",
  },
  {
    title: "University Portal",
    href: "/university",
    description:
      "Manage faculties, departments, degree programmes, students, bulk imports, verification, and subscriptions.",
    icon: Building2,
    badge: "11 Modules",
  },
  {
    title: "Student Portal",
    href: "/student",
    description:
      "Build your academic profile, skills, experience, certifications, private documents, and consent preferences.",
    icon: GraduationCap,
    badge: "10 Modules",
  },
  {
    title: "Company HR Portal",
    href: "/company",
    description:
      "Publish vacancies, search consent-verified candidates, manage pipeline, schedule interviews, and assign supervisors.",
    icon: Briefcase,
    badge: "10 Modules",
  },
  {
    title: "Supervisor Portal",
    href: "/supervisor",
    description:
      "View candidates assigned by Company HR, inspect full profiles, and submit weekly feedback.",
    icon: ShieldCheck,
    badge: "2 Modules",
  },
];

export default function HomePage() {
  const { openPreferences } = useGdprConsent();

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex h-12 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-2">
            <div className="flex h-6 w-6 items-center justify-center rounded bg-primary text-[10px] font-bold text-primary-foreground">
              U
            </div>
            <span className="text-[13px] font-semibold text-foreground">
              University Talent Connect
            </span>
          </div>
          <div className="flex items-center gap-3">
            <Link
              href="/privacy"
              className="text-[12px] text-muted-foreground hover:text-foreground"
            >
              GDPR & Privacy
            </Link>
            <Link
              href="/login"
              className="inline-flex h-8 items-center justify-center rounded-md bg-primary px-3 text-[12px] font-medium text-primary-foreground transition-colors hover:bg-primary/90"
            >
              Sign in
            </Link>
          </div>
        </div>
      </header>

      <main className="mx-auto w-full max-w-6xl flex-1 px-4 py-12 sm:px-6">
        <div className="mb-8 max-w-2xl space-y-2.5">
          <div className="inline-flex items-center gap-1.5 rounded border border-border bg-muted/50 px-2.5 py-0.5 text-[11px] font-medium text-foreground">
            <ShieldCheck className="h-3.5 w-3.5 text-primary" />
            Private by design • GDPR Compliant
          </div>
          <h1 className="text-2xl font-semibold tracking-tight text-foreground sm:text-3xl">
            University Talent Connect
          </h1>
          <p className="text-[13px] leading-relaxed text-muted-foreground">
            Clean, minimal enterprise workspace with 18 entity modules, 16
            business workflows, and explicit student consent enforcement across
            all four role portals.
          </p>
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {PORTALS.map((portal) => {
            const Icon = portal.icon;
            return (
              <Link key={portal.href} href={portal.href} className="group block">
                <Card className="h-full transition-colors group-hover:border-primary/50 group-hover:bg-muted/20">
                  <CardHeader className="flex flex-row items-start justify-between gap-3 pb-2">
                    <div className="flex items-center gap-2.5">
                      <Icon className="h-4 w-4 text-primary" />
                      <CardTitle className="text-[15px]">{portal.title}</CardTitle>
                    </div>
                    <span className="rounded border border-border bg-muted/40 px-2 py-0.5 text-[11px] font-medium text-muted-foreground">
                      {portal.badge}
                    </span>
                  </CardHeader>
                  <CardContent className="space-y-3">
                    <p className="text-[13px] text-muted-foreground">
                      {portal.description}
                    </p>
                    <span className="inline-flex items-center gap-1 text-[12px] font-medium text-primary">
                      Open Portal
                      <ArrowRight className="h-3.5 w-3.5 transition-transform group-hover:translate-x-0.5" />
                    </span>
                  </CardContent>
                </Card>
              </Link>
            );
          })}
        </div>
      </main>

      <footer className="border-t border-border bg-card px-4 py-3 text-[11px] text-muted-foreground">
        <div className="flex flex-wrap items-center justify-center gap-x-5 gap-y-2">
          <Link href="/privacy" className="hover:text-foreground">
            Support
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
  );
}
