import { http } from "@/shared/api/http";
import type { AnalyticsData } from "../types";

export const analyticsApi = {
  dashboard: () => http<AnalyticsData>("/analytics"),
};
