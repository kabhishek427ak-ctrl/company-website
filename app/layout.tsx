
import type { Metadata } from "next";
import "./globals.css";
import { Suspense } from "react";

import Navbar from "@/components/Navbar";
import Footer from "@/components/Footer";
import ThemeProvider from "@/components/ThemeProvider";

export const metadata: Metadata = {
  title: "Company Website",
  description: "Our company website",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="min-h-screen flex flex-col">
        <ThemeProvider>
          <Suspense
            fallback={
              <div className="h-20 border-b border-gray-200 bg-white dark:border-gray-800 dark:bg-gray-900" />
            }
          >
            <Navbar />
          </Suspense>

          <main className="flex-1">
            {children}
          </main>

          <Footer />
        </ThemeProvider>
      </body>
    </html>
  );
}
