import type { Metadata, Viewport } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import { ThemeProvider } from "@/components/theme-sync";
import { ServiceWorkerRegister } from "@/components/service-worker-register";
import { Toaster } from "sonner";

const geistSans = Geist({ variable: "--font-geist-sans", subsets: ["latin"] });
const geistMono = Geist_Mono({ variable: "--font-geist-mono", subsets: ["latin"] });

export const viewport: Viewport = {
  width: "device-width",
  initialScale: 1,
  viewportFit: "cover",
  themeColor: [
    { media: "(prefers-color-scheme: light)", color: "#eef2ff" },
    { media: "(prefers-color-scheme: dark)", color: "#1e1b4b" },
  ],
};

const DESC =
  "Free, open-source Android assistant for todos and reminders. Say what you need in plain language and it's booked. Reminders arrive via your phone's own exact alarm — working offline and without Google services — with Telegram and Discord as independent backups.";

const structuredData = {
  "@context": "https://schema.org",
  "@type": "MobileApplication",
  name: "Secretary",
  applicationCategory: "ProductivityApplication",
  applicationSubCategory: "Task and reminder assistant",
  operatingSystem: "Android 8.0+",
  description: DESC,
  url: "https://secretary.shuttlelab.org",
  downloadUrl: "https://github.com/ShuttleLab/secretary-android/releases/latest/download/Secretary.apk",
  softwareHelp: "https://secretary.shuttlelab.org/",
  screenshot: [
    "https://secretary.shuttlelab.org/screenshots/1.jpg",
    "https://secretary.shuttlelab.org/screenshots/2.jpg",
    "https://secretary.shuttlelab.org/screenshots/3.jpg",
  ],
  featureList: [
    "Create tasks and reminders by typing them in plain language",
    "Exact device alarms as the primary delivery path — works offline and without Google services",
    "Telegram and Discord as independent delivery channels, deduplicated against the local alarm",
    "Recurring reminders that advance one occurrence at a time instead of ending the series",
    "A journal of what you did, backdatable and tagged, sharing a timeline with completed tasks",
    "Complete and Snooze straight from the notification",
    "Per-reminder, per-channel delivery log",
    "Bilingual (English / 中文), in-app account deletion, open-source Android client",
  ],
  isAccessibleForFree: true,
  // Only the Android client is public. The server repo is private, so it is deliberately absent —
  // sameAs is published to crawlers, and pointing them at a 404 both misleads readers and advertises
  // a repository that is not meant to be found.
  sameAs: ["https://github.com/ShuttleLab/secretary-android"],
  author: { "@type": "Organization", name: "ShuttleLab", url: "https://shuttlelab.org" },
  publisher: { "@type": "Organization", name: "ShuttleLab", url: "https://shuttlelab.org" },
  offers: [{ "@type": "Offer", price: "0", priceCurrency: "USD" }],
};

export const metadata: Metadata = {
  metadataBase: new URL("https://secretary.shuttlelab.org"),
  title: "Secretary — Talk to it, and the reminder arrives (Android)",
  description: DESC,
  manifest: "/manifest.webmanifest",
  alternates: { canonical: "/" },
  openGraph: {
    title: "Secretary — Talk to it, and the reminder arrives (Android)",
    description: DESC,
    siteName: "Secretary",
    type: "website",
    locale: "en_US",
    alternateLocale: ["zh_CN"],
  },
  twitter: {
    card: "summary_large_image",
    title: "Secretary — Talk to it, and the reminder arrives (Android)",
    description: DESC,
  },
  appleWebApp: { capable: true, statusBarStyle: "black-translucent", title: "Secretary" },
  icons: {
    icon: [
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" },
    ],
  },
};

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  return (
    <html lang="en" suppressHydrationWarning>
      <head>
        <script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData) }} />
      </head>
      <body className={`${geistSans.variable} ${geistMono.variable} antialiased min-h-screen flex flex-col`}>
        <ThemeProvider>
          {children}
          <ServiceWorkerRegister />
          <Toaster position="top-center" richColors closeButton duration={3000} />
        </ThemeProvider>
      </body>
    </html>
  );
}
