export interface AnalyticsKpis {
  totalLeads: number;
  won: number;
  lost: number;
  open: number;
  conversionRate: number;
  wonValue: number;
  weightedValue: number;
  pendingTasks: number;
  overdueTasks: number;
}

export interface FunnelStage {
  name: string;
  color: string;
  position: number;
  count: number;
  value: number;
}

export interface SourceDatum {
  source: string;
  count: number;
}

export interface TimelinePoint {
  key: string;
  label: string;
  created: number;
  wonValue: number;
}

export interface AnalyticsData {
  kpis: AnalyticsKpis;
  funnel: FunnelStage[];
  sources: SourceDatum[];
  timeline: TimelinePoint[];
}
