"use client";

import * as React from "react";
import {
  Building2,
  CheckCircle2,
  GraduationCap,
  Landmark,
  Plus,
  Trash2,
} from "lucide-react";
import {
  Badge,
  Button,
  Card,
  CardContent,
  CardHeader,
  CardTitle,
  EmptyState,
  FormField,
  Input,
  Modal,
  Select,
} from "@/src/shared/components";
import { generateMockId } from "@/src/shared/utils";
import { UNI_1 } from "@/src/mocks";

export type AcademicDegreeLevel =
  | "DIPLOMA"
  | "BACHELOR"
  | "MASTER"
  | "DOCTORATE";

export interface AcademicFaculty {
  id: string;
  universityId: string;
  name: string;
  code: string;
  deanName: string;
}

export interface AcademicDepartment {
  id: string;
  universityId: string;
  name: string;
  code: string;
  headName: string;
}

export interface AcademicDegreeProgramme {
  id: string;
  universityId: string;
  facultyId: string | null;
  departmentId: string | null;
  title: string;
  code: string;
  level: AcademicDegreeLevel;
  durationYears: number;
  credits: number;
}

interface AcademicState {
  faculties: AcademicFaculty[];
  departments: AcademicDepartment[];
  programmes: AcademicDegreeProgramme[];
}

const STORAGE_KEY = "utc_academic_hierarchy_v2";

const DEFAULT_STATE: AcademicState = {
  faculties: [
    {
      id: "fac-00000001-0000-4000-8000-000000000001",
      universityId: UNI_1,
      name: "Faculty of Computing",
      code: "FOC",
      deanName: "Prof. K. Mitchell",
    },
    {
      id: "fac-00000002-0000-4000-8000-000000000002",
      universityId: UNI_1,
      name: "Faculty of Engineering",
      code: "FOE",
      deanName: "Prof. M. Carter",
    },
  ],
  departments: [
    {
      id: "dep-00000001-0000-4000-8000-000000000001",
      universityId: UNI_1,
      name: "Software Engineering",
      code: "SE",
      headName: "Dr. T. Bennett",
    },
    {
      id: "dep-00000002-0000-4000-8000-000000000002",
      universityId: UNI_1,
      name: "Data Science & AI",
      code: "DSAI",
      headName: "Dr. R. Patel",
    },
    {
      id: "dep-00000003-0000-4000-8000-000000000003",
      universityId: UNI_1,
      name: "Electrical & Electronic Engineering",
      code: "EEE",
      headName: "Dr. P. Wilson",
    },
  ],
  programmes: [
    {
      id: "deg-00000001-0000-4000-8000-000000000001",
      universityId: UNI_1,
      facultyId: "fac-00000001-0000-4000-8000-000000000001",
      departmentId: "dep-00000001-0000-4000-8000-000000000001",
      title: "BSc (Hons) Software Engineering",
      code: "BSC-SE",
      level: "BACHELOR",
      durationYears: 4,
      credits: 120,
    },
    {
      id: "deg-00000002-0000-4000-8000-000000000002",
      universityId: UNI_1,
      facultyId: "fac-00000001-0000-4000-8000-000000000001",
      departmentId: "dep-00000002-0000-4000-8000-000000000002",
      title: "BSc (Hons) Data Science",
      code: "BSC-DS",
      level: "BACHELOR",
      durationYears: 4,
      credits: 120,
    },
    {
      id: "deg-00000003-0000-4000-8000-000000000003",
      universityId: UNI_1,
      facultyId: "fac-00000001-0000-4000-8000-000000000001",
      departmentId: "dep-00000001-0000-4000-8000-000000000001",
      title: "MSc Cloud & Distributed Systems",
      code: "MSC-CDS",
      level: "MASTER",
      durationYears: 2,
      credits: 60,
    },
  ],
};

const listeners = new Set<() => void>();
function subscribe(callback: () => void) {
  listeners.add(callback);
  return () => {
    listeners.delete(callback);
  };
}

function readRaw(): string | null {
  if (typeof window === "undefined") return null;
  try {
    return window.localStorage.getItem(STORAGE_KEY);
  } catch {
    return null;
  }
}

function parseState(raw: string | null): AcademicState {
  if (!raw || raw === "__SSR__") return DEFAULT_STATE;
  try {
    const parsed = JSON.parse(raw) as Partial<AcademicState>;
    return {
      faculties: Array.isArray(parsed.faculties)
        ? parsed.faculties
        : DEFAULT_STATE.faculties,
      departments: Array.isArray(parsed.departments)
        ? parsed.departments
        : DEFAULT_STATE.departments,
      programmes: Array.isArray(parsed.programmes)
        ? parsed.programmes
        : DEFAULT_STATE.programmes,
    };
  } catch {
    return DEFAULT_STATE;
  }
}

function saveState(next: AcademicState) {
  if (typeof window !== "undefined") {
    try {
      window.localStorage.setItem(STORAGE_KEY, JSON.stringify(next));
    } catch {
      // Ignore storage errors in restricted environments.
    }
  }
  listeners.forEach((fn) => fn());
}

export function useAcademicHierarchy() {
  const raw = React.useSyncExternalStore(subscribe, readRaw, () => "__SSR__");
  const state = React.useMemo(() => parseState(raw), [raw]);

  const addFaculty = React.useCallback(
    (input: Omit<AcademicFaculty, "id" | "universityId">) => {
      const current = parseState(readRaw());
      const faculty: AcademicFaculty = {
        ...input,
        id: generateMockId("fac"),
        universityId: UNI_1,
      };
      saveState({
        ...current,
        faculties: [faculty, ...current.faculties],
      });
      return faculty;
    },
    [],
  );

  const deleteFaculty = React.useCallback((facultyId: string) => {
    const current = parseState(readRaw());
    saveState({
      ...current,
      faculties: current.faculties.filter((f) => f.id !== facultyId),
      programmes: current.programmes.map((p) =>
        p.facultyId === facultyId ? { ...p, facultyId: null } : p,
      ),
    });
  }, []);

  const addDepartment = React.useCallback(
    (input: Omit<AcademicDepartment, "id" | "universityId">) => {
      const current = parseState(readRaw());
      const department: AcademicDepartment = {
        ...input,
        id: generateMockId("dep"),
        universityId: UNI_1,
      };
      saveState({
        ...current,
        departments: [department, ...current.departments],
      });
      return department;
    },
    [],
  );

  const deleteDepartment = React.useCallback((departmentId: string) => {
    const current = parseState(readRaw());
    saveState({
      ...current,
      departments: current.departments.filter((d) => d.id !== departmentId),
      programmes: current.programmes.map((p) =>
        p.departmentId === departmentId ? { ...p, departmentId: null } : p,
      ),
    });
  }, []);

  const addProgramme = React.useCallback(
    (input: Omit<AcademicDegreeProgramme, "id" | "universityId">) => {
      const current = parseState(readRaw());
      const programme: AcademicDegreeProgramme = {
        ...input,
        id: generateMockId("deg"),
        universityId: UNI_1,
      };
      saveState({
        ...current,
        programmes: [programme, ...current.programmes],
      });
      return programme;
    },
    [],
  );

  const assignProgramme = React.useCallback(
    (
      programmeId: string,
      patch: { facultyId?: string | null; departmentId?: string | null },
    ) => {
      const current = parseState(readRaw());
      saveState({
        ...current,
        programmes: current.programmes.map((p) =>
          p.id === programmeId
            ? {
                ...p,
                facultyId:
                  patch.facultyId !== undefined ? patch.facultyId : p.facultyId,
                departmentId:
                  patch.departmentId !== undefined
                    ? patch.departmentId
                    : p.departmentId,
              }
            : p,
        ),
      });
    },
    [],
  );

  const deleteProgramme = React.useCallback((programmeId: string) => {
    const current = parseState(readRaw());
    saveState({
      ...current,
      programmes: current.programmes.filter((p) => p.id !== programmeId),
    });
  }, []);

  return {
    ...state,
    addFaculty,
    deleteFaculty,
    addDepartment,
    deleteDepartment,
    addProgramme,
    assignProgramme,
    deleteProgramme,
  };
}

export function FacultiesManager() {
  const { faculties, addFaculty, deleteFaculty } = useAcademicHierarchy();

  const [open, setOpen] = React.useState(false);
  const [name, setName] = React.useState("");
  const [code, setCode] = React.useState("");
  const [deanName, setDeanName] = React.useState("");
  const [notice, setNotice] = React.useState<string | null>(null);

  function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !code.trim()) return;
    addFaculty({
      name: name.trim(),
      code: code.trim().toUpperCase(),
      deanName: deanName.trim() || "TBD",
    });
    setNotice(`Faculty "${name.trim()}" added.`);
    setName("");
    setCode("");
    setDeanName("");
    setOpen(false);
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-muted-foreground">
          {faculties.length} faculties registered. Assign faculties inside Degree Programmes.
        </p>
        <Button size="sm" onClick={() => setOpen(true)}>
          <Plus className="h-3.5 w-3.5" />
          Add Faculty
        </Button>
      </div>

      {notice ? (
        <div className="flex items-center justify-between rounded-md border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs text-emerald-800">
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5" />
            {notice}
          </span>
          <button
            type="button"
            onClick={() => setNotice(null)}
            className="font-medium hover:underline"
          >
            Dismiss
          </button>
        </div>
      ) : null}

      {faculties.length === 0 ? (
        <EmptyState
          title="No faculties yet"
          description="Add a faculty to make it available when assigning degree programmes."
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {faculties.map((fac) => (
            <Card key={fac.id}>
              <CardHeader className="flex flex-row items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <Landmark className="h-4 w-4" />
                  </div>
                  <div>
                    <CardTitle className="text-[15px]">{fac.name}</CardTitle>
                    <p className="text-xs text-muted-foreground">
                      Code: {fac.code}
                    </p>
                    <p className="mt-0.5 text-[11px] text-muted-foreground">
                      Dean: {fac.deanName}
                    </p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon-xs"
                  onClick={() => deleteFaculty(fac.id)}
                  aria-label={`Delete ${fac.name}`}
                >
                  <Trash2 className="h-3.5 w-3.5 text-rose-600" />
                </Button>
              </CardHeader>
            </Card>
          ))}
        </div>
      )}

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Add Faculty"
        description="Register a new faculty."
      >
        <form onSubmit={handleCreate} className="space-y-3">
          <FormField label="Faculty Name" required>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Faculty of Science"
            />
          </FormField>
          <div className="grid gap-3 sm:grid-cols-2">
            <FormField label="Code" required>
              <Input
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="FOS"
              />
            </FormField>
            <FormField label="Dean Name">
              <Input
                value={deanName}
                onChange={(e) => setDeanName(e.target.value)}
                placeholder="Prof. Sarah Adams"
              />
            </FormField>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" size="sm">
              Add Faculty
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export function DepartmentsManager() {
  const { departments, addDepartment, deleteDepartment } =
    useAcademicHierarchy();

  const [open, setOpen] = React.useState(false);
  const [name, setName] = React.useState("");
  const [code, setCode] = React.useState("");
  const [headName, setHeadName] = React.useState("");
  const [notice, setNotice] = React.useState<string | null>(null);

  function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!name.trim() || !code.trim()) return;
    addDepartment({
      name: name.trim(),
      code: code.trim().toUpperCase(),
      headName: headName.trim() || "TBD",
    });
    setNotice(`Department "${name.trim()}" added.`);
    setName("");
    setCode("");
    setHeadName("");
    setOpen(false);
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-muted-foreground">
          {departments.length} departments registered. Assign departments inside Degree Programmes.
        </p>
        <Button size="sm" onClick={() => setOpen(true)}>
          <Plus className="h-3.5 w-3.5" />
          Add Department
        </Button>
      </div>

      {notice ? (
        <div className="flex items-center justify-between rounded-md border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs text-emerald-800">
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5" />
            {notice}
          </span>
          <button
            type="button"
            onClick={() => setNotice(null)}
            className="font-medium hover:underline"
          >
            Dismiss
          </button>
        </div>
      ) : null}

      {departments.length === 0 ? (
        <EmptyState
          title="No departments yet"
          description="Add a department to make it available when assigning degree programmes."
        />
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {departments.map((dept) => (
            <Card key={dept.id}>
              <CardHeader className="flex flex-row items-start justify-between gap-3">
                <div className="flex items-center gap-3">
                  <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                    <Building2 className="h-4 w-4" />
                  </div>
                  <div>
                    <CardTitle className="text-[15px]">{dept.name}</CardTitle>
                    <p className="text-xs text-muted-foreground">
                      Code: {dept.code}
                    </p>
                    <p className="mt-0.5 text-[11px] text-muted-foreground">
                      Head: {dept.headName}
                    </p>
                  </div>
                </div>
                <Button
                  variant="ghost"
                  size="icon-xs"
                  onClick={() => deleteDepartment(dept.id)}
                  aria-label={`Delete ${dept.name}`}
                >
                  <Trash2 className="h-3.5 w-3.5 text-rose-600" />
                </Button>
              </CardHeader>
            </Card>
          ))}
        </div>
      )}

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Add Department"
        description="Register a new academic department."
      >
        <form onSubmit={handleCreate} className="space-y-3">
          <FormField label="Department Name" required>
            <Input
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="e.g. Cybersecurity"
            />
          </FormField>
          <div className="grid gap-3 sm:grid-cols-2">
            <FormField label="Code" required>
              <Input
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="CYB"
              />
            </FormField>
            <FormField label="Head of Department">
              <Input
                value={headName}
                onChange={(e) => setHeadName(e.target.value)}
                placeholder="Dr. Mark Evans"
              />
            </FormField>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" size="sm">
              Add Department
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}

export function ProgrammesManager() {
  const {
    faculties,
    departments,
    programmes,
    addProgramme,
    assignProgramme,
    deleteProgramme,
  } = useAcademicHierarchy();

  const [open, setOpen] = React.useState(false);
  const [title, setTitle] = React.useState("");
  const [code, setCode] = React.useState("");
  const [level, setLevel] = React.useState<AcademicDegreeLevel>("BACHELOR");
  const [durationYears, setDurationYears] = React.useState("4");
  const [credits, setCredits] = React.useState("120");
  const [facultyId, setFacultyId] = React.useState(faculties[0]?.id ?? "");
  const [departmentId, setDepartmentId] = React.useState(
    departments[0]?.id ?? "",
  );
  const [notice, setNotice] = React.useState<string | null>(null);

  function handleCreate(e: React.FormEvent) {
    e.preventDefault();
    if (!title.trim() || !code.trim()) return;
    addProgramme({
      title: title.trim(),
      code: code.trim().toUpperCase(),
      level,
      durationYears: Number(durationYears) || 4,
      credits: Number(credits) || 120,
      facultyId: facultyId || null,
      departmentId: departmentId || null,
    });
    setNotice(`Degree programme "${title.trim()}" created and assigned.`);
    setTitle("");
    setCode("");
    setOpen(false);
  }

  return (
    <div className="space-y-4">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <p className="text-xs text-muted-foreground">
          Create degree programmes and assign each one to its Faculty and Department.
        </p>
        <Button size="sm" onClick={() => setOpen(true)}>
          <Plus className="h-3.5 w-3.5" />
          Add Degree Programme
        </Button>
      </div>

      {notice ? (
        <div className="flex items-center justify-between rounded-md border border-emerald-200 bg-emerald-50 px-4 py-2 text-xs text-emerald-800">
          <span className="inline-flex items-center gap-1.5">
            <CheckCircle2 className="h-3.5 w-3.5" />
            {notice}
          </span>
          <button
            type="button"
            onClick={() => setNotice(null)}
            className="font-medium hover:underline"
          >
            Dismiss
          </button>
        </div>
      ) : null}

      <div className="grid gap-4 md:grid-cols-2">
        {programmes.map((prog) => (
          <Card key={prog.id}>
            <CardHeader className="flex flex-row items-start justify-between gap-3 pb-3">
              <div className="flex items-center gap-3">
                <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-md bg-primary/10 text-primary">
                  <GraduationCap className="h-4 w-4" />
                </div>
                <div>
                  <CardTitle className="text-[15px]">{prog.title}</CardTitle>
                  <p className="text-xs text-muted-foreground">
                    {prog.code} · {prog.durationYears} yrs · {prog.credits} credits
                  </p>
                </div>
              </div>
              <div className="flex items-center gap-1.5">
                <Badge variant="secondary">{prog.level}</Badge>
                <Button
                  variant="ghost"
                  size="icon-xs"
                  onClick={() => deleteProgramme(prog.id)}
                  aria-label={`Delete ${prog.title}`}
                >
                  <Trash2 className="h-3.5 w-3.5 text-rose-600" />
                </Button>
              </div>
            </CardHeader>
            <CardContent className="space-y-2.5 border-t border-border pt-4 text-xs">
              <div className="flex items-center justify-between gap-2">
                <span className="text-muted-foreground">Faculty:</span>
                <Select
                  className="h-8 w-56 text-xs"
                  value={prog.facultyId ?? ""}
                  onChange={(e) =>
                    assignProgramme(prog.id, {
                      facultyId: e.target.value || null,
                    })
                  }
                >
                  <option value="">Unassigned</option>
                  {faculties.map((f) => (
                    <option key={f.id} value={f.id}>
                      {f.name} ({f.code})
                    </option>
                  ))}
                </Select>
              </div>
              <div className="flex items-center justify-between gap-2">
                <span className="text-muted-foreground">Department:</span>
                <Select
                  className="h-8 w-56 text-xs"
                  value={prog.departmentId ?? ""}
                  onChange={(e) =>
                    assignProgramme(prog.id, {
                      departmentId: e.target.value || null,
                    })
                  }
                >
                  <option value="">Unassigned</option>
                  {departments.map((d) => (
                    <option key={d.id} value={d.id}>
                      {d.name} ({d.code})
                    </option>
                  ))}
                </Select>
              </div>
            </CardContent>
          </Card>
        ))}
      </div>

      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Add Degree Programme"
        description="Assign which Faculty and Department this degree programme belongs to."
      >
        <form onSubmit={handleCreate} className="space-y-3">
          <FormField label="Programme Title" required>
            <Input
              value={title}
              onChange={(e) => setTitle(e.target.value)}
              placeholder="e.g. BSc (Hons) Cybersecurity"
            />
          </FormField>
          <div className="grid gap-3 sm:grid-cols-2">
            <FormField label="Code" required>
              <Input
                value={code}
                onChange={(e) => setCode(e.target.value)}
                placeholder="BSC-CYB"
              />
            </FormField>
            <FormField label="Level" required>
              <Select
                value={level}
                onChange={(e) => setLevel(e.target.value as AcademicDegreeLevel)}
              >
                <option value="DIPLOMA">Diploma</option>
                <option value="BACHELOR">Bachelor</option>
                <option value="MASTER">Master</option>
                <option value="DOCTORATE">Doctorate</option>
              </Select>
            </FormField>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <FormField label="Assign Faculty" required>
              <Select
                value={facultyId}
                onChange={(e) => setFacultyId(e.target.value)}
              >
                <option value="">Select faculty...</option>
                {faculties.map((f) => (
                  <option key={f.id} value={f.id}>
                    {f.name} ({f.code})
                  </option>
                ))}
              </Select>
            </FormField>
            <FormField label="Assign Department" required>
              <Select
                value={departmentId}
                onChange={(e) => setDepartmentId(e.target.value)}
              >
                <option value="">Select department...</option>
                {departments.map((d) => (
                  <option key={d.id} value={d.id}>
                    {d.name} ({d.code})
                  </option>
                ))}
              </Select>
            </FormField>
          </div>
          <div className="grid gap-3 sm:grid-cols-2">
            <FormField label="Duration (Years)">
              <Input
                type="number"
                min="1"
                max="8"
                value={durationYears}
                onChange={(e) => setDurationYears(e.target.value)}
              />
            </FormField>
            <FormField label="Credits">
              <Input
                type="number"
                min="30"
                max="240"
                value={credits}
                onChange={(e) => setCredits(e.target.value)}
              />
            </FormField>
          </div>
          <div className="flex justify-end gap-2 pt-2">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={() => setOpen(false)}
            >
              Cancel
            </Button>
            <Button type="submit" size="sm">
              Create Programme
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
