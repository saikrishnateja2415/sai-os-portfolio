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
  metadataBase: new URL(
    process.env.NEXT_PUBLIC_SITE_URL ?? "http://localhost:3000",
  ),
  
  title: {
    default: "Sai Krishna Teja Nerusu | AI & Full-Stack Developer",
    template: "%s | Sai Krishna Teja Nerusu",
  },

  description:
    "Portfolio of Sai Krishna Teja Nerusu, an AI and full-stack developer based in Glasgow, UK. Explore Ultra Class, technical experience, skills and software engineering projects.",

  keywords: [
    "Sai Krishna Teja Nerusu",
    "AI Developer",
    "Full-Stack Developer",
    "Software Engineer",
    "React Developer",
    "Next.js Developer",
    "Node.js Developer",
    "MERN Stack Developer",
    "Technical Support Engineer",
    "Glasgow Software Developer",
    "UK Software Engineer",
    "Ultra Class",
  ],

  authors: [
    {
      name: "Sai Krishna Teja Nerusu",
    },
  ],

  creator: "Sai Krishna Teja Nerusu",

  openGraph: {
    title: "Sai Krishna Teja Nerusu | AI & Full-Stack Developer",
    description:
      "AI and full-stack developer building practical, user-focused software applications.",
    type: "website",
    locale: "en_GB",
    siteName: "SAI.OS",
  },

  twitter: {
    card: "summary_large_image",
    title: "Sai Krishna Teja Nerusu | AI & Full-Stack Developer",
    description:
      "AI and full-stack developer building practical, user-focused software applications.",
  },

  robots: {
    index: true,
    follow: true,
  },

  icons: {
    icon: "/sai-logo.svg",
    shortcut: "/sai-logo.svg",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en">
      <body className={`${geistSans.variable} ${geistMono.variable}`}>
        {children}
      </body>
    </html>
  );
}