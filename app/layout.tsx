import Analytics from "./analytics";
import type { Metadata } from "next";
import "./globals.css";

import { siteUrl } from "./site";
const title = "Homevoi | Property Care & Local Assistance in Kottayam";
const description =
  "Professional property care and local assistance in Kottayam, Kerala. From home inspections, cleaning and gardening to everyday tasks, managed through one app.";
const shareImage = "/images/homevoi-guardian-share.jpg";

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
    icon: { url: "/guardian-icon.png", type: "image/png", sizes: "192x192" },
    shortcut: "/guardian-icon.png",
    apple: "/guardian-icon.png",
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
