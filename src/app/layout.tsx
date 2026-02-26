import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { Toaster } from "@/components/ui/toaster";
import { ThemeProvider } from "next-themes";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Nexus Design System - Enterprise-grade SaaS Design",
  description: "A comprehensive Design System for enterprise SaaS applications. Built with sci-fi aesthetics, glass morphism, and neon glow effects.",
  keywords: ["Design System", "Nexus", "SaaS", "Enterprise", "UI/UX", "React", "TypeScript", "Tailwind CSS", "shadcn/ui"],
  authors: [{ name: "Nexus Design Team" }],
  icons: {
    icon: "https://z-cdn.chatglm.cn/z-ai/static/logo.svg",
  },
  openGraph: {
    title: "Nexus Design System",
    description: "Enterprise-grade SaaS Design System with sci-fi aesthetics",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Nexus Design System",
    description: "Enterprise-grade SaaS Design System with sci-fi aesthetics",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased bg-background text-foreground`}
      >
        <ThemeProvider
          attribute="class"
          defaultTheme="dark"
          enableSystem
          disableTransitionOnChange
        >
          {children}
          <Toaster />
        </ThemeProvider>
      </body>
    </html>
  );
}
