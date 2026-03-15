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
  title: "CricketVerse AI — The Smartest Cricket Experience",
  description:
    "AI-powered cricket narration, strategy analysis, Ramayan battle commentary, fantasy XI generator, vibe fan mode, and viral meme creator. Experience cricket like never before.",
  keywords: [
    "cricket",
    "AI",
    "narration",
    "strategy",
    "fantasy cricket",
    "IPL",
    "Ramayan",
    "meme generator",
    "cricket commentary",
    "machine learning",
  ],
  authors: [{ name: "Karthik Sai" }],
  openGraph: {
    title: "CricketVerse AI",
    description: "The smartest and most entertaining AI cricket experience ever built.",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="dark">
      <body
        className={`${geistSans.variable} ${geistMono.variable} antialiased`}
      >
        {children}
      </body>
    </html>
  );
}
