import { Card, CardContent, CardHeader, CardTitle, PageHeader } from "@/src/shared/components";
import { APP_CONFIG } from "@/src/shared/lib/constants";

export default function AdminSettingsPage() {
  return (
    <div className="space-y-6">
      <PageHeader
        title="Platform Settings"
        description="Environment configuration and backend API integration readiness."
      />
      <Card>
        <CardHeader>
          <CardTitle>Runtime Configuration</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2 text-sm">
          <p>
            <span className="text-muted-foreground">API Base URL:</span>{" "}
            <code className="rounded bg-muted px-1.5 py-0.5 text-xs">{APP_CONFIG.apiUrl}</code>
          </p>
          <p>
            <span className="text-muted-foreground">Data Mode:</span>{" "}
            <span className="font-medium">
              {APP_CONFIG.useMockData ? "Mock Data (FastAPI Ready)" : "Live API"}
            </span>
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
