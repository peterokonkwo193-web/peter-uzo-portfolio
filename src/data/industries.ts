import { PROJECTS, ProjectItem } from "./portfolio";

export interface IndustryPageData {
  slug: string;
  titleTag: string;
  metaDescription: string;
  eyebrow: string;
  headline: string;
  intro: string;
  problemsTitle: string;
  problems: { title: string; description: string }[];
  servicesTitle: string;
  services: { title: string; description: string }[];
  benefits: string[];
  projectSlugs: string[];
  faqs: { question: string; answer: string }[];
  ctaHeadline: string;
  ctaDescription: string;
  keywords: string[];
}

export const INDUSTRY_PAGES: Record<string, IndustryPageData> = {
  "real-estate-website-development": {
    slug: "real-estate-website-development",
    titleTag:
      "Real Estate Website Development | Peter Uzo · Peter Studio",
    metaDescription:
      "Custom real estate website development for property companies, developers, and investors. Property search filters, location pages, and lead capture by Peter Uzo.",
    eyebrow: "Real Estate Website Development",
    headline:
      "Real Estate Websites Built to Attract Serious Buyers & Property Investors",
    intro:
      "I design and build mobile responsive real estate websites and property portals that establish trust quickly, organize listings clearly, and convert browsing visitors into consultation requests.",
    problemsTitle: "Common Challenges Real Estate Websites Face",
    problems: [
      {
        title: "Buyers Struggle to Filter Listings",
        description:
          "Without clean filtering by location, property type, budget, and bedrooms, motivated buyers leave before finding the right property.",
      },
      {
        title: "Low Investor & Diaspora Trust",
        description:
          "Real estate buyers worry about outdated listings and unverified documentation. A poorly structured site undermines credibility immediately.",
      },
      {
        title: "Slow Mobile Browsing & Buried Inquiries",
        description:
          "Most property inquiries begin on mobile phones. Heavy unoptimized galleries and hidden contact forms cost agencies qualified leads.",
      },
    ],
    servicesTitle: "What I Build for Real Estate Brands",
    services: [
      {
        title: "Searchable Property Catalogues",
        description:
          "Multi criteria filtering across location, price range, property category, and bedroom count.",
      },
      {
        title: "Location & Neighbourhood Pages",
        description:
          "SEO structured location hubs targeting high intent buyers searching specific districts and investment zones.",
      },
      {
        title: "Property Sales & Operations Dashboards",
        description:
          "Custom internal portals to manage listings, client messages, and pipeline visibility.",
      },
      {
        title: "Instant Consultation & Viewing Booking",
        description:
          "Direct WhatsApp, inquiry form, and calendar booking flows positioned at high intent moments.",
      },
    ],
    benefits: [
      "Builds immediate buyer confidence with structured trust sections",
      "Organizes homes, land, apartments, commercial, and short lets cleanly",
      "Optimized for mobile property browsing and fast image loading",
      "SEO friendly page hierarchy for local and regional property searches",
    ],
    projectSlugs: [
      "peter-ou-real-estate",
      "atelier-lorne",
      "verve-real-estate-dashboard",
    ],
    faqs: [
      {
        question: "Can you add custom property search filters?",
        answer:
          "Yes. Visitors can filter properties by location, budget, property type, and bedrooms depending on your catalogue structure.",
      },
      {
        question: "Can clients book property viewings or consultations online?",
        answer:
          "Yes. Every real estate site can include consultation forms, WhatsApp inquiry buttons, and calendar booking links.",
      },
      {
        question: "Do you also build property dashboards or client portals?",
        answer:
          "Yes. Beyond public marketing sites, I design and build property operations dashboards and client portals backed by Supabase.",
      },
    ],
    ctaHeadline: "Planning a Real Estate Website or Property Platform?",
    ctaDescription:
      "Let's discuss your property catalogue, target locations, and lead capture goals.",
    keywords: [
      "Real Estate Website Development",
      "Property Listing Website",
      "Real Estate Web Developer",
      "Property Investment Website",
    ],
  },
  "construction-website-development": {
    slug: "construction-website-development",
    titleTag:
      "Construction Website Development | Peter Uzo · Peter Studio",
    metaDescription:
      "Professional construction company websites, contractor portfolios, and engineering consultancy platforms built by Peter Uzo (Peter Studio).",
    eyebrow: "Construction Website Development",
    headline:
      "Authoritative Websites for Construction Firms, Contractors & Engineering Consultancies",
    intro:
      "I build structured, high credibility construction and infrastructure websites that communicate technical capability, showcase completed works, and make requesting a quote or callback effortless.",
    problemsTitle: "Why Many Construction Websites Fail to Win Inquiries",
    problems: [
      {
        title: "Outdated Layouts That Undersell Capability",
        description:
          "Decision makers evaluating contractors or bid partners judge reliability within seconds. Dated templates weaken confidence before a call ever happens.",
      },
      {
        title: "Buried Services & Compliance Credentials",
        description:
          "Procurement teams need clear visibility into sectors covered, engineering standards, and technical specializations.",
      },
      {
        title: "Weak Mobile Usability for Site Visits",
        description:
          "Project managers and clients frequently check contractor websites from mobile devices in the field.",
      },
    ],
    servicesTitle: "Construction & Engineering Web Solutions",
    services: [
      {
        title: "Company & Capability Websites",
        description:
          "Clear presentation of civil, structural, residential, commercial, or infrastructure capabilities.",
      },
      {
        title: "Project Portfolio & Case Study Showcases",
        description:
          "Structured project galleries highlighting scope, sector, location, and deliverables.",
      },
      {
        title: "Interactive Diagnostics & Client Portals",
        description:
          "Custom web tools such as bid readiness checks, scope estimators, and tender tracking interfaces.",
      },
      {
        title: "Quote & Callback Funnels",
        description:
          "Streamlined project inquiry forms and direct scheduling for commercial discussions.",
      },
    ],
    benefits: [
      "Presents engineering and contracting expertise with executive clarity",
      "Structured around procurement, compliance, and sector trust",
      "Fast, mobile responsive experience across every device",
      "Built with clean SEO metadata for commercial and regional searches",
    ],
    projectSlugs: ["crownbridge-advisory", "atelier-lorne", "gulf-air-care"],
    faqs: [
      {
        question:
          "Can you showcase multiple construction divisions or sectors?",
        answer:
          "Yes. I organize services cleanly by sector such as civil, residential, commercial, MEP, or infrastructure consultancy.",
      },
      {
        question: "Can we include interactive quote estimators or tools?",
        answer:
          "Yes. As shown in Crownbridge Advisory and Atelier Lorne, I can build interactive calculators, diagnostics, and scoped inquiry flows.",
      },
      {
        question: "Will the site look credible to commercial and public clients?",
        answer:
          "Yes. Typography, layout spacing, and structured capability sections are designed specifically for high trust B2B evaluation.",
      },
    ],
    ctaHeadline: "Need a Stronger Website for Your Construction Business?",
    ctaDescription:
      "Tell me about your firm's services and sectors, and we will map out a credible web presence.",
    keywords: [
      "Construction Website Development",
      "Contractor Website Design",
      "Engineering Consultancy Website",
      "Construction Web Developer",
    ],
  },
  "home-services-website-development": {
    slug: "home-services-website-development",
    titleTag:
      "Home Services Website Design & Development | Peter Uzo · Peter Studio",
    metaDescription:
      "Lead focused home services websites for HVAC, AC repair, plumbing, electrical, and cleaning companies with instant Call and WhatsApp dispatch.",
    eyebrow: "Home Services Website Development",
    headline:
      "Lead Focused Websites for Plumbing, HVAC, AC Repair & Local Service Companies",
    intro:
      "When a homeowner or facility manager needs urgent help, they want clear service coverage, upfront expectations, and an instant way to call or message on WhatsApp. I build home service websites engineered for fast inquiries.",
    problemsTitle: "What Costs Home Service Businesses Qualified Leads",
    problems: [
      {
        title: "Hard to Find Phone & WhatsApp Actions",
        description:
          "If customers on mobile have to hunt for a phone number or WhatsApp button, they bounce straight to a competitor.",
      },
      {
        title: "Unclear Service Areas & Pricing Expectations",
        description:
          "Visitors leave when they cannot quickly confirm whether you cover their neighbourhood or what services you handle.",
      },
      {
        title: "Slow Pages on Mobile Connections",
        description:
          "Bloated templates delay loading right when urgent residential or commercial customers are searching.",
      },
    ],
    servicesTitle: "Built for Local & Regional Service Teams",
    services: [
      {
        title: "Instant Call & WhatsApp Dispatch CTAs",
        description:
          "Prominent above the fold and floating mobile actions that connect customers to your dispatch desk in one tap.",
      },
      {
        title: "Service Area & Community Coverage Blocks",
        description:
          "Clear breakdowns of all cities, districts, and communities your technicians serve.",
      },
      {
        title: "Service, AMC & Pricing Structures",
        description:
          "Easy to scan service breakdowns, maintenance plans, and starting price cards.",
      },
      {
        title: "Local SEO & FAQ Structure",
        description:
          "Clean headings, descriptive alt text, and FAQs built to answer common customer questions before they call.",
      },
    ],
    benefits: [
      "Designed for mobile speed and rapid phone or WhatsApp conversion",
      "Highlights response times, coverage zones, and core services clearly",
      "Supports ongoing maintenance plans alongside emergency dispatch",
      "Clean, trustworthy design that stands out from generic local templates",
    ],
    projectSlugs: [
      "gulf-air-care",
      "emergency-plumber-dubai",
      "ac-repair-dubai",
    ],
    faqs: [
      {
        question: "Can you integrate direct WhatsApp and click to call buttons?",
        answer:
          "Yes. All home service websites I build prioritize one tap Call Now and WhatsApp dispatch flows on both desktop and mobile.",
      },
      {
        question:
          "Which home service trades do you build websites for?",
        answer:
          "HVAC and AC maintenance, plumbing, electrical, cleaning, roofing, handyman, and commercial facility maintenance teams.",
      },
      {
        question: "Can you include Annual Maintenance Contract (AMC) sections?",
        answer:
          "Yes. I can structure recurring maintenance tiers alongside emergency repair services, just like on Gulf Air Care.",
      },
    ],
    ctaHeadline: "Want More Calls & WhatsApp Inquiries for Your Service Business?",
    ctaDescription:
      "Let's build a fast, mobile first website tailored to your trade and service areas.",
    keywords: [
      "Home Services Website Design",
      "Plumbing Website Development",
      "HVAC Website Design",
      "AC Repair Website Developer",
    ],
  },
  "ai-web-application-development": {
    slug: "ai-web-application-development",
    titleTag:
      "AI Web Application Development | Peter Uzo · Peter Studio",
    metaDescription:
      "Custom AI powered web applications, API integrations, interactive dashboards, and automation workflows built with React, Next.js, TypeScript, and Supabase.",
    eyebrow: "AI Web Application Development",
    headline:
      "Custom AI Powered Web Applications, Dashboards & Intelligent Workflows",
    intro:
      "I combine React, Next.js, TypeScript, Supabase, and AI API integrations to turn complex workflows into clean, interactive web applications.",
    problemsTitle: "Problems Custom Web Applications Solve",
    problems: [
      {
        title: "Manual Processes & Scattered Spreadsheets",
        description:
          "Teams waste hours copying data across chats, sheets, and disconnected forms instead of working in one unified interface.",
      },
      {
        title: "Off the Shelf Tools That Don't Fit",
        description:
          "Generic SaaS tools force your workflow into rigid templates while charging per seat for features you never use.",
      },
      {
        title: "Underutilized AI Capabilities",
        description:
          "Businesses want practical AI features such as smart intake, chatbots, or content workflows built right into their product.",
      },
    ],
    servicesTitle: "Custom Web Application Capabilities",
    services: [
      {
        title: "Interactive Full Stack Web Apps",
        description:
          "React and Next.js applications with dynamic state, real time updates, maps, or multi step tools.",
      },
      {
        title: "AI Chatbots & API Integrations",
        description:
          "Connect LLM APIs, automated assistants, and intelligent processing into your customer facing or internal tools.",
      },
      {
        title: "Client Portals & Admin Dashboards",
        description:
          "Authenticated portals backed by Supabase Postgres, row level security, and role based views.",
      },
      {
        title: "Rapid Prototyping with Vibe Coding",
        description:
          "Use Lovable, Base44, and Google Antigravity alongside production React code to validate and ship quickly.",
      },
    ],
    benefits: [
      "Tailored directly to your business logic and user roles",
      "Built on modern, maintainable TypeScript and Next.js architecture",
      "Backed by Supabase authentication and PostgreSQL persistence",
      "Deployed seamlessly on Vercel with clean GitHub version control",
    ],
    projectSlugs: ["fareway", "futo-ride", "rally-live-quiz-game", "contentpro-ai-tool"],
    faqs: [
      {
        question: "What technologies do you use for AI web applications?",
        answer:
          "I primarily use React, Next.js, TypeScript, Tailwind CSS, Supabase, REST/AI API integrations, GitHub, and Vercel.",
      },
      {
        question: "Can you build multi role portals for staff and customers?",
        answer:
          "Yes. For example, FUTO Ride separates Student, Driver, and Transport Office flows, and Rally separates Host and Player views.",
      },
      {
        question: "Do you integrate AI chatbots or automation into existing sites?",
        answer:
          "Yes. I can add AI assistants, automated intake routing, or API driven tools to new or existing web platforms.",
      },
    ],
    ctaHeadline: "Have an AI Web Application or Custom Tool in Mind?",
    ctaDescription:
      "Share your workflow or product concept and let's plan the fastest path to a working build.",
    keywords: [
      "AI Web Application Development",
      "AI Web Developer",
      "React Developer",
      "AI Integration",
      "Custom Web Applications",
    ],
  },
  "saas-mvp-development": {
    slug: "saas-mvp-development",
    titleTag:
      "SaaS MVP Development | Peter Uzo · Peter Studio",
    metaDescription:
      "Rapid SaaS MVP development for startups and founders using React, Next.js, Supabase, Tailwind CSS, Lovable, and Vercel.",
    eyebrow: "SaaS MVP Development",
    headline:
      "Launch a Clean, Functional SaaS MVP Without Months of Overhead",
    intro:
      "I help founders and entrepreneurs transform product concepts into usable, mobile responsive SaaS MVPs with authentication, database persistence, and crisp UI/UX ready for early users.",
    problemsTitle: "Why Early Stage SaaS Builds Stall",
    problems: [
      {
        title: "Over Engineering Before User Validation",
        description:
          "Spending months building secondary features delays getting the core product in front of real users.",
      },
      {
        title: "Prototypes That Cannot Scale to Production",
        description:
          "Disconnected visual mockups still need real authentication, database schemas, and deployment to be testable.",
      },
      {
        title: "Confusing First Time User Experience",
        description:
          "Even powerful software loses signups if the landing page and onboarding UI feel cluttered or unclear.",
      },
    ],
    servicesTitle: "What Is Included in an MVP Build",
    services: [
      {
        title: "Core Product UI & Landing Page",
        description:
          "A clear SaaS landing page paired with the core application workspace.",
      },
      {
        title: "Authentication & Supabase Database",
        description:
          "User accounts, PostgreSQL tables, and real time sync where required.",
      },
      {
        title: "Responsive Dashboard & Key Workflows",
        description:
          "Usable across desktop and mobile so early testers can explore from any device.",
      },
      {
        title: "Clean Repo & Vercel Hosting",
        description:
          "Version controlled on GitHub and deployed live on Vercel for immediate user testing.",
      },
    ],
    benefits: [
      "Focused scope centered on your core value proposition",
      "Rapid iteration combining modern AI tooling and clean React code",
      "Full ownership of GitHub repository and deployment setup",
      "Foundation ready to expand with future iterations",
    ],
    projectSlugs: [
      "rally-live-quiz-game",
      "futo-ride",
      "fareway",
      "contentpro-ai-tool",
    ],
    faqs: [
      {
        question: "How do you go from an idea to a working SaaS MVP?",
        answer:
          "We start with Discovery and Strategy to narrow down the core user flow, design the interface, connect Supabase auth and data, and deploy live on Vercel.",
      },
      {
        question: "Do I own the code and deployment?",
        answer:
          "Yes. Projects are maintained cleanly in GitHub and deployed on Vercel so you have complete access.",
      },
      {
        question: "Can you also design the SaaS marketing landing page?",
        answer:
          "Yes. I design and build both the public SaaS landing page and the authenticated application UI.",
      },
    ],
    ctaHeadline: "Ready to Turn Your Product Idea Into a Working MVP?",
    ctaDescription:
      "Book a short discovery call or send your core product brief to get started.",
    keywords: [
      "SaaS MVP Development",
      "SaaS Development",
      "Startup MVP Developer",
      "Next.js SaaS",
      "Supabase MVP",
    ],
  },
};

export const INDUSTRY_SLUGS = Object.keys(INDUSTRY_PAGES);

export function getIndustryProjects(slugs: string[]): ProjectItem[] {
  return slugs
    .map((s) => PROJECTS.find((p) => p.slug === s))
    .filter((p): p is ProjectItem => Boolean(p));
}
