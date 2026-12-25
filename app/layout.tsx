import type { Metadata } from "next";
import { QueryProvider } from "@/src/shared/lib/query-provider";
import { GdprConsentProvider } from "@/src/shared/components/privacy/gdpr-consent";
import "./globals.css";

export const metadata: Metadata = {
  title: "UTC — University Talent Connect",
  description:
    "GDPR-ready enterprise platform connecting universities, students, and employers with explicit consent controls.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="h-full antialiased">
      <body className="min-h-full bg-background text-foreground flex flex-col font-sans">
        <QueryProvider>
          <GdprConsentProvider>{children}</GdprConsentProvider>
        </QueryProvider>
      </body>
    </html>
  );
}
