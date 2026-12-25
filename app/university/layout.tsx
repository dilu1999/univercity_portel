import { PortalShell } from "@/src/shared/components";

export default function UniversityLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <PortalShell portal="university">{children}</PortalShell>;
}
