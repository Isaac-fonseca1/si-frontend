import { http, qs } from "@/shared/api/http";
import type { Property, PropertyFilters, PropertyInput } from "../types";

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
  create: (data: PropertyInput) =>
    http<Property>("/properties", {
      method: "POST",
      body: JSON.stringify(data),
    }),
  update: (id: string, data: PropertyInput) =>
    http<Property>(`/properties/${id}`, {
      method: "PATCH",
      body: JSON.stringify(data),
    }),
  remove: (id: string) =>
    http<{ deleted: boolean }>(`/properties/${id}`, { method: "DELETE" }),
};
