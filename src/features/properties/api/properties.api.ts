import { http, qs } from "@/shared/api/http";
import type { Property, PropertyFilters } from "../types";

export const propertiesApi = {
  list: (filters?: PropertyFilters) =>
    http<Property[]>(
      `/properties${qs({
        q: filters?.q,
        type: filters?.type || undefined,
        purpose: filters?.purpose || undefined,
        maxPrice: filters?.maxPrice || undefined,
      })}`,
    ),
};
