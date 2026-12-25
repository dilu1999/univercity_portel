"use client";

import { useState } from "react";
import { CheckCircle2, FileSpreadsheet, Upload } from "lucide-react";
import { Badge, Button, Card, CardContent, CardHeader, CardTitle } from "@/src/shared/components";

export function BulkStudentImportPanel() {
  const [fileName, setFileName] = useState<string | null>(null);
  const [imported, setImported] = useState(false);

  return (
    <Card>
      <CardHeader>
        <CardTitle>Bulk Student CSV Import</CardTitle>
        <p className="text-xs text-muted-foreground">
          Upload a validated CSV file containing student number, university email,
          faculty code, department code, GPA, and graduation year.
        </p>
      </CardHeader>
      <CardContent className="space-y-4">
        <label className="flex cursor-pointer flex-col items-center justify-center rounded-xl border-2 border-dashed border-border bg-muted/20 px-6 py-10 text-center transition-colors hover:border-primary/40 hover:bg-accent/30">
          <Upload className="mb-2 h-8 w-8 text-primary" />
          <p className="text-sm font-medium text-foreground">
            {fileName ?? "Click to select a CSV file"}
          </p>
          <p className="mt-1 text-xs text-muted-foreground">
            UTF-8 CSV up to 10 MB • Maximum 2,500 rows per batch
          </p>
          <input
            type="file"
            accept=".csv"
            className="hidden"
            onChange={(e) => {
              const file = e.target.files?.[0];
              if (file) {
                setFileName(file.name);
                setImported(false);
              }
            }}
          />
        </label>

        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2 text-xs text-muted-foreground">
            <FileSpreadsheet className="h-4 w-4" />
            <span>Required columns: studentNumber, fullName, email, gpa, graduationYear</span>
          </div>
          <Button
            disabled={!fileName}
            onClick={() => setImported(true)}
          >
            Validate & Import
          </Button>
        </div>

        {imported ? (
          <div className="flex items-center gap-2 rounded-lg border border-emerald-200 bg-emerald-50 p-3 text-xs text-emerald-800">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>
              Mock validation complete for <strong>{fileName}</strong>. Connect
              the FastAPI `/students/bulk-import` endpoint to persist records.
            </span>
            <Badge variant="success" className="ml-auto">Ready</Badge>
          </div>
        ) : null}
      </CardContent>
    </Card>
  );
}
