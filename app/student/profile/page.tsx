"use client";

import { useState } from "react";
import { CheckCircle2, Pencil } from "lucide-react";
import {
  Button,
  FormField,
  Input,
  Modal,
  PageHeader,
} from "@/src/shared/components";
import {
  StudentProfile,
  useStudent,
  useUpdateStudent,
  type Student,
} from "@/src/entities/student";
import { WeeklyFeedbackPanel } from "@/src/features/weekly-feedback";

const DEMO_STUDENT_ID = "stu-00000001-0000-4000-8000-000000000001";

export default function StudentProfilePage() {
  const { data: student } = useStudent(DEMO_STUDENT_ID);
  const [editOpen, setEditOpen] = useState(false);
  const [savedNotice, setSavedNotice] = useState(false);

  return (
    <div className="space-y-6">
      <PageHeader
        title="My Profile"
        description="Personal summary, university verification badge, and career overview."
        actions={
          student ? (
            <Button size="sm" onClick={() => setEditOpen(true)}>
              <Pencil className="h-3.5 w-3.5" />
              Edit Profile
            </Button>
          ) : null
        }
      />

      {savedNotice ? (
        <div className="flex items-center justify-between gap-3 rounded-md border border-emerald-200 bg-emerald-50 px-4 py-2.5 text-xs text-emerald-800">
          <div className="flex items-center gap-2">
            <CheckCircle2 className="h-4 w-4 shrink-0" />
            <span>Profile updated successfully.</span>
          </div>
          <button
            type="button"
            onClick={() => setSavedNotice(false)}
            className="font-medium hover:underline"
          >
            Dismiss
          </button>
        </div>
      ) : null}

      {student ? <StudentProfile student={student} /> : null}
      <WeeklyFeedbackPanel studentId={DEMO_STUDENT_ID} />

      {editOpen && student ? (
        <EditStudentProfileModal
          key={student.updatedAt}
          student={student}
          onClose={() => setEditOpen(false)}
          onSaved={() => {
            setEditOpen(false);
            setSavedNotice(true);
          }}
        />
      ) : null}
    </div>
  );
}

function EditStudentProfileModal({
  student,
  onClose,
  onSaved,
}: {
  student: Student;
  onClose: () => void;
  onSaved: () => void;
}) {
  const updateStudent = useUpdateStudent();
  const [fullName, setFullName] = useState(student.fullName);
  const [email, setEmail] = useState(student.email);
  const [gpa, setGpa] = useState(String(student.gpa));
  const [graduationYear, setGraduationYear] = useState(
    String(student.graduationYear),
  );
  const [skillsText, setSkillsText] = useState(student.skills.join(", "));
  const [rolesText, setRolesText] = useState(
    student.careerPreferences.roles.join(", "),
  );
  const [locationsText, setLocationsText] = useState(
    student.careerPreferences.locations.join(", "),
  );
  const [error, setError] = useState("");

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setError("");

    const parsedGpa = Number(gpa);
    const parsedYear = Number(graduationYear);

    if (!fullName.trim()) {
      setError("Full name is required.");
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Enter a valid email address.");
      return;
    }
    if (Number.isNaN(parsedGpa) || parsedGpa < 0 || parsedGpa > 4) {
      setError("GPA must be between 0.00 and 4.00.");
      return;
    }
    if (Number.isNaN(parsedYear) || parsedYear < 2020 || parsedYear > 2035) {
      setError("Enter a valid graduation year.");
      return;
    }

    const toList = (value: string) =>
      value
        .split(",")
        .map((item) => item.trim())
        .filter(Boolean);

    await updateStudent.mutateAsync({
      id: student.id,
      input: {
        fullName: fullName.trim(),
        email: email.trim().toLowerCase(),
        gpa: parsedGpa,
        graduationYear: parsedYear,
        skills: toList(skillsText),
        careerPreferences: {
          ...student.careerPreferences,
          roles: toList(rolesText),
          locations: toList(locationsText),
        },
      },
    });
    onSaved();
  }

  return (
    <Modal
      open
      onClose={onClose}
      title="Edit My Profile"
      description="Update your personal details, skills, and career preferences."
      className="max-w-xl"
    >
      <form onSubmit={handleSubmit} className="grid gap-3.5 sm:grid-cols-2">
        <FormField label="Full Name" required>
          <Input
            value={fullName}
            onChange={(e) => setFullName(e.target.value)}
          />
        </FormField>
        <FormField label="Email" required>
          <Input
            type="email"
            value={email}
            onChange={(e) => setEmail(e.target.value)}
          />
        </FormField>
        <FormField label="Cumulative GPA (0–4.0)" required>
          <Input
            type="number"
            step="0.01"
            min="0"
            max="4"
            value={gpa}
            onChange={(e) => setGpa(e.target.value)}
          />
        </FormField>
        <FormField label="Graduation Year" required>
          <Input
            type="number"
            min="2020"
            max="2035"
            value={graduationYear}
            onChange={(e) => setGraduationYear(e.target.value)}
          />
        </FormField>
        <FormField
          label="Core Skills (comma-separated)"
          className="sm:col-span-2"
        >
          <Input
            value={skillsText}
            onChange={(e) => setSkillsText(e.target.value)}
            placeholder="TypeScript, Next.js, PostgreSQL, Docker"
          />
        </FormField>
        <FormField
          label="Preferred Roles (comma-separated)"
          className="sm:col-span-2"
        >
          <Input
            value={rolesText}
            onChange={(e) => setRolesText(e.target.value)}
            placeholder="Frontend Engineer, Full-Stack Developer"
          />
        </FormField>
        <FormField
          label="Preferred Locations (comma-separated)"
          className="sm:col-span-2"
        >
          <Input
            value={locationsText}
            onChange={(e) => setLocationsText(e.target.value)}
            placeholder="Colombo, Remote"
          />
        </FormField>

        {error ? (
          <p
            role="alert"
            className="sm:col-span-2 rounded-md border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700"
          >
            {error}
          </p>
        ) : null}

        <div className="sm:col-span-2 flex justify-end gap-2 pt-2">
          <Button
            type="button"
            variant="outline"
            size="sm"
            onClick={onClose}
            disabled={updateStudent.isPending}
          >
            Cancel
          </Button>
          <Button type="submit" size="sm" disabled={updateStudent.isPending}>
            {updateStudent.isPending ? "Saving..." : "Save Changes"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
