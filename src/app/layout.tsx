import type { Metadata } from "next";
import "./globals.css";
import { SmoothScrolling } from "@/components/SmoothScrolling";

export const metadata: Metadata = {
  title: "SkillVerse | Unlock Your AI Potential",
  description: "Learn, Build, and Master AI Tools for a Future-Proof Career",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <head>
        <link href="https://api.fontshare.com/v2/css?f[]=switzer@900&display=swap" rel="stylesheet" />
      </head>
      <body className="antialiased font-sans bg-background text-foreground">
        <SmoothScrolling>
          {children}
        </SmoothScrolling>
      </body>
    </html>
  );
}
