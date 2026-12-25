"use client";

import { useForm, type Resolver } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, FormField, Input } from "@/src/shared/components";
import { UNI_1 } from "@/src/mocks";
import { studentSchema, type StudentFormValues } from "../schemas/student.schema";
import { useCreateStudent } from "../hooks/use-students";

export function StudentForm({ onSuccess }: { onSuccess?: () => void }) {
  const createStudent = useCreateStudent();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<StudentFormValues>({
    resolver: zodResolver(studentSchema) as Resolver<StudentFormValues>,
    defaultValues: {
      universityId: UNI_1,
      facultyId: "fac-00000001-0000-4000-8000-000000000001",
      departmentId: "dep-00000001-0000-4000-8000-000000000001",
      degreeProgrammeId: "deg-00000001-0000-4000-8000-000000000001",
      studentNumber: "",
      fullName: "",
      email: "",
      gpa: 3.5,
      graduationYear: 2027,
    },
  });

  const onSubmit = async (values: StudentFormValues) => {
    await createStudent.mutateAsync(values);
    reset();
    onSuccess?.();
  };

  return (
    <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 sm:grid-cols-2">
      <FormField
        label="Full Name"
        htmlFor="fullName"
        required
        error={errors.fullName?.message}
      >
        <Input id="fullName" placeholder="e.g. Nethmi Perera" {...register("fullName")} />
      </FormField>
      <FormField
        label="Student Number"
        htmlFor="studentNumber"
        required
        error={errors.studentNumber?.message}
      >
        <Input id="studentNumber" placeholder="CIT-2024-0812" {...register("studentNumber")} />
      </FormField>
      <FormField
        label="University Email"
        htmlFor="email"
        required
        error={errors.email?.message}
      >
        <Input id="email" type="email" placeholder="student@example.edu" {...register("email")} />
      </FormField>
      <FormField label="GPA" htmlFor="gpa" required error={errors.gpa?.message}>
        <Input id="gpa" type="number" step="0.01" min="0" max="4" {...register("gpa")} />
      </FormField>
      <FormField
        label="Graduation Year"
        htmlFor="graduationYear"
        required
        error={errors.graduationYear?.message}
      >
        <Input id="graduationYear" type="number" {...register("graduationYear")} />
      </FormField>
      <div className="flex items-end">
        <Button type="submit" disabled={createStudent.isPending}>
          {createStudent.isPending ? "Saving..." : "Register Student"}
        </Button>
      </div>
    </form>
  );
}
