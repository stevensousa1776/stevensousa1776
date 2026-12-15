import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono, Inter } from "next/font/google";
import { ThemeProvider } from "next-themes";
import { SpeedInsights } from "@vercel/speed-insights/next"
import { Analytics } from "@vercel/analytics/next"
import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import Navbar from "@/components/header/Navbar";
import AppBreadcrumb from "@/components/ui/AppBreadcrumb";
import Footer from "@/components/footer/Footer";
import { JsonLd } from "@/components/seo/JsonLd";
import { GoogleAnalytics } from "@/components/analytics/GoogleAnalytics";
import { profile, siteUrl } from "@/lib/siteConfig";
import "./globals.css";
import { MotionConfig } from "framer-motion";
import { cn } from "@/lib/utils";

const inter = Inter({subsets:['latin'],variable:'--font-sans'});

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title: {
    default: profile.title,
    template: "%s | Steven Sousa",
  },
  description: profile.description,
  authors: [{ name: "Steven Sousa", url: siteUrl }],
  creator: "Steven Sousa",
  publisher: "Steven Sousa",
  formatDetection: {
    email: false,
    address: false,
    telephone: false,
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1,
    },
  },
  openGraph: {
    type: "website",
    locale: "en_US",
    url: siteUrl,
    siteName: "Steven Sousa — Software Engineer",
    title: profile.title,
    description: profile.description,
  },
  twitter: {
    card: "summary_large_image",
    title: profile.title,
    description: profile.description,
    creator: "@stevensousa1776",
  },
  alternates: {
    canonical: siteUrl,
  },
  category: "technology",
};

export const viewport: Viewport = {
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#ffffff" },
    { media: "(prefers-color-scheme: dark)", color: "#000000" },
  ],
  width: "device-width",
  initialScale: 1,
  maximumScale: 5,
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode; }>) {
  return (
    <html lang="en" suppressHydrationWarning className={cn("font-sans", inter.variable)}>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col bg-linear-to-b from-white via-white via-60% to-gray-300 dark:bg-linear-to-b dark:from-black dark:via-black dark:via-60% dark:to-gray-800`}>
        <ThemeProvider attribute="class" defaultTheme="system" enableSystem>
          <TooltipProvider delayDuration={300}>
        <GoogleAnalytics />
          <MotionConfig reducedMotion="user">
          <a href="#main-content" className="sr-only focus:not-sr-only focus:fixed focus:top-2 focus:left-4 focus:z-50 focus:rounded-md focus:bg-background focus:px-4 focus:py-2 focus:text-foreground focus:outline-2 focus:outline-current">
            Skip to content
          </a>
          <Navbar />
          <main id="main-content" tabIndex={-1} className="grow flex flex-col max-w-5xl w-full" style={{ position: 'relative', left: '50vw', transform: 'translateX(-50%)' }}>
            <AppBreadcrumb />
            {children}
          </main>
          <Footer />
          <Toaster  />
          </MotionConfig>
          </TooltipProvider>
        </ThemeProvider>
        <JsonLd type="Person" />
        <SpeedInsights />
        <Analytics />
      </body>
    </html>
  );
}
