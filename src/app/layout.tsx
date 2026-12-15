import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

import { ThemeProvider } from "@/components/theme-provider";
import { MotionProvider } from "@/components/motion-provider";

function getMetadataBase(): URL {
  const siteUrl =
    process.env.NEXT_PUBLIC_SITE_URL ||
    process.env.VERCEL_PROJECT_PRODUCTION_URL ||
    process.env.VERCEL_URL;

  if (siteUrl) {
    const normalized = siteUrl.startsWith("http")
      ? siteUrl
      : `https://${siteUrl}`;
    return new URL(normalized);
  }

  return new URL("http://localhost:3000");
}

export const metadata: Metadata = {
  metadataBase: getMetadataBase(),
  title: "Chris Wong Lihong — Business & Data Analyst",
  description:
    "Business Analytics graduate from Sunway University building BI dashboards, data pipelines, and operational systems across five languages.",
  openGraph: {
    title: "Chris Wong Lihong — Business & Data Analyst",
    description:
      "Business Analytics graduate building data systems, BI dashboards, and operational workflows across English, Mandarin, Malay, Japanese, and Thai.",
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: "Chris Wong Lihong — Business & Data Analyst",
    description:
      "Business Analytics graduate building data systems, BI dashboards, and operational workflows.",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased motion-reduce:scroll-auto`}
      suppressHydrationWarning
    >
      <body className="min-h-full flex flex-col" suppressHydrationWarning>
        <ThemeProvider
          attribute="class"
          defaultTheme="system"
          enableSystem
          disableTransitionOnChange
        >
          <MotionProvider>{children}</MotionProvider>
        </ThemeProvider>
      </body>
    </html>
  );
}
