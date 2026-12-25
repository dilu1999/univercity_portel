import type { TenantScopedEntity, UUID } from "@/src/shared/types";

export type DocumentType = "CV" | "TRANSCRIPT" | "CERTIFICATE" | "PORTFOLIO";
export type DocumentAccessLevel =
  | "PRIVATE_OWNER_ONLY"
  | "UNIVERSITY_ONLY"
  | "PRIVATE_CONSENT_REQUIRED";
export type DocumentUploadStatus = "PENDING" | "PROCESSING" | "VERIFIED" | "FAILED";

export interface StudentDocument extends TenantScopedEntity {
  studentId: UUID;
  title: string;
  documentType: DocumentType;
  fileName: string;
  fileSizeBytes: number;
  mimeType: string;
  accessLevel: DocumentAccessLevel;
  uploadStatus: DocumentUploadStatus;
  status: "ACTIVE" | "ARCHIVED";
}
