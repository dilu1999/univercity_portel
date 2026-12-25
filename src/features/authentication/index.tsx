"use client";

import { useRouter } from "next/navigation";
import { ShieldCheck } from "lucide-react";
import { Button, Card, CardContent, CardHeader, CardTitle } from "@/src/shared/components";
import { ROLE_LABELS, ROLE_PORTAL_MAP, useAppStore } from "@/src/shared/lib";
import { UNI_1 } from "@/src/mocks";
import type { UserRole } from "@/src/shared/types";

const DEMO_ACCOUNTS: { label: string; email: string; role: UserRole; universityId: string | null }[] = [
  { label: "Amara Perera", email: "amara.perera@utc.example.edu", role: "PLATFORM_ADMIN", universityId: null },
  { label: "Dr. Nalin Fernando", email: "n.fernando@cit.example.edu", role: "UNIVERSITY_ADMIN", universityId: UNI_1 },
  { label: "Kavindu Bandara", email: "kavindu.b@student.example.edu", role: "STUDENT", universityId: UNI_1 },
  { label: "Rohan Silva", email: "rohan.hr@cloudaxis.example.com", role: "COMPANY_HR", universityId: null },
];

export function RoleLoginPanel() {
  const router = useRouter();
  const setUser = useAppStore((s) => s.setUser);

  const handleLogin = (account: (typeof DEMO_ACCOUNTS)[number]) => {
    setUser({
      id: `demo-${account.role.toLowerCase()}`,
      fullName: account.label,
      email: account.email,
      role: account.role,
      universityId: account.universityId,
      accessToken: null,
    });
    router.push(`/${ROLE_PORTAL_MAP[account.role]}`);
  };

  return (
    <Card className="mx-auto w-full max-w-md">
      <CardHeader className="text-center">
        <div className="mx-auto mb-2 flex h-11 w-11 items-center justify-center rounded-xl bg-primary text-sm font-bold text-primary-foreground">
          UTC
        </div>
        <CardTitle className="text-xl">Sign in to UTC</CardTitle>
        <p className="text-xs text-muted-foreground">
          Select a demo portal role to explore the frontend architecture.
        </p>
      </CardHeader>
      <CardContent className="space-y-2.5">
        {DEMO_ACCOUNTS.map((account) => (
          <button
            key={account.role}
            type="button"
            onClick={() => handleLogin(account)}
            className="flex w-full items-center justify-between rounded-lg border border-border bg-card p-3 text-left transition-colors hover:border-primary/40 hover:bg-accent/50"
          >
            <div>
              <p className="text-sm font-medium text-foreground">{account.label}</p>
              <p className="text-xs text-muted-foreground">{account.email}</p>
            </div>
            <span className="rounded-full bg-primary/10 px-2.5 py-0.5 text-[11px] font-medium text-primary">
              {ROLE_LABELS[account.role]}
            </span>
          </button>
        ))}
        <div className="flex items-center gap-2 pt-2 text-[11px] text-muted-foreground">
          <ShieldCheck className="h-3.5 w-3.5 text-emerald-600" />
          <span>Backend JWT authentication will replace demo switcher in production.</span>
        </div>
        <Button variant="outline" className="w-full" onClick={() => router.push("/")}>
          Back to Portal Overview
        </Button>
      </CardContent>
    </Card>
  );
}
