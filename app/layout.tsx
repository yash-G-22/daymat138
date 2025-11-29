import type React from "react";
import type { Metadata, Viewport } from "next";
import { Analytics } from "@vercel/analytics/next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Weather AI Assistant | 天気AIアシスタント",
  description:
    "Get personalized health, skincare, outfit, and activity suggestions based on real-time weather data. Supports English and Japanese with voice input.",
  keywords: [
    "weather",
    "AI",
    "health",
    "skincare",
    "outfit",
    "sports",
    "assistant",
    "天気",
    "健康",
    "スキンケア",
    "服装",
  ],
  generator: "v0.app",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#0a0a0a" },
  ],
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
