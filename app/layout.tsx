import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "BOBYpiss Premium TV | IPTV Premium Indonesia",
  description: "Nikmati ribuan channel TV premium, film blockbuster, series terbaru, olahraga favorit, dan tayangan internasional dalam satu aplikasi.",

  keywords: [
    "IPTV Indonesia",
    "BOBYpiss TV",
    "Premium TV",
    "Live TV",
    "Streaming TV",
    "Film dan Series",
    "Android TV",
    "Smart TV",
  ],

  authors: [
    {
      name: "BOBYpiss Premium TV",
    },
  ],

  creator: "BOBYpiss Premium TV",

  openGraph: {
    title: "BOBYpiss Premium TV",
    description:
      "Streaming premium dengan ribuan channel TV, film, dan series terbaru.",
    type: "website",
    locale: "id_ID",
    siteName: "BOBYpiss Premium TV",
  },

  twitter: {
    card: "summary_large_image",
    title: "BOBYpiss Premium TV",
    description:
      "Nikmati streaming premium tanpa batas di semua perangkat.",
  },
};


import "./globals.css";

export default function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <html lang="id">
      <body>{children}</body>
    </html>
  );
}