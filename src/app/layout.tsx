import type { Metadata } from "next";
import { Geist_Mono } from "next/font/google";

import { lufga } from "@/lib/fonts/lufga";
import { Toaster } from "@/components/ui/sonner";

import "./globals.css";

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "domogo",
  description: "Operations platform",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="nl" className={`${lufga.variable} ${geistMono.variable} h-full`}>
      <body className="flex min-h-full flex-col font-sans">
        {children}
        <Toaster richColors position="top-center" />
      </body>
    </html>
  );
}
