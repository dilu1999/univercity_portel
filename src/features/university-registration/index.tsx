"use client";

import { useState } from "react";
import { Plus } from "lucide-react";
import { Button, Card, CardContent, CardHeader, CardTitle } from "@/src/shared/components";
import {
  UniversityFormDialog,
  universityApi,
} from "@/src/entities/university";

export function UniversityRegistrationForm({
  onSuccess,
}: {
  onSuccess?: () => void;
}) {
  const [open, setOpen] = useState(false);

  return (
    <Card>
      <CardHeader className="flex flex-row items-center justify-between">
        <div>
          <CardTitle>Register University</CardTitle>
          <p className="mt-0.5 text-xs text-muted-foreground">
            Submit a new university registration for Platform Admin review.
          </p>
        </div>
        <Button size="sm" onClick={() => setOpen(true)}>
          <Plus size={14} />
          New Registration
        </Button>
      </CardHeader>
      <CardContent>
        <UniversityFormDialog
          open={open}
          onClose={() => setOpen(false)}
          onSubmit={async (data) => {
            await universityApi.create(data);
            onSuccess?.();
          }}
        />
      </CardContent>
    </Card>
  );
}
