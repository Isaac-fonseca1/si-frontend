"use client";

import { useQuery } from "@tanstack/react-query";
import { queryKeys } from "@/shared/api/query-keys";
import { analyticsApi } from "../api/analytics.api";

export function useAnalytics() {
  return useQuery({
    queryKey: queryKeys.analytics,
    queryFn: analyticsApi.dashboard,
  });
}
