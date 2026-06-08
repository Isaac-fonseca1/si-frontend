"use client";

import { useQuery, keepPreviousData } from "@tanstack/react-query";
import { queryKeys } from "@/shared/api/query-keys";
import { propertiesApi } from "../api/properties.api";
import type { PropertyFilters } from "../types";

export function useProperties(filters: PropertyFilters) {
  return useQuery({
    queryKey: queryKeys.properties(filters),
    queryFn: () => propertiesApi.list(filters),
    placeholderData: keepPreviousData, // evita "piscar" ao filtrar
  });
}
