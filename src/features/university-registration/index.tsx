"use client";

import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, Card, CardContent, CardHeader, CardTitle, FormField, Input } from "@/src/shared/components";
import {
  universitySchema,
  useCreateUniversity,
  type UniversityFormValues,
} from "@/src/entities/university";

export function UniversityRegistrationForm({ onSuccess }: { onSuccess?: () => void }) {
  const createUniversity = useCreateUniversity();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UniversityFormValues>({
    resolver: zodResolver(universitySchema),
    defaultValues: {
      name: "",
      code: "",
      registrationNumber: "",
      country: "Sri Lanka",
      city: "",
      website: "https://",
      contactEmail: "",
    },
  });

  const onSubmit = async (values: UniversityFormValues) => {
    await createUniversity.mutateAsync(values);
    reset();
    onSuccess?.();
  };

  return (
    <Card>
      <CardHeader>
        <CardTitle>Register University</CardTitle>
      </CardHeader>
      <CardContent>
        <form onSubmit={handleSubmit(onSubmit)} className="grid gap-4 sm:grid-cols-2">
          <FormField label="University Name" error={errors.name?.message} required>
            <Input {...register("name")} placeholder="e.g. Ruhuna Tech Institute" />
          </FormField>
          <FormField label="Code" error={errors.code?.message} required>
            <Input {...register("code")} placeholder="RTI" />
          </FormField>
          <FormField label="Registration Number" error={errors.registrationNumber?.message} required>
            <Input {...register("registrationNumber")} placeholder="HEI-2026-0301" />
          </FormField>
          <FormField label="Contact Email" error={errors.contactEmail?.message} required>
            <Input type="email" {...register("contactEmail")} placeholder="admin@rti.example.edu" />
          </FormField>
          <FormField label="City" error={errors.city?.message} required>
            <Input {...register("city")} placeholder="Matara" />
          </FormField>
          <FormField label="Website" error={errors.website?.message} required>
            <Input {...register("website")} placeholder="https://rti.example.edu" />
          </FormField>
          <div className="sm:col-span-2 flex justify-end">
            <Button type="submit" disabled={createUniversity.isPending}>
              {createUniversity.isPending ? "Submitting..." : "Submit Registration"}
            </Button>
          </div>
        </form>
      </CardContent>
    </Card>
  );
}
