import "./globals.css";
import { RootProvider } from "fumadocs-ui/provider/next";
import type { ReactNode } from "react";
import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import { DocsLayoutWrapper } from "./docs-layout-wrapper";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: {
    default: "Nokuva Docs",
    template: "%s | Nokuva Docs",
  },
  description:
    "Documentation for Nokuva — AI-powered design tool that turns ideas into production-ready UI",
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en" className="dark" data-theme="dark" suppressHydrationWarning>
      <body
        className={`${geistSans.variable} ${geistMono.variable} flex flex-col min-h-screen bg-background text-foreground`}
        style={{ letterSpacing: "-0.01em" }}
      >
        <RootProvider theme={{ enabled: false }}>
          <DocsLayoutWrapper>{children}</DocsLayoutWrapper>
        </RootProvider>
      </body>
    </html>
  );
}
