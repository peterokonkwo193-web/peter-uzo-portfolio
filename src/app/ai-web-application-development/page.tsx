import type { Metadata } from "next";
import { IndustryLandingTemplate } from "@/components/IndustryLandingTemplate";
import { INDUSTRY_PAGES } from "@/data/industries";
import { SITE_URL } from "@/data/portfolio";

const data = INDUSTRY_PAGES["ai-web-application-development"];

export const metadata: Metadata = {
  title: data.titleTag,
  description: data.metaDescription,
  keywords: data.keywords,
  alternates: { canonical: `/${data.slug}` },
  openGraph: {
    title: data.titleTag,
    description: data.metaDescription,
    url: `${SITE_URL}/${data.slug}`,
    type: "website",
  },
  twitter: {
    card: "summary_large_image",
    title: data.titleTag,
    description: data.metaDescription,
  },
};

export default function AiWebApplicationDevelopmentPage() {
  return <IndustryLandingTemplate data={data} />;
}
