import Link from "next/link";
import { ArrowRight, Briefcase, Building2, GraduationCap, ShieldCheck } from "lucide-react";
import { Card, CardContent, CardHeader, CardTitle } from "@/src/shared/components";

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
      "Publish vacancies, search consent-verified candidates, shortlist talent, manage pipeline, and schedule interviews.",
    icon: Briefcase,
    badge: "8 Modules",
  },
];

export default function HomePage() {
  return (
    <div className="min-h-screen bg-background">
      <header className="border-b border-border bg-card">
        <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
          <div className="flex items-center gap-2.5">
            <div className="flex h-9 w-9 items-center justify-center rounded-lg bg-primary text-xs font-bold text-primary-foreground">
              UTC
            </div>
            <div>
              <p className="text-sm font-semibold text-foreground">
                University Talent Connect
              </p>
              <p className="text-[11px] text-muted-foreground">
                Enterprise Entity-Based Frontend
              </p>
            </div>
          </div>
          <Link
            href="/login"
            className="inline-flex h-9 items-center justify-center rounded-lg bg-primary px-4 text-xs font-medium text-primary-foreground transition-colors hover:bg-primary/90"
          >
            Role Switcher Sign In
          </Link>
        </div>
      </header>

      <main className="mx-auto max-w-6xl px-4 py-12 sm:px-6">
        <div className="mb-10 max-w-2xl space-y-3">
          <span className="inline-flex rounded-full bg-primary/10 px-3 py-1 text-xs font-medium text-primary">
            18 Entity Modules • 16 Feature Workflows • 4 Role Portals
          </span>
          <h1 className="text-3xl font-semibold tracking-tight text-foreground sm:text-4xl">
            Consent-First Campus Talent Platform
          </h1>
          <p className="text-sm leading-relaxed text-muted-foreground sm:text-base">
            Explore the modular Next.js App Router frontend architecture for
            University Talent Connect. All portals run against cleanly separated
            mock data until the FastAPI & PostgreSQL backend is connected.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          {PORTALS.map((portal) => {
            const Icon = portal.icon;
            return (
              <Link key={portal.href} href={portal.href} className="group block">
                <Card className="h-full transition-all group-hover:border-primary/40 group-hover:shadow-md">
                  <CardHeader className="flex flex-row items-start justify-between gap-3">
                    <div className="flex items-center gap-3">
                      <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
                        <Icon className="h-5 w-5" />
                      </div>
                      <CardTitle>{portal.title}</CardTitle>
                    </div>
                    <span className="rounded-full bg-muted px-2.5 py-0.5 text-[11px] font-medium text-muted-foreground">
                      {portal.badge}
                    </span>
                  </CardHeader>
                  <CardContent className="space-y-4">
                    <p className="text-sm text-muted-foreground">
                      {portal.description}
                    </p>
                    <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary">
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
    </div>
  );
}
