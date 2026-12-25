import { mockDocuments } from "@/src/mocks";
import { APP_CONFIG } from "@/src/shared/lib/constants";
import { apiClient } from "@/src/shared/services/api-client";
import type { UUID } from "@/src/shared/types";
import { generateMockId } from "@/src/shared/utils";
import type {
  DocumentAccessLevel,
  DocumentType,
  StudentDocument,
} from "../types/document.types";

let localDocuments = [...mockDocuments];

export const documentApi = {
  async list(studentId?: UUID): Promise<StudentDocument[]> {
    if (!APP_CONFIG.useMockData) {
      return apiClient.get<StudentDocument[]>("/documents", {
        params: { studentId },
      });
    }
    return studentId
      ? localDocuments.filter((d) => d.studentId === studentId)
      : [...localDocuments];
  },

  async uploadMock(input: {
    universityId: UUID;
    studentId: UUID;
    title: string;
    documentType: DocumentType;
    accessLevel: DocumentAccessLevel;
    fileName: string;
    fileSizeBytes: number;
  }): Promise<StudentDocument> {
    if (!APP_CONFIG.useMockData) {
      return apiClient.post<StudentDocument>("/documents", input);
    }
    const now = new Date().toISOString();
    const record: StudentDocument = {
      id: generateMockId("doc"),
      universityId: input.universityId,
      studentId: input.studentId,
      title: input.title,
      documentType: input.documentType,
      fileName: input.fileName,
      fileSizeBytes: input.fileSizeBytes,
      mimeType: "application/pdf",
      accessLevel: input.accessLevel,
      uploadStatus: "PENDING",
      status: "ACTIVE",
      createdAt: now,
      updatedAt: now,
    };
    localDocuments = [record, ...localDocuments];
    return record;
  },
};
