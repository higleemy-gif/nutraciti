import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Playfair_Display, DM_Sans, Hanken_Grotesk, JetBrains_Mono } from "next/font/google";
import { BRAND_NAME, ONE_LINER, SITE_ORIGIN } from "@/lib/brand";
import "./globals.css";

const playfair = Playfair_Display({ subsets: ["latin"], display: "swap", variable: "--font-playfair" });
const dmSans = DM_Sans({ subsets: ["latin"], display: "swap", variable: "--font-dmsans" });
const hanken = Hanken_Grotesk({ subsets: ["latin"], display: "swap", variable: "--font-hanken" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], display: "swap", variable: "--font-jetbrains" });

// Site-wide defaults only. Each page sets its own title, description, canonical URL
// and Open Graph URL through pageMetadata(), so no page inherits the homepage's.
export const metadata: Metadata = {
  metadataBase: new URL(SITE_ORIGIN),
  title: BRAND_NAME,
  description: ONE_LINER,
  openGraph: { siteName: BRAND_NAME, locale: "en_IN", type: "website", images: [{ url: "/images/logo.png", alt: BRAND_NAME }] },
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="en-IN" className={`${playfair.variable} ${dmSans.variable} ${hanken.variable} ${jetbrains.variable}`}>
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link rel="preconnect" href="https://fonts.gstatic.com" crossOrigin="anonymous" />
        {/* display=block keeps icon names such as "search" from showing as text while the
            icon font loads (guide 5.3). Replacing the font with inline SVG is still open. */}
        <link rel="stylesheet" href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=block" />
      </head>
      <body className="bg-background-base font-body-md text-on-surface antialiased min-h-screen flex flex-col selection:bg-primary-container selection:text-on-primary-container">
        {children}
      </body>
    </html>
  );
}
