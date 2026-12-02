import type { Metadata } from "next";
import { Inter, Space_Grotesk, Space_Mono } from "next/font/google";
import "./globals.css";

const spaceGrotesk = Space_Grotesk({
  weight: ["400", "500", "600", "700"],
  subsets: ["latin"],
  variable: "--font-display",
});

const inter = Inter({
  weight: ["400", "500", "600"],
  subsets: ["latin"],
  variable: "--font-sans",
});

const spaceMono = Space_Mono({
  weight: ["400", "700"],
  subsets: ["latin"],
  variable: "--font-mono",
});

export const metadata: Metadata = {
  metadataBase: new URL("https://balajim.cc.cd"),
  alternates: {
    canonical: "/",
  },
  title: "BALAJI M — AI, Data Science & Digital Systems",
  description:
    "Portfolio of Balaji M — B.Tech Artificial Intelligence & Data Science student at M. Kumarasamy College of Engineering, aspiring Data Analyst, and creator of DARKWAVE.",
  authors: [{ name: "Balaji M" }],
  keywords: [
    "Balaji M",
    "Data Analyst",
    "Artificial Intelligence",
    "Data Science",
    "DARKWAVE",
    "SQL",
    "Python",
    "Portfolio",
  ],
  robots: {
    index: true,
    follow: true,
  },
  openGraph: {
    type: "website",
    url: "https://balajim.cc.cd",
    siteName: "BALAJI M",
    title: "BALAJI M — AI, Data Science & Digital Systems",
    description:
      "Portfolio of Balaji M — AI & Data Science undergraduate, aspiring Data Analyst, and creator of DARKWAVE.",
    images: [
      {
        url: "/images/balaji.jpg",
        alt: "Balaji M — AI & Data Science Portfolio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title: "BALAJI M — AI, Data Science & Digital Systems",
    description:
      "Portfolio of Balaji M — AI & Data Science undergraduate, aspiring Data Analyst, and creator of DARKWAVE.",
    images: ["/images/balaji.jpg"],
  },
};

export default function RootLayout({ children }: LayoutProps<"/">) {
  return (
    <html
      lang="en"
      className={`${spaceGrotesk.variable} ${inter.variable} ${spaceMono.variable} h-full antialiased`}
    >
      <body className="min-h-full bg-[#F7F5F0] text-[#141820] selection:bg-[#0F766E]/20 selection:text-[#141820]">
        {children}
      </body>
    </html>
  );
}
