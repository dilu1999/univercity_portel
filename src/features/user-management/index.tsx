"use client";

import { useState } from "react";
import { UserPlus } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, FormField, Input, Modal, Select } from "@/src/shared/components";
import {
  UserTable,
  useCreateUser,
  userSchema,
  type UserFormValues,
} from "@/src/entities/user";

export function UserManagementPanel({ universityId }: { universityId?: string }) {
  const [open, setOpen] = useState(false);
  const createUser = useCreateUser();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<UserFormValues>({
    resolver: zodResolver(userSchema),
    defaultValues: {
      fullName: "",
      email: "",
      role: "UNIVERSITY_COORDINATOR",
      universityId: universityId ?? null,
    },
  });

  const onSubmit = async (values: UserFormValues) => {
    await createUser.mutateAsync(values);
    reset();
    setOpen(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button onClick={() => setOpen(true)}>
          <UserPlus className="h-4 w-4" />
          Invite User
        </Button>
      </div>
      <UserTable universityId={universityId} />
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Invite Platform User"
        description="Assign an RBAC role. Final authorization is enforced server-side."
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
          <FormField label="Full Name" error={errors.fullName?.message} required>
            <Input {...register("fullName")} placeholder="e.g. Kamal Perera" />
          </FormField>
          <FormField label="Email" error={errors.email?.message} required>
            <Input type="email" {...register("email")} placeholder="user@example.edu" />
          </FormField>
          <FormField label="Role" error={errors.role?.message} required>
            <Select {...register("role")}>
              <option value="PLATFORM_ADMIN">Platform Admin</option>
              <option value="UNIVERSITY_ADMIN">University Admin</option>
              <option value="UNIVERSITY_COORDINATOR">Career Coordinator</option>
              <option value="FACULTY_ADVISOR">Faculty Advisor</option>
              <option value="COMPANY_HR">Company HR</option>
            </Select>
          </FormField>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={createUser.isPending}>
              {createUser.isPending ? "Inviting..." : "Send Invite"}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
