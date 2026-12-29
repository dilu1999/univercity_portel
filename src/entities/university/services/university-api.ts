import type {
  CreateUniversityInput,
  University,
  UniversityStatus,
  UpdateUniversityInput,
} from "../types/university.types";

const STORAGE_KEY = "utc_universities_v2";

export const initialUniversities: University[] = [
  {
    id: "u-001",
    universityId: "UTC-UNI-001",
    name: "University of Auckland",
    shortName: "UOA",
    email: "info@auckland.ac.nz",
    phone: "+64 9 373 7599",
    website: "https://auckland.ac.nz",
    address: "34 Princes Street",
    city: "Auckland",
    country: "New Zealand",
    establishedYear: 1883,
    status: "active",
    verificationStatus: "verified",
    subscriptionStatus: "active",
    studentCount: 2450,
    createdAt: "2026-01-10T09:00:00.000Z",
    updatedAt: "2026-01-10T09:00:00.000Z",
    description: "New Zealand's leading research university located in Auckland.",
  },
  {
    id: "u-002",
    universityId: "UTC-UNI-002",
    name: "University of Cincinnati",
    shortName: "UC",
    email: "info@uc.edu",
    phone: "+1 513 556 6000",
    website: "https://uc.edu",
    address: "2600 Clifton Ave",
    city: "Cincinnati",
    country: "USA",
    establishedYear: 1819,
    status: "active",
    verificationStatus: "verified",
    subscriptionStatus: "active",
    studentCount: 3200,
    createdAt: "2026-01-12T09:00:00.000Z",
    updatedAt: "2026-01-12T09:00:00.000Z",
    description: "Public research university known for cooperative education and engineering.",
  },
  {
    id: "u-003",
    universityId: "UTC-UNI-003",
    name: "Victoria University of Wellington",
    shortName: "VUW",
    email: "info@wgtn.ac.nz",
    phone: "+64 4 472 1000",
    website: "https://wgtn.ac.nz",
    address: "Kelburn Parade",
    city: "Wellington",
    country: "New Zealand",
    establishedYear: 1897,
    status: "pending",
    verificationStatus: "pending",
    subscriptionStatus: "pending",
    studentCount: 0,
    createdAt: "2026-02-05T09:00:00.000Z",
    updatedAt: "2026-02-05T09:00:00.000Z",
    description: "University registration awaiting Platform Admin review.",
  },
  {
    id: "u-004",
    universityId: "UTC-UNI-004",
    name: "University of Washington",
    shortName: "UW",
    email: "info@uw.edu",
    phone: "+1 206 543 2100",
    website: "https://uw.edu",
    address: "1410 NE Campus Parkway",
    city: "Seattle",
    country: "USA",
    establishedYear: 1861,
    status: "active",
    verificationStatus: "verified",
    subscriptionStatus: "expired",
    studentCount: 1850,
    createdAt: "2026-01-18T09:00:00.000Z",
    updatedAt: "2026-02-01T09:00:00.000Z",
    description: "Major US research university specializing in computer science and technology.",
  },
  {
    id: "u-005",
    universityId: "UTC-UNI-005",
    name: "University of Otago",
    shortName: "OTAGO",
    email: "info@otago.ac.nz",
    phone: "+64 3 479 1100",
    website: "https://otago.ac.nz",
    address: "362 Leith Street",
    city: "Dunedin",
    country: "New Zealand",
    establishedYear: 1869,
    status: "suspended",
    verificationStatus: "verified",
    subscriptionStatus: "cancelled",
    studentCount: 0,
    createdAt: "2026-01-20T09:00:00.000Z",
    updatedAt: "2026-02-10T09:00:00.000Z",
    description: "University account currently suspended pending renewal.",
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
