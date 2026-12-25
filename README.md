Performance Dashboard — Code Splitting & Lazy Loading

A modern multi-page React application built with Next.js, React, TypeScript, and Tailwind CSS.

This project demonstrates code splitting, lazy loading, loading fallbacks, error handling, and proactive component preloading to improve application loading performance.

Features
Code Splitting: Separates application code into independently loadable JavaScript chunks.
Dynamic Imports: Uses dynamic imports to load components on demand.
React.lazy: Loads the Analytics Chart component asynchronously.
React Suspense: Displays a fallback UI while the lazy component is loading.
Loading Skeleton: Provides a skeleton placeholder that resembles the chart layout.
Error Boundary: Catches rendering and lazy-loading errors and provides a recovery option.
Preloading: Starts loading the Analytics Chart when users hover over or focus on the Analytics navigation link.
Route-based Splitting: Uses Next.js App Router and its automatic route-level code splitting.
Bundle Analysis: Includes a configured bundle analyzer for examining JavaScript bundles.
Technologies
Next.js 16
React 19
TypeScript
Tailwind CSS 4
Webpack / Turbopack
@next/bundle-analyzer
Lucide React
Project Structure
text
src/
├── app/
│   ├── analytics/
│   │   └── page.tsx
│   ├── media/
│   │   └── page.tsx
│   ├── reports/
│   │   └── page.tsx
│   ├── settings/
│   │   └── page.tsx
│   ├── layout.tsx
│   └── page.tsx
│
├── components/
│   ├── dashboards/
│   │   └── StatCard.tsx
│   ├── layout/
│   │   ├── ChartSkeleton.tsx
│   │   ├── Header.tsx
│   │   └── Sidebar.tsx
│   ├── lazy/
│   │   └── LazyAnalyticsChart.tsx
│   └── ui/
│       └── ErrorBoundary.tsx
│
├── features/
│   └── analytics/
│       └── AnalyticsChart.tsx
│
└── lib/
    └── preload.ts

Code Splitting Implementation

The Analytics Chart is loaded using React.lazy() and a dynamic import.

tsx
const AnalyticsChart = lazy(
  () => import("@/features/analytics/AnalyticsChart")
);


The component is rendered inside React Suspense:

tsx
<Suspense fallback={<ChartSkeleton />}>
  <AnalyticsChart />
</Suspense>


This allows the chart to be loaded asynchronously rather than being statically imported by the Analytics page.

Loading Fallback

A custom ChartSkeleton component is displayed while the Analytics Chart is loading.

The skeleton provides a placeholder that matches the approximate dimensions and layout of the chart, helping reduce visual layout shifts.

Error Handling

An Error Boundary wraps the lazy component and catches rendering errors.

If loading or rendering fails, the user receives an error message and can reload the application.

Preloading

The Analytics Chart can be preloaded when the user interacts with the Analytics navigation link.

tsx
export const preloadAnalyticsChart = () =>
  import("@/features/analytics/AnalyticsChart");


The preload function is triggered on:

Mouse hover.
Keyboard focus.

This can reduce the perceived loading time when navigating to Analytics.

Route-based Code Splitting

The application uses Next.js App Router with separate routes:

/ — Dashboard
/analytics — Analytics
/reports — Reports
/media — Media Library
/settings — Settings

Next.js automatically handles route-level code splitting.

Bundle Analysis

The project includes @next/bundle-analyzer.

To generate Webpack bundle reports on Windows PowerShell:

powershell
$env:ANALYZE="true"
npm run build -- --webpack


Generated reports are saved in:

text
.next/analyze/
├── client.html
├── edge.html
└── nodejs.html


Note: The installed Webpack Bundle Analyzer does not generate reports when using Turbopack. Use the Webpack build command above for this analyzer.

Before and After Comparison

A controlled comparison was performed between two implementations:

Feature	Before	After
Static Analytics Chart import	Yes	No
React.lazy	No	Yes
Dynamic import from LazyAnalyticsChart	No	Yes
Suspense fallback	No	Yes
Chart preloading	No	Yes
Separate lazy chunk	No	Yes

The AFTER build generated a separate JavaScript chunk for the Analytics Chart:

text
923.90934b1059c36e3f.js


Reported file size: 1,702 bytes.

The chunk was also registered in Next.js react-loadable-manifest.json.

The BEFORE build, with both lazy loading and preloading disabled, no longer contained the Analytics Chart dynamic import in the manifest.

A complete numerical comparison of initial bundle sizes and Lighthouse performance has not yet been established.

Installation

Clone the repository:

bash
git clone <repository-url>
cd performance-dashboard


Install dependencies:

bash
npm install


Start the development server:

bash
npm run dev


Open:

text
http://localhost:3000

Production Build

Build the application:

bash
npm run build


Start the production server:

bash
npm run start

Learning Objectives

This project demonstrates:

Implementing dynamic imports.
Using React.lazy and Suspense.
Creating custom loading fallback interfaces.
Handling errors during asynchronous component loading.
Preloading components based on user intent.
Understanding route-based code splitting.
Analyzing JavaScript bundles using a bundle analyzer.
Conclusion

The project demonstrates the practical implementation of code splitting and lazy loading in a multi-page React application using Next.js.

The Analytics Chart is loaded on demand, a custom skeleton is displayed during loading, errors are handled through an Error Boundary, and preloading improves navigation responsiveness.

The implementation uses the standard Next.js build system without introducing external chunking tools or custom bundler configurations.