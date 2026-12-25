import { PortalShell } from "@/src/shared/components";

export default function AdminLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <PortalShell portal="admin">{children}</PortalShell>;
}
