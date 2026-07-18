import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const siteBasePath = process.env.NEXT_PUBLIC_SITE_BASE_PATH ?? "";
const assetPath = (path: string) => `${siteBasePath}${path}`;

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "SIX SEX - ULTRA",
  description:
    "An experimental cyber-rave landing page for SIX SEX and the album ULTRA.",
  icons: {
    icon: assetPath("/assets/six-sex-ultra.jpeg"),
    shortcut: assetPath("/assets/six-sex-ultra.jpeg"),
  },
  openGraph: {
    title: "SIX SEX - ULTRA",
    description:
      "A black-lit collision of 2000s internet, cyber rave, glitch, and underground techno flyer energy.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
