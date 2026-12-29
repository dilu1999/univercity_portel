"use client";

import { useState } from "react";
import { CalendarPlus } from "lucide-react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { Button, FormField, Input, Modal, Select } from "@/src/shared/components";
import { UNI_1 } from "@/src/mocks";
import {
  InterviewTable,
  interviewSchema,
  useScheduleInterview,
  type InterviewFormValues,
} from "@/src/entities/interview";

export function InterviewSchedulingPanel() {
  const [open, setOpen] = useState(false);
  const scheduleInterview = useScheduleInterview();
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<InterviewFormValues>({
    resolver: zodResolver(interviewSchema),
    defaultValues: {
      candidateName: "",
      vacancyTitle: "",
      interviewType: "VIDEO",
      scheduledAt: "2027-01-05T10:00",
      interviewerName: "Daniel Foster",
    },
  });

  const onSubmit = async (values: InterviewFormValues) => {
    await scheduleInterview.mutateAsync({
      universityId: UNI_1,
      recruitmentId: "rec-00000001-0000-4000-8000-000000000001",
      ...values,
      scheduledAt: new Date(values.scheduledAt).toISOString(),
    });
    reset();
    setOpen(false);
  };

  return (
    <div className="space-y-4">
      <div className="flex justify-end">
        <Button onClick={() => setOpen(true)}>
          <CalendarPlus className="h-4 w-4" />
          Schedule Interview
        </Button>
      </div>
      <InterviewTable />
      <Modal
        open={open}
        onClose={() => setOpen(false)}
        title="Schedule Candidate Interview"
      >
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-3">
          <FormField label="Candidate Name" error={errors.candidateName?.message} required>
            <Input {...register("candidateName")} placeholder="Kavindu Bandara" />
          </FormField>
          <FormField label="Vacancy Title" error={errors.vacancyTitle?.message} required>
            <Input {...register("vacancyTitle")} placeholder="Frontend Engineering Intern" />
          </FormField>
          <FormField label="Interview Type" error={errors.interviewType?.message} required>
            <Select {...register("interviewType")}>
              <option value="VIDEO">Video</option>
              <option value="TECHNICAL">Technical</option>
              <option value="PHONE">Phone</option>
              <option value="ONSITE">Onsite</option>
            </Select>
          </FormField>
          <FormField label="Date & Time" error={errors.scheduledAt?.message} required>
            <Input type="datetime-local" {...register("scheduledAt")} />
          </FormField>
          <FormField label="Interviewer" error={errors.interviewerName?.message} required>
            <Input {...register("interviewerName")} />
          </FormField>
          <div className="flex justify-end gap-2 pt-2">
            <Button type="button" variant="outline" onClick={() => setOpen(false)}>
              Cancel
            </Button>
            <Button type="submit" disabled={scheduleInterview.isPending}>
              {scheduleInterview.isPending ? "Scheduling..." : "Confirm"}
            </Button>
          </div>
        </form>
      </Modal>
    </div>
  );
}
