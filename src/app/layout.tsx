import type { Metadata } from "next";
import { Inter, JetBrains_Mono } from "next/font/google";
import Script from "next/script";
import AnalyticsTracker from "@/components/AnalyticsTracker";
import GoogleAnalytics from "@/components/GoogleAnalytics";
import GoogleAdSense from "@/components/GoogleAdSense";
import ImpactPublisherTag from "@/components/ImpactPublisherTag";
import PageShell from "@/components/PageShell";
import "./globals.css";

const inter = Inter({
  variable: "--font-inter",
  subsets: ["latin"],
});

const jetbrainsMono = JetBrains_Mono({
  variable: "--font-jetbrains",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  metadataBase: new URL((process.env.NEXT_PUBLIC_SITE_URL || '').trim() || 'https://aischub.com'),
  title: {
    default: "AI in Supply Chain Resource Hub",
    template: "%s | AI in Supply Chain Resource Hub",
  },
  description: "Your comprehensive resource for AI in supply chain management. Explore 470+ tools, use cases, platforms, and learning resources.",
  keywords: ["AI", "supply chain", "machine learning", "logistics", "demand forecasting", "procurement", "warehouse automation"],
  openGraph: {
    title: "AI in Supply Chain Resource Hub",
    description: "Explore 470+ AI tools, use cases, platforms, and learning resources for supply chain professionals.",
    type: "website",
    locale: "en_US",
  },
  twitter: {
    card: "summary_large_image",
    title: "AI in Supply Chain Resource Hub",
    description: "Explore 470+ AI tools, use cases, platforms, and learning resources for supply chain professionals.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${inter.variable} ${jetbrainsMono.variable} font-sans antialiased`}>
        <GoogleAnalytics />
        <GoogleAdSense />
        <ImpactPublisherTag />
        <AnalyticsTracker />
        <PageShell>{children}</PageShell>
        {/* Vercel Web Analytics. Vercel serves this path only once analytics is on for the project. */}
        {process.env.VERCEL && <Script src="/_vercel/insights/script.js" strategy="afterInteractive" />}
      </body>
    </html>
  );
}
