"use client";

import { useState } from "react";
import { Save, X } from "lucide-react";
import { Button } from "@/src/shared/components/ui";
import type {
  CreateUniversityInput,
  University,
} from "../types/university.types";

interface Props {
  open: boolean;
  university?: University | null;
  onClose: () => void;
  onSubmit: (data: CreateUniversityInput) => Promise<void>;
}

const emptyForm: CreateUniversityInput = {
  name: "",
  shortName: "",
  email: "",
  phone: "",
  website: "",
  address: "",
  city: "",
  country: "Sri Lanka",
  establishedYear: null,
  description: "",
};

const inputClass =
  "mt-1.5 h-9 w-full rounded-md border border-input bg-card px-3 text-[13px] text-foreground outline-none transition focus:border-ring focus:ring-2 focus:ring-ring/20";

const labelClass = "text-xs font-medium text-foreground";

export function UniversityFormDialog({
  open,
  university,
  onClose,
  onSubmit,
}: Props) {
  if (!open) return null;

  return (
    <UniversityFormContent
      key={university?.id ?? "new-university"}
      university={university}
      onClose={onClose}
      onSubmit={onSubmit}
    />
  );
}

function UniversityFormContent({
  university,
  onClose,
  onSubmit,
}: Omit<Props, "open">) {
  const [form, setForm] = useState<CreateUniversityInput>(() =>
    university
      ? {
          name: university.name,
          shortName: university.shortName,
          email: university.email,
          phone: university.phone,
          website: university.website,
          address: university.address,
          city: university.city,
          country: university.country,
          establishedYear: university.establishedYear,
          description: university.description,
        }
      : emptyForm,
  );
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const setField = <K extends keyof CreateUniversityInput>(
    key: K,
    value: CreateUniversityInput[K],
  ) => {
    setForm((current) => ({ ...current, [key]: value }));
  };

  async function handleSubmit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError("");

    if (!form.name.trim() || !form.shortName.trim()) {
      setError("University name and short name are required.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email)) {
      setError("Enter a valid official email address.");
      return;
    }

    if (
      form.establishedYear !== null &&
      (form.establishedYear < 1800 ||
        form.establishedYear > new Date().getFullYear())
    ) {
      setError("Enter a valid established year.");
      return;
    }

    try {
      setSaving(true);
      await onSubmit({
        ...form,
        name: form.name.trim(),
        shortName: form.shortName.trim().toUpperCase(),
        email: form.email.trim().toLowerCase(),
      });
      onClose();
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to save university.",
      );
    } finally {
      setSaving(false);
    }
  }

  return (
    <div
      className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/40 p-3 backdrop-blur-[1px]"
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !saving) onClose();
      }}
    >
      <section
        role="dialog"
        aria-modal="true"
        aria-labelledby="university-form-title"
        className="max-h-[92vh] w-full max-w-2xl overflow-y-auto rounded-lg border border-border bg-card shadow-xl"
      >
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-border bg-card px-5 py-4">
          <div>
            <h2
              id="university-form-title"
              className="text-[15px] font-semibold text-foreground"
            >
              {university ? "Edit University" : "Register University"}
            </h2>
            <p className="mt-0.5 text-xs text-muted-foreground">
              Enter the institution&apos;s official information.
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            disabled={saving}
            aria-label="Close dialog"
            className="rounded-md p-1.5 text-muted-foreground hover:bg-muted hover:text-foreground"
          >
            <X size={16} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-5 p-5">
          <div>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Institution details
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className={labelClass}>
                University name *
                <input
                  required
                  maxLength={160}
                  value={form.name}
                  onChange={(e) => setField("name", e.target.value)}
                  className={inputClass}
                  placeholder="University of Colombo"
                />
              </label>
              <label className={labelClass}>
                Short name *
                <input
                  required
                  maxLength={20}
                  value={form.shortName}
                  onChange={(e) => setField("shortName", e.target.value)}
                  className={inputClass}
                  placeholder="UOC"
                />
              </label>
              <label className={labelClass}>
                Official email *
                <input
                  required
                  type="email"
                  maxLength={254}
                  value={form.email}
                  onChange={(e) => setField("email", e.target.value)}
                  className={inputClass}
                  placeholder="info@university.lk"
                />
              </label>
              <label className={labelClass}>
                Contact number
                <input
                  maxLength={30}
                  value={form.phone}
                  onChange={(e) => setField("phone", e.target.value)}
                  className={inputClass}
                  placeholder="+94 11 000 0000"
                />
              </label>
              <label className={labelClass}>
                Website
                <input
                  type="url"
                  maxLength={255}
                  value={form.website}
                  onChange={(e) => setField("website", e.target.value)}
                  className={inputClass}
                  placeholder="https://university.lk"
                />
              </label>
              <label className={labelClass}>
                Established year
                <input
                  type="number"
                  min={1800}
                  max={new Date().getFullYear()}
                  value={form.establishedYear ?? ""}
                  onChange={(e) =>
                    setField(
                      "establishedYear",
                      e.target.value ? Number(e.target.value) : null,
                    )
                  }
                  className={inputClass}
                  placeholder="1921"
                />
              </label>
            </div>
          </div>

          <div>
            <p className="mb-3 text-[11px] font-semibold uppercase tracking-wider text-muted-foreground">
              Location
            </p>
            <div className="grid gap-4 sm:grid-cols-2">
              <label className={labelClass}>
                Address
                <input
                  maxLength={255}
                  value={form.address}
                  onChange={(e) => setField("address", e.target.value)}
                  className={inputClass}
                  placeholder="Street address"
                />
              </label>
              <label className={labelClass}>
                City
                <input
                  maxLength={100}
                  value={form.city}
                  onChange={(e) => setField("city", e.target.value)}
                  className={inputClass}
                  placeholder="Colombo"
                />
              </label>
              <label className={labelClass}>
                Country
                <input
                  maxLength={100}
                  value={form.country}
                  onChange={(e) => setField("country", e.target.value)}
                  className={inputClass}
                />
              </label>
            </div>
          </div>

          <label className={`${labelClass} block`}>
            Description
            <textarea
              maxLength={1000}
              rows={3}
              value={form.description}
              onChange={(e) => setField("description", e.target.value)}
              className="mt-1.5 w-full resize-y rounded-md border border-input bg-card px-3 py-2 text-[13px] text-foreground outline-none focus:border-ring focus:ring-2 focus:ring-ring/20"
              placeholder="Brief institution description..."
            />
          </label>

          {error ? (
            <p
              role="alert"
              className="rounded-md border border-rose-200 bg-rose-50 px-3 py-2 text-xs text-rose-700"
            >
              {error}
            </p>
          ) : null}

          <div className="flex justify-end gap-2 border-t border-border pt-4">
            <Button
              type="button"
              variant="outline"
              size="sm"
              onClick={onClose}
              disabled={saving}
            >
              Cancel
            </Button>
            <Button type="submit" size="sm" disabled={saving}>
              <Save size={14} />
              {saving
                ? "Saving..."
                : university
                  ? "Save Changes"
                  : "Register University"}
            </Button>
          </div>
        </form>
      </section>
    </div>
  );
}
