export const SITE_URL = "https://peteruzo.site";
export const BRAND_NAME = "Peter Studio";
export const PERSON_NAME = "Peter Uzo";
export const PERSON_FULL_NAME = "Peter Okonkwo";
export const POSITIONING_TAGLINE =
  "Peter Uzo | AI Web Developer | Business Websites & Web Applications";

export const BOOKING_URL = "https://cal.com/peter-uzo-pifqyp/15min";
export const EMAIL = "peteruzo97@gmail.com";
export const INSTAGRAM_HANDLE = "@peter_uzo1";
export const INSTAGRAM_URL = "https://www.instagram.com/peter_uzo1/";
export const WHATSAPP_URL = "https://wa.me/2347060899522";
export const WHATSAPP_DISPLAY = "+234 706 089 9522";
export const LINKEDIN_URL = "https://www.linkedin.com/in/peter-uzo-17a418398";
export const UPWORK_URL =
  "https://www.upwork.com/freelancers/~01ebaf845ca2e32d26";

export const NAV_LINKS = [
  { label: "Work", href: "/#portfolio", id: "portfolio" },
  { label: "Services", href: "/#services", id: "services" },
  { label: "About", href: "/#about", id: "about" },
  { label: "Stack", href: "/#skills", id: "skills" },
  { label: "FAQ", href: "/#faq", id: "faq" },
  { label: "Contact", href: "/#contact", id: "contact" },
];

export interface CapabilityPillar {
  title: string;
  subtitle: string;
  icon:
    | "globe"
    | "code-2"
    | "sparkles"
    | "smartphone";
}

export const HERO_CAPABILITIES: CapabilityPillar[] = [
  {
    title: "Business Websites",
    subtitle: "Built to convert inquiries",
    icon: "globe",
  },
  {
    title: "Web Applications",
    subtitle: "Interactive & database driven",
    icon: "code-2",
  },
  {
    title: "AI Powered Solutions",
    subtitle: "Smart workflows & automation",
    icon: "sparkles",
  },
  {
    title: "Responsive Experiences",
    subtitle: "Mobile, tablet & desktop ready",
    icon: "smartphone",
  },
];

export const MARQUEE_ITEMS = [
  { label: "AI Web Applications", icon: "sparkles" as const },
  { label: "Business Websites", icon: "globe" as const },
  { label: "Real Estate Platforms", icon: "building" as const },
  { label: "Construction Websites", icon: "hard-hat" as const },
  { label: "Home Services", icon: "wrench" as const },
  { label: "SaaS MVP Builds", icon: "rocket" as const },
  { label: "Client Portals & Dashboards", icon: "layout-dashboard" as const },
  { label: "React & Next.js", icon: "code-2" as const },
];

export const ABOUT_SPECIALIZATIONS = [
  "AI Web Application Development",
  "Custom Business Websites",
  "SaaS MVP Development",
  "Real Estate & Construction Sites",
  "Home Services Lead Funnels",
  "Client Portals & Dashboards",
  "AI Chatbots & Automation",
  "UI/UX Design & Prototyping",
];

export const ABOUT_TIMELINE = [
  {
    year: "2026",
    title: "AI Web Development & Industry Platforms",
    description:
      "Designing and shipping conversion focused business websites, SaaS MVPs, and AI enabled web applications across real estate, construction, travel, and home services.",
  },
  {
    year: "2024",
    title: "Expanded into Vibe Coding & Rapid Prototyping",
    description:
      "Integrated AI assisted engineering workflows with Lovable, Base44, Supabase, and React to take products from concept to live deployment rapidly.",
  },
  {
    year: "2023",
    title: "Started Independent Web Development",
    description:
      "Began building responsive business websites and digital storefronts focused on clarity, usability, and lead generation.",
  },
];

export interface ServiceOffering {
  title: string;
  whatIOffer: string;
  whoNeedsIt: string;
  problemSolved: string;
  deliverable: string;
  href?: string;
  icon:
    | "sparkles"
    | "globe"
    | "building"
    | "hard-hat"
    | "wrench"
    | "rocket"
    | "layout-template"
    | "bot";
}

export const SERVICES: ServiceOffering[] = [
  {
    title: "AI Web Application Development",
    whatIOffer:
      "Custom web applications, AI integrations, interactive dashboards, and intelligent digital workflows.",
    whoNeedsIt: "Startups, SaaS founders, and operations teams",
    problemSolved:
      "Replaces disconnected spreadsheets and manual steps with a fast, unified browser application.",
    deliverable:
      "Full stack React / Next.js application with authentication, database, and AI API integration.",
    href: "/ai-web-application-development",
    icon: "sparkles",
  },
  {
    title: "Business Website Development",
    whatIOffer:
      "Professional websites for companies, startups, and growing brands built around clarity and trust.",
    whoNeedsIt: "Small and medium businesses, agencies, and consultancies",
    problemSolved:
      "Fixes outdated, slow, or unclear websites that fail to turn visitors into qualified inquiries.",
    deliverable:
      "Responsive multi section or multi page website with SEO foundations and direct inquiry flows.",
    icon: "globe",
  },
  {
    title: "Real Estate Website Development",
    whatIOffer:
      "Property websites, searchable listings, investment showcases, and real estate platforms.",
    whoNeedsIt: "Real estate agencies, property developers, and investors",
    problemSolved:
      "Builds buyer confidence with structured property discovery, location pages, and fast consultation booking.",
    deliverable:
      "Searchable property catalogue, category filters, location hubs, and inquiry capture.",
    href: "/real-estate-website-development",
    icon: "building",
  },
  {
    title: "Construction Website Development",
    whatIOffer:
      "Credibility driven websites for construction firms, civil contractors, and engineering consultancies.",
    whoNeedsIt: "Construction companies, infrastructure contractors, and bid teams",
    problemSolved:
      "Communicates technical capability, safety/compliance standards, and project track record clearly.",
    deliverable:
      "Structured service architecture, project portfolio pages, interactive tools, and callback booking.",
    href: "/construction-website-development",
    icon: "hard-hat",
  },
  {
    title: "Home Services Website Development",
    whatIOffer:
      "Lead focused websites for plumbing, HVAC, electrical, cleaning, and emergency repair businesses.",
    whoNeedsIt: "Local and regional home service providers and dispatch teams",
    problemSolved:
      "Eliminates friction when urgent customers need to verify coverage, pricing, and call or WhatsApp immediately.",
    deliverable:
      "High visibility call and WhatsApp dispatch CTAs, service areas, transparent pricing, and FAQs.",
    href: "/home-services-website-development",
    icon: "wrench",
  },
  {
    title: "SaaS MVP Development",
    whatIOffer:
      "Modern SaaS platforms, client portals, user authentication, database integrations, and rapid MVPs.",
    whoNeedsIt: "Founders validating new software products or internal tools",
    problemSolved:
      "Gets a working, testable product into real users' hands quickly without months of bloated overhead.",
    deliverable:
      "Production deployed MVP on Vercel and Supabase with core workflows ready for user onboarding.",
    href: "/saas-mvp-development",
    icon: "rocket",
  },
  {
    title: "Landing Page Design",
    whatIOffer:
      "Conversion focused landing pages designed to turn paid or organic visitors into leads and bookings.",
    whoNeedsIt: "Businesses running campaigns, launches, or specialized offers",
    problemSolved:
      "Stops traffic leaks caused by generic homepages with weak messaging and buried calls to action.",
    deliverable:
      "Focused single page funnel with sharp copy hierarchy, fast load speed, and lead capture.",
    icon: "layout-template",
  },
  {
    title: "AI Automation & Integration",
    whatIOffer:
      "AI chatbots, API integrations, automated lead routing, and smart assistant workflows.",
    whoNeedsIt: "Businesses handling repetitive support questions or manual intake",
    problemSolved:
      "Captures and qualifies inquiries around the clock while reducing manual back office work.",
    deliverable:
      "Integrated AI chat or workflow endpoints connected cleanly to your website and tools.",
    href: "/ai-web-application-development",
    icon: "bot",
  },
];

export const TARGET_CLIENTS = [
  "Real estate companies and property investors",
  "Construction companies and contractors",
  "Home service businesses",
  "Startups and entrepreneurs",
  "Small and medium sized businesses",
  "Businesses needing modern websites or web apps",
];

export type IndustryFilter =
  | "all"
  | "business"
  | "real-estate"
  | "construction"
  | "home-services"
  | "ecommerce"
  | "web-apps"
  | "saas";

export const PROJECT_FILTERS: { id: IndustryFilter; label: string }[] = [
  { id: "all", label: "All Projects" },
  { id: "business", label: "Business Websites" },
  { id: "real-estate", label: "Real Estate" },
  { id: "construction", label: "Construction" },
  { id: "home-services", label: "Home Services" },
  { id: "ecommerce", label: "E-commerce" },
  { id: "web-apps", label: "Web Applications" },
  { id: "saas", label: "SaaS & Startups" },
];

export interface ProjectItem {
  id: number;
  slug: string;
  title: string;
  industry: string;
  filters: Exclude<IndustryFilter, "all">[];
  shortDescription: string;
  image: string;
  mobileImage?: string;
  alt: string;
  width: number;
  height: number;
  url?: string;
  engagementType: "Live Web Showcase" | "Interactive Concept & UI Study";
  overview: string;
  objectives: string[];
  problem: string;
  role: string;
  designApproach: string;
  developmentApproach: string;
  technologies: string[];
  keyFeatures: string[];
  outcome: string;
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 11,
    slug: "atelier-lorne",
    title: "Atelier Lorne",
    industry: "Interior Architecture & Spatial Design",
    filters: ["business", "real-estate"],
    shortDescription:
      "Digital flagship for an interior architecture and spatial design practice featuring case studies, scope estimation, and client booking.",
    image: "/assets/projects/atelierlorne.jpg",
    mobileImage: "/assets/projects/mobile/atelierlorne.jpg",
    alt: "Atelier Lorne interior architecture and spatial design website",
    width: 1200,
    height: 750,
    url: "https://atelierlorne.vercel.app/",
    engagementType: "Live Web Showcase",
    overview:
      "Atelier Lorne is a web flagship built for an interior architecture, spatial design, and bespoke millwork practice serving residential, hospitality, and commercial projects.",
    objectives: [
      "Present architectural commissions in a calm, editorial layout",
      "Allow prospective clients to estimate project scope and explore style palettes",
      "Connect curated objects, a mood board, a client portal, and consultation booking in one place",
    ],
    problem:
      "Architecture and interior studios often rely on static galleries that look good but fail to guide prospective clients through project scoping, deliverables, and consultation booking.",
    role: "End to end UI/UX Design & Full Stack Front End Development",
    designApproach:
      "Used generous whitespace, warm architectural contrast, clear typography pairing, and structured project cards that keep photography front and center.",
    developmentApproach:
      "Built as a fast, responsive web application deployed on Vercel with interactive scope tools, unit and currency switches, and smooth transitions.",
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    keyFeatures: [
      "Featured architectural commissions showcase",
      "Interactive scope and budget estimation tools",
      "Curated objects board and client portal entry",
      "Currency (CAD) and area unit switching",
      "Consultation booking workflow",
    ],
    outcome:
      "Deployed live on Vercel as a responsive showcase demonstrating editorial architecture presentation combined with interactive scoping utilities.",
  },
  {
    id: 12,
    slug: "crownbridge-advisory",
    title: "Crownbridge Advisory",
    industry: "Construction & Infrastructure Consultancy",
    filters: ["business", "construction"],
    shortDescription:
      "Authoritative UK construction and infrastructure bid consultancy platform with an active procurement radar and bid readiness simulator.",
    image: "/assets/projects/crownbridge.jpg",
    mobileImage: "/assets/projects/mobile/crownbridge.jpg",
    alt: "Crownbridge Advisory UK construction and infrastructure consultancy website",
    width: 1200,
    height: 750,
    url: "https://crownbridge-tau.vercel.app/",
    engagementType: "Live Web Showcase",
    overview:
      "Crownbridge Advisory is a specialized web platform for a UK and Ireland construction, infrastructure, and regulated tender consultancy.",
    objectives: [
      "Communicate complex technical bid, NEC4 commercial, and ESG advisory services clearly",
      "Demonstrate sector authority across Rail, Energy, Civil, and Nuclear frameworks",
      "Provide interactive tender intelligence and diagnostic tooling for prospective contractors",
    ],
    problem:
      "Construction and infrastructure consultancies frequently have dense, outdated websites that bury core capabilities and fail to engage bid directors.",
    role: "UI/UX Architecture & Front End Web Development",
    designApproach:
      "Paired a crisp grid system and high contrast editorial typography with structured data modules and clear sector categorization.",
    developmentApproach:
      "Engineered responsive React components featuring interactive sector filters, a tender radar interface, and a bid readiness diagnostic tool deployed on Vercel.",
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    keyFeatures: [
      "Active UK procurement radar across four regulated sectors",
      "Interactive bid readiness and win probability simulator",
      "Twelve structured bid, commercial, and ESG service modules",
      "Framework wins and contract awards showcase",
      "Callback request flow",
    ],
    outcome:
      "Deployed live on Vercel as a complete responsive web showcase for UK construction and infrastructure advisory positioning.",
  },
  {
    id: 0,
    slug: "fareway",
    title: "Fareway",
    industry: "Travel & Flight Comparison",
    filters: ["web-apps", "saas"],
    shortDescription:
      "Global flight search and comparison web application with multi city routing, destination discovery, and booking lookup.",
    image: "/assets/projects/fareway.jpg",
    mobileImage: "/assets/projects/mobile/fareway.jpg",
    alt: "Fareway flight comparison web app",
    width: 1200,
    height: 750,
    url: "https://fareway-phi.vercel.app/",
    engagementType: "Live Web Showcase",
    overview:
      "Fareway is a travel web application built to simplify comparing international flights and requesting assisted bookings.",
    objectives: [
      "Provide an intuitive search bar supporting Return, One way, and Multi city trips",
      "Help undecided travellers browse destinations by region, budget, and month",
      "Offer seamless currency, language, theme, and booking lookup controls",
    ],
    problem:
      "Travellers comparing international routes often run into cluttered booking interfaces, hidden steps, and confusing itinerary flows.",
    role: "Product Design & Full Stack Web Application Development",
    designApproach:
      "Focused on a high clarity search card above the fold, clean destination cards, and strong visual hierarchy inspired by modern travel platforms.",
    developmentApproach:
      "Implemented responsive search state management, destination explorer filtering, multi currency display, and deployment on Vercel.",
    technologies: ["React", "Next.js", "TypeScript", "Tailwind CSS", "Vercel"],
    keyFeatures: [
      "Return, One way, and Multi city flight search",
      "Explore everywhere destination discovery",
      "Find my booking lookup flow",
      "Currency and language switchers",
      "Customer care booking confirmation flow",
    ],
    outcome:
      "Live production web application accessible on desktop and mobile via Vercel.",
  },
  {
    id: 1,
    slug: "futo-ride",
    title: "FUTO Ride",
    industry: "Campus Mobility & Transport Web App",
    filters: ["web-apps", "saas"],
    shortDescription:
      "Campus electric tricycle booking and live map tracking web application built for students, drivers, and transport management.",
    image: "/assets/projects/futoride.jpg",
    mobileImage: "/assets/projects/mobile/futoride.jpg",
    alt: "FUTO Ride campus electric tricycle booking and tracking system",
    width: 1200,
    height: 750,
    url: "https://futoride.vercel.app/",
    engagementType: "Live Web Showcase",
    overview:
      "FUTO Ride is a campus mobility web application built around the Federal University of Technology, Owerri (FUTO) shuttle network.",
    objectives: [
      "Allow students to request shared electric tricycle rides between mapped campus stops",
      "Display live campus stop locations and vehicle status on an interactive map",
      "Support dedicated interfaces for Students, Drivers, and the Transport Office",
    ],
    problem:
      "Students and staff moving between hostels, lecture halls, the library, and campus gates lack visibility on shuttle arrival times and seat availability.",
    role: "UI/UX Design, Interactive Mapping & Web Application Development",
    designApproach:
      "Designed a clean split hero combining immediate ride request actions with an interactive campus map and step by step onboarding.",
    developmentApproach:
      "Built with React, OpenStreetMap/Leaflet mapping, role based dashboard views, and authentication flows deployed on Vercel.",
    technologies: ["React", "Leaflet / OpenStreetMap", "Tailwind CSS", "Supabase", "Vercel"],
    keyFeatures: [
      "Interactive Leaflet campus map with mapped stops",
      "Two stop ride request workflow",
      "Role views for Students, Drivers, and Transport Office",
      "Account creation and driver/staff login",
    ],
    outcome:
      "Live working web application showcasing multi role campus shuttle dispatch and map visualization.",
  },
  {
    id: 2,
    slug: "gulf-air-care",
    title: "Gulf Air Care",
    industry: "Home Services & HVAC Engineering",
    filters: ["business", "home-services"],
    shortDescription:
      "Dubai AC service and HVAC engineering website built for rapid quote requests, WhatsApp dispatch, and Annual Maintenance Contracts.",
    image: "/assets/projects/gulfaircare.jpg",
    mobileImage: "/assets/projects/mobile/gulfaircare.jpg",
    alt: "Gulf Air Care AC service Dubai website",
    width: 1200,
    height: 750,
    url: "https://gulfaircare.com/",
    engagementType: "Live Web Showcase",
    overview:
      "Gulf Air Care is a service business website tailored for residential and commercial AC repair, VRF/VRV systems, chillers, and HVAC maintenance in Dubai.",
    objectives: [
      "Convert urgent residential and commercial visitors into WhatsApp or quote requests",
      "Present technical HVAC engineering capabilities clearly for facility managers",
      "Outline structured Annual Maintenance Contract (AMC) tiers across Dubai communities",
    ],
    problem:
      "Homeowners and property managers in Dubai need immediate assurance of engineering competence, community coverage, and transparent maintenance options.",
    role: "UI/UX Design & Front End Development",
    designApproach:
      "Used a bright, trustworthy service palette, clear visual hierarchy, and persistent direct WhatsApp and quote CTAs.",
    developmentApproach:
      "Developed a fast, SEO structured website covering services, Dubai service areas, and tiered AMC plan comparisons.",
    technologies: ["React", "Next.js", "Tailwind CSS", "SEO Metadata", "Vercel"],
    keyFeatures: [
      "24/7 dispatch header with WhatsApp quick booking",
      "AC, VRF/VRV, chiller, and duct work service sections",
      "Structured AMC package tiers",
      "Dubai community coverage directory",
    ],
    outcome:
      "Published live on the custom domain gulfaircare.com with full mobile responsiveness.",
  },
  {
    id: 3,
    slug: "emergency-plumber-dubai",
    title: "Emergency Plumber Dubai",
    industry: "Home Services & Emergency Dispatch",
    filters: ["business", "home-services"],
    shortDescription:
      "High urgency plumbing dispatch website engineered for instant Call Now and WhatsApp inquiries across Dubai.",
    image: "/assets/projects/dubaiplumber.jpg",
    mobileImage: "/assets/projects/mobile/dubaiplumber.jpg",
    alt: "Emergency Plumber Dubai website",
    width: 1200,
    height: 750,
    url: "https://dubai-emergency-plumber.vercel.app/",
    engagementType: "Live Web Showcase",
    overview:
      "Emergency Plumber Dubai is a conversion focused local service website designed for urgent plumbing repairs, leak detection, and drain unblocking.",
    objectives: [
      "Make calling or messaging via WhatsApp effortless within seconds of landing",
      "Highlight emergency response targets, building permit notes, and starting prices",
      "Organize core services, Dubai coverage areas, and FAQs for mobile visitors",
    ],
    problem:
      "Customers facing burst pipes or active leaks leave slow or confusing websites immediately in favor of the first provider they can call or message.",
    role: "Conversion Copy Structuring, UI Design & Development",
    designApproach:
      "Prioritized high contrast emergency action buttons above the fold, clear trust badges, and scannable service cards.",
    developmentApproach:
      "Built responsive mobile first templates with direct tel: and WhatsApp links, structured pricing blocks, and fast Vercel delivery.",
    technologies: ["React", "Next.js", "Tailwind CSS", "WhatsApp Integration", "Vercel"],
    keyFeatures: [
      "Above the fold Call Now and WhatsApp dispatch actions",
      "Floating mobile emergency chat button",
      "Transparent starting price cards",
      "Dubai service areas and FAQ accordion",
    ],
    outcome:
      "Deployed live on Vercel as a responsive emergency service lead funnel.",
  },
  {
    id: 4,
    slug: "ac-repair-dubai",
    title: "AC Repair Dubai",
    industry: "Home Services & AC Maintenance",
    filters: ["business", "home-services"],
    shortDescription:
      "Lead generation website for 24/7 AC repair, cleaning, and installation in Dubai with upfront pricing and supported brands.",
    image: "/assets/projects/acservicesdubai.jpg",
    mobileImage: "/assets/projects/mobile/acservicesdubai.jpg",
    alt: "AC Repair Dubai maintenance and repair website",
    width: 1200,
    height: 750,
    url: "https://ac-services-dubai-website.vercel.app/",
    engagementType: "Live Web Showcase",
    overview:
      "AC Repair Dubai is a dedicated service website built for residential and commercial air conditioning repair, cleaning, duct work, and maintenance.",
    objectives: [
      "Present transparent starting pricing and supported HVAC brands upfront",
      "Drive direct booking and phone inquiries across desktop and mobile",
      "Cover all major AC service types and Dubai communities cleanly",
    ],
    problem:
      "Customers searching for AC maintenance want quick confirmation of supported brands, upfront pricing expectations, and immediate booking options.",
    role: "UI Design & Web Development",
    designApproach:
      "Balanced clean service cards, supported brand badges, and unmistakable booking and phone call buttons.",
    developmentApproach:
      "Built with responsive grid layouts, clear semantic sections, and fast static asset delivery on Vercel.",
    technologies: ["React", "Next.js", "Tailwind CSS", "Vercel"],
    keyFeatures: [
      "Direct booking and Call Now CTAs",
      "Supported HVAC brands showcase",
      "Transparent starting pricing tiers",
      "Service areas and FAQ section",
    ],
    outcome:
      "Live responsive service showcase deployed on Vercel.",
  },
  {
    id: 5,
    slug: "peter-ou-real-estate",
    title: "Peter O.U Real Estate",
    industry: "Real Estate & Property Investment",
    filters: ["business", "real-estate"],
    shortDescription:
      "Real estate property platform for Lagos and Owerri featuring multi criteria search filters, category browsing, and location pages.",
    image: "/assets/projects/realestate.jpg",
    mobileImage: "/assets/projects/mobile/realestate.jpg",
    alt: "Peter O.U Real Estate website",
    width: 900,
    height: 562,
    url: "https://peter-ou-real-estate.vercel.app/",
    engagementType: "Live Web Showcase",
    overview:
      "Peter O.U Real Estate is a property discovery website built for buyers and investors exploring residential, commercial, and land opportunities in Lagos and Owerri.",
    objectives: [
      "Enable property filtering by location, property type, budget, and bedrooms",
      "Build buyer confidence around verified documentation and secure transactions",
      "Provide dedicated location discovery and consultation booking",
    ],
    problem:
      "Property buyers and diaspora investors worry about unverified listings and opaque processes when browsing real estate online.",
    role: "UI/UX Design & Front End Development",
    designApproach:
      "Combined warm editorial photography with structured search bars, clear category pills, and trust centered copy.",
    developmentApproach:
      "Implemented interactive search filtering, category views, and responsive location hubs deployed on Vercel.",
    technologies: ["React", "Tailwind CSS", "JavaScript", "Vercel"],
    keyFeatures: [
      "Multi filter property search bar",
      "Category views for homes, apartments, land, and commercial",
      "Dedicated location pages (Lekki, Ikoyi, Victoria Island, Owerri)",
      "Free consultation booking CTA",
    ],
    outcome:
      "Live production real estate showcase running on Vercel.",
  },
  {
    id: 6,
    slug: "j-and-o-luxury-boutique",
    title: "J & O Luxury Boutique",
    industry: "E-commerce & Luxury Fashion",
    filters: ["business", "ecommerce"],
    shortDescription:
      "Luxury fashion storefront with mega menu navigation, predictive search, wishlist, category filters, and shopping bag.",
    image: "/assets/projects/boutique.jpg",
    mobileImage: "/assets/projects/mobile/boutique.jpg",
    alt: "J & O Luxury Boutique website",
    width: 900,
    height: 562,
    url: "https://j-and-o-luxury-portal.vercel.app/",
    engagementType: "Live Web Showcase",
    overview:
      "J & O Luxury Boutique is an online fashion storefront built to showcase curated womenswear, menswear, footwear, bags, watches, and accessories.",
    objectives: [
      "Deliver an editorial luxury storefront feel on dark and light surfaces",
      "Support fast catalogue exploration across multiple fashion categories",
      "Provide interactive search suggestions, wishlist saving, and shopping bag state",
    ],
    problem:
      "Growing fashion boutiques often outgrow social media DMs and need an organized storefront that feels elevated and easy to shop.",
    role: "Storefront UI/UX Design & Front End Development",
    designApproach:
      "Used refined serif/sans typography pairing, dark editorial hero framing, and uncluttered product browsing cards.",
    developmentApproach:
      "Built interactive mega menus, live search suggestions, category filtering, wishlist toggles, and Naira shopping bag state.",
    technologies: ["React", "Tailwind CSS", "JavaScript", "Vercel"],
    keyFeatures: [
      "Multi category mega menu navigation",
      "Search bar with instant suggestions",
      "Interactive wishlist and shopping bag",
      "Womenswear and menswear collections",
    ],
    outcome:
      "Live online storefront showcase hosted on Vercel.",
  },
  {
    id: 7,
    slug: "rally-live-quiz-game",
    title: "Rally Live Quiz Game",
    industry: "SaaS & Real Time Web Applications",
    filters: ["web-apps", "saas"],
    shortDescription:
      "Real time multiplayer quiz platform where hosts display games on screen and players join live from their phones via Supabase.",
    image: "/assets/projects/rally.jpg",
    mobileImage: "/assets/projects/mobile/rally.jpg",
    alt: "Rally live multiplayer quiz game",
    width: 900,
    height: 562,
    url: "https://rally-khaki.vercel.app/",
    engagementType: "Live Web Showcase",
    overview:
      "Rally is a real time multiplayer quiz web application built for classrooms, events, and group game nights without requiring app downloads.",
    objectives: [
      "Let a host launch a live quiz room on a big screen in seconds",
      "Enable mobile players to join by room code and compete on answer speed",
      "Persist quiz libraries, accounts, and real time game state via Supabase",
    ],
    problem:
      "Group events and classrooms need instant browser based interactive play without forcing every participant to install native software.",
    role: "Product Concept, UI Design & Full Stack Supabase Development",
    designApproach:
      "Designed a crisp dark game interface with high contrast answer tiles, clear room codes, and fast mobile join screens.",
    developmentApproach:
      "Built real time room synchronization, speed scoring logic, and authentication backed by Supabase and deployed on Vercel.",
    technologies: ["React", "Next.js", "Supabase", "Tailwind CSS", "Vercel"],
    keyFeatures: [
      "Host on big screen, play from any phone browser",
      "Real time Supabase multiplayer sync",
      "Speed based scoring engine",
      "8 quiz categories with public quizzes",
    ],
    outcome:
      "Live multiplayer web application deployed on Vercel and connected to Supabase.",
  },
  {
    id: 8,
    slug: "verve-real-estate-dashboard",
    title: "Verve Real Estate Dashboard",
    industry: "Real Estate Software & SaaS UI",
    filters: ["real-estate", "saas"],
    shortDescription:
      "Property sales and client operations dashboard concept unifying sales analytics, active listings, and built in messaging.",
    image: "/assets/projects/verve.jpg",
    alt: "Verve real estate dashboard design",
    width: 736,
    height: 552,
    engagementType: "Interactive Concept & UI Study",
    overview:
      "Verve is a UI/UX dashboard design study tailored for real estate agencies managing property listings, pipeline metrics, and client conversations.",
    objectives: [
      "Consolidate property views, deal volume, and revenue metrics onto a single dashboard",
      "Pair visual listing cards with an integrated client messaging sidebar",
      "Maintain calm readability across dense operational metrics",
    ],
    problem:
      "Real estate teams frequently switch between spreadsheets, listing portals, and chat apps to track property performance.",
    role: "UI/UX Research, Wireframing & Interface Design",
    designApproach:
      "Created a modular light interface with clear metric cards, sales chart visualization, property thumbnails, and message threads.",
    developmentApproach:
      "Structured reusable dashboard component patterns ready for React and Tailwind CSS implementation.",
    technologies: ["Figma", "UI/UX Design", "Design Systems", "Dashboard Architecture"],
    keyFeatures: [
      "Sales and revenue overview cards",
      "Interactive listing board layout",
      "Integrated client messaging panel",
      "Clean typographic hierarchy",
    ],
    outcome:
      "UI/UX design concept study demonstrating property management and SaaS dashboard architecture.",
  },
  {
    id: 9,
    slug: "solex-sneaker-store",
    title: "SoleX Sneaker Store",
    industry: "E-commerce UI Design",
    filters: ["ecommerce"],
    shortDescription:
      "High impact sneaker storefront homepage UI concept featuring brand strips, category browsing, best sellers, and trust sections.",
    image: "/assets/projects/solex.jpg",
    alt: "SoleX sneaker store homepage design",
    width: 736,
    height: 1148,
    engagementType: "Interactive Concept & UI Study",
    overview:
      "SoleX is an e-commerce homepage design concept focused on footwear merchandising, brand discovery, and quick product scanning.",
    objectives: [
      "Create an unmistakable above the fold hero spotlighting flagship footwear",
      "Organize shopping paths by brand, sneaker category, and top rated best sellers",
      "Reinforce buyer confidence with clear shipping, authenticity, and return guarantees",
    ],
    problem:
      "Online sneaker shops often suffer from cluttered promo banners that obscure product photography and slow down browsing.",
    role: "UI Design & E-commerce Layout Architecture",
    designApproach:
      "Paired crisp neutral product framing with bold display headlines, clear brand strips, and structured product grids.",
    developmentApproach:
      "Prepared responsive grid specifications for storefront implementation.",
    technologies: ["Figma", "E-commerce UX", "Responsive Grid Design"],
    keyFeatures: [
      "Editorial product hero section",
      "Brand strip and shop by category grid",
      "Best sellers product cards with ratings",
      "Trust badges and promotional banner",
    ],
    outcome:
      "Concept UI showcase demonstrating conversion oriented online store merchandising.",
  },
  {
    id: 10,
    slug: "contentpro-ai-tool",
    title: "ContentPro AI Content Tool",
    industry: "AI SaaS Landing Page",
    filters: ["saas"],
    shortDescription:
      "Dark mode AI SaaS landing page UI study with an interactive generator preview, workflow explainer, and tool cards.",
    image: "/assets/projects/contentpro.jpg",
    alt: "ContentPro AI content tool landing page design",
    width: 736,
    height: 1104,
    engagementType: "Interactive Concept & UI Study",
    overview:
      "ContentPro is a dark theme SaaS landing page concept built for an AI assisted content generation platform.",
    objectives: [
      "Explain the AI product's value immediately with a live generator preview in the hero",
      "Present specialized creator tools cleanly without overwhelming visitors",
      "Walk new users through a clear three step workflow",
    ],
    problem:
      "AI SaaS landing pages often rely on vague buzzwords instead of showing users what the tool actually generates.",
    role: "SaaS UI/UX Design & Landing Page Architecture",
    designApproach:
      "Used a high contrast dark canvas with interactive preview framing, focused feature cards, and a clean three step visual flow.",
    developmentApproach:
      "Designed modular SaaS landing blocks suitable for Next.js and Framer Motion.",
    technologies: ["Figma", "AI SaaS UI", "Landing Page Architecture"],
    keyFeatures: [
      "Live AI generator preview widget in hero",
      "Dedicated tool cards (captions, scripts, hashtags, ideas)",
      "Simple three step workflow explainer",
      "Clear sign up and CTA sections",
    ],
    outcome:
      "Concept landing page UI study for AI SaaS product positioning.",
  },
];

export interface TechItem {
  name: string;
  category: string;
  description: string;
  icon:
    | "code-2"
    | "cpu"
    | "palette"
    | "database"
    | "git-branch"
    | "globe"
    | "plug"
    | "sparkles"
    | "layers"
    | "terminal";
}

export const TECH_STACK: TechItem[] = [
  {
    name: "React",
    category: "Front End",
    description: "Component driven UI engineering",
    icon: "code-2",
  },
  {
    name: "Next.js",
    category: "Framework",
    description: "App Router, SSR & SEO performance",
    icon: "globe",
  },
  {
    name: "JavaScript",
    category: "Language",
    description: "Interactive client & server logic",
    icon: "terminal",
  },
  {
    name: "TypeScript",
    category: "Language",
    description: "Type safe, maintainable codebases",
    icon: "cpu",
  },
  {
    name: "Tailwind CSS",
    category: "Styling",
    description: "Responsive, precision UI systems",
    icon: "palette",
  },
  {
    name: "Supabase",
    category: "Backend & Auth",
    description: "Postgres database, auth & real time",
    icon: "database",
  },
  {
    name: "GitHub",
    category: "Version Control",
    description: "Clean commits, branches & CI",
    icon: "git-branch",
  },
  {
    name: "Vercel",
    category: "Deployment",
    description: "Global edge hosting & fast CI/CD",
    icon: "globe",
  },
  {
    name: "API Integration",
    category: "Connectivity",
    description: "REST APIs, AI models & webhooks",
    icon: "plug",
  },
  {
    name: "Lovable",
    category: "AI Prototyping",
    description: "Rapid product & UI iteration",
    icon: "sparkles",
  },
  {
    name: "Base44",
    category: "AI App Builder",
    description: "Fast full stack app prototyping",
    icon: "layers",
  },
  {
    name: "Google Antigravity",
    category: "AI Engineering",
    description: "Agentic full stack development",
    icon: "sparkles",
  },
];

export const PROCESS_STEPS = [
  {
    num: "01",
    title: "Discovery",
    description:
      "I learn about your business, target customers, and objectives so every design and engineering choice supports a clear goal.",
    icon: "search" as const,
  },
  {
    num: "02",
    title: "Strategy",
    description:
      "We define the site map, user flows, technical architecture, and scope with clear milestones before writing code.",
    icon: "target" as const,
  },
  {
    num: "03",
    title: "Design",
    description:
      "Create structured wireframes and clean interfaces that establish credibility and guide visitors toward taking action.",
    icon: "pen-tool" as const,
  },
  {
    num: "04",
    title: "Development",
    description:
      "Build responsive, accessible, fast loading websites and web applications using React, Next.js, TypeScript, and Supabase.",
    icon: "code-2" as const,
  },
  {
    num: "05",
    title: "Launch",
    description:
      "Test across mobile, tablet, and desktop breakpoints, verify links and SEO metadata, and deploy cleanly to Vercel.",
    icon: "rocket" as const,
  },
  {
    num: "06",
    title: "Support",
    description:
      "Available after launch for ongoing updates, refinements, and new feature iterations as your business grows.",
    icon: "headphones" as const,
  },
];

export const WHY_CHOOSE_ITEMS = [
  {
    title: "Business Focused Development",
    description:
      "Every page and feature is planned around attracting customers, building trust, and making inquiries effortless.",
    icon: "trending-up" as const,
  },
  {
    title: "Modern UI/UX Design",
    description:
      "Clean visual hierarchy, thoughtful typography, and calm dark or light interfaces tailored to your industry.",
    icon: "pen-tool" as const,
  },
  {
    title: "Responsive Development",
    description:
      "Tested carefully across phones, tablets, laptops, and desktops with zero awkward horizontal scroll or broken grids.",
    icon: "smartphone" as const,
  },
  {
    title: "Clear Communication",
    description:
      "Direct updates throughout the build, realistic timelines, and honest technical recommendations.",
    icon: "message-circle" as const,
  },
  {
    title: "Structured Project Delivery",
    description:
      "From discovery and architecture to QA testing and Vercel deployment, every milestone stays transparent.",
    icon: "layers" as const,
  },
  {
    title: "Ongoing Support",
    description:
      "Continued maintenance, content updates, and feature expansion available whenever your business needs it.",
    icon: "shield-check" as const,
  },
];

export interface FaqItem {
  question: string;
  answer: string;
}

export const FAQS: FaqItem[] = [
  {
    question: "What types of websites do you build?",
    answer:
      "I build conversion focused business websites, industry platforms for real estate, construction, and home services, high converting landing pages, e-commerce storefronts, and custom AI powered web applications.",
  },
  {
    question: "Do you build websites for real estate companies?",
    answer:
      "Yes. I build real estate websites with property search and filtering, category browsing, location specific pages, verified trust sections, and direct consultation booking. You can explore examples like Peter O.U Real Estate and Atelier Lorne in my portfolio.",
  },
  {
    question: "Can you build websites for construction businesses?",
    answer:
      "Yes. I design and build professional websites for construction companies, contractors, and infrastructure consultancies that highlight service capabilities, project portfolios, compliance credentials, and quote or callback flows.",
  },
  {
    question: "Do you develop AI powered web applications?",
    answer:
      "Yes. I build custom React and Next.js web applications integrated with AI APIs, smart assistants, interactive dashboards, client portals, and automated business workflows.",
  },
  {
    question: "Can you build SaaS MVPs?",
    answer:
      "Yes. I help founders and startups move quickly from idea to a working MVP with authentication, PostgreSQL databases via Supabase, clean dashboards, and production deployment on Vercel.",
  },
  {
    question: "Do you redesign existing websites?",
    answer:
      "Yes. If your current website feels outdated, loads slowly, or does not convert well on mobile, I can audit and rebuild it into a modern, faster, SEO friendly experience while keeping your domain and core brand.",
  },
  {
    question: "Will my website work on mobile devices?",
    answer:
      "Yes. Every website and application is built mobile first and tested across smartphone, tablet, laptop, and desktop screen sizes before launch.",
  },
  {
    question: "How does your development process work?",
    answer:
      "Every project follows six structured stages: Discovery, Strategy, Design, Development, Launch, and Support. You review progress at each stage so there are no surprises.",
  },
  {
    question: "How can I start a project with you?",
    answer:
      "You can fill out the contact form below, message me directly on WhatsApp or email at peteruzo97@gmail.com, or book a 15 minute discovery call through my Cal.com calendar.",
  },
  {
    question: "Do you provide website maintenance?",
    answer:
      "Yes. Ongoing maintenance, content updates, performance checks, and new feature additions are available after launch whenever you need support.",
  },
];

export const PROJECT_TYPES_FOR_FORM = [
  "Business Website",
  "AI Web Application",
  "Real Estate Website",
  "Construction Website",
  "Home Services Website",
  "SaaS MVP",
  "Landing Page",
  "Client Portal / Dashboard",
  "Website Redesign",
  "Other",
];

export const BUDGET_OPTIONS_FOR_FORM = [
  "Prefer to discuss on call",
  "Starter Website / Landing Page",
  "Full Business Website",
  "Custom Web App / SaaS MVP",
];

export function getProjectBySlug(slug: string): ProjectItem | undefined {
  return PROJECTS.find((p) => p.slug === slug);
}
