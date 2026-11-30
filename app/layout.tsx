import type { Metadata } from "next";
import "./globals.css";
import { MotionProvider } from "@/components/MotionProvider";

export const metadata: Metadata = {
  metadataBase: new URL("https://lakeescape.in"),
  title: {
    default: "Lake Escape | Floating Luxury Hotel on Tehri Lake, Uttarakhand",
    template: "%s | Lake Escape — Tehri Lake"
  },
  description:
    "Experience India's premier floating luxury boutique hotel on Tehri Lake, Uttarakhand. Book 4 panoramic overwater staterooms from ₹18,999/night or charter the entire 85ft vessel for up to 12 guests with complimentary speedboat transfers, gourmet deck dining, and 360° Himalayan stargazing.",
  keywords: [
    "Lake Escape",
    "Lake Escape Tehri",
    "Tehri Lake floating hotel",
    "floating resort Uttarakhand",
    "Tehri Lake houseboat",
    "luxury stay Tehri Lake",
    "Koti Colony Tehri stay",
    "Dobra Chanti Bridge hotel",
    "private yacht charter Tehri",
    "floating staterooms India",
    "Uttarakhand luxury retreat"
  ],
  authors: [{ name: "Lake Escape Sanctuary", url: "https://lakeescape.in" }],
  creator: "Lake Escape",
  publisher: "Lake Escape Sanctuary",
  applicationName: "Lake Escape",
  alternates: {
    canonical: "https://lakeescape.in"
  },
  icons: {
    icon: [
      { url: "/favicon.ico", sizes: "48x48" },
      { url: "/icon-48.png", sizes: "48x48", type: "image/png" },
      { url: "/icon-96.png", sizes: "96x96", type: "image/png" },
      { url: "/icon-192.png", sizes: "192x192", type: "image/png" },
      { url: "/icon-512.png", sizes: "512x512", type: "image/png" }
    ],
    shortcut: [{ url: "/favicon.ico" }],
    apple: [{ url: "/apple-icon.png", sizes: "180x180", type: "image/png" }]
  },
  manifest: "/manifest.webmanifest",
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "https://lakeescape.in",
    siteName: "Lake Escape",
    title: "Lake Escape | Floating Luxury Hotel on Tehri Lake, Uttarakhand",
    description:
      "Four overwater luxury staterooms, private 85ft vessel charters, wood-fired Himalayan dining, and silent solar cruising on Tehri Lake. Direct bookings with complimentary speedboat transfers.",
    images: [
      {
        url: "/media/lake-escape-boat-1.webp",
        width: 1200,
        height: 630,
        alt: "Lake Escape Floating Luxury Hotel on Tehri Lake, Uttarakhand"
      },
      {
        url: "/icon-512.png",
        width: 512,
        height: 512,
        alt: "Lake Escape Logo"
      }
    ]
  },
  twitter: {
    card: "summary_large_image",
    title: "Lake Escape | Floating Luxury Hotel on Tehri Lake",
    description:
      "Four overwater staterooms & private 85ft vessel charter on Tehri Lake, Uttarakhand. Complimentary speedboat transfers & gourmet deck dining.",
    images: ["/media/lake-escape-boat-1.webp"]
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      "max-video-preview": -1,
      "max-image-preview": "large",
      "max-snippet": -1
    }
  }
};

import { LightboxProvider } from "@/providers/LightboxProvider";
import { SiteLayoutWrapper } from "@/components/SiteLayoutWrapper";
import { MaintenancePage } from "@/components/MaintenancePage";
import { StructuredData } from "@/components/StructuredData";
import { IS_MAINTENANCE_MODE } from "@/constants/maintenance";

export default function RootLayout({ children }: Readonly<{ children: React.ReactNode }>) {
  if (IS_MAINTENANCE_MODE) {
    return (
      <html lang="en" suppressHydrationWarning>
        <body className="font-sans antialiased bg-[#0d0805] text-[#fbf9f5]" suppressHydrationWarning>
          <MaintenancePage />
        </body>
      </html>
    );
  }

  return (
    <html lang="en" suppressHydrationWarning>
      <body className="font-sans antialiased bg-white text-[#1A0F0A]" suppressHydrationWarning>
        <StructuredData />
        <LightboxProvider>
          <MotionProvider />
          <SiteLayoutWrapper>
            {children}
          </SiteLayoutWrapper>
        </LightboxProvider>
      </body>
    </html>
  );
}
