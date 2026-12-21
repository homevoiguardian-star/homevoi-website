import Analytics from "./analytics";
import type { Metadata } from "next";
import "./globals.css";

import { siteUrl, logo, shareImage } from "./site";
const title = "Homevoi | Property Care & Local Assistance in Kottayam";
const description =
  "Professional property care and local assistance in Kottayam, Kerala. From home inspections, cleaning and gardening to everyday tasks, managed through one app.";


export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    locale: "en_IN",
    url: "/",
    siteName: "Homevoi",
    title,
    description,
    images: [{
      url: shareImage,
      width: 1200,
      height: 600,
      type: "image/jpeg",
      alt: "Homevoi Guardian banner",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [shareImage],
  },
  icons: {
    icon: { url: logo, type: "image/png", sizes: "192x192" },
    shortcut: logo,
    apple: logo,
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en-IN">
      <body className="antialiased">
        {children}
        <Analytics />
      </body>
    </html>
  );
}
