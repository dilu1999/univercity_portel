"use client";

import { useState } from "react";
import {
  UniversityDetailsDialog,
  UniversityFormDialog,
  UniversityTable,
  useUniversities,
  type University,
} from "@/src/entities/university";

export function UniversityVerificationQueue() {
  const { universities, loading, update, updateStatus, remove } =
    useUniversities();
  const [editing, setEditing] = useState<University | null>(null);
  const [viewing, setViewing] = useState<University | null>(null);

  return (
    <>
      <UniversityTable
        universities={universities}
        loading={loading}
        onView={setViewing}
        onEdit={setEditing}
        onStatusChange={(u, status) => void updateStatus(u.id, status)}
        onDelete={(u) => void remove(u.id)}
      />
      <UniversityFormDialog
        open={Boolean(editing)}
        university={editing}
        onClose={() => setEditing(null)}
        onSubmit={async (data) => {
          if (editing) await update(editing.id, data);
        }}
      />
      <UniversityDetailsDialog
        university={viewing}
        onClose={() => setViewing(null)}
      />
    </>
  );
}
