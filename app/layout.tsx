import type { Metadata } from "next";
import "./globals.css";

export const metadata: Metadata = {
  title: "Homevoi - Your Trusted Presence Back Home",
  description: "Homevoi Services Pvt Ltd",
  icons: {
    icon: "/favicon.png",      // or .png/.svg
    shortcut: "/favicon.png",
    apple: "/favicon.png",     // optional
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
