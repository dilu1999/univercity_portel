"use client";

import { useState } from "react";
import { Upload } from "lucide-react";
import { Button, Card, CardContent, CardHeader, CardTitle, FormField, Input, Select } from "@/src/shared/components";
import { UNI_1 } from "@/src/mocks";
import {
  DocumentTable,
  useUploadDocument,
  type DocumentAccessLevel,
  type DocumentType,
} from "@/src/entities/document";

export function DocumentUploadPanel({ studentId }: { studentId: string }) {
  const [title, setTitle] = useState("");
  const [docType, setDocType] = useState<DocumentType>("CV");
  const [accessLevel, setAccessLevel] = useState<DocumentAccessLevel>("PRIVATE_CONSENT_REQUIRED");
  const [file, setFile] = useState<File | null>(null);
  const uploadMutation = useUploadDocument();

  const handleUpload = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!title || !file) return;
    await uploadMutation.mutateAsync({
      universityId: UNI_1,
      studentId,
      title,
      documentType: docType,
      accessLevel,
      fileName: file.name,
      fileSizeBytes: file.size,
    });
    setTitle("");
    setFile(null);
  };

  return (
    <div className="space-y-4">
      <Card>
        <CardHeader>
          <CardTitle>Upload Private Document</CardTitle>
        </CardHeader>
        <CardContent>
          <form onSubmit={handleUpload} className="grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            <FormField label="Title" required>
              <Input value={title} onChange={(e) => setTitle(e.target.value)} placeholder="e.g. Updated CV" />
            </FormField>
            <FormField label="Type" required>
              <Select value={docType} onChange={(e) => setDocType(e.target.value as DocumentType)}>
                <option value="CV">CV</option>
                <option value="TRANSCRIPT">Transcript</option>
                <option value="CERTIFICATE">Certificate</option>
                <option value="PORTFOLIO">Portfolio</option>
              </Select>
            </FormField>
            <FormField label="Access Control" required>
              <Select
                value={accessLevel}
                onChange={(e) => setAccessLevel(e.target.value as DocumentAccessLevel)}
              >
                <option value="PRIVATE_CONSENT_REQUIRED">Consent Required</option>
                <option value="UNIVERSITY_ONLY">University Only</option>
                <option value="PRIVATE_OWNER_ONLY">Owner Only</option>
              </Select>
            </FormField>
            <FormField label="PDF File" required>
              <Input type="file" accept=".pdf,.doc,.docx" onChange={(e) => setFile(e.target.files?.[0] ?? null)} />
            </FormField>
            <div className="sm:col-span-2 lg:col-span-4 flex justify-end">
              <Button type="submit" disabled={!title || !file || uploadMutation.isPending}>
                <Upload className="h-4 w-4" />
                {uploadMutation.isPending ? "Uploading..." : "Upload Document"}
              </Button>
            </div>
          </form>
        </CardContent>
      </Card>
      <DocumentTable studentId={studentId} />
    </div>
  );
}
