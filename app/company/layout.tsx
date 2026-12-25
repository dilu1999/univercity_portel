import { PortalShell } from "@/src/shared/components";

export default function CompanyLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <PortalShell portal="company">{children}</PortalShell>;
}
