/**
 * Root layout component for the Next.js application
 * This wraps all pages and provides global providers and styling
 */
import type { Metadata } from "next";
import { Inter } from "next/font/google";
import React from "react";
import { Providers } from "@/components/providers";
import { AppLayout } from "@/components/layout";
import "@/index.css";

// Load Inter font with optimized settings
const inter = Inter({ 
  subsets: ["latin"],
  display: "swap",
  variable: "--font-inter",
});

// Metadata for SEO and social sharing
export const metadata: Metadata = {
  title: "Ashna AI - Intelligent Administration Platform",
  description: "Ashna AI is a next-generation AI administration platform for schools. Manage AI agents, users, and deploy intelligent learning assistants.",
  authors: [{ name: "Ashna AI" }],
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en" className={inter.variable}>
      <body className="font-sans antialiased">
        <Providers>
          <AppLayout>
            {children}
          </AppLayout>
        </Providers>
      </body>
    </html>
  );
}

