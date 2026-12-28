"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { universityApi } from "../services/university-api";
import type {
  CreateUniversityInput,
  University,
  UniversityFilters,
  UniversityStats,
  UniversityStatus,
} from "../types/university.types";

const defaultFilters: UniversityFilters = {
  search: "",
  status: "all",
  verification: "all",
};

export function useUniversities() {
  const [universities, setUniversities] = useState<University[]>([]);
  const [filters, setFilters] = useState<UniversityFilters>(defaultFilters);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  const refresh = useCallback(async () => {
    try {
      setError(null);
      const data = await universityApi.getAll();
      setUniversities(data);
    } catch (err) {
      setError(
        err instanceof Error ? err.message : "Unable to load universities.",
      );
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    let cancelled = false;
    universityApi
      .getAll()
      .then((data) => {
        if (!cancelled) {
          setError(null);
          setUniversities(data);
        }
      })
      .catch((err) => {
        if (!cancelled) {
          setError(
            err instanceof Error ? err.message : "Unable to load universities.",
          );
        }
      })
      .finally(() => {
        if (!cancelled) {
          setLoading(false);
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const filteredUniversities = useMemo(() => {
    const query = filters.search.trim().toLowerCase();

    return universities.filter((university) => {
      const matchesSearch =
        !query ||
        [
          university.name,
          university.shortName,
          university.email,
          university.universityId,
          university.city,
        ].some((value) => value.toLowerCase().includes(query));

      const matchesStatus =
        filters.status === "all" || university.status === filters.status;

      const matchesVerification =
        filters.verification === "all" ||
        university.verificationStatus === filters.verification;

      return matchesSearch && matchesStatus && matchesVerification;
    });
  }, [universities, filters]);

  const stats: UniversityStats = useMemo(
    () => ({
      total: universities.length,
      active: universities.filter((item) => item.status === "active").length,
      pending: universities.filter((item) => item.status === "pending").length,
      suspended: universities.filter((item) => item.status === "suspended")
        .length,
    }),
    [universities],
  );

  const create = async (input: CreateUniversityInput) => {
    const result = await universityApi.create(input);
    await refresh();
    return result;
  };

  const update = async (id: string, input: CreateUniversityInput) => {
    const result = await universityApi.update(id, input);
    await refresh();
    return result;
  };

  const updateStatus = async (id: string, status: UniversityStatus) => {
    const result = await universityApi.updateStatus(id, status);
    await refresh();
    return result;
  };

  const remove = async (id: string) => {
    await universityApi.delete(id);
    await refresh();
  };

  return {
    universities: filteredUniversities,
    allUniversities: universities,
    filters,
    setFilters,
    stats,
    loading,
    error,
    refresh,
    create,
    update,
    updateStatus,
    remove,
  };
}
