import type { Metadata } from "next";
import "./globals.css";

const siteUrl = "https://homevoi.in";
const title = "Homevoi | Your trusted presence back home";
const description =
  "Property care and on-demand local help in Kottayam, Kerala. Explore Homevoi Guardian and TaskMaster.";
const shareImage = "/images/homevoi-share.jpg";

export const metadata: Metadata = {
  metadataBase: new URL(siteUrl),
  title,
  description,
  alternates: { canonical: "/" },
  openGraph: {
    type: "website",
    url: "/",
    siteName: "Homevoi",
    title,
    description,
    images: [{
      url: shareImage,
      width: 1200,
      height: 630,
      type: "image/jpeg",
      alt: "Homevoi. Your trusted presence back home. Property care and local help in Kottayam, Kerala.",
    }],
  },
  twitter: {
    card: "summary_large_image",
    title,
    description,
    images: [shareImage],
  },
  icons: {
    icon: "/favicon.svg",
    shortcut: "/favicon.svg",
  },
};

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="en">
      <body className="antialiased">
        {children}
      </body>
    </html>
  );
}
