export type UniversityStatus =
  | "active"
  | "pending"
  | "suspended"
  | "rejected";

export type VerificationStatus = "verified" | "pending" | "rejected";

export type SubscriptionStatus =
  | "active"
  | "expired"
  | "pending"
  | "cancelled";

export interface University {
  id: string;
  universityId: string;
  name: string;
  shortName: string;
  email: string;
  phone: string;
  website: string;
  address: string;
  city: string;
  country: string;
  establishedYear: number | null;
  status: UniversityStatus;
  verificationStatus: VerificationStatus;
  subscriptionStatus: SubscriptionStatus;
  studentCount: number;
  createdAt: string;
  updatedAt: string;
  description: string;
}

export interface CreateUniversityInput {
  name: string;
  shortName: string;
  email: string;
  phone: string;
  website: string;
  address: string;
  city: string;
  country: string;
  establishedYear: number | null;
  description: string;
}

export type UpdateUniversityInput = Partial<CreateUniversityInput>;

export interface UniversityFilters {
  search: string;
  status: "all" | UniversityStatus;
  verification: "all" | VerificationStatus;
}

export interface UniversityStats {
  total: number;
  active: number;
  pending: number;
  suspended: number;
}
