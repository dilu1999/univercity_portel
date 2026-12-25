import { PortalShell } from "@/src/shared/components";

export default function StudentLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <PortalShell portal="student">{children}</PortalShell>;
}
