import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import Header from "@/components/Header";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "StoryBit Streaming Dashboard",
  description: "A simplified Netflix-style experience powered by the OMDb API.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable} bg-[var(--color-bg)] antialiased`}>
        <Header />
        <main className="mx-auto max-w-7xl px-6 sm:px-8 lg:px-10">{children}</main>
      </body>
    </html>
  );
}
