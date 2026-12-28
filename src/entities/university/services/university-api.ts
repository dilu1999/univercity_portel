import type {
  CreateUniversityInput,
  University,
  UniversityStatus,
  UpdateUniversityInput,
} from "../types/university.types";

const STORAGE_KEY = "utc_universities_v1";

export const initialUniversities: University[] = [
  {
    id: "u-001",
    universityId: "UTC-UNI-001",
    name: "University of Colombo",
    shortName: "UOC",
    email: "info@cmb.ac.lk",
    phone: "+94 11 258 1835",
    website: "https://cmb.ac.lk",
    address: "94, Cumaratunga Munidasa Mawatha",
    city: "Colombo",
    country: "Sri Lanka",
    establishedYear: 1921,
    status: "active",
    verificationStatus: "verified",
    subscriptionStatus: "active",
    studentCount: 2450,
    createdAt: "2026-01-10T09:00:00.000Z",
    updatedAt: "2026-01-10T09:00:00.000Z",
    description: "A leading public university in Sri Lanka.",
  },
  {
    id: "u-002",
    universityId: "UTC-UNI-002",
    name: "University of Moratuwa",
    shortName: "UOM",
    email: "info@uom.lk",
    phone: "+94 11 264 0380",
    website: "https://uom.lk",
    address: "Katubedda",
    city: "Moratuwa",
    country: "Sri Lanka",
    establishedYear: 1972,
    status: "active",
    verificationStatus: "verified",
    subscriptionStatus: "active",
    studentCount: 3200,
    createdAt: "2026-01-12T09:00:00.000Z",
    updatedAt: "2026-01-12T09:00:00.000Z",
    description: "A university specializing in engineering and technology.",
  },
  {
    id: "u-003",
    universityId: "UTC-UNI-003",
    name: "University of Kelaniya",
    shortName: "UOK",
    email: "info@kln.ac.lk",
    phone: "+94 11 290 3903",
    website: "https://kln.ac.lk",
    address: "Dalugama",
    city: "Kelaniya",
    country: "Sri Lanka",
    establishedYear: 1959,
    status: "pending",
    verificationStatus: "pending",
    subscriptionStatus: "pending",
    studentCount: 0,
    createdAt: "2026-02-05T09:00:00.000Z",
    updatedAt: "2026-02-05T09:00:00.000Z",
    description: "University registration awaiting review.",
  },
  {
    id: "u-004",
    universityId: "UTC-UNI-004",
    name: "Sri Lanka Institute of Information Technology",
    shortName: "SLIIT",
    email: "info@sliit.lk",
    phone: "+94 11 754 4801",
    website: "https://sliit.lk",
    address: "New Kandy Road",
    city: "Malabe",
    country: "Sri Lanka",
    establishedYear: 1999,
    status: "active",
    verificationStatus: "verified",
    subscriptionStatus: "expired",
    studentCount: 1850,
    createdAt: "2026-01-18T09:00:00.000Z",
    updatedAt: "2026-02-01T09:00:00.000Z",
    description: "A higher education institute focused on technology.",
  },
  {
    id: "u-005",
    universityId: "UTC-UNI-005",
    name: "University of Jaffna",
    shortName: "UOJ",
    email: "info@jfn.ac.lk",
    phone: "+94 21 222 2294",
    website: "https://jfn.ac.lk",
    address: "Thirunelvely",
    city: "Jaffna",
    country: "Sri Lanka",
    establishedYear: 1974,
    status: "suspended",
    verificationStatus: "verified",
    subscriptionStatus: "cancelled",
    studentCount: 0,
    createdAt: "2026-01-20T09:00:00.000Z",
    updatedAt: "2026-02-10T09:00:00.000Z",
    description: "University account currently suspended.",
  },
];

function isBrowser(): boolean {
  return typeof window !== "undefined";
}

function readUniversities(): University[] {
  if (!isBrowser()) return initialUniversities;

  try {
    const stored = localStorage.getItem(STORAGE_KEY);

    if (!stored) {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(initialUniversities));
      return initialUniversities;
    }

    const parsed: unknown = JSON.parse(stored);

    if (!Array.isArray(parsed)) return initialUniversities;

    return parsed as University[];
  } catch {
    return initialUniversities;
  }
}

function saveUniversities(universities: University[]): void {
  if (!isBrowser()) return;
  localStorage.setItem(STORAGE_KEY, JSON.stringify(universities));
}

function generateId(): string {
  if (typeof crypto !== "undefined" && "randomUUID" in crypto) {
    return crypto.randomUUID();
  }
  return `u-${Date.now()}-${Math.random().toString(16).slice(2)}`;
}

function generateUniversityCode(): string {
  return `UTC-UNI-${Date.now().toString().slice(-6)}`;
}

function sortNewestFirst(items: University[]): University[] {
  return [...items].sort(
    (a, b) =>
      new Date(b.createdAt).getTime() - new Date(a.createdAt).getTime(),
  );
}

/**
 * Development mock repository backed by localStorage.
 * Replace these methods with apiClient calls when the FastAPI backend is connected.
 */
export const universityApi = {
  async getAll(): Promise<University[]> {
    return sortNewestFirst(readUniversities());
  },

  async getById(id: string): Promise<University | null> {
    return readUniversities().find((item) => item.id === id) ?? null;
  },

  async create(input: CreateUniversityInput): Promise<University> {
    const universities = readUniversities();

    const duplicate = universities.some(
      (item) => item.email.toLowerCase() === input.email.toLowerCase(),
    );

    if (duplicate) {
      throw new Error("A university with this email already exists.");
    }

    const now = new Date().toISOString();

    const university: University = {
      ...input,
      id: generateId(),
      universityId: generateUniversityCode(),
      status: "pending",
      verificationStatus: "pending",
      subscriptionStatus: "pending",
      studentCount: 0,
      createdAt: now,
      updatedAt: now,
    };

    saveUniversities([university, ...universities]);

    return university;
  },

  async update(
    id: string,
    input: UpdateUniversityInput,
  ): Promise<University> {
    const universities = readUniversities();
    const index = universities.findIndex((item) => item.id === id);

    if (index === -1) {
      throw new Error("University not found.");
    }

    const duplicate = universities.some(
      (item) =>
        item.id !== id &&
        Boolean(input.email) &&
        item.email.toLowerCase() === input.email?.toLowerCase(),
    );

    if (duplicate) {
      throw new Error("Another university already uses this email.");
    }

    const updated: University = {
      ...universities[index],
      ...input,
      updatedAt: new Date().toISOString(),
    };

    universities[index] = updated;
    saveUniversities(universities);

    return updated;
  },

  async updateStatus(
    id: string,
    status: UniversityStatus,
  ): Promise<University> {
    const universities = readUniversities();
    const index = universities.findIndex((item) => item.id === id);

    if (index === -1) {
      throw new Error("University not found.");
    }

    const updated: University = {
      ...universities[index],
      status,
      verificationStatus:
        status === "active"
          ? "verified"
          : status === "rejected"
            ? "rejected"
            : universities[index].verificationStatus,
      updatedAt: new Date().toISOString(),
    };

    universities[index] = updated;
    saveUniversities(universities);

    return updated;
  },

  async delete(id: string): Promise<void> {
    const universities = readUniversities();
    const university = universities.find((item) => item.id === id);

    if (!university) {
      throw new Error("University not found.");
    }

    if (university.studentCount > 0) {
      throw new Error(
        "Universities with student records cannot be deleted. Suspend the account instead.",
      );
    }

    saveUniversities(universities.filter((item) => item.id !== id));
  },
};
