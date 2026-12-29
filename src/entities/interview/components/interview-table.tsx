"use client";

import { useState } from "react";
import { FileText, Paperclip, Trash2 } from "lucide-react";
import {
  Badge,
  Button,
  DataTable,
  FormField,
  Input,
  Modal,
  Select,
  StatusBadge,
  Textarea,
  type ColumnDef,
} from "@/src/shared/components";
import { formatDateTime } from "@/src/shared/utils";
import { useInterviews, useUpdateInterviewNotes } from "../hooks/use-interviews";
import type {
  Interview,
  InterviewResult,
  InterviewStatus,
} from "../types/interview.types";

export function InterviewTable() {
  const { data = [], isLoading } = useInterviews();
  const [selected, setSelected] = useState<Interview | null>(null);

  const columns: ColumnDef<Interview>[] = [
    {
      key: "candidate",
      header: "Candidate",
      cell: (i) => (
        <div>
          <p className="font-medium text-foreground">{i.candidateName}</p>
          <p className="text-xs text-muted-foreground">{i.vacancyTitle}</p>
        </div>
      ),
    },
    {
      key: "type",
      header: "Type",
      cell: (i) => <Badge variant="secondary">{i.interviewType}</Badge>,
    },
    {
      key: "date",
      header: "Scheduled",
      cell: (i) => (
        <span className="text-xs text-muted-foreground">
          {formatDateTime(i.scheduledAt)}
        </span>
      ),
    },
    {
      key: "docs",
      header: "Minutes & Docs",
      cell: (i) => (
        <span className="inline-flex items-center gap-1 text-xs text-muted-foreground">
          <Paperclip className="h-3.5 w-3.5" />
          {(i.documents?.length ?? 0)} file(s)
          {i.minutes ? " · Notes saved" : ""}
        </span>
      ),
    },
    {
      key: "result",
      header: "Result",
      cell: (i) => <StatusBadge status={i.result} />,
    },
    {
      key: "status",
      header: "Status",
      cell: (i) => <StatusBadge status={i.status} />,
    },
    {
      key: "actions",
      header: "Actions",
      cell: (i) => (
        <Button size="xs" variant="outline" onClick={() => setSelected(i)}>
          <FileText className="h-3.5 w-3.5" />
          Notes & Docs
        </Button>
      ),
    },
  ];

  return (
    <>
      <DataTable data={data} columns={columns} isLoading={isLoading} />
      {selected ? (
        <InterviewNotesModal
          key={selected.id}
          interview={selected}
          onClose={() => setSelected(null)}
        />
      ) : null}
    </>
  );
}

function InterviewNotesModal({
  interview,
  onClose,
}: {
  interview: Interview;
  onClose: () => void;
}) {
  const updateNotes = useUpdateInterviewNotes();
  const [minutes, setMinutes] = useState(interview.minutes ?? "");
  const [result, setResult] = useState<InterviewResult>(interview.result);
  const [status, setStatus] = useState<InterviewStatus>(interview.status);
  const [documents, setDocuments] = useState<string[]>(interview.documents ?? []);

  async function handleSave(e: React.FormEvent) {
    e.preventDefault();
    await updateNotes.mutateAsync({
      id: interview.id,
      patch: { minutes, result, status, documents },
    });
    onClose();
  }

  return (
    <Modal
      open
      onClose={onClose}
      title={`Interview Minutes & Docs — ${interview.candidateName}`}
      description={`${interview.vacancyTitle} · ${formatDateTime(interview.scheduledAt)}`}
      className="max-w-lg"
    >
      <form onSubmit={handleSave} className="space-y-3.5">
        <div className="grid gap-3 sm:grid-cols-2">
          <FormField label="Interview Status">
            <Select
              value={status}
              onChange={(e) => setStatus(e.target.value as InterviewStatus)}
            >
              <option value="SCHEDULED">Scheduled</option>
              <option value="COMPLETED">Completed</option>
              <option value="CANCELLED">Cancelled</option>
            </Select>
          </FormField>
          <FormField label="Outcome / Result">
            <Select
              value={result}
              onChange={(e) => setResult(e.target.value as InterviewResult)}
            >
              <option value="PENDING">Pending</option>
              <option value="PASSED">Passed</option>
              <option value="FAILED">Failed</option>
            </Select>
          </FormField>
        </div>

        <FormField label="Meeting Minutes / Notes">
          <Textarea
            rows={5}
            value={minutes}
            onChange={(e) => setMinutes(e.target.value)}
            placeholder="Record interview discussion summary, technical assessment notes, and hiring recommendation..."
          />
        </FormField>

        <FormField
          label="Attach Interview Documents (Mock)"
          hint="Stores file names in local storage until FastAPI file upload is connected."
        >
          <Input
            type="file"
            multiple
            onChange={(e) => {
              const files = Array.from(e.target.files ?? []).map((f) => f.name);
              if (files.length) {
                setDocuments((prev) => Array.from(new Set([...prev, ...files])));
              }
            }}
          />
        </FormField>

        {documents.length > 0 ? (
          <div className="space-y-1.5">
            {documents.map((doc) => (
              <div
                key={doc}
                className="flex items-center justify-between rounded border border-border bg-muted/30 px-2.5 py-1.5 text-xs"
              >
                <span className="inline-flex items-center gap-1.5 text-foreground">
                  <Paperclip className="h-3.5 w-3.5 text-muted-foreground" />
                  {doc}
                </span>
                <button
                  type="button"
                  onClick={() =>
                    setDocuments((prev) => prev.filter((d) => d !== doc))
                  }
                  className="text-muted-foreground hover:text-rose-600"
                >
                  <Trash2 className="h-3.5 w-3.5" />
                </button>
              </div>
            ))}
          </div>
        ) : null}

        <div className="flex justify-end gap-2 pt-2">
          <Button type="button" variant="outline" size="sm" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" size="sm" disabled={updateNotes.isPending}>
            {updateNotes.isPending ? "Saving..." : "Save Minutes & Docs"}
          </Button>
        </div>
      </form>
    </Modal>
  );
}
