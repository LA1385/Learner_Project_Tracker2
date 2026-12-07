import type { Metadata } from "next";
import Link from "next/link";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import LearnerProvider from "./LearnerProvider";
import PrimaryNavigation from "@/components/PrimaryNavigation";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Learner Project Tracker",
  description: "Track learner project submissions and give feedback",
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="flex min-h-full flex-col bg-background text-foreground">
        <LearnerProvider>
          <header className="border-b border-border bg-surface">
            <div className="mx-auto flex max-w-5xl flex-col gap-4 px-6 py-4 sm:flex-row sm:items-center sm:justify-between">
              <Link href="/login" className="font-serif text-xl font-semibold">
                Learner Project Tracker
              </Link>
              <PrimaryNavigation />
            </div>
          </header>
          <main id="main-content" className="flex-1">
            <div className="mx-auto w-full max-w-5xl px-6 py-8">
              {children}
            </div>
          </main>
          <footer className="border-t border-border bg-background px-6 py-4 text-sm text-muted">
            <div className="mx-auto max-w-5xl">
              Learner Project Tracker &copy; 2026
            </div>
          </footer>
        </LearnerProvider>
      </body>
    </html>
  );
}
