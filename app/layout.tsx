import type { Metadata } from "next";
import { Inter } from "next/font/google";
import "./globals.css";

const inter = Inter({ subsets: ["latin"] });

export const metadata: Metadata = {
  metadataBase: new URL('https://mayanknaruka.vercel.app'),
  title: "Mayank Naruka | Developer & Mentor",
  description: "Software Developer and Mentor from Jaipur, Rajasthan. Specializing in MERN stack, data-driven web applications, and helping IT students launch their careers.",
  keywords: ["Mayank Naruka", "Software Developer", "Mentor", "MERN Stack", "Web Development", "Jaipur", "Rajasthan", "Full Stack Developer", "React Developer", "Node.js"],
  authors: [{ name: "Mayank Naruka" }],
  creator: "Mayank Naruka",
  publisher: "Mayank Naruka",
  openGraph: {
    type: "website",
    locale: "en_US",
    url: "https://mayanknaruka.vercel.app",
    title: "Mayank Naruka | Developer & Mentor",
    description: "Software Developer and Mentor specializing in MERN stack and helping IT students launch their careers.",
    siteName: "Mayank Naruka Portfolio",
    images: [
      {
        url: "/images/profile.jpg",
        width: 1200,
        height: 1200,
        alt: "Mayank Naruka",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "Mayank Naruka | Developer & Mentor",
    description: "Software Developer and Mentor specializing in MERN stack and helping IT students launch their careers.",
    creator: "@MayankNaruka21",
  },
  robots: {
    index: true,
    follow: true,
    googleBot: {
      index: true,
      follow: true,
      'max-video-preview': -1,
      'max-image-preview': 'large',
      'max-snippet': -1,
    },
  },
  icons: {
    icon: '/favicon.ico',
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className="scroll-smooth">
      <body className={inter.className}>{children}</body>
    </html>
  );
}
