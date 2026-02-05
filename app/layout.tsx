import { Outfit } from "next/font/google";
import "./globals.css";
import { Toaster } from 'sonner'
import AppProvider from '@/components/providers/app-provider'

const outfit = Outfit({
  variable: "--font-outfit",
  subsets: ["latin"],
  weight: ['300', '400', '500', '600', '700'],
});

import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "Quản lý quán ăn",
  description: "Dự án quản lý quán ăn Fullstack chuyên nghiệp",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${outfit.variable} antialiased font-sans tracking-tight font-light`}
      >
        <AppProvider>
          <Toaster position="top-right" richColors closeButton />
          {children}
        </AppProvider>
      </body>
    </html>
  );
}
