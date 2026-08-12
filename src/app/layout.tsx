import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import LenisProvider from "@/lib/lenis";
import Navbar from "@/components/layout/Navbar";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "Aditya Saw — Full Stack Developer",
  description:
    "Full Stack Developer specializing in Python, FastAPI, React, Node.js, PostgreSQL, and modern web technologies. Building scalable web applications and backend systems.",
  keywords: [
    "Aditya Saw",
    "Full Stack Developer",
    "Software Engineer",
    "Python",
    "React",
    "FastAPI",
    "Node.js",
    "PostgreSQL",
    "Web Developer",
  ],
  authors: [{ name: "Aditya Saw" }],
  creator: "Aditya Saw",
  openGraph: {
    type: "website",
    locale: "en_US",
    title: "Aditya Saw — Full Stack Developer",
    description:
      "Full Stack Developer specializing in Python, FastAPI, React, Node.js, and modern web technologies.",
    siteName: "Aditya Saw Portfolio",
  },
  twitter: {
    card: "summary_large_image",
    title: "Aditya Saw — Full Stack Developer",
    description:
      "Full Stack Developer specializing in Python, FastAPI, React, Node.js, and modern web technologies.",
  },
  robots: {
    index: true,
    follow: true,
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <LenisProvider>
          <Navbar />
          <main className="flex-1">{children}</main>
        </LenisProvider>
      </body>
    </html>
  );
}
