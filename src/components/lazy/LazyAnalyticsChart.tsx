
"use client";

import { lazy, Suspense } from "react";
import ChartSkeleton from "@/components/layout/ChartSkeleton";
import ErrorBoundary from "@/components/ui/ErrorBoundary";

const AnalyticsChart = lazy(
  () => import("@/features/analytics/AnalyticsChart")
);

export default function LazyAnalyticsChart() {
  return (
    <ErrorBoundary>
      <Suspense fallback={<ChartSkeleton />}>
        <AnalyticsChart />
      </Suspense>
    </ErrorBoundary>
  );
}
