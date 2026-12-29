import { PortalShell } from "@/src/shared/components";

export default function SupervisorLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <PortalShell portal="supervisor">{children}</PortalShell>;
}
