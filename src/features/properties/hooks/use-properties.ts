"use client";

import {
  useQuery,
  useMutation,
  useQueryClient,
  keepPreviousData,
} from "@tanstack/react-query";
import { queryKeys } from "@/shared/api/query-keys";
import { toast, toastError } from "@/shared/lib/notify";
import { propertiesApi } from "../api/properties.api";
import type { PropertyFilters, PropertyInput } from "../types";

export function useProperties(filters: PropertyFilters) {
  return useQuery({
    queryKey: queryKeys.properties(filters),
    queryFn: () => propertiesApi.list(filters),
    placeholderData: keepPreviousData, // evita "piscar" ao filtrar
  });
}

function useInvalidate() {
  const qc = useQueryClient();
  return () => qc.invalidateQueries({ queryKey: ["properties"] });
}

export function useCreateProperty() {
  const invalidate = useInvalidate();
  return useMutation({
    mutationFn: (data: PropertyInput) => propertiesApi.create(data),
    onSuccess: () => {
      invalidate();
      toast.success("Imóvel cadastrado");
    },
    onError: (e) => toastError(e, "Não foi possível cadastrar o imóvel."),
  });
}

export function useUpdateProperty() {
  const invalidate = useInvalidate();
  return useMutation({
    mutationFn: ({ id, data }: { id: string; data: PropertyInput }) =>
      propertiesApi.update(id, data),
    onSuccess: () => {
      invalidate();
      toast.success("Imóvel atualizado");
    },
    onError: (e) => toastError(e, "Não foi possível salvar o imóvel."),
  });
}

export function useDeleteProperty() {
  const invalidate = useInvalidate();
  return useMutation({
    mutationFn: (id: string) => propertiesApi.remove(id),
    onSuccess: () => {
      invalidate();
      toast.success("Imóvel excluído");
    },
    onError: (e) => toastError(e, "Não foi possível excluir o imóvel."),
  });
}
