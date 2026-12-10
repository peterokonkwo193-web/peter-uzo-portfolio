export const BOOKING_URL = "https://cal.com/peter-uzo-pifqyp/15min";
export const EMAIL = "peteruzo97@gmail.com";
export const INSTAGRAM_HANDLE = "@peter_uzo1";
export const INSTAGRAM_URL = "https://www.instagram.com/peter_uzo1/";
export const WHATSAPP_URL = "https://wa.me/2347060899522";
export const WHATSAPP_DISPLAY = "+234 706 089 9522";
export const LINKEDIN_URL = "https://www.linkedin.com/in/peter-uzo-17a418398";
export const UPWORK_URL = "https://www.upwork.com/freelancers/~01ebaf845ca2e32d26";

export const NAV_LINKS = [
  { label: "About", href: "#about", id: "about" },
  { label: "Services", href: "#services", id: "services" },
  { label: "Work", href: "#portfolio", id: "portfolio" },
  { label: "Skills", href: "#skills", id: "skills" },
  { label: "Process", href: "#process", id: "process" },
  { label: "Contact", href: "#contact", id: "contact" },
];

export interface HeroStat {
  value: number;
  suffix: string;
  label: string;
}

export const HERO_STATS: HeroStat[] = [
  { value: 50, suffix: "+", label: "Projects Completed" },
  { value: 30, suffix: "+", label: "Happy Clients" },
  { value: 3, suffix: "+", label: "Years Experience" },
  { value: 80, suffix: "+", label: "Designs Created" },
];

export const MARQUEE_ITEMS = [
  { label: "Web Development", icon: "globe" as const },
  { label: "Graphic Design", icon: "palette" as const },
  { label: "Vibe Coding", icon: "zap" as const },
  { label: "Brand Identity", icon: "layers" as const },
  { label: "Mobile-First", icon: "smartphone" as const },
  { label: "Conversion-Focused", icon: "trending-up" as const },
  { label: "React & Next.js", icon: "code-2" as const },
  { label: "UI/UX Design", icon: "pen-tool" as const },
  { label: "Premium Quality", icon: "star" as const },
];

export const ABOUT_TAGS = [
  "Web Development",
  "Graphic Design",
  "Vibe Coding",
  "Brand Strategy",
  "Responsive Design",
  "Conversion Optimization",
];

export const ABOUT_TIMELINE = [
  {
    year: "2026",
    title: "Freelance — Web Dev & Design",
    description:
      "Helping businesses grow with high-converting websites and premium brand identities.",
  },
  {
    year: "2024",
    title: "Expanded into Vibe Coding",
    description:
      "Adopted AI-powered development with Lovable, Base44, and rapid prototyping techniques.",
  },
  {
    year: "2023",
    title: "Started Freelance Journey",
    description:
      "Began delivering web and graphic design solutions for local businesses and startups.",
  },
];

export const SERVICES = [
  {
    title: "Web Development",
    description:
      "Modern, fast, and conversion-optimized websites built to attract customers and grow your business.",
    icon: "globe" as const,
    items: [
      "Landing Pages",
      "Business Websites",
      "Portfolio Websites",
      "Startup Websites",
      "Responsive Design",
      "Website Redesign",
    ],
  },
  {
    title: "Graphic Design",
    description:
      "Eye-catching visuals and brand identities that make your business memorable and professional.",
    icon: "palette" as const,
    items: [
      "Brand Identity Design",
      "Social Media Design",
      "Flyer Design",
      "Banner Design",
      "Business Cards",
      "Marketing Materials",
    ],
  },
  {
    title: "Vibe Coding",
    description:
      "AI-powered development for rapid, modern digital solutions—from prototypes to full products.",
    icon: "zap" as const,
    items: [
      "AI-Powered Websites",
      "Rapid Prototyping",
      "MVP Development",
      "Automation Solutions",
    ],
  },
];

export type ProjectCategory = "all" | "web" | "app" | "design";

export interface ProjectItem {
  id: number;
  category: Exclude<ProjectCategory, "all">;
  title: string;
  subtitle: string;
  image: string;
  alt: string;
  width: number;
  height: number;
  cardTags: string[];
  url?: string;
  modalTags: string[];
  problem: string;
  solution: string;
  process: string[];
  highlights: string[];
}

export const PROJECTS: ProjectItem[] = [
  {
    id: 0,
    category: "web",
    title: "Peter O.U Real Estate",
    subtitle: "Real Estate · Lagos & Owerri",
    image: "/assets/projects/realestate.jpg",
    alt: "Peter O.U Real Estate website",
    width: 900,
    height: 562,
    cardTags: ["Website", "Live Site"],
    url: "https://peter-ou-real-estate.vercel.app/",
    modalTags: ["Website", "Real Estate", "Lagos & Owerri"],
    problem:
      "Buyers and investors looking for property in Lagos and Owerri worry about fake listings and bad documents. A real estate brand needs a site that builds trust fast and makes it easy to find the right property.",
    solution:
      'I built a premium real estate website with property search by location, type, budget and bedrooms, categories (luxury homes, apartments, land, commercial, short lets), location pages for Lekki, Ikoyi, Victoria Island, Ajah, Owerri and more, plus a "Why Choose Us" section on verified documents and secure transactions.',
    process: ["Brief", "Structure", "Design", "Development", "Refinement", "Launch"],
    highlights: [
      "Property search filters",
      "Browse by category",
      "Location pages",
      "Free consultation booking",
    ],
  },
  {
    id: 1,
    category: "web",
    title: "J & O Luxury Boutique",
    subtitle: "Fashion E-commerce · Online Store",
    image: "/assets/projects/boutique.jpg",
    alt: "J & O Luxury Boutique website",
    width: 900,
    height: 562,
    cardTags: ["E-commerce", "Live Site"],
    url: "https://j-and-o-luxury-portal.vercel.app/",
    modalTags: ["E-commerce", "Fashion", "Online Store"],
    problem:
      "A luxury fashion boutique needed an online store that feels as premium as its products and lets shoppers browse a large catalogue easily.",
    solution:
      "I designed and built a full boutique storefront with a mega menu (clothing, shoes, bags, watches and jewellery, accessories, beauty and menswear), search with suggestions, a wishlist, a shopping bag in Naira, and working category filters.",
    process: [
      "Brand Feel",
      "Catalogue Structure",
      "Design",
      "Development",
      "Testing",
      "Launch",
    ],
    highlights: [
      "Mega menu navigation",
      "Search + suggestions",
      "Wishlist & shopping bag",
      "Womenswear & menswear",
    ],
  },
  {
    id: 2,
    category: "app",
    title: "Mekah Freelance Ops Dashboard",
    subtitle: "Business Tool · Supabase",
    image: "/assets/projects/mekah.jpg",
    alt: "Mekah Freelance Ops Dashboard",
    width: 900,
    height: 560,
    cardTags: ["Dashboard", "Live App"],
    url: "https://freelance-tracker-beta.vercel.app/",
    modalTags: ["Dashboard", "Business Tool", "Supabase"],
    problem:
      "Running subcontracted Upwork jobs across several workers gets messy fast. Jobs, who is doing what, payment status and notes end up scattered across chats and spreadsheets.",
    solution:
      "I built a secure browser-based operations dashboard that tracks every job, worker assignment, status, payment and note in one place. Data can be exported to Excel or copied straight into WhatsApp for quick updates.",
    process: ["Workflow Mapping", "Database Design", "Dashboard UI", "Supabase Setup", "Deploy"],
    highlights: [
      "Job & worker tracking",
      "Payment status",
      "Excel export",
      "Copy to WhatsApp",
    ],
  },
  {
    id: 3,
    category: "app",
    title: "Rally — Live Quiz Game",
    subtitle: "Multiplayer Web App · Supabase",
    image: "/assets/projects/rally.jpg",
    alt: "Rally live multiplayer quiz game",
    width: 900,
    height: 562,
    cardTags: ["Web App", "Live Multiplayer"],
    url: "https://rally-khaki.vercel.app/",
    modalTags: ["Web App", "Multiplayer", "Supabase"],
    problem:
      "Classrooms, events and game nights need a quick, fun way to get a whole room playing together, without everyone installing an app.",
    solution:
      "I built Rally, a live multiplayer quiz game. The host puts the game on a big screen, players join from their phones, and points go to the fastest correct answers. It has 8 categories, from General Knowledge and Sports to Movies, Music and History, with 21 public quizzes and counting. Real-time play and accounts run on Supabase.",
    process: [
      "Idea",
      "Game Flow",
      "UI Design",
      "Supabase Real-time",
      "Quiz Content",
      "Deploy",
    ],
    highlights: [
      "Host on screen, play on phone",
      "Speed-based scoring",
      "8 quiz categories",
      "Real-time multiplayer",
    ],
  },
  {
    id: 4,
    category: "design",
    title: "Verve — Real Estate Dashboard",
    subtitle: "UI Design · Property Sales Dashboard",
    image: "/assets/projects/verve.jpg",
    alt: "Verve real estate dashboard design",
    width: 736,
    height: 552,
    cardTags: ["UI Design", "Design Preview"],
    modalTags: ["UI Design", "Real Estate", "Dashboard"],
    problem:
      "Real estate teams juggle sales numbers, listings and client messages across different tools, which makes it hard to see how the business is doing at a glance.",
    solution:
      "I designed Verve, a clean property sales dashboard that brings everything onto one screen: total sales, property viewers, completed deals and revenue, a sales statistics chart, a listing board with property cards, and a built-in messages panel.",
    process: ["Research", "Wireframe", "Visual Design", "Components", "Final Mockup"],
    highlights: [
      "Sales & revenue overview",
      "Listing board",
      "Built-in messaging",
      "Soft, modern colour palette",
    ],
  },
  {
    id: 5,
    category: "design",
    title: "SoleX — Sneaker Store",
    subtitle: "UI Design · E-commerce Homepage",
    image: "/assets/projects/solex.jpg",
    alt: "SoleX sneaker store homepage design",
    width: 736,
    height: 1148,
    cardTags: ["UI Design", "Design Preview"],
    modalTags: ["UI Design", "E-commerce", "Fashion"],
    problem:
      "A sneaker store needed a homepage that feels premium, shows off top brands and makes it quick for shoppers to find the right pair.",
    solution:
      'I designed a full e-commerce homepage for SoleX: a bold "Step Into Greatness" hero, a top brands strip, shop by category, a best sellers grid with ratings and prices, a summer sale banner, trust badges (free shipping, returns, authenticity, secure payment) and a full footer with newsletter sign-up.',
    process: ["Brief", "Layout", "Visual Design", "Product Grid", "Final Mockup"],
    highlights: [
      "Strong hero section",
      "Shop by category",
      "Best sellers grid",
      "Sale & trust sections",
    ],
  },
  {
    id: 6,
    category: "design",
    title: "Expertinasia — Social Media Ad",
    subtitle: "Graphic Design · Real Estate Software",
    image: "/assets/projects/expertinasia.jpg",
    alt: "Expertinasia real estate software ad design",
    width: 736,
    height: 736,
    cardTags: ["Graphic Design", "Design Preview"],
    modalTags: ["Graphic Design", "Social Media", "Real Estate Tech"],
    problem:
      "Expertinasia builds custom real estate software and needed an ad that grabs attention and explains its services quickly.",
    solution:
      'I designed a social media ad with a bold headline ("Your real estate business is unique. Why use generic software?"), a 3D tower and phone mockup showing a property app, icons for each service (CRM, property management, listing platforms, tenant portals, mobile apps) and a clear "Get Started" button.',
    process: ["Brief", "Copy", "Concept", "Design", "Export"],
    highlights: [
      "Attention-grabbing headline",
      "App mockup visual",
      "Service icons",
      "Clear call to action",
    ],
  },
  {
    id: 7,
    category: "design",
    title: "ContentPro — AI Content Tool",
    subtitle: "UI Design · SaaS Landing Page",
    image: "/assets/projects/contentpro.jpg",
    alt: "ContentPro AI content tool landing page design",
    width: 736,
    height: 1104,
    cardTags: ["UI Design", "Design Preview"],
    modalTags: ["UI Design", "SaaS", "AI"],
    problem:
      "Content creators need captions, scripts and hashtags fast, and an AI tool has to explain what it does in seconds or visitors leave.",
    solution:
      'I designed a dark, modern landing page for ContentPro: a hero with a live AI generator preview, a tools section (caption generator, YouTube scripts, hashtags, content ideas), a simple 3-step "How it works", user reviews, a call-to-action banner and a footer with newsletter sign-up.',
    process: ["Research", "Wireframe", "Visual Design", "Sections", "Final Mockup"],
    highlights: [
      "Live AI preview in hero",
      "Tool cards",
      "3-step explainer",
      "Reviews section",
    ],
  },
];

export interface TestimonialItem {
  quote: string;
  name: string;
  role: string;
  initials: string;
}

export const TESTIMONIALS: TestimonialItem[] = [
  {
    quote:
      "Peter completely transformed our online presence. Our new website generated 3x more leads in the first month. His attention to detail and understanding of our industry was remarkable.",
    name: "James Adewale",
    role: "CEO, BuildRight Construction",
    initials: "JA",
  },
  {
    quote:
      "The brand identity Peter created for our restaurant was exactly what we envisioned—and more. Customers constantly compliment our logo and marketing materials. Professional and fast.",
    name: "Chioma Agu",
    role: "Owner, Savour Kitchen",
    initials: "CA",
  },
  {
    quote:
      "Our real estate landing page went live and within 2 weeks we had more inquiries than in the previous 3 months combined. Peter knows how to build pages that actually convert.",
    name: "Emmanuel Obi",
    role: "MD, Prime Estates",
    initials: "EO",
  },
];

export const SKILL_GROUPS = [
  {
    title: "Web Development",
    icon: "code-2" as const,
    skills: [
      "HTML & CSS",
      "JavaScript",
      "React",
      "Next.js",
      "WordPress",
      "Lovable / Base44",
    ],
  },
  {
    title: "Graphic Design",
    icon: "pen-tool" as const,
    skills: [
      "Canva",
      "Adobe Photoshop",
      "Adobe Illustrator",
      "Figma",
    ],
  },
  {
    title: "Soft Skills",
    icon: "users" as const,
    skills: [
      "Communication",
      "Problem Solving",
      "Project Management",
      "Client Relations",
      "Creative Thinking",
      "Deadline-Driven",
      "Attention to Detail",
      "Adaptability",
    ],
  },
];

export const PROCESS_STEPS = [
  {
    num: "01",
    title: "Discovery",
    description:
      "I learn about your business, goals, target audience, and competitors to lay the right foundation.",
    icon: "search" as const,
  },
  {
    num: "02",
    title: "Strategy",
    description:
      "Define the project scope, sitemap or design brief, and a clear roadmap with milestones.",
    icon: "target" as const,
  },
  {
    num: "03",
    title: "Design",
    description:
      "Create wireframes and high-fidelity mockups that align with your brand and conversion goals.",
    icon: "pen-tool" as const,
  },
  {
    num: "04",
    title: "Development",
    description:
      "Build pixel-perfect, responsive, and fast-loading pages using modern frameworks and best practices.",
    icon: "code-2" as const,
  },
  {
    num: "05",
    title: "Launch",
    description:
      "Test thoroughly across devices and browsers, then deploy your project live with zero downtime.",
    icon: "rocket" as const,
  },
  {
    num: "06",
    title: "Support",
    description:
      "Ongoing maintenance, updates, and optimization to ensure your site keeps performing its best.",
    icon: "headphones" as const,
  },
];

export const WHY_ITEMS = [
  {
    title: "Fast Delivery",
    description:
      "Most projects delivered within 5–14 days without sacrificing quality.",
    icon: "zap" as const,
  },
  {
    title: "Conversion-Focused Approach",
    description:
      "Every design decision is made with your business goals and ROI in mind.",
    icon: "trending-up" as const,
  },
  {
    title: "Mobile-Responsive Websites",
    description:
      "Sites look perfect on every device — phone, tablet, and desktop.",
    icon: "smartphone" as const,
  },
  {
    title: "Clear Communication",
    description:
      "Regular updates, fast responses, and transparent progress throughout.",
    icon: "message-circle" as const,
  },
  {
    title: "Long-Term Support",
    description:
      "I stay available after launch for updates, fixes, and ongoing growth.",
    icon: "shield-check" as const,
  },
];

export const WHY_STATS = [
  {
    label: "Average Lead Increase",
    prefix: "+",
    value: 220,
    suffix: "%",
    desc: "Across client websites in the last year",
    icon: "trending-up" as const,
  },
  {
    label: "Client Satisfaction",
    prefix: "",
    value: 100,
    suffix: "%",
    desc: "5-star reviews on all platforms",
    icon: "star" as const,
  },
  {
    label: "Average Turnaround",
    prefix: "",
    value: 7,
    suffix: " Days",
    desc: "From brief to delivered project",
    icon: "zap" as const,
  },
];
