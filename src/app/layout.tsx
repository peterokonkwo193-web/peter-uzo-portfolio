import type { Metadata, Viewport } from "next";
import { Inter, Syne } from "next/font/google";
import { MotionConfig } from "framer-motion";
import { SITE_URL } from "@/data/portfolio";
import "./globals.css";

const inter = Inter({
  subsets: ["latin"],
  variable: "--font-inter",
  display: "swap",
});

const syne = Syne({
  subsets: ["latin"],
  weight: ["700", "800"],
  variable: "--font-syne",
  display: "swap",
});

export const metadata: Metadata = {
  metadataBase: new URL(SITE_URL),
  title: {
    default:
      "Peter Uzo | AI Web Developer | Business Websites & Web Applications",
    template: "%s",
  },
  description:
    "Peter Uzo (Peter Studio) is an AI Web Developer and UI/UX Designer building high converting business websites, AI powered web applications, SaaS MVPs, and industry platforms for real estate, construction, and home services.",
  keywords: [
    "AI Web Developer",
    "Web Application Development",
    "Business Website Development",
    "Real Estate Website Development",
    "Construction Website Development",
    "Home Services Website Design",
    "SaaS Development",
    "React Developer",
    "Landing Page Design",
    "UI/UX Design",
    "AI Integration",
    "Front End Development",
    "Back End Development",
    "Peter Uzo",
    "Peter Okonkwo",
    "Peter Studio",
  ],
  alternates: {
    canonical: "/",
  },
  openGraph: {
    title:
      "Peter Uzo | AI Web Developer | Business Websites & Web Applications",
    description:
      "I help businesses, startups, and brands turn ideas into powerful digital experiences through modern website development, AI powered applications, and conversion focused design.",
    url: SITE_URL,
    siteName: "Peter Studio",
    type: "website",
    images: [
      {
        url: "/assets/peter-avatar.jpg",
        width: 560,
        height: 560,
        alt: "Peter Uzo, AI Web Developer at Peter Studio",
      },
    ],
  },
  twitter: {
    card: "summary_large_image",
    title:
      "Peter Uzo | AI Web Developer | Business Websites & Web Applications",
    description:
      "Modern business websites, AI powered web applications, and SaaS MVPs built by Peter Uzo (Peter Studio).",
    images: ["/assets/peter-avatar.jpg"],
  },
};

export const viewport: Viewport = {
  themeColor: "#0A0A0D",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="en" className={`${inter.variable} ${syne.variable} dark`}>
      <body className="bg-[#0A0A0D] text-[#FFFFFF] font-[family-name:var(--font-inter)] antialiased selection:bg-[#305FF6]/30 selection:text-white">
        <MotionConfig reducedMotion="user">{children}</MotionConfig>
      </body>
    </html>
  );
}
