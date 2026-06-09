"use client";

import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/shared/api/query-keys";
import { leadsApi } from "../api/leads.api";

export function useLeadEvents(leadId?: string) {
  return useQuery({
    queryKey: queryKeys.leadEvents(leadId ?? ""),
    queryFn: () => leadsApi.events(leadId!),
    enabled: !!leadId,
  });
}

export function useRecommendations(leadId?: string) {
  return useQuery({
    queryKey: queryKeys.recommendations(leadId ?? ""),
    queryFn: () => leadsApi.recommendations(leadId!),
    enabled: !!leadId,
  });
}
