export { UniversityTable } from "./components/university-table";
export { UniversityFormDialog } from "./components/university-form-dialog";
export { UniversityDetailsDialog } from "./components/university-details-dialog";

export { useUniversities } from "./hooks/use-universities";

export {
  universityApi,
  initialUniversities,
} from "./services/university-api";

export type {
  University,
  UniversityStatus,
  VerificationStatus,
  SubscriptionStatus,
  CreateUniversityInput,
  UpdateUniversityInput,
  UniversityFilters,
  UniversityStats,
} from "./types/university.types";
