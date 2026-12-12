import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import CyberBackground from "../components/CyberBackground";
import DigitalRain from "../components/DigitalRain";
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
  title: "Robert Crosby | Portfolio",
  description: "Front-end developer portfolio.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="en"
      className={`dark ${geistSans.variable} ${geistMono.variable}`}
      suppressHydrationWarning
    >
      <body className="relative isolate bg-white antialiased dark:bg-void">
        <CyberBackground />
        <DigitalRain />
        {children}
      </body>
    </html>
  );
}
