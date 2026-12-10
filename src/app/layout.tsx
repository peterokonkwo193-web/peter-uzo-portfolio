import type { Metadata, Viewport } from "next";
import { Inter, Syne } from "next/font/google";
import { MotionConfig } from "framer-motion";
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
  title: "Peter Okonkwo | Peter Studio — Web Developer, Vibe Coder & Graphic Designer",
  description:
    "Peter Okonkwo (Peter Studio) — Web Developer, Vibe Coder & Graphic Designer building premium, mobile-responsive websites and AI-powered web applications for real estate, construction, interior design, and growing businesses.",
  keywords: [
    "Peter Okonkwo",
    "Peter Studio",
    "web developer",
    "vibe coder",
    "graphic designer",
    "Next.js developer",
    "landing pages",
    "brand identity",
    "freelancer",
  ],
  openGraph: {
    title: "Peter Okonkwo | Peter Studio — Web Developer, Vibe Coder & Graphic Designer",
    description:
      "I design stunning brands and build conversion-focused websites that help businesses attract more customers, generate leads, and increase revenue.",
    url: "https://peter-uzo-portfolio-omega.vercel.app/",
    siteName: "Peter Studio",
    type: "website",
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
