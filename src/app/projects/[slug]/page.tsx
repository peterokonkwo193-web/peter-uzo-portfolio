import type { Metadata } from "next";
import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import {
  ArrowLeft,
  ArrowRight,
  CheckCircle2,
  ExternalLink,
  Layers,
  Monitor,
  Smartphone,
} from "lucide-react";
import { AmbientBackground } from "@/components/AmbientBackground";
import { CtaSection } from "@/components/CtaSection";
import { Footer } from "@/components/Footer";
import { JsonLd } from "@/components/JsonLd";
import { MagneticButton } from "@/components/MagneticButton";
import { Navbar } from "@/components/Navbar";
import { ScrollProgress } from "@/components/ScrollProgress";
import {
  BOOKING_URL,
  BRAND_NAME,
  PERSON_NAME,
  PROJECTS,
  SITE_URL,
  getProjectBySlug,
} from "@/data/portfolio";

export function generateStaticParams() {
  return PROJECTS.map((p) => ({ slug: p.slug }));
}

export async function generateMetadata({
  params,
}: {
  params: Promise<{ slug: string }>;
}): Promise<Metadata> {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) {
    return { title: "Project Not Found | Peter Studio" };
  }

  return {
    title: `${project.title} Case Study | ${project.industry} | ${PERSON_NAME}`,
    description: project.shortDescription,
    alternates: {
      canonical: `/projects/${project.slug}`,
    },
    openGraph: {
      title: `${project.title} Case Study | ${BRAND_NAME}`,
      description: project.shortDescription,
      url: `${SITE_URL}/projects/${project.slug}`,
      images: [
        {
          url: project.image,
          width: project.width,
          height: project.height,
          alt: project.alt,
        },
      ],
    },
  };
}

export default async function ProjectCaseStudyPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProjectBySlug(slug);
  if (!project) notFound();

  const currentIndex = PROJECTS.findIndex((p) => p.slug === project.slug);
  const nextProject = PROJECTS[(currentIndex + 1) % PROJECTS.length];

  const jsonLd = [
    {
      "@context": "https://schema.org",
      "@type": "CreativeWork",
      name: project.title,
      description: project.overview,
      url: `${SITE_URL}/projects/${project.slug}`,
      image: `${SITE_URL}${project.image}`,
      creator: {
        "@type": "Person",
        name: PERSON_NAME,
      },
      keywords: project.technologies.join(", "),
    },
    {
      "@context": "https://schema.org",
      "@type": "BreadcrumbList",
      itemListElement: [
        {
          "@type": "ListItem",
          position: 1,
          name: "Home",
          item: SITE_URL,
        },
        {
          "@type": "ListItem",
          position: 2,
          name: "Portfolio",
          item: `${SITE_URL}/#portfolio`,
        },
        {
          "@type": "ListItem",
          position: 3,
          name: project.title,
          item: `${SITE_URL}/projects/${project.slug}`,
        },
      ],
    },
  ];

  return (
    <div className="relative min-h-screen bg-[#0A0A0D] text-[#FFFFFF]">
      <JsonLd data={jsonLd} />
      <ScrollProgress />
      <AmbientBackground />
      <Navbar />

      <main className="relative z-10 pt-28 sm:pt-32 pb-16">
        <article className="mx-auto max-w-5xl px-4 sm:px-6">
          {/* Breadcrumb / Back */}
          <nav aria-label="Breadcrumb" className="mb-8 flex items-center gap-2 text-xs sm:text-sm text-[#B5B5BE]">
            <Link
              href="/#portfolio"
              className="inline-flex items-center gap-1.5 font-medium text-white hover:text-[#305FF6] transition-colors"
            >
              <ArrowLeft className="h-4 w-4" />
              <span>Back to Portfolio</span>
            </Link>
            <span aria-hidden="true" className="text-[#6B6B73]">
              /
            </span>
            <span className="truncate text-[#6B6B73]">{project.title}</span>
          </nav>

          {/* Editorial Header */}
          <header className="mb-10">
            <div className="flex flex-wrap items-center gap-2.5 mb-4">
              <span className="rounded-full border border-[#305FF6]/35 bg-[#305FF6]/10 px-3.5 py-1 text-xs font-semibold text-[#6b8fff]">
                {project.industry}
              </span>
              <span className="rounded-full border border-white/15 bg-[#1E1E21] px-3.5 py-1 text-xs font-medium text-[#B5B5BE]">
                {project.engagementType}
              </span>
            </div>

            <h1 className="font-[family-name:var(--font-syne)] text-3xl sm:text-5xl font-extrabold text-white tracking-tight mb-5">
              {project.title}
            </h1>

            <p className="text-base sm:text-lg text-[#B5B5BE] leading-relaxed max-w-3xl mb-7">
              {project.overview}
            </p>

            <div className="flex flex-wrap items-center gap-3.5">
              {project.url && (
                <MagneticButton
                  href={project.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  variant="primary"
                >
                  <span>Open Live Website</span>
                  <ExternalLink className="h-4 w-4" />
                </MagneticButton>
              )}
              <MagneticButton href="/#contact" variant="outline">
                <span>Discuss a Similar Build</span>
              </MagneticButton>
            </div>
          </header>

          {/* Desktop & Mobile Visual Showcase */}
          <section aria-label="Project screenshots" className="mb-14 space-y-8">
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-start">
              {/* Desktop Browser Frame */}
              <div
                className={`${
                  project.mobileImage ? "lg:col-span-8" : "lg:col-span-12"
                } overflow-hidden rounded-2xl border border-white/15 bg-[#1E1E21] shadow-[0_24px_70px_rgba(0,0,0,0.5)]`}
              >
                <div className="flex items-center justify-between border-b border-white/10 bg-[#0A0A0D]/90 px-4 py-2.5">
                  <div className="flex items-center gap-1.5">
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                    <span className="h-2.5 w-2.5 rounded-full bg-white/20" />
                  </div>
                  <div className="flex items-center gap-1.5 text-[11px] font-medium text-[#B5B5BE]">
                    <Monitor className="h-3.5 w-3.5 text-[#305FF6]" />
                    <span>Desktop Preview</span>
                  </div>
                  <div className="w-10" />
                </div>
                <div className="relative bg-[#0A0A0D]">
                  <Image
                    src={project.image}
                    alt={`${project.title} desktop screenshot`}
                    width={project.width}
                    height={project.height}
                    sizes="(max-width: 1024px) 100vw, 720px"
                    priority
                    className="w-full h-auto object-cover"
                  />
                </div>
              </div>

              {/* Mobile Device Frame (when captured for live sites) */}
              {project.mobileImage && (
                <div className="lg:col-span-4 mx-auto w-full max-w-[290px] overflow-hidden rounded-[2rem] border-2 border-white/15 bg-[#1E1E21] p-2.5 shadow-[0_24px_70px_rgba(0,0,0,0.5)]">
                  <div className="flex items-center justify-center gap-1.5 pb-2 text-[11px] font-medium text-[#B5B5BE]">
                    <Smartphone className="h-3.5 w-3.5 text-[#305FF6]" />
                    <span>Mobile Preview (390px)</span>
                  </div>
                  <div className="overflow-hidden rounded-[1.4rem] border border-white/10 bg-[#0A0A0D]">
                    <Image
                      src={project.mobileImage}
                      alt={`${project.title} mobile screenshot`}
                      width={390}
                      height={844}
                      sizes="290px"
                      priority
                      className="w-full h-auto object-cover object-top"
                    />
                  </div>
                </div>
              )}
            </div>
          </section>

          {/* Meta Grid: Role & Stack */}
          <section className="mb-12 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="rounded-2xl border border-white/10 bg-[#1E1E21]/80 p-6">
              <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-[#305FF6] mb-2">
                My Role &amp; Responsibilities
              </h2>
              <p className="text-sm sm:text-base font-medium text-white leading-relaxed">
                {project.role}
              </p>
            </div>

            <div className="rounded-2xl border border-white/10 bg-[#1E1E21]/80 p-6">
              <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-[#305FF6] mb-3">
                Technologies Used
              </h2>
              <div className="flex flex-wrap gap-2">
                {project.technologies.map((tech) => (
                  <span
                    key={tech}
                    className="rounded-lg border border-white/10 bg-[#0A0A0D] px-3 py-1.5 text-xs font-semibold text-white"
                  >
                    {tech}
                  </span>
                ))}
              </div>
            </div>
          </section>

          {/* Case Study Narrative */}
          <div className="space-y-8 mb-14">
            <section className="rounded-2xl border border-white/10 bg-[#1E1E21]/70 p-6 sm:p-8">
              <h2 className="font-[family-name:var(--font-syne)] text-xl font-bold text-white mb-3">
                Problem &amp; Business Requirement
              </h2>
              <p className="text-sm sm:text-base text-[#B5B5BE] leading-relaxed">
                {project.problem}
              </p>
            </section>

            <section className="rounded-2xl border border-white/10 bg-[#1E1E21]/70 p-6 sm:p-8">
              <h2 className="font-[family-name:var(--font-syne)] text-xl font-bold text-white mb-4">
                Project Objectives
              </h2>
              <ul className="space-y-3">
                {project.objectives.map((obj) => (
                  <li
                    key={obj}
                    className="flex items-start gap-3 text-sm sm:text-base text-[#B5B5BE]"
                  >
                    <CheckCircle2 className="h-5 w-5 shrink-0 text-[#305FF6] mt-0.5" />
                    <span>{obj}</span>
                  </li>
                ))}
              </ul>
            </section>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <section className="rounded-2xl border border-white/10 bg-[#1E1E21]/70 p-6 sm:p-8">
                <h2 className="font-[family-name:var(--font-syne)] text-xl font-bold text-white mb-3">
                  Design Approach
                </h2>
                <p className="text-sm sm:text-base text-[#B5B5BE] leading-relaxed">
                  {project.designApproach}
                </p>
              </section>

              <section className="rounded-2xl border border-white/10 bg-[#1E1E21]/70 p-6 sm:p-8">
                <h2 className="font-[family-name:var(--font-syne)] text-xl font-bold text-white mb-3">
                  Development Approach
                </h2>
                <p className="text-sm sm:text-base text-[#B5B5BE] leading-relaxed">
                  {project.developmentApproach}
                </p>
              </section>
            </div>

            <section className="rounded-2xl border border-white/10 bg-[#1E1E21]/70 p-6 sm:p-8">
              <h2 className="font-[family-name:var(--font-syne)] text-xl font-bold text-white mb-4 flex items-center gap-2">
                <Layers className="h-5 w-5 text-[#305FF6]" />
                <span>Key Features</span>
              </h2>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                {project.keyFeatures.map((feature) => (
                  <div
                    key={feature}
                    className="flex items-start gap-2.5 rounded-xl border border-white/10 bg-[#0A0A0D]/80 p-3.5 text-sm text-white"
                  >
                    <CheckCircle2 className="h-4 w-4 shrink-0 text-[#305FF6] mt-0.5" />
                    <span>{feature}</span>
                  </div>
                ))}
              </div>
            </section>

            <section className="rounded-2xl border border-[#305FF6]/30 bg-[#305FF6]/10 p-6 sm:p-8">
              <h2 className="text-xs font-bold uppercase tracking-[0.12em] text-[#6b8fff] mb-2">
                Verifiable Status &amp; Outcome
              </h2>
              <p className="text-sm sm:text-base text-white leading-relaxed">
                {project.outcome}
              </p>
            </section>
          </div>

          {/* Bottom Case Study CTA */}
          <div className="rounded-3xl border border-[#305FF6]/35 bg-gradient-to-br from-[#305FF6]/18 via-[#1E1E21] to-[#1E1E21] p-7 sm:p-10 text-center mb-12">
            <h2 className="font-[family-name:var(--font-syne)] text-2xl sm:text-3xl font-extrabold text-white mb-3">
              Have a Similar Project in Mind? Let&apos;s Discuss It.
            </h2>
            <p className="mx-auto max-w-xl text-sm sm:text-base text-[#B5B5BE] mb-7">
              Share your business goals or book a short discovery call to discuss how we can design and launch your website or web application.
            </p>
            <div className="flex flex-col sm:flex-row items-center justify-center gap-3.5">
              <MagneticButton
                href={BOOKING_URL}
                target="_blank"
                rel="noopener noreferrer"
                variant="primary"
              >
                Book a 15 Minute Call
              </MagneticButton>
              <MagneticButton href="/#contact" variant="outline">
                Send Project Inquiry
              </MagneticButton>
            </div>
          </div>

          {/* Next Project Navigation */}
          <div className="flex items-center justify-between border-t border-white/10 pt-8">
            <Link
              href="/#portfolio"
              className="text-sm font-semibold text-[#B5B5BE] hover:text-white transition-colors"
            >
              All Projects
            </Link>
            <Link
              href={`/projects/${nextProject.slug}`}
              className="inline-flex items-center gap-2 text-sm font-semibold text-white hover:text-[#305FF6] transition-colors"
            >
              <span>Next Case Study: {nextProject.title}</span>
              <ArrowRight className="h-4 w-4 text-[#305FF6]" />
            </Link>
          </div>
        </article>
      </main>

      <CtaSection />
      <Footer />
    </div>
  );
}
