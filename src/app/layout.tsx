import type { Metadata } from "next";
import { DM_Sans, DM_Mono } from "next/font/google";
import "./globals.css";
import SmoothScrolling from "@/components/SmoothScrolling";
import Dock from "@/components/ui/Dock";

const dmSans = DM_Sans({ subsets: ["latin"], variable: "--font-display" });
const dmMono = DM_Mono({ subsets: ["latin"], weight: "400", variable: "--font-code" });

export const metadata: Metadata = {
  title: "Skill Engine — Career clarity, in context",
  description: "See what you bring, find where it fits, and choose your next move with more clarity.",
};

import { AuthProvider } from "@/lib/auth";

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body className={`${dmSans.variable} ${dmMono.variable} antialiased min-h-screen bg-background text-foreground selection:bg-lando selection:text-black pb-32`}>
        <AuthProvider>
          <SmoothScrolling>
            {children}
            <Dock />
          </SmoothScrolling>
        </AuthProvider>
      </body>
    </html>
  );
}
