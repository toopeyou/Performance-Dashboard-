import type { Metadata } from "next";
import Sidebar from "@/components/layout/Sidebar";
import Header from "@/components/layout/Header";
import "./globals.css";

export const metadata: Metadata = {
  title: "Performance Dashboard",
  description: "Dashboard with optimized loading performance",
};

export default function RootLayout({ children,}: Readonly<{ children: React.ReactNode;}>) {
  return (
    <html lang="en">
      <body className="bg-zinc-50 text-zinc-900 antialiased dark:bg-black dark:text-white">
        <Sidebar />
        <div className="ml-64 min-h-screen">
          <Header />
          <main id="main-content" className="p-8">
            {children}
          </main>
        </div>
      </body>
    </html>
  );
}
