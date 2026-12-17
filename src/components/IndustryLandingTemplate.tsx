import Image from "next/image";
import Link from "next/link";
import { ArrowLeft, ArrowRight, CheckCircle2, ExternalLink } from "lucide-react";
import { AmbientBackground } from "@/components/AmbientBackground";
import { CtaSection } from "@/components/CtaSection";
import { FaqSection } from "@/components/FaqSection";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { MagneticButton } from "@/components/MagneticButton";
import { Navbar } from "@/components/Navbar";
import { ProcessSection } from "@/components/ProcessSection";
import { ScrollProgress } from "@/components/ScrollProgress";
import { IndustryPageData, getIndustryProjects } from "@/data/industries";
import { BOOKING_URL, BRAND_NAME, EMAIL, PERSON_NAME, SITE_URL } from "@/data/portfolio";

export function IndustryLandingTemplate({ data }: { data: IndustryPageData }) {
  const relatedProjects = getIndustryProjects(data.projectSlugs);

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "ProfessionalService",
      name: `${data.eyebrow} | ${BRAND_NAME}`,
      description: data.metaDescription,
      url: `${SITE_URL}/${data.slug}`,
      email: EMAIL,
      provider: {
        "@type": "Person",
        name: PERSON_NAME,
      },
      serviceType: data.eyebrow,
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        { "@type": "ListItem", position: 1, name: "Home", item: SITE_URL },
        {
          "@type": "ListItem",
          position: 2,
          name: data.eyebrow,
          item: `${SITE_URL}/${data.slug}`,
        },
      ],
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: data.faqs.map((faq) => ({
        "@type": "Question",
        name: faq.question,
        acceptedAnswer: {
          "@type": "Answer",
          text: faq.answer,
        },
      })),
    },
  ];

  return (
    <div className="relative min-h-screen bg-[#0A0A0D] text-[#FFFFFF]">
      <JsonLd data={jsonLd} />
      <ScrollProgress />
      <AmbientBackground />
      <Navbar />

      <main className="relative z-10 pt-28 sm:pt-32">
        {/* Hero */}
        <section className="mx-auto max-w-5xl px-4 sm:px-6 pb-16 sm:pb-24">
          <nav aria-label="Breadcrumb" className="mb-8">
            <Link
              href="/"
              className="inline-flex items-center gap-1.5 text-xs sm:text-sm font-medium text-[#B5B5BE] hover:text-white transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Peter Studio Home</span>
            </Link>
          </nav>

          <div className="inline-flex items-center gap-2 rounded-full border border-[#305FF6]/30 bg-[#1E1E21] px-4 py-1.5 text-xs font-semibold text-[#6b8fff] mb-5">
            {data.eyebrow}
          </div>

          <h1 className="font-[family-name:var(--font-syne)] text-3xl sm:text-5xl font-extrabold leading-[1.12] tracking-tight text-white mb-5">
            {data.headline}
          </h1>

          <p className="max-w-3xl text-base sm:text-lg text-[#B5B5BE] leading-relaxed mb-8">
            {data.intro}
          </p>

          <div className="flex flex-col sm:flex-row gap-3.5">
            <MagneticButton
              href={BOOKING_URL}
              target="_blank"
              rel="noopener noreferrer"
              variant="primary"
            >
              Book a Free Discovery Call
            </MagneticButton>
            <MagneticButton href="/#contact" variant="outline">
              Send Your Project Brief
            </MagneticButton>
          </div>
        </section>

        {/* Industry Business Problems */}
        <section className="border-y border-white/5 bg-[#1E1E21]/25 py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="font-[family-name:var(--font-syne)] text-2xl sm:text-4xl font-extrabold text-white mb-10">
              {data.problemsTitle}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
              {data.problems.map((p) => (
                <div
                  key={p.title}
                  className="rounded-2xl border border-white/10 bg-[#1E1E21]/85 p-6"
                >
                  <h3 className="font-[family-name:var(--font-syne)] text-lg font-bold text-white mb-2.5">
                    {p.title}
                  </h3>
                  <p className="text-sm text-[#B5B5BE] leading-relaxed">
                    {p.description}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* Services & Benefits */}
        <section className="py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <h2 className="font-[family-name:var(--font-syne)] text-2xl sm:text-4xl font-extrabold text-white mb-10">
              {data.servicesTitle}
            </h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-10">
              {data.services.map((s) => (
                <div
                  key={s.title}
                  className="rounded-2xl border border-white/10 bg-[#1E1E21]/80 p-6"
                >
                  <h3 className="font-[family-name:var(--font-syne)] text-lg font-bold text-white mb-2">
                    {s.title}
                  </h3>
                  <p className="text-sm text-[#B5B5BE] leading-relaxed">
                    {s.description}
                  </p>
                </div>
              ))}
            </div>

            <div className="rounded-2xl border border-[#305FF6]/25 bg-[#305FF6]/10 p-6 sm:p-8">
              <h3 className="font-[family-name:var(--font-syne)] text-lg font-bold text-white mb-4">
                Key Advantages for Your Business
              </h3>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {data.benefits.map((b) => (
                  <div
                    key={b}
                    className="flex items-start gap-2.5 text-sm text-white"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#305FF6] mt-0.5" />
                    <span>{b}</span>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </section>

        {/* Relevant Portfolio Projects */}
        <section className="border-t border-white/5 bg-[#1E1E21]/20 py-16 sm:py-24">
          <div className="mx-auto max-w-6xl px-4 sm:px-6">
            <div className="mb-10 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
              <div>
                <div className="text-xs font-bold uppercase tracking-[0.14em] text-[#305FF6] mb-2">
                  Relevant Work
                </div>
                <h2 className="font-[family-name:var(--font-syne)] text-2xl sm:text-4xl font-extrabold text-white">
                  Related Projects &amp; Case Studies
                </h2>
              </div>
              <Link
                href="/#portfolio"
                className="text-sm font-semibold text-[#305FF6] hover:underline"
              >
                Explore All Projects
              </Link>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {relatedProjects.map((project) => (
                <article
                  key={project.slug}
                  className="flex flex-col overflow-hidden rounded-2xl border border-white/10 bg-[#1E1E21]/85"
                >
                  <Link
                    href={`/projects/${project.slug}`}
                    className="block aspect-[16/10] overflow-hidden bg-[#0A0A0D]"
                  >
                    <Image
                      src={project.image}
                      alt={project.alt}
                      width={project.width}
                      height={project.height}
                      className="h-full w-full object-cover object-left-top"
                    />
                  </Link>
                  <div className="flex flex-1 flex-col justify-between p-5">
                    <div>
                      <div className="text-[11px] font-semibold uppercase tracking-wider text-[#305FF6] mb-1">
                        {project.industry}
                      </div>
                      <h3 className="font-[family-name:var(--font-syne)] text-lg font-bold text-white mb-2">
                        {project.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-[#B5B5BE] leading-relaxed mb-4">
                        {project.shortDescription}
                      </p>
                    </div>
                    <div className="flex items-center justify-between border-t border-white/10 pt-3.5">
                      <Link
                        href={`/projects/${project.slug}`}
                        className="inline-flex items-center gap-1 text-xs font-semibold text-white hover:text-[#305FF6]"
                      >
                        <span>View Case Study</span>
                        <ArrowRight className="h-3.5 w-3.5 text-[#305FF6]" />
                      </Link>
                      {project.url && (
                        <a
                          href={project.url}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-1 text-xs font-semibold text-[#305FF6] hover:underline"
                        >
                          <span>Live Site</span>
                          <ExternalLink className="h-3 w-3" />
                        </a>
                      )}
                    </div>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        <ProcessSection />

        <FaqSection
          id={`${data.slug}-faq`}
          items={data.faqs}
          title={`${data.eyebrow} FAQs`}
          subtitle="Common questions from businesses in this sector."
        />

        <CtaSection headline={data.ctaHeadline} description={data.ctaDescription} />
      </main>

      <Footer />
    </div>
  );
}
